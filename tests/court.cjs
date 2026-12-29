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
(async()=>{
 const a=await member(),b=await member(a.id),c=await member(a.id);
 await b.doc.update({done:1});await c.doc.update({done:1});
 const rows=(await a.db.collection('court17').limit(200).get()).docs.map(x=>({...x.data(),id:x.id}));
 assert.equal(tally(rows).get(a.id).tier,1);
 const deny=p=>assert.rejects(p,e=>e.code==='permission-denied');
 await deny(b.doc.update({parent:''}));await deny(b.doc.update({back:true}));await deny(b.doc.update({done:0}));
 const today=new Date(),quarter=today.getUTCFullYear()*4+Math.floor(today.getUTCMonth()/3);
 const scores=a.db.collection('season18/'+quarter+'/scores'),row={id:a.id,house:'Vesper',points:10};
 await scores.doc(a.id).set(row);
 await deny(scores.doc(a.id).set({...row,points:5}));
 await deny(scores.doc(a.id).set({...row,points:999}));
 await deny(scores.doc(a.id).set({...row,house:'Bellamy'}));
 await deny(scores.doc(b.id).set({...row,id:b.id}));
 await scores.doc(a.id).set({...row,points:385});
 await scores.doc(a.id).set({...row,points:400});
 await scores.doc(a.id).set({...row,points:445});
 await deny(scores.doc(a.id).set({...row,points:450}));
 assert.equal((await scores.limit(200).get()).size,1);
 const q='advice17/123456789012345678901234';
 await a.db.doc(q).set({owner:a.id,title:'Bal',story:'B',body:'Test',options:['A','B']});
 const advice={owner:a.id,title:'Leyla',story:'L',body:'Test',options:['A','B','C']};
 await a.db.doc('advice17/123456789012345678901235').set(advice);
 await deny(a.db.doc('advice17/123456789012345678901236').set({...advice,story:'Z'}));
 await a.db.doc('advice17/123456789012345678901237').set({...advice,story:'P',title:'Capitaine Sorel'});
 await a.db.doc('advice17/123456789012345678901238').set({...advice,story:'V',title:'Lieutenant Adrien'});
 await a.db.doc('advice17/123456789012345678901239').set({...advice,story:'F',title:'Louise'});
 await a.db.doc('advice17/123456789012345678901240').set({...advice,story:'X',title:'Marquis de Sade'});
 await a.db.doc('advice17/123456789012345678901241').set({...advice,story:'Y',title:'Lazare d’Estang'});
 const vote=x=>x.db.doc(q+'/votes/'+x.id);
 await deny(vote(a).set({choice:0}));await vote(b).set({choice:1});await deny(vote(b).set({choice:0}));
 await deny(vote(c).set({choice:2}));await deny(c.db.collection(q+'/votes').limit(100).get());
 assert.equal((await a.db.collection(q+'/votes').limit(100).get()).size,1);
 console.log('OK Cour, parrainage, droits, conseil et vote unique');process.exit(0)
})().catch(e=>{console.error(e);process.exit(1)});
