'use strict';
const assert=require('node:assert/strict');
const {randomBytes}=require('node:crypto');
const {init}=require('../server/local.cjs');
const {court81}=require('../server/court81/index.js');
const {db,app}=init();
async function account(parent=''){
 const r=await fetch('http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({returnSecureToken:true})});
 const {idToken,localId}=await r.json();assert(localId);
 await db.doc('court17/'+localId).set({house:'Clairval',parent,done:0,since:new Date(),back:false});
 return {uid:localId,token:idToken}
}
async function call(a,x,expected=200){
 let status=200,body;
 await court81({headers:{origin:'https://silksociety.app',authorization:'Bearer '+a.token},body:{action:'view',books:[],...x},method:'POST',is:()=>true},
 {status(k){status=k;return this},set(){},json(v){body=v},end(){}});
 assert.equal(status,expected,JSON.stringify(body));return body
}
async function run(){
 const a=await account(),b=await account(),c=await account(a.uid);
 const profile={action:'profile',face:0,style:'f',taste:0,available:true};
 assert.equal((await call(a,{})).me.visible,false);
 await call(b,profile);await call(c,{...profile,books:['G11']});
 let r=await call(a,profile);
 assert.equal(r.me.bonus,30);assert.equal(r.people.length,2);
 const order=()=>randomBytes(16).toString('hex');
 const send={action:'send',target:b.uid,gift:true,item:0,order:order()};
 assert.equal((await call(a,{...send,target:c.uid,order:order()})).error,'private');
 await Promise.all([call(a,send),call(a,send)]);
 const offer=(await call(b,{})).people.find(z=>z.id===a.uid).incoming.offer;
 assert.equal(offer.seq,1);
 const reply={action:'respond',target:a.uid,seq:offer.seq,reply:'like'};
 r=await call(b,reply);assert.deepEqual(r.me.gifts,[0]);
 await call(b,reply,403);r=await call(a,send);assert.equal(r.people.find(z=>z.id===b.uid).out.value,24);
 await call(b,{action:'report',kind:'spam',target:a.uid});
 assert((await db.doc('complaints81/'+b.uid+'_'+a.uid).get()).exists);
 assert(!(await call(a,{})).people.some(z=>z.id===b.uid));
 await call(c,{action:'story',npc:0,pick:0,step:0});
 await call(c,{action:'story',npc:0,pick:0,step:0},403);
 await call({token:''},{},403);
 console.log('Court81 · Firebase emulator, identities, private branches, concurrent sends, acceptance, reports OK')
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>app.delete());
