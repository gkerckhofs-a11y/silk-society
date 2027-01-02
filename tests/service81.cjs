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
 const note={...send,gift:false,text:'Le bal vous attend',order:order()};
 assert.equal((await call(a,note)).error,'private');
 await call(a,{...profile,personal:true});
 assert.equal((await call(a,{...note,order:order()})).error,'private');
 await call(b,{...profile,personal:true});
 const sealed={...note,order:order()};
 await Promise.all([call(a,sealed),call(a,sealed)]);
 const incoming=(await call(b,{})).people.find(z=>z.id===a.uid).incoming;
 assert.equal(incoming.offer.text,note.text);
 assert.equal(incoming.history.length,1);
 assert.equal(JSON.stringify(await call(c,{})).includes(note.text),false);
 await call(b,{...reply,seq:incoming.seq,reply:'no'});
 assert.equal((await call(a,{})).people.find(z=>z.id===b.uid).out.value,24);
 await call(b,{action:'report',kind:'spam',target:a.uid});
 await call(a,{action:'queue83'},403);
 await call(a,{action:'apply83'},403);
 assert.equal((await call(a,{action:'apply83',consent:true})).status,'pending');
 const email=order()+'@example.test',password=order();
 const auth=require('firebase-admin/auth').getAuth(app);
 const staff=await auth.createUser({email,password,emailVerified:true});
 const login=await fetch('http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=demo',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password,returnSecureToken:true})});
 const admin={token:(await login.json()).idToken};assert(admin.token);
 const role=db.doc('betaAdmins80/'+staff.uid);
 await call(admin,{action:'queue83'},403);
 await role.set({active:true});
 const q=await call(admin,{action:'queue83'});
 assert(q.waiting.some(z=>z.id===a.uid));
 const flag=q.reports.find(z=>z.target===a.uid);assert.equal(flag.evidence.text,note.text);
 await call(admin,{action:'approve83',id:a.uid});
 await call(admin,{action:'approve83',id:a.uid},403);
 const ok=await call(a,{action:'status83'});assert.match(ok.code,/^[a-f0-9]{32}$/);
 assert.equal((await call(b,{action:'status83'})).status,'none');
 await call(admin,{action:'hold83',id:flag.id});
 await call(a,{},403);
 await call(admin,{action:'resume83',id:a.uid});
 await role.delete();await call(admin,{action:'queue83'},403);
 assert.equal((await call(a,{...send,order:order()})).error,'private');
 assert(!(await call(a,{})).people.some(z=>z.id===b.uid));
 await call(c,{action:'story',npc:0,pick:0,step:0});
 await call(c,{action:'story',npc:0,pick:0,step:0},403);
 const l=await account(),d=await account();
 await call(l,profile);await call(d,profile);
 await call(d,{action:'wishlist',wishes:['sage']});
 const gift={...send,order:order(),target:d.uid,stock:'sage',owned:true,donate:true};
 await call(l,gift);await call(l,gift);
 const take={...reply,target:l.uid,seq:1,canReceive:true};
 const got=await call(d,take);
 assert.equal(got.me.parcels.length,1);assert.equal(got.me.parcels[0].key,'sage');
 await call(d,take,403);assert.deepEqual((await call(d,{ack:1})).me.parcels,[]);
 const challenge={...send,order:order(),target:d.uid,duel:true,gift:false,hand:[{k:0,base:8,gear:2}],replay:true};
 await call(l,challenge);
 const duel=(await call(d,{})).people.find(z=>z.id===l.uid).incoming.offer;
 assert.equal(duel.extra,2);assert(!duel.hand);
 const counter={action:'parry',target:l.uid,hand:[{k:1,base:6,gear:1}],replay:true,seq:duel.seq};
 const game=(await call(d,counter)).people.find(z=>z.id===l.uid).incoming;
 assert(game.table);await call(d,counter,403);
 const reroll={action:'redraw',target:d.uid,seq:game.seq,outgoing:true,index:0,order:order()};
 await call(l,reroll);await call(l,reroll);
 assert.equal((await call(l,{...reroll,order:order()})).error,'stale');
 const done=await call(d,{...reroll,target:l.uid,outgoing:false,index:-1,order:order()});
 assert(done.people.find(z=>z.id===l.uid).incoming.result);
 console.log('Tarot 84 · two identities, single parcel, private hand and one redraw OK');
 await call({token:''},{},403);
 console.log('Court81 · Firebase emulator, identities, private branches, concurrent sends, acceptance, reports OK')
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>app.delete());
