'use strict';
const {initializeApp,getApps}=require('firebase-admin/app');
const {getAuth}=require('firebase-admin/auth');
const {getFirestore}=require('firebase-admin/firestore');
const {update84,check,refresh,change,view,fresh,ranks}=require('./engine.cjs');
const uidOK=id=>typeof id==='string'&&/^[a-zA-Z0-9_-]{10,128}$/.test(id);
async function execute(db,uid,x){
 check(uidOK(uid)&&x&&['view','story','profile','hide','wishlist','redraw','parry','scene','send','respond','heart','block','unblock','report'].includes(x.action));
 const target=x.target;
 if(target!==undefined)check(uidOK(target)&&target!==uid);
 const send=x.action==='send'||x.action==='redraw';
 if(x.action==='send'){
  check(uidOK(target)&&typeof x.gift==='boolean'&&Number.isInteger(x.item)&&x.item>=0&&x.item<(x.gift?7:4));
 }
 if(send)check(x.text===undefined||typeof x.text==='string'&&x.text.length<=240);
 if(send)check(typeof x.order==='string'&&/^[a-f0-9]{32}$/.test(x.order));
 return db.runTransaction(async tx=>{
  const now=Date.now(),doc=path=>db.doc(path);
  const read=async path=>(await tx.get(doc(path))).data();
  const court=await read('court17/'+uid);check(court,'member');
  check(!await read('suspended40/'+uid)&&!await read('courtHolds83/'+uid),'suspended');
  const orders='court81/'+uid+'/orders/'+x.order;
  const receipt=send&&await read(orders);
  if(receipt)check(receipt.target===target&&receipt.gift===!!x.gift&&receipt.item===(x.item??null)&&(receipt.op||'send')===x.action,'stale');
  const all=await tx.get(db.collection('court81').limit(101));check(all.size<=100,'full');
  const list=all.docs.map(d=>d.data());
  let m=list.find(z=>z.id===uid);
  if(!m){
   check(['profile','view','story'].includes(x.action)&&list.length<100,'profile');
   let root=uid,next=court.parent;
   for(let i=0;next;i++){
    check(i<100&&uidOK(next),'branch');root=next;next=(await read('court17/'+next))?.parent
   }
   m=fresh(uid,court.house,root,court.parent);list.push(m)
  }
  update84(list,now);
  if(Number.isSafeInteger(x.ack)&&x.ack>0&&x.ack<=m.serial84)m.parcels84=(m.parcels84||[]).filter(v=>v.n>x.ack);
  const b=list.find(z=>z.id===target);
  const peers=list.filter(z=>z.id!==uid);
  const paths=peers.flatMap(z=>[doc('blocks22/'+uid+'/people/'+z.id),doc('blocks22/'+z.id+'/people/'+uid),doc('suspended40/'+z.id),doc('courtHolds83/'+z.id)]);
  const denied=new Set();
  if(paths.length)(await tx.getAll(...paths)).forEach((snap,i)=>{if(snap.exists)denied.add(peers[Math.floor(i/4)].id)});
  if(x.action==='report')check(b?.visible&&m.visible&&!denied.has(target)&&!m.blocked.includes(target),'private');
  const evidence=x.action==='report'&&b?(b.links[uid]?.offer||b.links[uid]?.history?.[0]||null):null;
  refresh(m,x.books);ranks(list,now);
  let error=receipt?.error||'';
  if(!receipt){
   try{
    if(target&&denied.has(target)&&!['report','unblock','block'].includes(x.action))check(false,'private');
    change(m,b,x,now)
   }catch(e){if(!send||!e.reason)throw e;error=e.reason}
   if(send)tx.create(doc(orders),{op:x.action,error,at:now,item:x.item??null,gift:!!x.gift,target:target||''});
   if(x.action==='report'){
    check(['pressure','spam','other'].includes(x.kind));
    tx.create(db.collection('complaints81').doc(),{by:uid,target,kind:x.kind,at:now,evidence,status:'open'})
   }
   if(['block','report'].includes(x.action))tx.set(doc('blocks22/'+uid+'/people/'+target),{blocked:true});
   if(x.action==='unblock')tx.delete(doc('blocks22/'+uid+'/people/'+target));
  }
  ranks(list,now);
  for(const z of list){
   const old=all.docs.find(d=>d.id===z.id);
   if(!old||!require('node:util').isDeepStrictEqual(old.data(),z))
    tx.set(doc('court81/'+z.id),z)
  }
  return {...view(m,list.filter(z=>!denied.has(z.id)),now),error}
 })
}
// The account in the vault is distinct from the anonymous player session.
async function desk(db,user,x){
 const uid=user.uid, now=Date.now(), k=x.action;
 const staff=['queue83','approve83','deny83','close83','hold83','resume83'].includes(k);
 check(uidOK(uid),'auth');
 if(staff)check(user.email_verified===true&&user.firebase.sign_in_provider!=='anonymous','auth');
 else check(user.firebase.sign_in_provider==='anonymous','auth');
 return db.runTransaction(async tx=>{
  const get=async path=>(await tx.get(db.doc(path))).data();
  if(staff){
   check((await get('betaAdmins80/'+uid))?.active===true,'auth');
   if(k==='queue83'){
    const rows=async (name,field)=> (await tx.get(db.collection(name).where('status','==',field).limit(50))).docs.map(d=>({...d.data(),id:d.id}));
    return {waiting:await rows('applications83','pending'),reports:await rows('complaints81','open'),holds:await rows('courtHolds83','active')}
   }
   check(uidOK(x.id));
   if(k==='resume83'){
    tx.delete(db.doc('courtHolds83/'+x.id));return {ok:true}
   }
   if(k==='close83'||k==='hold83'){
    const ref=db.doc('complaints81/'+x.id), issue=(await tx.get(ref)).data();
    check(issue?.status==='open'&&uidOK(issue.target),'stale');
    if(k==='hold83')tx.set(db.doc('courtHolds83/'+issue.target),{status:'active',at:now,by:uid});
    tx.update(ref,{status:k==='hold83'?'held':'closed',handled:now,staff:uid});return {ok:true}
   }
  }
  const ref=db.doc('applications83/'+(staff?x.id:uid)), a=(await tx.get(ref)).data();
  if(staff){
   check(a?.status==='pending','stale');
   if(k==='deny83')tx.update(ref,{status:'declined'});
   else {
    const code=require('node:crypto').randomBytes(16).toString('hex');
    tx.create(db.doc('beta80/'+code),{owner:'',created:new Date(now)});
    tx.update(ref,{status:'approved',code,approved:now})
   }
   return {ok:true}
  }
  if(k==='apply83'&&!a){
   check(x.consent===true,'consent');
   tx.create(ref,{at:now,status:'pending'});return {status:'pending'}
  }
  if(a?.status==='approved'){
   const invite=await get('beta80/'+a.code);
   if(invite&&!invite.owner&&now-a.approved<14*86400000)return {status:'approved',code:a.code};
   return {status:invite?.owner?'used':'expired'}
  }
  return {status:a?.status||'none'}
 })
}
async function endpoint(req,res){
 const origin=req.headers.origin;
 if(!['https://silksociety.app','https://silk-society.web.app'].includes(origin))return res.status(403).end();
 res.set('Access-Control-Allow-Origin',origin);res.set('Vary','Origin');res.set('Cache-Control','no-store');
 res.set('Access-Control-Allow-Headers','Content-Type, Authorization');res.set('Access-Control-Allow-Methods','POST, OPTIONS');
 if(req.method==='OPTIONS')return res.status(204).end();
 if(req.method!=='POST'||!req.is('application/json')||!req.body||JSON.stringify(req.body).length>3000)return res.status(400).end();
 const app=getApps()[0]||initializeApp();
 try{
  const match=/^Bearer (.+)$/.exec(req.headers.authorization||'');check(match,'auth');
  const user=await getAuth(app).verifyIdToken(match[1],true);if(['apply83','status83','queue83','approve83','deny83','close83','hold83','resume83'].includes(req.body.action))
   return res.json(await desk(getFirestore(app),user,req.body));
  check(user.firebase.sign_in_provider==='anonymous','auth');
  res.json(await execute(getFirestore(app),user.uid,req.body))
 }catch(e){res.status(e.reason?403:503).json({error:e.reason||'unavailable'})}
}
exports.court81=endpoint;
exports.execute=execute;
