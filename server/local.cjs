'use strict';
// Serveur de recette exclusivement local. Aucun appel vers un projet réel.
const http=require('node:http');
const {initializeApp}=require('firebase-admin/app');
const {getAuth}=require('firebase-admin/auth');
const {getFirestore}=require('firebase-admin/firestore');
const {check,Rejected,ledger}=require('./ledger.cjs');
const local='127.0.0.1',projectId='demo-silk-society';
function init(){
 check(process.env.FIRESTORE_EMULATOR_HOST===local+':8787'&&
  process.env.FIREBASE_AUTH_EMULATOR_HOST===local+':9099','emulators-only');
 const app=initializeApp({projectId});
 const db=getFirestore(app),auth=getAuth(app);
 return {app,db,auth,book:ledger(db)}
}
async function execute(book,uid,body){
 check(body&&typeof body==='object'&&!Array.isArray(body));
 const keys=Object.keys(body).sort().join(',');
 if(keys==='action'&&body.action==='restore')return book.restore(uid);
 if(keys==='action'&&body.action==='welcome')
  return book.settle(uid,{channel:'demo',transaction:'welcome-'+uid,sku:'pearls.130',reversed:false});
 check(keys==='action,expected,id,sku'&&body.action==='buy');
 return book.buy(uid,body)
}
function server({auth,book}){
 return http.createServer(async(req,res)=>{
  const reply=(status,data)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(data))};
  const origin=req.headers.origin;
  if(req.headers.host!==local+':'+req.socket.localPort||req.url!=='/wallet41'||
    !['http://127.0.0.1:8080','http://localhost:8080'].includes(origin))return reply(403,{error:'origin'});
  res.setHeader('Access-Control-Allow-Origin',origin);
  res.setHeader('Access-Control-Allow-Headers','Authorization, Content-Type');
  res.setHeader('Access-Control-Allow-Methods','POST');
  if(req.method==='OPTIONS')return reply(204,{});
  if(req.method!=='POST'||req.headers['content-type']!=='application/json')return reply(400,{error:'invalid'});
  let user;
  try{
   const token=req.headers.authorization?.match(/^Bearer (\S+)$/)?.[1];
   const claims=await auth.verifyIdToken(token,true);
   user=await auth.getUser(claims.uid);
   check(!user.disabled&&user.emailVerified&&claims.email_verified===true&&claims.firebase.sign_in_provider==='password')
  }catch{return reply(401,{error:'auth'})}
  try{
   let raw='';
   for await(const chunk of req){check(raw.length+chunk.length<=1024);raw+=chunk}
   return reply(200,await execute(book,user.uid,JSON.parse(raw)))
  }catch(e){
   if(e instanceof Rejected)return reply(409,{error:e.message});
   if(e instanceof SyntaxError)return reply(400,{error:'invalid'});
   return reply(503,{error:'retry'})
  }
 })
}
if(require.main===module)server(init()).listen(8081,local,()=>console.log('Registre démo · 127.0.0.1:8081'));
module.exports={init,server,execute};
