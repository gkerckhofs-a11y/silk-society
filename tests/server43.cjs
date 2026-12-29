'use strict';
const assert=require('node:assert/strict');
const {randomUUID}=require('node:crypto');
const {handler,origin}=require('../server/wallet43.cjs');

module.exports=async({db,auth,token,uid,fs})=>{
 const account=randomUUID(),ref=db.doc('playTesters43/'+uid);
 const valid={account,until:new Date(Date.now()+3600000)};
 const purchase={action:'play',sku:'pearls.40',token:randomUUID()};
 let refunded=false,consumed=false,real=true;
 const play={
  get:async()=>({purchaseType:real?1:0,consumptionState:consumed?1:0,purchaseState:refunded?1:0,
    productId:purchase.sku,obfuscatedExternalAccountId:account}),
  consume:async()=>{consumed=true}
 };
 const call=handler({db,auth,play});
 async function test(body,expect=200,site=origin,jwt=token){
  const req={method:'POST',headers:{origin:site,authorization:'Bearer '+jwt},is:x=>x==='application/json',
   rawBody:Buffer.from(JSON.stringify(body)),body};
  const res={code:200,status(code){this.code=code;return this},set(){},json(data){this.data=data}};
  await call(req,res);
  assert.equal(res.code,expect,JSON.stringify(res.data));return res.data
 }
 const restore={action:'restore'};
 await test(restore,401,origin,'bad');
 await test(restore,403,'https://example.test');
 await test(restore,403);
 await assert.rejects(fs.doc(ref.path).set(valid),e=>e.code==='permission-denied');
 await ref.set({...valid,until:new Date(0)});await test(restore,403);
 await ref.set(valid);await assert.rejects(fs.doc(ref.path).get(),e=>e.code==='permission-denied');
 await db.doc('suspended40/'+uid).set({blocked:true});await test(restore,403);
 await db.doc('suspended40/'+uid).delete();
 await test({action:'welcome'},400);await test({...restore,uid},400);
 await test({...purchase,account},400);await test(purchase,409);
 assert.equal(consumed,false);
 const base=await test(restore);
 assert.equal(base.account,account);assert.equal(base.balance,0);
 real=false;
 assert.equal((await test(purchase)).balance,40);
 assert.equal(consumed,true);
 assert.equal((await test(purchase)).balance,40);
 const order={action:'buy',id:randomUUID().replaceAll('-',''),sku:'item.sage',expected:25};
 assert.equal((await test(order)).balance,15);assert.equal((await test(order)).balance,15);
 assert.deepEqual((await test(restore)).owned,['item.sage']);
 refunded=true;assert.equal((await test(purchase)).balance,-25);
 await ref.delete();await test(restore,403);
 console.log('OK wallet43 · testeur, expiration, suspension, restauration, rejet achat réel, consommation et remboursement simulés')
};
