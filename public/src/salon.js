const circles=['Grand Salon','The Rose Society','The Gentlemen’s Club','The Courtship','The Midnight Society']
const descriptions=['Toute la société de Bath','Rencontres entre Ladies','Rencontres entre Lords','Rencontres entre Ladies et Lords','Rencontres ouvertes à tous les duos']
let room=0
const roomRef=i=>database.collection('circles').doc(String(i)).collection('guests')
const ownRoom=i=>roomRef(i).doc(activeUID)
const possible=i=>i!==1&&i!==2||i===(isLord(save.personal)?2:1)
function suggested(i){
 if(!i||!possible(i))return false
 const love=save.love??2
 return i===4?love===2:love===2||love===(i===3?Number(!isLord(save.personal)):i-1)
}
function switchSalon(i){room=i;go(2)}
function roomMenu(){
 return '<div class="filters">'+circles.map((name,i)=>possible(i)?btn((suggested(i)?'✦ ':'')+name,'switchSalon('+i+')','pill '+(i===room?'selected':'')):'').join('')+'</div><p>✦ Suggestions privées · '+descriptions[room]+'</p>'
}
async function enrollRoom(join){
 const ref=ownRoom(room)
 try{
  if(join)await ref.set({name:save.name,personal:save.personal})
  else await ref.delete()
  go(2)
 }catch{socialError()}
}
function mutualHeart(uid){
 return save.sentHearts?.includes(uid)&&received.some(m=>m.kind==='heart'&&m.sender===uid)
}
function contactTitle(g){
 if(mutualHeart(g.uid))return '♥ Cœurs échangés ›'
 if(!room)return 'Rendre visite ›'
 const gender=Number(isLord(g.personal))
 const selected=(save.love??2)===2||save.love===gender
 return selected&&(room!==3||gender!==Number(isLord(save.personal)))?'✦ Rencontre possible ›':'Rendre visite ›'
}
let socialEpoch=0,guests=[],received=[],blockedGuests=[],joined=false
window.stopSalon=()=>{socialEpoch++}
const giftKinds={rose:'Une rose rouge',violet:'Un bouquet de violettes',heart:'Un cœur',letter:'Une missive'}
const salonRef=()=>database.collection('salon')
const cardRef=()=>salonRef().doc(activeUID)
const safeGuest=g=>(g.personal?titleOf(g.personal)+' ':g.title==='Lord'?'Lord ':g.title==='Lady'?'Lady ':'')+escapeHtml(g.name)
function socialError(){
 box('The Society','Action impossible','<p>Vérifiez votre connexion. Le destinataire peut aussi avoir quitté le salon ou déjà reçu ce cadeau.</p>')
}
async function membership(enter){
 try{
   if(enter)await cardRef().set({name:save.name,personal:save.personal})
   else {
    const batch=database.batch()
    for(let i=1;i<circles.length;i++)batch.delete(ownRoom(i))
    batch.delete(cardRef());await batch.commit();room=0
   }
   dlg.close();go(2)
 }catch{socialError()}
}
async function salon(n){
 const epoch=++socialEpoch
 const panel=(title,body)=>{if(epoch===socialEpoch)main.innerHTML='<div class="list club"><div class="tag">The '+tabs[n]+'</div><h2>'+title+'</h2>'+body+'</div>'}
 panel('Bath','<p>Ouverture du registre…</p>')
 try{
   const card=await cardRef().get()
   if(epoch!==socialEpoch)return
   joined=card.exists
   if(!joined&&n===2)return panel('Le salon de Bath','<p>En entrant, vous montrez votre prénom de jeu et votre portrait aux autres membres. Ils pourront vous adresser des missives, des fleurs et des cœurs. Votre e-mail et votre partie restent privés.</p><p>Vous pouvez quitter le salon à tout moment. Vos lettres déjà remises resteront chez leurs destinataires.</p>'+btn('Rejoindre le salon','membership(true)','cta'))
   if(n===2&&room){
     const ticket=await ownRoom(room).get()
     if(epoch!==socialEpoch)return
     if(!ticket.exists)return panel(circles[room],roomMenu()+'<p>Votre présence, votre nom et votre portrait seront visibles des membres de ce salon. Ils pourront en déduire vos intérêts. La suggestion ne garantit pas une attirance réciproque.</p>'+btn('Entrer dans ce salon','enrollRoom(true)','cta'))
   }
   const [mail,blocks,list]=await Promise.all([cardRef().collection('mail').orderBy('at','desc').limit(80).get(),cardRef().collection('blocked').get(),n===2?(room?roomRef(room):salonRef()).limit(80).get():null])
   if(epoch!==socialEpoch)return
   blockedGuests=blocks.docs
   received=mail.docs.map(d=>({...d.data(),ref:d.ref})).filter(m=>!blocks.docs.some(d=>d.id===m.sender))
   if(n===3){
     const letters=received.map((m,i)=>item(3,safeGuest(m),(m.kind==='heart'&&mutualHeart(m.sender)?'♥ Cœurs échangés':giftKinds[m.kind])+' · '+m.at.toDate().toLocaleDateString('fr-BE'),'openMail('+i+')')).join('')
     panel('Ma correspondance','<p>Les 80 derniers envois reçus · '+received.filter(m=>m.kind==='heart').length+' cœur(s)</p>'+btn('Actualiser','go(3)','pill')+(letters||'<p>Aucune missive reçue pour le moment.</p>')+(visibleBook(6)?item(0,'Edward Ashford','Personnage du roman · Invitation','invitationDuke()'):'')+btn('Le salon de Bath','go(2)','pill'))
     return
   }
   guests=list.docs.filter(d=>d.id!==activeUID&&!blocks.docs.some(b=>b.id===d.id)).map(d=>({uid:d.id,...d.data()}))
   const names=guests.map((g,i)=>'<button class="guest" onclick="visitGuest('+i+')"><div class="mini"><canvas></canvas></div><b>'+safeGuest(g)+'</b><span>'+contactTitle(g)+'</span></button>').join('')
   panel(circles[room],roomMenu()+(room?'<small>Rencontre possible selon votre sélection et le thème du salon. Seul un échange permet de connaître l’intérêt de l’autre.</small>':'')+'<p>Votre portrait est visible des membres. Les cadeaux sont symboliques et gratuits.</p>'+btn('Ma correspondance · '+received.length,'go(3)','pill')+btn('Actualiser','go(2)','pill')+'<div class="members">'+(names||'<p>Vous êtes la première personne ici. Le registre se remplira à mesure que d’autres joueurs rejoindront le salon.</p>')+'</div>'+blockedGuests.map((d,i)=>btn('Débloquer '+safeGuest(d.data()),'unblock('+i+')','pill')).join('')+(room?btn('Quitter ce cercle','enrollRoom(false)','sub'):btn('Quitter le salon','membership(false)','sub')))
   document.querySelectorAll('.mini canvas').forEach((el,i)=>renderLook(el,[0,0,0,0],guests[i].personal))
 }catch(error){console.error(error.code||error.message);if(epoch===socialEpoch)panel('Registre indisponible',btn('Réessayer','go('+n+')','cta'))}
}
function invitationDuke(){
 box('Blackwood · Roman','Edward Ashford','<p>Lady '+save.name+',</p><p>J’ai fait dresser deux couverts hier soir. Mon domestique a eu la délicatesse de ne rien dire. Votre absence devient inconvenante.</p>',btn('Reprendre le roman','read()','cta'))
}
let addressee
function visitGuest(i){composeMail(guests[i])}
function composeMail(g){
 addressee=g.uid
 box('Missive privée · Jeu de rôle',safeGuest(g),'<textarea maxlength="1000" placeholder="Écrivez en personnage…" aria-label="Missive"></textarea><p>Ne partagez pas de coordonnées personnelles.</p>'+btn('Sceller et envoyer',"deliver('letter',this)",'cta')+'<p>Un exemplaire de chaque attention par destinataire tant qu’il le conserve.</p>'+['rose','violet','heart'].map(k=>btn(giftKinds[k],"deliver('"+k+"',this)",'pill')).join(''))
}
async function deliver(kind,el){
 const body=kind==='letter'?$('dialog textarea').value.trim():''
 if(kind==='letter'&&!body)return $('dialog textarea').focus()
 el.disabled=true
 try{
  const inbox=salonRef().doc(addressee).collection('mail')
  await (kind==='letter'?inbox.doc():inbox.doc(kind+activeUID)).set({sender:activeUID,name:save.name,title:titleOf(save.personal),kind,body,at:firebase.firestore.FieldValue.serverTimestamp()})
  if(kind==='heart'){
   save.sentHearts??=[]
   if(!save.sentHearts.includes(addressee)){save.sentHearts.push(addressee);persist()}
  }
  box('Bath','Envoi remis','<p>'+giftKinds[kind]+' · Remis en privé.</p>',btn('Fermer la confirmation','dlg.close()','cta'))
 }catch{socialError()}
}
function openMail(i){
 const m=received[i]
 box(giftKinds[m.kind],safeGuest(m),'<p style="white-space:pre-wrap;overflow-wrap:anywhere">'+escapeHtml(m.body||giftKinds[m.kind])+'</p>'+(joined?btn('Répondre','replyMail('+i+')','cta')+btn('Bloquer cette personne','blockMail('+i+')','sub'):'')+btn('Retirer de ma boîte','removeMail('+i+')','sub'))
}
function replyMail(i){const m=received[i];composeMail({uid:m.sender,name:m.name,title:m.title})}
async function blockMail(i){
 const m=received[i]
 try{await cardRef().collection('blocked').doc(m.sender).set({name:m.name});go(3)}catch{socialError()}
}
async function unblock(i){try{await blockedGuests[i].ref.delete();go(2)}catch{socialError()}}
async function removeMail(i){try{await received[i].ref.delete();go(3)}catch{socialError()}}
