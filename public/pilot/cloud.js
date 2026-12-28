'use strict';
// Le coffre utilise une application Firebase distincte de la régie anonyme.
window.Vault=(()=>{
 let app,opening,busy=false,current;
 async function connect(){
  if(!opening)opening=(async()=>{
   await window.SilkSession();
   app=firebase.apps.find(a=>a.name==='vault21')||firebase.initializeApp(firebase.app().options,'vault21');
   if(['localhost','127.0.0.1'].includes(location.hostname)){
    app.auth().useEmulator('http://127.0.0.1:9099',{disableWarnings:true});
    app.firestore().useEmulator('127.0.0.1',8787)
   }
   await app.auth().setPersistence(firebase.auth.Auth.Persistence.NONE);
   await new Promise((ok,no)=>{const off=app.auth().onAuthStateChanged(()=>{off();ok()},no)});
  })().catch(e=>{opening=null;throw e});
  await opening;return app
 }
 const button=(k,label)=>small('vault:'+k,label);
 function login(msg=''){
  pop('Mon coffre privé','<p>Compte facultatif, réservé aux adultes. Sauvegardez manuellement votre personnage, ses objets et ses aventures sur Firebase. Le suivi du test reste facultatif.</p><label>Adresse e-mail<input id="mail21" type="email" autocomplete="email"></label><label>Mot de passe<input id="pass21" type="password" autocomplete="current-password"></label><p role="status">'+esc(msg)+'</p>'+main('vault:login','Se connecter')+button('create','Créer un compte · 18 ans ou plus')+button('reset','Mot de passe oublié'))
 }
 function snapshot(d){
  const p=JSON.parse(JSON.stringify(d.p));p.name=p.name.replaceAll('<','‹');
  for(const r of Object.values(p.runs))delete r.report;
  delete p.member;delete p.polls;p.influence=0;
  return JSON.stringify({p,story:d.story,quiet:d.quiet,large:d.large,cut:d.cut,titleStyle:d.titleStyle})
 }
 function decode(raw){
  const v=JSON.parse(raw),p=v.p;
  if(!p||!Object.hasOwn(houses,p.house)||!storyIds.includes(v.story)||!Number.isInteger(p.face)||p.face<0||p.face>=24||!p.owned.every(k=>Object.hasOwn(goods,k))||JSON.stringify(p).includes('<'))throw Error('format');
  return {...initial(),...JSON.parse(snapshot(v)),page:'library',shelf:storyShelf(v.story)}
 }
 const ref=()=>app.firestore().collection('vault21').doc(app.auth().currentUser.uid);
 async function menu(note=''){
  const doc=await ref().get({source:'server'});current=doc.data();
  pop('Mon coffre privé','<p>'+esc(app.auth().currentUser.email)+'</p><p role="status">'+esc(note)+'</p>'+
   (current?'<h3>'+esc(decode(current.payload).p.name)+'</h3><p>Copie du '+current.updated.toDate().toLocaleString('fr-BE')+'</p>'+button('load','Restaurer dans une place libre'):'<p>Aucune copie en ligne.</p>')+
   (data.p?main('vault:confirm','Sauvegarder '+esc(data.p.name)):'')+'<p>Une copie par compte. La Cour et la participation au test restent liées au navigateur. Le coffre se ferme au rechargement. Après déconnexion, les parties locales restent sur cet appareil.</p>'+button('out','Déconnexion'))
 }
 async function action(k){
  if(busy)return;
  busy=true;
  const email=document.querySelector('#mail21')?.value?.trim(),pass=document.querySelector('#pass21')?.value;
  try{
   await connect();const auth=app.auth();
   if(k==='out'){await auth.signOut();current=null;modal.close();return toast('Coffre fermé')}
   if(k==='reset'){await auth.sendPasswordResetEmail(email);return login('Si cette adresse est enregistrée, vérifiez votre messagerie.')}
   if(k==='create'||k==='login'){
    if(k==='create'&&pass.length<10)return login('Choisissez au moins dix caractères.');
    await auth[k==='create'?'createUserWithEmailAndPassword':'signInWithEmailAndPassword'](email,pass)
   }
   if(!auth.currentUser)return login();
   if(k==='confirm')return pop('Sauvegarder '+data.p.name+' ?', '<p>'+ (current?'Cette action remplace la copie en ligne de '+esc(decode(current.payload).p.name)+'.':'Votre personnage et sa progression seront enregistrés en ligne.')+'</p>'+main('vault:save','Confirmer la sauvegarde')+button('open','Annuler'));
   if(k==='save'){
    const doc=ref(),payload=snapshot(data),rev=current?.rev||0;
    decode(payload);
    await app.firestore().runTransaction(async t=>{
     const prior=await t.get(doc);
     if((prior.data()?.rev||0)!==rev)throw Error('conflict');
     t.set(doc,{payload,rev:rev+1,updated:firebase.firestore.FieldValue.serverTimestamp()})
    });
    return await menu('Sauvegarde confirmée.')
   }
   if(k==='load'){
    const free=[1,2,3].find(i=>{const d=readSlot(i);return !d||(!d.p&&d.page==='intro'&&!d.draft?.name)});
    if(!free||unavailable)return toast('Aucune place libre disponible.');
    const d=decode(current.payload);
    localStorage.setItem(storeKey+'.'+free,JSON.stringify(d));act('slot:'+free);
    if(study)study.ask(data);
    return
   }
   await menu()
  }catch(e){
   if(e.message==='conflict')return toast('Copie modifiée ailleurs. Rouvrez le coffre.');
   if(app?.auth().currentUser)return pop('Coffre indisponible','<p>Vérifiez la connexion et la copie en ligne. Votre partie locale est conservée.</p>'+button('open','Réessayer')+button('out','Déconnexion'));
   login('Accès impossible. Vérifiez la connexion, l’adresse et le mot de passe.')
  }finally{busy=false}
 }
 return {action,snapshot,decode,connect}
})();
