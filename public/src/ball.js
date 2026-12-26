const practice=document.body?.classList.contains('practice')
const availableDance=i=>save.love==null||save.love===2||save.love===Number(i>1)
const guestArt=i=>'<img alt="" src="guest'+i+'.webp">'
function ballLink(){
 const active=save.dance&&!dance.done(save.dance)
 return '<button class="ballLink" onclick="showBall()"><small>Saison I · Bath</small><strong>Le Bal des orchidées</strong><span>'+(active?'Reprendre avec '+dance.guests[save.dance.id][0]:'Jouer le bal · '+dance.stats(save).hearts+' / 4 cœurs')+' ›</span></button>'
}
function ballPage(content){
 if(!practice){window.stopSalon();dlg.close();page=2}
 main.className='ballPage'
 main.innerHTML='<div class="ballNav">'+(practice?'<a href="./">‹ Silk Society</a><small>Essai sans sauvegarde</small>':btn('‹ Bibliothèque','go(0)')+btn('Mon carnet','journal()'))+'</div>'+content
 scrollTo(0,0)
}
function showBall(){
 const b=save.dance
 const active=b&&!dance.done(b)
 const choices=dance.guests.map(([name,job,skill],i)=>{
  if(!availableDance(i))return ''
  const seal=save.seals?.includes(i)
  return '<button class="suitor" onclick="inviteDance('+i+')">'+guestArt(i)+'<span><small>'+job+'</small><b>'+name+'</b><em>'+(b?.id===i&&active?'Reprendre ›':seal?'♥ Rejouer':traits[skill]+' ›')+'</em></span></button>'
 }).join('')
 ballPage('<div class="ballCover"><small>Bath · Saison I</small><h1>Le Bal des<br>orchidées</h1></div><div class="ballIntro"><h2>À qui offrir la dernière danse ?</h2><p>Devinez trois gestes dans le bon ordre en quatre essais. Chaque premier cœur gagné rapporte 60 perles et 15 points de réputation.</p></div>'+
 (active?btn('Reprendre · '+dance.guests[b.id][0],'playBall()','cta'):'')+
 '<div class="suitors">'+choices+'</div><p class="ballNote">Personnages de fiction · '+(practice?'Gains fictifs pour cet essai.':'Sélection selon vos préférences. Les cœurs déjà gagnés restent dans votre carnet.')+'</p>')
}
function inviteDance(i){
 const b=save.dance
 if(b&&!dance.done(b)){
  if(i===b.id)return playBall()
  return ballPage('<div class="ballCard"><h2>Changer de partenaire ?</h2><p>Votre partie avec '+dance.guests[b.id][0]+' est en cours. Une autre invitation effacera uniquement cet essai.</p>'+btn('Inviter '+dance.guests[i][0],'beginDance('+i+')','cta')+btn('Conserver la partie','showBall()')+'</div>')
 }
 beginDance(i)
}
function beginDance(i){save.dance=dance.start(i);persist();playBall()}
function dancePick(i){
 const b=save.dance
 if(dance.done(b))return
 if(i===-1)b.pick.pop()
 else if(b.pick.length<3&&!b.pick.includes(i))b.pick.push(i)
 drawDance()
}
function tryDance(){
 const b=save.dance
 if(dance.submit(save,b)){persist();playBall()}
}
function clueDance(){
 const b=save.dance
 if(total(dance.guests[b.id][2])>=3&&!dance.done(b)){
  b.hint=true;persist();drawDance()
 }
}
function playBall(){
 const b=save.dance
 const [name,job,,,line]=dance.guests[b.id]
 ballPage('<div class="ballCard"><div class="partner">'+guestArt(b.id)+'<div><small>'+job+'</small><h2>'+name+'</h2></div></div><p class="whisper">'+line+'</p><div id="danceTurns" aria-live="polite"></div></div>'+btn('‹ Liste des invités','showBall()','sub'))
 drawDance()
}
function drawDance(){
 const b=save.dance,[name,,skill,signature,,ending]=dance.guests[b.id],n=b.turns.length
 const finished=dance.done(b),win=dance.won(b)
 const notes=b.turns.map((row,j)=>{
  const marks=dance.score(b.code,row)
  return '<div class="guess">'+row.map((v,k)=>'<span class="'+marks[k]+'">'+dance.actions[v]+'<small>'+({hit:'✓ Bien placé',move:'↔ Déplacer',miss:'× Écarter'})[marks[k]]+'</small></span>').join('')+'</div>'
 }).join('')
 const host=document.getElementById('danceTurns')
 if(finished){
  host.innerHTML='<h2>'+(win?'♥ La dernière danse':'Minuit a sonné')+'</h2><p>'+(win?ending:'Les lanternes s’éteignent une à une. Sur le carton de danse, trois mots apparaissent à l’encre dorée.')+'</p><strong>'+b.code.map(i=>dance.actions[i]).join(' · ')+'</strong><p>'+(win?(b.fresh?'Premier cœur · +60 perles · +15 de réputation':'Cœur déjà gagné · Aucun gain supplémentaire'):'Une autre soirée vous attend. Aucun point perdu.')+'</p>'+btn('Choisir une autre danse','showBall()','cta')+btn('Rejouer avec '+name,'beginDance('+b.id+')','pill')+'<details><summary>Mes essais</summary>'+notes+'</details>'
  return
 }
 const fixed=b.code.indexOf(signature)
 const hint=b.hint||n>=2?'Placez « '+dance.actions[signature]+' » en position '+(fixed+1)+'.':total(skill)>=3?btn('Indice · '+traits[skill]+' '+total(skill),'clueDance()','pill'):'Indice après deux essais ou avec '+traits[skill]+' 3.'
 const last=n?dance.score(b.code,b.turns.at(-1)):[]
 const response=last.filter(t=>t==='hit').length
 host.innerHTML='<div class="ballLine"><small>Essai '+(n+1)+' / 4</small><span>'+hint+'</span></div>'+
 (n?'<p class="reaction">'+['« Changeons de rythme, voulez-vous ? »','« Gardez ce geste-là. »','« Encore un pas et je suis à vous. »'][response]+'</p>'+notes:'')+
 '<p>Choisissez trois gestes différents dans l’ordre. La phrase de votre partenaire contient un indice.</p><div class="moves">'+dance.actions.map((a,i)=>{
 const k=b.pick.indexOf(i)
 return '<button onclick="dancePick('+i+')" '+(k>=0||b.pick.length===3?'disabled':'')+' class="'+(k>=0?'picked':'')+'"><b>'+(k>=0?(k+1)+' · ':'')+a+'</b><span>'+dance.verbs[i]+'</span></button>'
 }).join('')+'<button onclick="dancePick(-1)" '+(!b.pick.length?'disabled':'')+'>↶ Annuler</button></div><button class="cta" onclick="tryDance()" '+(b.pick.length!==3?'disabled':'')+'>'+(b.pick.length===3?'Tenter · '+b.pick.map(i=>dance.actions[i]).join(' › '):'Composer la séquence · '+b.pick.length+' / 3')+'</button>'
}
