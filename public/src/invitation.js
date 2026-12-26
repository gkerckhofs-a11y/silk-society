// The title is part of the immutable portrait. Preferences belong only to private progress.
const isLord=p=>p?.[8]===1
const titleOf=p=>isLord(p)?'Lord':'Lady'
const hearts=['Les Ladies','Les Lords','Les deux']
let attraction=2
function chooseTitle(demo=false){
 gate.innerHTML=`<section class="invite entrance"><div class="eyebrow">SILK SOCIETY &nbsp; ✦ &nbsp; ${demo?'ESSAI LIBRE':'01 / 05'}</div>
 <h1>Votre entrée<br>dans le monde</h1><p>Le bal commence à minuit. Sous quel titre souhaitez-vous paraître ?</p>
 <div class="portraits">${['Lady','Lord'].map((l,i)=>`<button onclick="selectTitle(${i},${demo})"><img src="${i?'lord-face0':'model0'}.webp" alt="">${l}</button>`).join('')}</div>
 <small>${demo?'Essayage sans sauvegarde. Votre personnage reste intact.':'Un personnage par compte. Vous pourrez revoir votre choix avant de signer le registre.'}</small>
 ${demo?'':'<button class="sub" onclick="logout()">Se déconnecter</button>'}</section>`
}
function selectTitle(i,demo){
 if(i!==Number(isLord(initials.personal))){
   initials.name=i?'Julian':'Victoria'
   initials.personal=i?[0,2,0,0,0,0,0,0,1]:[0,2,0,0,0,0,0,0]
   featureIndex=0
   Object.assign(studioState,{past:[],saved:null,compare:false,camera:0,dress:0})
 }
 if(demo)return openStudio(true)
 chooseLove()
}
function loveOptions(action,current){
 return '<p>Qui attire votre personnage ?</p>'+hearts.map((l,i)=>`<button class="heartChoice" aria-pressed="${current===i}" onclick="${action}(${i})"><span aria-hidden="true">${['☽','☀','✦'][i]}</span>${l}</button>`).join('')+'<p>Ce choix privé personnalise les lectures et les suggestions de rencontres. Modifiable gratuitement dans Mon compte. Aucune inscription automatique à un salon.</p>'
}
function chooseLove(){
 invitation('<div class="eyebrow">SILK SOCIETY · 02 / 05</div><h1>Les élans du cœur</h1>'+loveOptions('setLove',-1)+'<button class="sub" onclick="chooseTitle()">‹ Changer de titre</button>')
}
function setLove(i){attraction=i;atelier(0)}
function preferences(){
 box('Mon compte','Préférences du personnage',loveOptions('changeLove',save.love??2)+btn('Revenir','account()'))
}
function changeLove(i){
 save.love=i;persist();dlg.close();mode=cat=0
 if(page===0&&!main.classList.contains('nightPage'))go(0)
 if(page===2)go(2)
}
