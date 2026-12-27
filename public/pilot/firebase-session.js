'use strict';
// Pas de client Firebase tant que le testeur n'a pas choisi de participer.
window.SilkSession = (() => {
 let connecting;
 const local = ['127.0.0.1','localhost'].includes(location.hostname);
 function script(name) {
   return new Promise((ok,err)=>{
     const s=document.createElement('script');
     s.src='./vendor/firebase-'+name+'-compat.js';
     s.onload=ok;
     s.onerror=()=>{s.remove();err(Error('Bibliothèque Firebase indisponible.'))};
     document.head.append(s);
   });
 }
 async function start() {
   const cfg=local?{projectId:'demo-silk-society',apiKey:'demo',appId:'demo'}:
      await fetch('/__/firebase/init.json',{cache:'no-store'}).then(r=>r.json());
   if(cfg.projectId!==(local?'demo-silk-society':'silk-society'))throw Error('Projet Firebase différent.');
   if(!window.firebase)await script('app');
   if(!firebase.auth)await script('auth');
   if(!firebase.firestore)await script('firestore');
   const app=firebase.apps[0]||firebase.initializeApp(cfg);
   const auth=app.auth(),db=app.firestore();
   if(local&&!window.silkEmulatorsStarted){
     auth.useEmulator('http://127.0.0.1:9099',{disableWarnings:true});
     db.useEmulator('127.0.0.1',8787);window.silkEmulatorsStarted=true;
   }
   const user=await new Promise((resolve,reject)=>{
     const off=auth.onAuthStateChanged(u=>{off();resolve(u)},reject);
   }) || (await auth.signInAnonymously()).user;
   if(!user.isAnonymous)throw Error('Session incompatible. Utilisez une fenêtre privée pour le test.');
   return {db,uid:user.uid,ts:()=>firebase.firestore.FieldValue.serverTimestamp()};
 }
 return ()=>connecting??=start().catch(e=>{connecting=null;throw e});
})();
