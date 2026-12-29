'use strict';
const {ledger,Rejected,check}=require('./ledger.cjs');
const {reconcilePlay}=require('./stores.cjs');
const origin='https://silk-society.web.app';
const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
function handler({auth,db,play}){
 const book=ledger(db);
 return async(req,res)=>{
  res.set('Cache-Control','no-store');
  const fail=(status,error)=>res.status(status).json({error});
  if(req.headers.origin!==origin)return fail(403,'origin');
  res.set('Access-Control-Allow-Origin',origin);
  res.set('Access-Control-Allow-Headers','Authorization, Content-Type');
  res.set('Access-Control-Allow-Methods','POST');
  if(req.method==='OPTIONS')return res.status(204).end();
  if(req.method!=='POST'||!req.is('application/json')||!req.rawBody||req.rawBody.length>5120)
   return fail(400,'invalid');
  const body=req.body;
  if(!body||typeof body!=='object'||Array.isArray(body))return fail(400,'invalid');
  const keys=Object.keys(body).sort().join(',');
  if(!(body.action==='restore'&&keys==='action'||body.action==='buy'&&keys==='action,expected,id,sku'||
    body.action==='play'&&keys==='action,sku,token'))return fail(400,'invalid');
  let uid;
  try{
   const jwt=req.headers.authorization?.match(/^Bearer (\S{1,8192})$/)?.[1];
   check(jwt);
   const claims=await auth.verifyIdToken(jwt,true);
   check(claims.email_verified===true&&claims.firebase?.sign_in_provider==='password');
   uid=claims.uid;
   check(typeof uid==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(uid));
  }catch{return fail(401,'auth')}
  try{
   // L’accès expire indépendamment du jeton Firebase. Aucun auto-enrôlement.
   const [tester,suspended]=await db.getAll(db.doc('playTesters43/'+uid),db.doc('suspended40/'+uid));
   const {account,until}=tester.data()||{};
   if(suspended.exists||!uuid.test(account)||!(until?.toMillis?.()>Date.now()))return fail(403,'tester');
   if(body.action==='restore')return res.json({...await book.restore(uid),account});
   if(body.action==='buy')return res.json(await book.buy(uid,body));
   return res.json(await reconcilePlay(book,play,{uid,account},body.sku,body.token));
  }catch(e){
   if(e instanceof Rejected)return fail(409,e.message);
   return fail(503,'retry')
  }
 }
}
module.exports={handler,origin};
