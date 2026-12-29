const assert=require('node:assert/strict');
const {tally}=require('../public/pilot/influence.js');
const list=Array.from({length:13},(_,i)=>({id:i,parent:Math.floor((i-1)/3),done:1,back:false}));
const tree=tally(list);
assert.equal(tree.get(0).old,2);assert.equal(tree.get(0).score,720);assert.equal(tree.get(0).tier,2);
assert.equal(tally([{id:0},{id:1,parent:0,done:0}]).get(0).score,0);
const firebase=require('firebase/compat/app').default;
require('firebase/compat/auth');require('firebase/compat/firestore');
async function member(parent=''){
 const app=firebase.initializeApp({apiKey:'demo',projectId:'demo-silk-society'},'u'+Math.random()),db=app.firestore();
 db.useEmulator('127.0.0.1',8787);app.auth().useEmulator('http://127.0.0.1:9099',{disableWarnings:true});
 const id=(await app.auth().signInAnonymously()).user.uid;
 const doc=db.collection('court17').doc(id);
 await doc.set({since:firebase.firestore.FieldValue.serverTimestamp(),house:'Vesper',parent,done:0,back:false});
 return {id,db,doc}
}
const ts=()=>firebase.firestore.FieldValue.serverTimestamp();
const deny=p=>assert.rejects(p,e=>e.code==='permission-denied');
async function run(){
 const a=await member(),b=await member(a.id),c=await member(),d=await member();
 const room='a'.repeat(24),dest='b'.repeat(24);
 function join(x,r,v,joins){
  const t=x.db.batch();
  if(v)t.delete(x.db.doc('offers22/'+x.id+'/from/'+v.id));
  else t.set(x.db.doc('rooms22/'+r),{founder:x.id});
  t.set(x.db.doc('seats22/'+x.id),{room:r,patron:v?.id||'',joins,at:ts()});return t.commit()
 }
 const offer=(x,y,r)=>x.db.doc('offers22/'+y.id+'/from/'+x.id).set({room:r});
 const path='rooms22/'+room+'/threads/',dm=[a.id,b.id].sort().join('/with/');
 const box=(x,k)=>x.db.collection(path+k+'/posts');
 const send=(x,k,author=x.id)=>box(x,k).doc(require('node:crypto').randomBytes(12).toString('hex')).set({text:'Bonsoir',author,at:ts()});
 const read=(x,k)=>box(x,k).limit(50).get({source:'server'});
 const hall='salon/with/salon';
 await join(a,room,null,1);await join(c,dest,null,1);
 await deny(join(b,room,a,1));await offer(a,b,room);await join(b,room,a,1);
 await offer(a,d,room);await join(d,room,a,1);
 await send(a,hall);await send(b,dm);await read(a,dm);await read(d,hall);
 await deny(read(c,hall));await deny(send(c,hall));await deny(send(a,hall,b.id));await deny(read(d,dm));
 const block=b.db.doc('blocks22/'+b.id+'/people/'+a.id);
 await block.set({blocked:true});await deny(send(a,dm));await deny(read(b,dm));await block.delete();
 await offer(c,b,dest);await join(b,dest,c,2);
 await deny(read(b,hall));await deny(send(b,hall));await deny(read(a,dm));
 await offer(a,b,room);await deny(join(b,room,a,3));
 await b.db.doc('seats22/'+b.id).update({room:'',patron:''});
 await deny(join(b,room,a,3));assert.equal((await b.doc.get()).data().parent,a.id);
 console.log('OK · salon, missives, identité, blocage, transfert, départ, délai et parrain');
}
run().then(()=>process.exit(0),e=>{console.error(e);process.exit(1)});
