'use strict';
window.Circles=(()=>{
 const local=window.localCourt||location.protocol==='file:'||location.hostname.endsWith('chatgpt.site');
 const key='silk.circles22',month=30*86400000;
 const read=()=>JSON.parse(localStorage.getItem(key)||'{}');
 const random=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>n.toString(16).padStart(2,'0')).join('');
 const ms=t=>t?.toMillis?.()??t??0;
 let view=null,serial=0,stops=[],working=false;
 async function list(s,path,limit=200){
  if(!s)return Object.fromEntries(Object.entries(read()).filter(([k])=>k.startsWith(path+'/')&&!k.slice(path.length+1).includes('/')).map(([k,v])=>[k.slice(path.length+1),v]));
  const rows={};let cursor;
  do{
   let q=s.db.collection(path).orderBy(firebase.firestore.FieldPath.documentId()).limit(limit);
   if(cursor)q=q.startAfter(cursor);
   const p=await q.get({source:'server'});p.forEach(x=>rows[x.id]=x.data());
   cursor=p.size===limit?p.docs.at(-1):null
  }while(cursor);
  return rows
 }
 function links(rows,seats){
  return rows.map(x=>{
   const seat=seats[x.id],v=seat?.patron,other=seats[v];
   const parent=!seat?x.parent:seat.room&&other?.room===seat.room&&ms(other.at)<ms(seat.at)?v:'';
   return {...x,parent}
  })
 }
 function stop(){serial++;stops.splice(0).forEach(off=>off());view=null}
 function path(room,id,to){return 'rooms22/'+room+'/threads/'+(to?[id,to].sort().join('/with/'):'salon/with/salon')+'/posts'}
 function roomName(room){return ['Camélias','Astres','Chandelles','Orchidées','Masques','Roses'][parseInt(room[0],16)%6]+' · '+room.slice(-4).toUpperCase()}
 function draw(p){
  const v=view;
  if(!v||v.p!==p)return '<section class="inner narrow">'+title('La Cour','Cercles privés')+main('circle:open','Ouvrir mon cercle')+back('soc:enter','La Cour')+'</section>';
  const {id,rows,seats,blocks,offers,tab,to,messages}=v,me=seats[id],room=me?.room;
  const name=u=>rows[u]?esc('Nº '+u.slice(-5)+' de '+rows[u].house):'Ancien membre';
  const action=(a,k,label)=>small('circle:'+a+':'+k,label);
  const remaining=me?.joins>1?Math.ceil((ms(me.at)+month-Date.now())/86400000):0;
  let h=title('La Cour · Cercle privé',room?'Les '+roomName(room):'Mes allégeances')+back('soc:enter','La Cour');
  if(local)h+='<p class="muted">Répétition entre les trois profils de ce navigateur.</p>'+small('settings','Changer de profil');
  h+='<p>Vous · '+name(id)+'</p>'+chips('circle',room?{salon:'Salon',members:'Missives',manage:'Allégeance'}:{manage:'Allégeance'},to?'members':tab);
  if(tab==='manage'||!room){
   const sponsor=rows[id]?.parent;
   const patron=links([rows[id]],seats)[0].parent;
   h+='<article class="note"><h3>Mon registre</h3><p>Parrain historique · '+(sponsor?name(sponsor):'Aucun')+'</p><p>Protecteur actuel · '+(room&&patron?name(patron):'Aucun')+'</p><p>Les membres de la Cour voient les allégeances. Vos liens actifs déterminent votre influence. Vos protégés restent dans leur cercle si vous partez. Votre Maison, vos objets et vos cœurs sont conservés.</p></article>';
   h+='<p>'+(remaining>0?'Nouvelle allégeance possible dans '+remaining+' jour(s). Le départ reste libre.':'Premier changement libre, puis un changement tous les 30 jours.')+'</p>';
   if(!room&&remaining<=0)h+=main('circle:found','Fonder mon cercle');
   if(room)h+=small('circle:leave','Quitter le cercle');
   h+='<h3>Invitations reçues</h3>'+ (Object.entries(offers).map(([u,o])=>'<article class="note">'+name(u)+' · Les '+roomName(o.room)+(o.room===seats[u]?.room&&o.room!==room&&!blocks[u]&&remaining<=0?action('accept',u,'Examiner l’offre'):'<p>Offre indisponible</p>')+action('decline',u,'Décliner')+action('block',u,'Bloquer')+'</article>').join('')||'<p>Aucune invitation en attente. Un membre peut vous proposer sa protection depuis son cercle.</p>');
   if(room)h+='<h3>Proposer ma protection</h3><p>Les personnes invitées verront l’historique du Salon après leur entrée.</p>'+ (Object.keys(rows).filter(u=>u!==id&&seats[u]?.room!==room&&!blocks[u]).map(u=>action('offer',u,name(u))).join('')||'<p>Aucun autre membre disponible.</p>');
   for(const u in blocks)h+=action('allow',u,'Débloquer '+name(u));
  }else if(tab==='members'){
   h+='<h3>Les membres du cercle</h3><p>Seuls les deux correspondants peuvent lire leur échange dans le jeu.</p>';
   h+=Object.keys(rows).filter(u=>u!==id&&seats[u]?.room===room).map(u=>'<article class="note">'+name(u)+(blocks[u]?action('allow',u,'Débloquer'):action('dm',u,'Lire et écrire')+action('block',u,'Bloquer'))+'</article>').join('')||'<p>Invitez votre premier membre dans Allégeance.</p>'
  }else{
   h+='<h3>'+(to?'Correspondance avec '+name(to):'Le Salon')+'</h3><p>'+(to?'Missive privée': 'Visible des membres actuels et futurs')+' · 50 derniers messages</p><label for="letter22">Votre message</label><textarea id="letter22" maxlength="600" rows="3" placeholder="Ce soir, au bal…"></textarea>'+main('circle:send',to?'Sceller la missive':'Publier au Salon');
   h+=messages.filter(x=>!blocks[x.author]).map(x=>'<article class="note ink"><small>'+(x.author===id?'Vous':name(x.author))+' · '+new Date(ms(x.at)).toLocaleString(window.SilkLanguage?.locale()||'fr-BE')+'</small><p translate="no">'+esc(x.text)+'</p>'+(x.author!==id?btn('circle:report:'+x.id,'Signaler','link')+btn('circle:mute:'+esc(x.author),'Bloquer cet auteur','link'):'')+'</article>').join('')||'<p>Le papier attend vos premiers mots.</p>'
  }
  return '<section class="inner narrow circle22">'+h+small('circle:refresh','Actualiser')+back('soc:enter','Retour à la Cour')+'</section>'
 }
 async function open(tab='salon',to=''){
  stop();const token=serial,p=data.p,id=p.member;
  modal.close();data.page='circle';render();
  const s=local?null:await window.SilkSession();
  if(s&&s.uid!==id)throw Error('session');
  const [rows,seats,blocks,offers]=await Promise.all([s?list(s,'court17'):JSON.parse(localStorage.getItem('ss17-world')).members,list(s,'seats22'),list(s,'blocks22/'+id+'/people'),list(s,'offers22/'+id+'/from',100)]);
  if(serial!==token||p!==data.p||!rows[id])return;
  const room=seats[id]?.room;
  if(!room){tab='manage';to=''}
  if(to&&(seats[to]?.room!==room||blocks[to]))throw Error('private');
  const thread=path(room,id,to),v={id,p,s,rows,seats,blocks,offers,tab,to,thread,messages:[]};
  const lost=()=>{if(token===serial){stop();render();toast('Accès modifié. Rouvrez votre cercle.')}};
  if(tab==='salon'){
   if(!s){
    const w=read();if(to&&w['blocks22/'+to+'/people/'+id])throw Error('blocked');
    v.messages=Object.entries(await list(null,thread)).map(([id,x])=>({...x,id})).sort((a,b)=>b.at-a.at).slice(0,50);
   }else{
    const query=s.db.collection(thread).orderBy('at','desc').limit(50);
    const apply=snap=>{
     if(token!==serial||snap.metadata.hasPendingWrites||snap.metadata.fromCache)return;
     v.messages=snap.docs.map(d=>({...d.data(),id:d.id}));
     if(view===v){
      const input=document.querySelector('#letter22'),draft=input?.value,focused=document.activeElement===input;
      render(true);const box=document.querySelector('#letter22');if(box&&draft)box.value=draft;if(box&&focused)box.focus()
     }
    };
    apply(await query.get({source:'server'}));
    if(token!==serial)return;
    stops.push(query.onSnapshot({includeMetadataChanges:true},apply,lost))
   }
  }
  if(token!==serial)return;
  view=v;render();
 }
 async function handle(k,u){
  if(k==='open'||!view||view.p!==data.p)return open();
  const {p,id,s,tab,to,seats,offers,thread,messages}=view,seat=seats[id],room=seat?.room;
  if(['salon','members','manage'].includes(k))return open(k);
  if(k==='refresh')return open(tab,to);
  if(k==='dm')return open('salon',u);
  const localData=s?null:read(),batch=s?.db.batch();
  function write(path,val){
   if(s)val?batch.set(s.db.doc(path),val):batch.delete(s.db.doc(path));
   else if(val)localData[path]=val;else delete localData[path]
  }
  const now=()=>s?s.ts():Math.max(Date.now(),...Object.values(view.seats).map(x=>ms(x.at)+1));
  const member='seats22/'+id,offer='offers22/'+id+'/from/'+u,block='blocks22/'+id+'/people/'+u;
  const blocked=v=>!s&&(localData['blocks22/'+v+'/people/'+id]||localData['blocks22/'+id+'/people/'+v]);
  const check=(title,t,a,label)=>pop(title,'<p>'+t+'</p>'+main('circle:'+a+(u?':'+u:''),label)+back('close','Annuler'));
  let message='Enregistré',change=false;
  if(!s&&localData[member]?.room!==room)return open();
  switch(k){
   case 'leave':return check('Rompre mon serment','Vous perdrez immédiatement l’accès au Salon et aux missives. Vos protégés restent sur place.','quit','Quitter maintenant');
   case 'accept':return check('Changer d’allégeance','Votre protecteur sera le nº '+esc(u.slice(-5))+'. Seul votre personnage rejoint ce cercle. Vos accès précédents seront fermés.','join','Prêter serment');
   case 'quit':write(member,{...seat,room:'',patron:''});change=true;message='Vous êtes libre de tout serment.';break;
   case 'found':case 'join':{
    if(seat?.joins>1&&ms(seat.at)+month>Date.now())return toast('Le délai de 30 jours est encore en cours.');
    const cid=k==='found'?random():offers[u].room;
    if(k==='found')write('rooms22/'+cid,{founder:id});
    else{
     if(!s&&(blocked(u)||localData['seats22/'+u]?.room!==cid||localData[offer]?.room!==cid||cid===room))return toast('Offre expirée.');
     write(offer,null)
    }
    write(member,{room:cid,patron:k==='found'?'':u,joins:(seat?.joins||0)+1,at:now()});change=true;message='Bienvenue dans votre cercle.';break
   }
   case 'decline':write(offer,null);break;
   case 'offer':
    if(!room||blocked(u)||(!s&&localData['offers22/'+u+'/from/'+id]))return toast('Invitation indisponible ou déjà envoyée.');
    write('offers22/'+u+'/from/'+id,{room});message='Invitation envoyée.';break;
   case 'allow':write(block,null);break;
   case 'mute':if(u===id||!messages.some(x=>x.author===u))return;
    return check('Bloquer ce membre','Ses messages seront masqués dans le Salon. Les échanges privés et les invitations entre vous seront bloqués.','block','Confirmer le blocage');
   case 'block':if(!u||id===u)return;write(block,{blocked:true});write(offer,null);message='Missives bloquées et messages du Salon masqués.';break;
   case 'report':return check('Signaler ce message',local?'Exercice local sans envoi à la régie.':'La référence du message sera transmise à l’équipe de modération.','flag','Confirmer');
   case 'flag':if(!messages.some(x=>x.id===u&&x.author!==id))return;write('reports22/'+random(),{by:id,path:thread+'/'+u,at:now()});message=local?'Signalement simulé.':'Signalement enregistré.';break;
   case 'send':{
    const text=document.querySelector('#letter22').value.trim();
    if(!text||text.length>600)return toast('Écrivez de 1 à 600 caractères.');
    if(tab!=='salon'||!room||(!s&&to&&(blocked(to)||localData['seats22/'+to]?.room!==room)))return open('members');
    write(thread+'/'+random(),{author:id,text,at:now()});message='Message envoyé.';break
   }
   default:return
  }
  if(s)await batch.commit();else localStorage.setItem(key,JSON.stringify(localData));
  if(p!==data.p||data.page!=='circle')return;
  if(change)await window.Society.sync();
  if(p!==data.p||data.page!=='circle')return;
  await open(change?'manage':k==='block'?'members':tab,change||k==='block'?'':to);toast(message)
 }
 async function act(k,u){
  if(working)return;
  working=true;
  try{await handle(k,u)}catch(e){modal.close();if(k!=='offer'){stop();render()}toast(k==='offer'?'Invitation déjà envoyée ou indisponible.':'Accès indisponible. Vérifiez votre cercle et la connexion.')}finally{working=false}
 }
 window.addEventListener('storage',e=>{if(local&&e.key===key&&view&&data.page==='circle')act('refresh')});
 return {act,draw,stop,links,roster:s=>list(s,'seats22')}
})();
