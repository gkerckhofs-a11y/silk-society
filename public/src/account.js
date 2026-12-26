const gameFiles = ['src/storage.js', 'src/society.js', 'rpg.js', 'hair.js', 'portrait.js', 'dressing.js', 'tarot.js', 'stories/blackwood.js', 'src/engine.js', 'src/story-core.js', 'src/books.js', 'src/salon.js', 'src/reader.js']
const gate=document.getElementById('gate')
const syncButton=document.getElementById('status')
const localTest=['localhost','127.0.0.1'].includes(location.hostname)
let authService, database, playerDoc, activeUID, revision=0, pending=null, saving=false, blocked=false
const initials={name:'Victoria',personal:[0,2,0,0,0],base:[2,2,2,2]}
const blankProgress=()=>({fav:[],owned:[],sent:[],look:'Broche de saphir'})
function invitation(content){
 gate.innerHTML='<section class="invite"><div class="tag">Silk Society · '+(localTest?'Test local':'Invitation privée')+'</div>'+content+'</section>'
}
function message(text){document.getElementById('notice').textContent=text}
function signForm(mode='login'){
 const register=mode==='signup',reset=mode==='reset'
 invitation(`<h1>${register?'Rejoindre la Société':reset?'Mot de passe oublié':'Silk Society'}</h1>
 <p>${register?'Votre invitation ouvre les portes de Blackwood.':reset?'Recevez un lien de réinitialisation par e-mail.':'Retrouvez votre personnage et vos aventures.'}</p>
 <form id="access"><label>Adresse e-mail<input required type="email" name="email" autocomplete="email"></label>
 ${reset?'':'<label>Mot de passe<input required type="password" name="password" autocomplete="'+(register?'new-password':'current-password')+'" '+(register?'minlength="8" placeholder="8 caractères minimum"':'')+'></label>'}
 <p id="notice" role="status"></p><button class="cta">${reset?'Recevoir le lien':register?'Créer mon compte':'Se connecter'}</button></form>
 <button class="sub" onclick="signForm('${mode==='login'?'signup':'login'}')">${mode==='login'?'Créer mon compte':'Retour à la connexion'}</button>
 ${mode==='login'?'<button class="sub" onclick="signForm(\'reset\')">Mot de passe oublié ?</button>':''}
 <small>${localTest?'Émulateurs locaux · Utilisez une adresse fictive.':'Version de test · Connexion traitée aux États-Unis par Firebase Authentication. Personnage et partie enregistrés en Belgique.'}</small>`)
 document.querySelector('#access').onsubmit=async e=>{
   e.preventDefault()
   const form=e.target, button=form.querySelector('button')
   const email=form.email.value.trim()
   button.disabled=true
   try{
     if(reset){
       await authService.sendPasswordResetEmail(email)
       message('Si cette adresse est inscrite, un lien vous sera envoyé.')
     }else{
       await authService[register?'createUserWithEmailAndPassword':'signInWithEmailAndPassword'](email,form.password.value)
     }
   }catch(error){
     if(form.isConnected)message(error.code==='auth/network-request-failed'?'Connexion indisponible. Réessayez.':register?'Inscription impossible. Vérifiez vos informations ou essayez de vous connecter.':'Vérifiez votre adresse et votre mot de passe, puis réessayez.')
   }finally{button.disabled=false}
 }
}
function statusText(text){syncButton.textContent=text+' · Mon compte'}
function queueProgress(profile){
 const {personal,base,name,...progress}=profile
 pending=JSON.stringify(progress)
 statusText('Enregistrement…')
 flushProgress()
}
async function flushProgress(){
 if(!pending||saving||blocked)return
 saving=true
 const snapshot=pending
 try{
   await playerDoc.update({progress:snapshot,revision:revision+1,updatedAt:firebase.firestore.FieldValue.serverTimestamp()})
   revision++
   if(pending===snapshot)pending=null
   statusText(pending?'Enregistrement…':'Enregistré')
 }catch(error){
   blocked=true
   if(error.code==='permission-denied'){
     document.querySelector('dialog').close()
     invitation('<h2>Partie à recharger</h2><p>Une autre session a progressé ou l’écriture a été refusée. Vos derniers changements ne sont pas enregistrés.</p><button class="cta" onclick="location.reload()">Reprendre la version en ligne</button>')
     document.body.classList.add('locked')
   }else statusText('Échec · Réessayer')
 }finally{saving=false}
 if(pending&&!blocked)flushProgress()
}
function account(){
 if(blocked){blocked=false;flushProgress()}
 box('Silk Society','Lady '+save.name,'<p id="mail"></p><p>'+(pending?'Enregistrement en attente. Revenez ici une fois la synchronisation terminée.':'Votre partie est enregistrée en ligne.')+'</p>'+btn('Reprendre','dlg.close()','cta')+(pending?'':btn('Se déconnecter','logout()','sub')))
 document.getElementById('mail').textContent=authService.currentUser.email
}
async function logout(){
 if(pending||saving)return
 await authService.signOut()
 location.reload()
}
addEventListener('beforeunload',event=>{
 if(pending&&!blocked){event.preventDefault();event.returnValue=true}
})
addEventListener('offline',()=>statusText('Hors ligne'))
addEventListener('online',()=>{if(pending){statusText('Enregistrement…');flushProgress()}else statusText('En ligne')})
async function loadGame(record){
 revision=record?.revision||0
 const progress=record?JSON.parse(record.progress):blankProgress()
 if(!progress || /[<>]/.test(JSON.stringify({...progress,sent:[]})))throw Error('Sauvegarde invalide')
 window.silkCloud={profile:{...progress,...(record?.identity||initials)},ready:!!record,queue:queueProgress}
 for(const path of gameFiles){
   await new Promise((ok,fail)=>{
     const script=document.createElement('script')
     script.onload=ok;script.onerror=fail;script.src=path
     document.body.append(script)
   })
 }
 if(!record)return atelier()
 gate.replaceChildren()
 document.body.classList.remove('locked')
 statusText(pending?'Enregistrement…':'Enregistré')
}
async function connectPlayer(user){
 if(activeUID && user?.uid!==activeUID){location.reload();return}
 if(!user)return signForm()
 if(activeUID)return
 activeUID=user.uid
 invitation('<h2>Ouverture du registre…</h2>')
 playerDoc=database.collection('players').doc(user.uid)
 try{
   const doc=await playerDoc.get({source:'server'})
   await loadGame(doc.data())
 }catch(e){
   console.error(e.stack||e.code)
   invitation('<h2>Registre indisponible</h2><p>La partie n’a pas pu être chargée. Aucune donnée n’a été remplacée.</p><button class="cta" onclick="location.reload()">Réessayer</button><button class="sub" onclick="logout()">Se déconnecter</button>')
 }
}
async function startCloud(){
 const config=localTest?{projectId:'demo-silk-society',apiKey:'local-test',appId:'1:123:web:demo'}:await (await fetch('/__/firebase/init.json')).json()
 firebase.initializeApp(config)
 authService=firebase.auth()
 database=firebase.firestore()
 if(localTest){
   authService.useEmulator('http://127.0.0.1:9099',{disableWarnings:true})
   database.useEmulator('127.0.0.1',8787)
 }
 authService.onAuthStateChanged(connectPlayer)
}
let featureIndex=0, stepIndex=0
function atelier(step=stepIndex){
 stepIndex=step
 const {base,personal,name}=initials
 const points=8-base.reduce((a,b)=>a+b,0)
 let editor
 if(step===0){
   editor=`<label>Prénom de votre personnage<input id="first" maxlength="24" autocomplete="off"></label>
   <div class="picks">${[0,1,2,4,3].map(i=>btn(features[i],'featureIndex='+i+';atelier()',featureIndex===i?'focus':'')).join('')}</div>
   <div class="picks">${styles[featureIndex].map((s,i)=>btn(s,'initials.personal[featureIndex]='+i+';atelier()',personal[featureIndex]===i?'focus':'')).join('')}</div>
   <button class="cta" onclick="nextStep()">Choisir mes talents ›</button>`
 }else if(step===1){
   editor='<p>'+points+' / 8 points à distribuer · 4 maximum par talent</p>'+traits.map((t,i)=>`<div class="talent"><div>${t}<small>${talents[i]}</small></div><button aria-label="Diminuer ${t}" onclick="initials.base[${i}]--;atelier()" ${base[i]?'':'disabled'}>−</button>${base[i]}<button aria-label="Augmenter ${t}" onclick="initials.base[${i}]++;atelier()" ${!points||base[i]===4?'disabled':''}>+</button></div>`).join('')+'<button class="cta" onclick="atelier(2)" '+(points?'disabled':'')+'>Vérifier ma fiche ›</button>'
 }else{
   editor='<p>'+personal.map((v,i)=>styles[i][v]).join(' · ')+'</p><p>'+base.map((v,i)=>traits[i]+' '+v).join(' · ')+'</p><p>Un seul personnage par compte. Le prénom, le portrait et les points de départ seront définitifs. Vos tenues et vos aventures feront évoluer vos talents.</p><button class="cta" onclick="seal(this)">Créer définitivement Lady '+name+'</button>'
 }
 gate.innerHTML=`<div class="atelier"><div class="bust"><div class="figure"><canvas aria-label="Aperçu du portrait"></canvas></div></div><div class="edit"><div class="tag">Silk Society · 0${step+1} / 03</div><h1>${['Votre portrait','Personnalité','Lady '+name][step]}</h1>${editor}<div role="alert" id="notice"></div><button class="sub" onclick="${step?'atelier('+(step-1)+')':'logout()'}">${step?'‹ Retour':'Se déconnecter'}</button></div></div>`
 if(step===0){
  const field=document.querySelector('#first')
  field.value=name
  field.oninput=()=>initials.name=field.value
 }
 renderLook(gate.querySelector('canvas'),[0,0,0,0],[...personal])
}
function nextStep(){
 initials.name=initials.name.trim().normalize('NFC')
 if(!/^[A-Za-zÀ-ÖØ-öø-ÿŒœ][A-Za-zÀ-ÖØ-öø-ÿŒœ ’'-]{1,23}$/.test(initials.name))return message('Prénom de 2 à 24 lettres, espaces, traits d’union ou apostrophes.')
 atelier(1)
}
async function seal(button){
 button.disabled=true
 gate.inert=true
 message('Inscription au registre…')
 try{
   await playerDoc.set({identity:initials,revision:1,progress:JSON.stringify(blankProgress()),updatedAt:firebase.firestore.FieldValue.serverTimestamp()})
   location.reload()
 }catch(e){
   gate.inert=false
   button.disabled=false
   message('Création refusée. Rechargez la page pour vérifier votre compte.')
 }
}
startCloud().catch(()=>invitation('<h2>Service indisponible</h2><button class="cta" onclick="location.reload()">Réessayer</button>'))
