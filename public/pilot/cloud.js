'use strict';
// Un coffre par identifiant Firebase. Les secrets saisis ne font jamais partie du profil local.
window.Vault=(()=>{
 let app,opening,busy=false,restoring=false,current,after=null,screen='',ack=null;
 let auto=null, timer, writing=null, syncNote='';
 function pause(note=''){
  clearTimeout(timer);auto=null;syncNote=note
 }
 function indicator(){
  return (auto||syncNote)?'<p class="sync40" role="status">'+esc(syncNote||'Sauvegarde automatique active')+'</p>':''
 }
 function live(a){
  return a===auto&&a.profile===data.p&&a.slot===slot&&app?.auth().currentUser?.uid===a.uid
 }
 function changed(){
  const a=auto;if(!a)return;
  if(!live(a))return pause();
  clearTimeout(timer);syncNote='Sauvegarde en attente…';
  timer=setTimeout(()=>flush(),1200)
 }
 async function flush(){
  const a=auto;if(!a||!live(a)||writing)return;
  clearTimeout(timer);
  if(busy){changed();return}
  writing=(async()=>{
   try{
    if(!sameCopy(current,a.base))throw Error('conflict');
    const receipt=receiptOf(a.base);if(!receipt)throw Error('consent');
    const payload=pack(receipt);
    if(payload!==a.base.payload){
     const result=await store(payload,a.base.rev,a.base,()=>live(a));
     if(!live(a))return;
     current=a.base=result
    }
    if(!live(a))return;
    if(pack(receipt)!==payload)changed();
    else syncNote='Sauvegarde automatique à jour.'
   }catch(e){
    if(!live(a))return;
    pause(e.message==='conflict'?'Copie modifiée sur un autre appareil. Ouvrez le coffre pour comparer les versions.':'Sauvegarde automatique suspendue. La partie reste sur cet appareil. Vérifiez le coffre.');
    toast(syncNote)
   }
  })();
  try{await writing}finally{writing=null}
 }
 function autoOption(){
  return box('auto40','Sauvegarder automatiquement ce personnage pendant cette session. La synchronisation s’arrête à la déconnexion, au changement de profil ou au rechargement.')
 }
 function bind(copy,enable){
  pause();current=copy;
  if(enable){
   auto={profile:data.p,slot,uid:app.auth().currentUser.uid,base:copy};
   syncNote='Sauvegarde automatique activée pour cette session.'
  }
 }
 function conflict(){
  pause('Synchronisation suspendue. Les deux versions sont conservées.');
  show('conflict','Copie modifiée','<p>Le coffre a changé sur un autre appareil. Votre partie locale est conservée. Rouvrez le coffre pour consulter la dernière copie et la restaurer dans une place libre ou choisir de la remplacer.</p>'+button('open','Rouvrir mon coffre')+back('vault:later','Garder ma partie locale'))
 }
 function download(user,copy){
  const file={game:'Silk Society',schema:1,exportedAt:new Date().toISOString(),email:user.email,
    revision:copy.rev,updatedAt:copy.updated.toDate().toISOString(),save:JSON.parse(copy.payload)};
  const url=URL.createObjectURL(new Blob([JSON.stringify(file,null,2)],{type:'application/json'}));
  const link=document.createElement('a');link.href=url;link.download='Silk-Society-coffre.json';
  document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
 }
 window.addEventListener('storage',e=>{
  if(auto&&(!e.key||e.key===storeKey+'.'+slot))pause('Un autre onglet a modifié ce profil. Vérifiez la partie avant de sauvegarder.')
 });
 const el=id=>document.querySelector('#'+id);
 const button=(k,label)=>small('vault:'+k,label);
 const submit=(k,label)=>btn('vault:'+k,label,'primary',false,'data-submit38');
 const finishLabel=()=>after?'Poursuivre la partie':'Retour au jeu';
 const leave=()=>back('vault:later',after?'Continuer sans compte':'Retour au jeu');
 const mode=()=>window.localCourt?'private':'firebase';
 async function connect(){
  if(!opening)opening=(async()=>{
   const cfg=await window.silkSdk38();
   app=firebase.apps.find(a=>a.name==='vault21')||firebase.initializeApp(cfg,'vault21');
   if(app.options?.projectId&&app.options.projectId!==cfg.projectId)throw Error('Coffre d’un autre environnement.');
   if(window.SilkEnvironment?.emulator&&!app.silkLocal38){
    app.auth().useEmulator('http://127.0.0.1:9099',{disableWarnings:true});
    app.firestore().useEmulator('127.0.0.1',8787);app.silkLocal38=true
   }
   app.auth().languageCode=window.SilkLanguage?.current()||'fr';
   await app.auth().setPersistence(firebase.auth.Auth.Persistence.NONE);
   await new Promise((ok,no)=>{const off=app.auth().onAuthStateChanged(()=>{off();ok()},no)});
  })().catch(e=>{opening=null;throw e});
  await opening;return app
 }
 function show(key,title,html){
  screen=key;ack=null;
  pop(title,'<div class="vault38" data-view38="'+key+'">'+html+'</div>')
 }
 function error(text){
  const n=el('status38');
  if(n){n.textContent=text;n.scrollIntoView?.({block:'nearest'})}
  else toast(text)
 }
 const status='<p id="status38" role="status" aria-live="polite"></p>';
 function lock(){
  if(restoring)return;
  pause();
  current=undefined;
  if(!app?.auth().currentUser)return;
  busy=true;
  return app.auth().signOut().catch(()=>{location.reload()}).finally(()=>{busy=false})
 }
 function mask(){
  for(const name of ['pass21','passConfirm38']){const f=el(name);if(f)f.type='password'}
  const b=el('view38');if(b){b.textContent='Afficher';b.setAttribute('aria-pressed','false')}
 }
 function wipe(){
  mask();for(const name of ['pass21','passConfirm38','mail21']){const f=el(name);if(f)f.value=''}
 }
 function dismiss(){
  if(!screen)return false;
  if(busy){error('Opération en cours…');return true}
  const next=after;after=null;screen='';ack=null;wipe();modal.close();next?.();return true
 }
 function offer(next){
  after=next;
  const local=unavailable?'Le stockage local est indisponible. Fermer cette page peut effacer votre partie.':'Votre partie est enregistrée dans ce navigateur. Le coffre reste accessible dans les préférences.';
  const signed=!!app?.auth().currentUser;
  show('offer','Le registre est signé',
   '<div class="seal38">'+ico('key')+'<span translate="no">'+esc(data.p.name)+'</span></div><p>'+local+'</p><p>Pour retrouver votre personnage sur un autre appareil, déposez une copie dans votre coffre privé.</p>'+
   main(signed?'vault:open':'vault:register','Sauvegarder mon personnage')+
   (signed?'':button('open','J’ai déjà un compte'))+back('vault:later',signed?'Continuer sur cet appareil':'Continuer sans compte'))
 }
 function fieldMail(email=''){
  return '<label for="mail21">Adresse e-mail</label><input id="mail21" type="email" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false" maxlength="254" value="'+esc(email)+'" required>'
 }
 function password(create=false){
  return '<label for="pass21">Mot de passe'+(create?' · 10 caractères minimum':'')+'</label><div class="pass38"><input type="password" id="pass21" autocomplete="'+(create?'new-password':'current-password')+'" required>'+
   btn('vault:reveal','Afficher','eye38',false,'id="view38" aria-controls="pass21'+(create?' passConfirm38':'')+'" aria-pressed="false"')+'</div>'+
   (create?'<label for="passConfirm38">Confirmez le mot de passe</label><input type="password" id="passConfirm38" autocomplete="new-password" required>':'')
 }
 function legal(confirm=false){
  const lang=window.SilkLanguage?.current()||'fr';
  return '<details class="notice38" id="policy38"><summary id="summary38">'+(confirm?'Lire et confirmer les mentions légales et la politique de confidentialité':'Mentions légales et confidentialité')+'</summary>'+
   '<div class="law38"><div class="language38">'+back('vault:fr','Français')+back('vault:en','English')+'</div><div id="copy38" lang="'+lang+'">'+window.SilkNotices.html(lang,mode())+'</div>'+
   (confirm?btn('vault:read',lang==='en'?'I have read the legal and privacy notice':'J’ai lu les mentions légales et la politique de confidentialité','secondary',false,'id="read38"'):'')+'</div></details>'
 }
 const box=(key,text)=>'<label class="check38"><input type="checkbox" id="'+key+'"><span>'+text+'</span></label>';
 function agreements(){
  return legal(true)+'<div class="accepted38" id="ack38" aria-live="polite"></div>'+
   box('adult38','Je confirme avoir au moins 18 ans.')+
   box('agree38','Je consens explicitement à la sauvegarde en ligne de mon personnage et de mes choix de jeu, y compris les scènes intimes. Je peux retirer cet accord et effacer ma copie à tout moment.')
 }
 function checkReceipt(){
  if(!ack||ack.version!==window.SilkNotices.version){
   error('Ouvrez les mentions et confirmez leur lecture au bas du texte.');
   if(el('policy38'))el('policy38').open=true;el('summary38')?.focus?.();return null
  }
  if(!el('adult38')?.checked){error('Vous devez confirmer votre majorité.');el('adult38')?.focus?.();return null}
  if(!el('agree38')?.checked){error('Confirmez votre accord pour la copie en ligne ou continuez sur cet appareil.');el('agree38')?.focus?.();return null}
  return {...ack,adult:true,save:true,at:new Date().toISOString()}
 }
 function login(email='',message=''){
  show('login','Mon coffre privé','<p>Connectez-vous pour retrouver votre personnage. La connexion prend fin au rechargement de la page.</p>'+
   fieldMail(email)+password()+status+submit('login','Se connecter')+back('vault:forgot','Mot de passe oublié ?')+
   (data.p?button('register','Créer un compte'):'<p>Pour vous inscrire, créez un personnage puis signez le registre.</p>')+legal()+leave());
  if(message)error(message)
 }
 function register(email=''){
  if(!data.p)return login(email);
  show('register','Créer mon compte','<p>Le coffre enregistrera <b translate="no">'+esc(data.p.name)+'</b> dès l’inscription. Vous pourrez gérer les sauvegardes dans « Mon compte et mes sauvegardes ».</p>'+
    fieldMail(email)+password(true)+agreements()+autoOption()+status+submit('create','Créer mon compte et sauvegarder')+button('open','J’ai déjà un compte')+leave())
 }
 function forgot(email){
  show('forgot','Mot de passe oublié','<p>Indiquez l’adresse de votre compte pour recevoir un lien qui vous permettra de choisir un nouveau mot de passe.</p>'+
   fieldMail(email)+status+submit('reset','Envoyer le lien')+back('vault:open','Retour à la connexion')+legal())
 }
 function snapshot(d,receipt){
  const p=JSON.parse(JSON.stringify(d.p));
  if(p.name.includes('<')){
   const old=p.name;p.name=old.replaceAll('<','‹');
   // Appliquer la même règle au prénom recopié dans le souvenir de Djali.
   for(const e of [p.runs.S?.end,p.archive.S?.[5]])if(e?.nameTiles===old){
    e.nameTiles=p.name;e.epilogue=e.epilogue.replace('\n\n'+old+'\n\n',()=>'\n\n'+p.name+'\n\n');
   }
  }
  for(const r of Object.values(p.runs))delete r.report;
  delete p.member;delete p.polls;p.influence=0;
  return JSON.stringify({p,...(receipt?{receipt}:{}),story:d.story,quiet:d.quiet,large:d.large,cut:d.cut,titleStyle:d.titleStyle})
 }
 function decode(raw){
  const v=JSON.parse(raw,(key,x)=>{
   if(['__proto__','prototype','constructor'].includes(key))throw Error('format');
   return x
  }),p=v.p;
  if(!p||typeof p.runs!=='object'||Array.isArray(p.runs)||!p.archive||!p.base||
     !Number.isSafeInteger(p.level)||p.level<1||!Number.isSafeInteger(p.coins)||p.coins<0||
     !Object.entries(p.runs||{}).every(([id,r])=>storyIds.includes(id)&&r?.id===id&&Array.isArray(r.history)&&Array.isArray(r.locks))||
     ![undefined,'f','m'].includes(v.cut)||![undefined,0,1,2].includes(v.titleStyle))throw Error('format');
  v.quiet=v.quiet===true;v.large=v.large===true;
  if(!p||typeof p.name!=='string'||!p.runs||!Array.isArray(p.owned)||!Object.hasOwn(houses,p.house)||!storyIds.includes(v.story)||!Number.isInteger(p.face)||p.face<0||p.face>=24||!p.owned.every(k=>Object.hasOwn(goods,k))||JSON.stringify(p).includes('<'))throw Error('format');
  if(!['women','men'].includes(p.gender))delete p.gender;
  return {...initial(),...JSON.parse(snapshot(v)),page:'library',shelf:'books'}
 }
 const ref=()=>app.firestore().collection('vault21').doc(app.auth().currentUser.uid);
 function receiptOf(doc){
  try{const x=JSON.parse(doc?.payload||'{}').receipt;return x?.version===window.SilkNotices.version&&x.adult===true&&x.save===true&&['fr','en'].includes(x.lang)&&typeof x.at==='string'&&Number.isFinite(Date.parse(x.at))?{version:x.version,adult:true,save:true,lang:x.lang,at:x.at}:null}catch{return null}
 }
 async function store(payload,rev,expected=current,active=()=>true){
  const doc=ref();
  await app.firestore().runTransaction(async t=>{
   const prior=await t.get(doc);
   if(!active()||(prior.data()?.rev||0)!==rev||!sameCopy(prior.data(),expected))throw Error('conflict');
   t.set(doc,{payload,rev:rev+1,updated:firebase.firestore.FieldValue.serverTimestamp()})
  });
  const result=(await doc.get({source:'server'})).data();
  if(!result||result.rev!==rev+1||result.payload!==payload)throw Error('conflict');
  return result
 }
 function pack(receipt){
  const payload=snapshot(data,receipt);decode(payload);
  if(new TextEncoder().encode(payload).length>500000)throw Error('too-large');
  return payload
 }
 function done(message){
  show('saved','Personnage sauvegardé','<p role="status">'+esc(message)+'</p>'+indicator()+'<p>'+(unavailable?'Le stockage local est indisponible. ':'Votre partie continue de s’enregistrer sur cet appareil. ')+(auto?'Vous pouvez arrêter la sauvegarde automatique dans le coffre.':'Pour mettre la copie en ligne à jour, ouvrez « Mon compte et mes sauvegardes » dans les préférences.')+'</p><p>Le coffre se ferme au rechargement et si vous changez de profil dans les préférences. Sur un appareil partagé, déconnectez-vous après usage.</p>'+main('vault:later',finishLabel())+button('out','Déconnexion')+button('open','Voir mon coffre'))
 }
 async function menu(note=''){
  const doc=await ref().get({source:'server'});current=doc.data();
  if(auto&&!sameCopy(current,auto.base))pause('Copie modifiée sur un autre appareil. Synchronisation suspendue.');
  const user=app.auth().currentUser;
  let copy='<p>Aucune copie en ligne.</p>';
  if(current){
   try{const saved=decode(current.payload).p;copy='<h3 translate="no">'+esc(saved.name)+'</h3><p>Niveau '+saved.level+' · Copie du '+esc(current.updated.toDate().toLocaleString(window.SilkLanguage?.locale()||'fr-BE'))+'</p>'+button('load','Restaurer dans une place libre')}
   catch{copy='<p>Cette copie ne peut pas être ouverte dans cette version du jeu.</p>'}
  }
  const identity=user.emailVerified?'<small>Adresse vérifiée</small>':button('verify','Envoyer un lien de vérification')+back('vault:refreshEmail','J’ai vérifié mon adresse');
  show('menu','Mon coffre privé','<p translate="no">'+esc(user.email)+'</p>'+(note?'<p role="status">'+esc(note)+'</p>':'')+indicator()+
   (data.p?'<div class="local40"><small>Sur cet appareil · Profil '+slot+'</small><b translate="no">'+esc(data.p.name)+'</b> · Niveau '+esc(data.p.level)+'</div>':'')+
   '<div class="remote40"><small>En ligne</small>'+copy+'</div>'+
   (data.p?main('vault:confirm','Sauvegarder '+esc(data.p.name)):'')+(auto?button('pause','Arrêter la sauvegarde automatique'):'')+
   '<p>Une copie en ligne par compte. Les profils locaux restent sur cet appareil. Pour activer la sauvegarde automatique, cochez l’option en sauvegardant.</p>'+
   '<details class="notice38"><summary>Adresse et données personnelles</summary>'+identity+
   (current?button('exportAsk','Exporter ma copie en ligne'):'')+
   '<a class="link" href="suppression.html" target="_blank" rel="noopener noreferrer">Demander un effacement hors du jeu</a></details>'+
   (window.Wallet41&&user.emailVerified?small('economy:restore','Registre de test · Perles et acquisitions'):'')+
   (after?main('vault:later',finishLabel()):'')+button('out','Déconnexion')+legal()+
   (current?back('vault:eraseAsk','Retirer mon accord et effacer la copie'):'')+back('vault:deleteAsk','Supprimer mon compte'))
 }
 function confirmSave(){
  const warn=current?'Cette action remplacera la copie en ligne du '+esc(current.updated.toDate().toLocaleString(window.SilkLanguage?.locale()||'fr-BE'))+'.':'Votre personnage et sa progression seront enregistrés en ligne.';
  show('save','Sauvegarder '+esc(data.p.name)+' ?','<p>'+esc(app.auth().currentUser.email)+'</p><p>'+warn+'</p>'+(receiptOf(current)?'':agreements())+autoOption()+status+main('vault:save','Confirmer la sauvegarde')+button('open','Annuler'))
 }
 function confirmErase(all){
  show(all?'delete':'erase',all?'Supprimer mon compte':'Effacer ma copie',
   '<p>'+(all?'Le compte de jeu et sa copie en ligne seront supprimés définitivement. Saisissez votre mot de passe pour confirmer.':'Vous retirez votre accord. La copie en ligne sera supprimée définitivement. Votre compte restera ouvert.')+
   ' Votre partie sur cet appareil sera conservée. Les données de la Cour et du test ont des identifiants distincts.</p><a class="link" href="suppression.html" target="_blank" rel="noopener noreferrer">Demander aussi leur effacement</a>'+(all?password():'')+status+submit(all?'delete':'erase',all?'Supprimer définitivement mon compte':'Effacer ma copie en ligne')+button('open','Annuler'))
 }
 function sameCopy(found,expected){
  if(!found||!expected)return !found&&!expected;
  return found.rev===expected.rev&&found.updated?.seconds===expected.updated?.seconds&&found.updated?.nanoseconds===expected.updated?.nanoseconds
 }
 async function eraseCurrent(){
  const doc=ref(),expected=current;
  await app.firestore().runTransaction(async t=>{
   const latest=await t.get(doc);
   if(!sameCopy(latest.data(),expected))throw Error('conflict');
   if(expected)t.delete(doc)
  });current=undefined
 }
 function restore(){
  const free=[1,2,3].find(i=>{const d=readSlot(i);return !d||(!d.p&&d.page==='intro'&&!d.draft?.name)});
  if(!free||unavailable)return toast('Aucune place libre disponible. Vos profils locaux sont conservés.');
  const d=decode(current.payload);
  localStorage.setItem(storeKey+'.'+free,JSON.stringify(d));after=null;screen='';restoring=true;
  try{act('slot:'+free)}finally{restoring=false}
  if(study)study.ask(data);
  toast('Personnage restauré dans le profil '+free+'.')
 }
 async function action(k){
  if(busy&&k!=='localReload')return toast('Le coffre termine une opération.');
  if(k==='pause'){pause('Sauvegarde automatique arrêtée.');return action('open')}
  if(k==='exportAsk'&&current)return show('export','Exporter ma copie','<p>Le fichier JSON contient votre adresse, vos choix, votre progression et vos confirmations. Il est lisible en clair. Conservez-le sur un appareil privé.</p>'+main('vault:export','Télécharger mon fichier')+button('open','Annuler'));
  if(k==='localReload'&&busy&&!unavailable){location.reload();return}
  if(busy)return toast('Le coffre termine une opération.');
  const email=el('mail21')?.value?.trim()||'';
  if(k==='later')return dismiss();
  if(k==='reveal'){
   const f=el('pass21');if(!f)return;
   if(f.type==='text')return mask();
   f.type='text';if(el('passConfirm38'))el('passConfirm38').type='text';
   const b=el('view38');b.textContent='Masquer';b.setAttribute('aria-pressed','true');return
  }
  if(k==='en'||k==='fr'){
   const n=el('copy38');if(n){n.innerHTML=window.SilkNotices.html(k,mode());n.lang=k;if(el('read38'))el('read38').textContent=k==='en'?'I have read the legal and privacy notice':'J’ai lu les mentions légales et la politique de confidentialité'}
   return
  }
  if(k==='read'){
   if(!el('policy38')?.open)return;
   ack={version:window.SilkNotices.version,lang:el('copy38')?.lang||'fr'};
   el('policy38').open=false;el('ack38').textContent='✓ Lecture confirmée';
   el('adult38')?.focus?.();return
  }
  if(k==='open'&&!app?.auth().currentUser)return login(email);
  if(k==='register')return register(email);
  if(k==='forgot')return forgot(email);
  if(k==='confirm')return confirmSave();
  if(k==='eraseAsk'||k==='deleteAsk')return confirmErase(k==='deleteAsk');
  if(['login','reset','create'].includes(k)){
   if(!email||!/^\S+@[^\s@]+\.[^\s@]+$/.test(email)||el('mail21')?.validity?.valid===false){error('Entrez une adresse e-mail valide.');el('mail21')?.focus?.();return}
  }
  const pass=el('pass21')?.value||'';
  if(['login','create','delete'].includes(k)&&!pass){error('Entrez votre mot de passe.');el('pass21')?.focus?.();return}
  if(k==='create'){
   if(pass.length<10)return error('Choisissez un mot de passe de 10 caractères minimum.');
   if(pass!==el('passConfirm38')?.value)return error('Les deux mots de passe sont différents.')
  }
  let receipt,payload,created=false,saved=false;
  if(k==='create'||k==='save'){
   if(!data.p)return;
   receipt=(k==='save'&&receiptOf(current))||checkReceipt();if(!receipt)return;
   try{payload=pack(receipt)}catch(e){return error(e.message==='too-large'?'La partie est trop volumineuse pour le coffre. Votre progression reste sur cet appareil.':'Cette copie ne peut pas être enregistrée. Votre partie reste sur cet appareil.')}
  }
  const enable=el('auto40')?.checked===true;
  if(['out','erase','delete','load','save'].includes(k))pause();
  busy=true;mask();const root=modal.querySelector?.('.vault38');
  const caution=setTimeout(()=>{
   if(!busy)return;
   const panel=modal.querySelector?.('.vault38');
   if(!panel||!modal.open)return;
   panel.insertAdjacentHTML('afterbegin','<div role="status"><p>La connexion prend du temps. Une opération déjà envoyée peut encore aboutir. Vérifiez le coffre avant de réessayer.</p>'+(unavailable?'':button('localReload','Recharger ma partie locale'))+'</div>');
   modal.scrollTop=0
  },12000);
  root?.setAttribute('aria-busy','true');
  if(el('status38'))el('status38').textContent='Connexion en cours…';
  try{
   if(writing)await writing;
   await connect();const auth=app.auth();
   if(k==='reset'){
    try{await auth.sendPasswordResetEmail(email)}catch(e){if(e.code!=='auth/user-not-found')throw e}
    return login(email,'Si cette adresse possède un compte, vous recevrez un lien de réinitialisation. Pensez à vérifier les courriers indésirables.')
   }
   if(k==='out'){await auth.signOut();current=null;screen='';modal.close();const next=after;after=null;next?.();return toast('Coffre fermé')}
   if(k==='create'||k==='login'){
    await auth[k==='create'?'createUserWithEmailAndPassword':'signInWithEmailAndPassword'](email,pass);
    current=undefined;wipe();
    if(k==='create'){
     created=true;bind(await store(payload,0),enable);saved=true;
     return done('Votre compte est créé. La première copie de '+data.p.name+' est enregistrée.')
    }
   }
   if(!auth.currentUser)return login();
   if(k==='save'){
    bind(await store(payload,current?.rev||0),enable);saved=true;
    return done('La copie de '+data.p.name+' est à jour.')
   }
   if(k==='verify'){
    await auth.currentUser.sendEmailVerification();
    return await menu('Lien envoyé. Après avoir ouvert le lien, choisissez « J’ai vérifié mon adresse ».')
   }
   if(k==='refreshEmail'){
    await auth.currentUser.reload();await auth.currentUser.getIdToken(true);
    return await menu(auth.currentUser.emailVerified?'Adresse vérifiée.':'Adresse encore non vérifiée. Vérifiez vos e-mails.')
   }
   if(k==='load'||(k==='export'&&screen==='export')){
    const latest=(await ref().get({source:'server'})).data();
    if(!current||!sameCopy(latest,current))return conflict();
    if(k==='load')return restore();
    download(auth.currentUser,latest);return await menu('Export préparé. Vérifiez vos téléchargements.')
   }
   if(k==='erase'&&screen==='erase'){await eraseCurrent();return await menu('Accord retiré et copie en ligne effacée.')}
   if(k==='delete'&&screen==='delete'){
    const u=auth.currentUser;
    await u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email,pass));
    wipe();await eraseCurrent();
    try{await u.delete()}catch{return show('partial','Suppression incomplète','<p>La copie a été effacée. Le compte n’a pas pu être supprimé. Réessayez la suppression du compte.</p>'+button('open','Mon compte'))}
    return show('removed','Compte supprimé','<p>Le compte et sa copie en ligne sont supprimés. Votre profil local reste sur cet appareil.</p>'+main('vault:later',finishLabel()))
   }
   return await menu()
  }catch(e){
   if(created&&!saved)return show('partial','Compte créé','<p>La première sauvegarde n’a pas été confirmée. Votre partie reste sur cet appareil. Vérifiez le contenu du coffre avant de refaire une copie.</p>'+button('open','Vérifier mon coffre')+back('vault:later',finishLabel()));
   if(e.message==='conflict')return conflict();
   if(k==='delete'&&e.code?.startsWith('auth/')){wipe();return error('Vérifiez votre mot de passe. Le compte n’a pas été supprimé.')}
   if(app?.auth().currentUser)return show('failure','Coffre indisponible','<p>Vérifiez la connexion et la copie en ligne. Votre partie locale est conservée.</p>'+button('open','Réessayer')+button('out','Déconnexion'));
   if(e.code==='auth/too-many-requests')return error('Trop de tentatives. Réessayez un peu plus tard.');
   if(k==='reset')return error('L’envoi est indisponible. Vérifiez votre connexion et réessayez.');
   if(k==='create')return error('Inscription impossible. Vérifiez votre connexion et vos informations. Si vous avez déjà un compte, choisissez « J’ai déjà un compte ».');
   error('Accès impossible. Vérifiez votre connexion, votre adresse et votre mot de passe.')
  }finally{clearTimeout(caution);busy=false;root?.removeAttribute('aria-busy')}
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&auto)flush()});
 return {action,snapshot,decode,connect,offer,dismiss,mask,lock,changed,flush,pause,indicator}
})();
