'use strict';
// Instances Firebase jetables, jamais de projet réel.
const assert=require('node:assert/strict'),{randomBytes}=require('node:crypto');
const firebase=require('firebase/compat/app').default;
require('firebase/compat/auth');require('firebase/compat/firestore');
const hex=()=>randomBytes(12).toString('hex'),ts=()=>firebase.firestore.FieldValue.serverTimestamp();
const deny=p=>assert.rejects(p,e=>e.code==='permission-denied');
function client(){
 const app=firebase.initializeApp({apiKey:'demo',projectId:'demo-silk-society'},hex());
 const db=app.firestore(),auth=app.auth();
 auth.useEmulator('http://127.0.0.1:9099',{disableWarnings:true});db.useEmulator('127.0.0.1',8787);
 return {auth,db}
}
async function member(){
 const {auth,db}=client(),id=(await auth.signInAnonymously()).user.uid;
 await db.doc('court17/'+id).set({since:ts(),house:'Vesper',parent:'',done:0,back:false});
 return {id,db}
}
async function accounts(){
 const a=client(),b=client(),email=hex()+'@example.test',password=hex();
 const user=(await a.auth.createUserWithEmailAndPassword(email,password)).user;
 await b.auth.createUserWithEmailAndPassword(hex()+'@example.test',hex());
 const path='vault21/'+user.uid,doc=a.db.doc(path),foreign=b.db.doc(path);
 const save={payload:'{"profile":"demo"}',updated:ts(),rev:1};
 await deny(foreign.set(save));await deny(doc.set({...save,payload:''}));
 await deny(doc.set({...save,extra:true}));await deny(doc.set({...save,rev:2}));
 await deny(doc.set({...save,payload:'x'.repeat(500001)}));
 await doc.set(save);
 await deny(foreign.get());await deny(foreign.delete());await deny(foreign.set({...save,rev:2}));
 await deny(a.db.collection('vault21').limit(1).get());await deny(doc.set(save));
 await deny(doc.set({...save,updated:new Date(0),rev:2}));
 await deny(doc.set({...save,rev:2,admin:true}));await deny(doc.set({...save,rev:2,payload:123}));
 await doc.set({...save,rev:2});
 await user.sendEmailVerification();await a.auth.sendPasswordResetEmail(email);
 await assert.rejects(user.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(email,hex())));
 assert.equal((await doc.get()).data().rev,2);
 await user.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(email,password));
 await doc.delete();assert.equal((await doc.get()).exists,false);await user.delete();
 await assert.rejects(a.auth.signInWithEmailAndPassword(email,password));
 console.log('OK · coffre propriétaire, révision, limites, e-mails émulés, réauthentification et suppression')
}
async function social(){
 const a=await member(),b=await member(),c=await member(),room=hex();
 const seat=u=>'seats22/'+u,invite='offers22/'+b.id+'/from/'+a.id;
 const batch=a.db.batch();batch.set(a.db.doc('rooms22/'+room),{founder:a.id});
 batch.set(a.db.doc(seat(a.id)),{room,patron:'',at:ts(),joins:1});await batch.commit();
 await a.db.doc(invite).set({room});const join=b.db.batch();
 join.set(b.db.doc(seat(b.id)),{room,patron:a.id,at:ts(),joins:1});join.delete(b.db.doc(invite));await join.commit();
 const salon='rooms22/'+room+'/threads/salon/with/salon/posts';
 const dm='rooms22/'+room+'/threads/'+[a.id,b.id].sort().join('/with/')+'/posts';
 const post=(u,thread,text='Bonjour')=>u.db.doc(thread+'/'+hex()).set({author:u.id,text,at:ts()});
 const read=(u,thread)=>u.db.collection(thread).limit(50).get({source:'server'});
 await post(a,salon);await post(a,dm);await deny(read(c,dm));await deny(read(c,salon));await deny(post(c,salon));
 await deny(post(a,salon,'x'.repeat(601)));assert.equal((await read(b,dm)).size,1);
 const path=(await read(b,salon)).docs[0].ref.path,report='reports22/'+hex();
 const flag=(u,p)=>u.db.doc(report).set({by:u.id,path:p,at:ts()});
 await deny(flag(a,path));await deny(flag(c,path));await deny(flag(b,salon+'/'+hex()));
 await deny(flag(b,'vault21/'+a.id));await flag(b,path);await deny(b.db.doc(report).get());
 const block='blocks22/'+b.id+'/people/'+a.id;
 await deny(a.db.doc(block).set({blocked:true}));await b.db.doc(block).set({blocked:true});
 await deny(read(a,dm));await deny(read(b,dm));await deny(post(a,dm));await deny(post(b,dm));await deny(a.db.doc(invite).set({room}));
 await b.db.doc(block).delete();await post(b,dm);
 await deny(a.db.doc('suspended40/'+a.id).set({active:true}));
 const lock=await fetch('http://127.0.0.1:8787/v1/projects/demo-silk-society/databases/(default)/documents/suspended40/'+a.id,
  {method:'PATCH',headers:{Authorization:'Bearer owner','Content-Type':'application/json'},body:JSON.stringify({fields:{active:{booleanValue:true}}})});
 assert.equal(lock.status,200);await deny(post(a,salon));await deny(post(a,dm));await deny(a.db.doc(invite).set({room}));
 await b.db.doc(seat(b.id)).update({room:'',patron:''});await deny(read(b,salon));await deny(read(a,dm));
 console.log('OK · cercle, invitations, Salon, correspondance, signalement, blocage réciproque, suspension et départ')
}
accounts().then(social).then(()=>process.exit(0),e=>{console.error(e);process.exit(1)});
