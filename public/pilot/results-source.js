'use strict';
(()=>{
 const box=document.getElementById('auth');
 function signIn(){
   box.innerHTML='<form class="key"><label>Clé privée de la régie <input type="password" maxlength="32" required autocomplete="off" spellcheck="false" placeholder="32 caractères"></label><button>Ouvrir la régie</button></form><small>La clé est réservée à l’organisation. Le lien des joueurs ne permet pas de consulter les résultats.</small>';
   box.querySelector('form').onsubmit=async e=>{
     e.preventDefault();
     const input=box.querySelector('input'),key=input.value.trim();
     const msg=document.getElementById('state');
     if(!/^[a-f0-9]{32}$/.test(key)){msg.textContent='Vérifiez les 32 caractères de votre clé.';return}
     input.value='';box.querySelector('button').disabled=true;
     try {
       const {db,uid}=await window.SilkSession();
       await db.collection('silkReaders').doc(uid).set({key});
       window.dispatchEvent(new Event('silk-login'));
     } catch(e) {
       msg.textContent=e.code==='permission-denied'?'Clé refusée.':'Connexion impossible. Réessayez en ligne.';
       signIn();
     }
   };
 }
 function signedIn(session){
   box.innerHTML='<button type="button">Fermer l’accès sur cet appareil</button>';
   box.querySelector('button').onclick=async()=>{
     try{
       await session.db.collection('silkReaders').doc(session.uid).delete();
       window.dispatchEvent(new Event('silk-logout'));
       signIn();document.getElementById('state').textContent='Accès fermé.';
     }catch{document.getElementById('state').textContent='Impossible de fermer l’accès. Réessayez en ligne.'}
   };
 }
 window.loadResults=async()=>{
   try{
     const s=await window.SilkSession();
     let next=null;
     const rows=[];
     do{
       let query=s.db.collection('silkResults').orderBy(firebase.firestore.FieldPath.documentId()).limit(200);
       if(next)query=query.startAfter(next);
       const page=await query.get({source:'server'});
       for(const doc of page.docs){
         const {updated,uid,invite,rev,...rest}=doc.data();
         rows.push({...rest,id:doc.id,updated:updated.toMillis()});
       }
       next=page.size===200?page.docs.at(-1):null;
     }while(next);
     const visits=[];next=null;
     do{
       let query=s.db.collection('visits21').orderBy(firebase.firestore.FieldPath.documentId()).limit(200);
       if(next)query=query.startAfter(next);
       const page=await query.get({source:'server'});
       for(const doc of page.docs){const {player,day,packs}=doc.data();visits.push({player,day,packs})}
       next=page.size===200?page.docs.at(-1):null;
     }while(next);
     signedIn(s);return {rows,visits};
   }catch(e){
     signIn();
     throw Error(e.code==='permission-denied'?'Accès réservé à la régie.':'Résultats indisponibles. Vérifiez la connexion à Firebase.');
   }
 };
})();
