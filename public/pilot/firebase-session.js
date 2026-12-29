'use strict';
// L’accès au coffre ne crée aucune session de mesure ni de visite anonyme.
window.SilkSession = (() => {
 let connecting,loading;
 const env=window.SilkEnvironment;
 const local=env?.emulator===true;
 function script(name) {
   return new Promise((ok,err)=>{
     const s=document.createElement('script');
     s.src='./vendor/firebase-'+name+'-compat.js';
     const stop=setTimeout(()=>{s.remove();err(Error('Chargement trop long.'))},10000);
     s.onload=()=>{clearTimeout(stop);ok()};
     s.onerror=()=>{clearTimeout(stop);s.remove();err(Error('Bibliothèque Firebase indisponible.'))};
     document.head.append(s);
   });
 }
 async function sdk() {
   const expected=env?.requireBackend();
   if(!expected)throw Error('Configuration Firebase absente.');
   const cfg=local?{projectId:expected,apiKey:'demo',appId:'demo'}:
      await fetch('/__/firebase/init.json',{cache:'no-store',signal:globalThis.AbortSignal?.timeout?.(10000)}).then(r=>{if(!r.ok)throw Error('Configuration indisponible.');return r.json()});
   if(!cfg.apiKey||!cfg.appId||cfg.projectId!==expected)throw Error('Projet Firebase différent.');
   if(!window.firebase)await script('app');
   if(!firebase.auth)await script('auth');
   if(!firebase.firestore)await script('firestore');
   return cfg
 }
 window.silkSdk38=()=>loading??=sdk().catch(e=>{loading=null;throw e});
 async function start() {
   const cfg=await window.silkSdk38();
   const app=firebase.apps.find(a=>a.name==='[DEFAULT]')||firebase.initializeApp(cfg);
   if(app.options?.projectId&&app.options.projectId!==cfg.projectId)throw Error('Session d’un autre environnement.');
   const auth=app.auth(),db=app.firestore();
   if(local&&!app.silkEmulatorsStarted39){
     auth.useEmulator('http://127.0.0.1:9099',{disableWarnings:true});
     db.useEmulator('127.0.0.1',8787);app.silkEmulatorsStarted39=true;
   }
   const user=await new Promise((resolve,reject)=>{
     const off=auth.onAuthStateChanged(u=>{off();resolve(u)},reject);
   }) || (await auth.signInAnonymously()).user;
   if(!user.isAnonymous)throw Error('Session incompatible. Utilisez une fenêtre privée pour le test.');
   return {db,uid:user.uid,ts:()=>firebase.firestore.FieldValue.serverTimestamp()};
 }
 return ()=>connecting??=start().catch(e=>{connecting=null;throw e});
})();
