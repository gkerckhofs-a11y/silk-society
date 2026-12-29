'use strict';
const assert=require('node:assert/strict');
const {randomUUID}=require('node:crypto');
const {once}=require('node:events');
const firebase=require('firebase/compat/app').default;
require('firebase/compat/auth');require('firebase/compat/firestore');
const {init,server}=require('../server/local.cjs');
const {articles,credits}=require('../server/catalog.cjs');
const {reconcilePlay,reconcileApple}=require('../server/stores.cjs');
const {book,auth,db}=init();
const buy=(sku,expected=articles.get(sku)?.price)=>({action:'buy',sku,expected,id:randomUUID().replaceAll('-','')});
async function run(){
 assert.equal(articles.size,306);assert.equal(credits.size,6);
 const s=server({book,auth}).listen(0,'127.0.0.1');await once(s,'listening');
 const url='http://127.0.0.1:'+s.address().port+'/wallet41';
 const client=firebase.initializeApp({apiKey:'demo',projectId:'demo-silk-society'});
 client.auth().useEmulator('http://127.0.0.1:9099',{disableWarnings:true});
 const fs=client.firestore();fs.useEmulator('127.0.0.1',8787);
 const {user}=await client.auth().createUserWithEmailAndPassword(randomUUID()+'@example.test',randomUUID());
 const uid=user.uid;
 let token=await user.getIdToken();
 async function call(data,status=200,origin='http://127.0.0.1:8080'){
  const r=await fetch(url,{method:'POST',headers:{origin,authorization:'Bearer '+token,'content-type':'application/json'},body:JSON.stringify(data)});
  const body=await r.json();assert.equal(r.status,status,JSON.stringify(body));return body
 }
 const restore={action:'restore'},welcome={action:'welcome'};
 await call(restore,401);await call(restore,403,'https://example.test');
 await auth.updateUser(uid,{emailVerified:true});
 await user.reload();token=await user.getIdToken(true);
 await fs.doc('vault21/'+uid).set({payload:'{"coins":99999,"level":9,"owned":["ivy"]}',rev:1,updated:firebase.firestore.FieldValue.serverTimestamp()});
 assert.equal((await call(restore)).balance,0);
 for(const path of ['wallet41/'+uid,'wallet41/'+uid+'/entries/a','receipts41/a','progress41/'+uid]){
  for(const op of [()=>fs.doc(path).get(),()=>fs.doc(path).set({balance:99999,level:9})])await assert.rejects(op,e=>e.code==='permission-denied')
 }
 await call({...welcome,uid},409);await call({action:'credit',amount:500},409);await call({action:'refund'},409);
 assert.equal((await call(welcome)).balance,130);assert.equal((await call(welcome)).balance,130);
 const order=buy('item.sage');
 await call({...order,expected:1},409);await call({...order,uid},409);await call(buy('item.unknown',10),409);
 assert.equal((await call(buy('item.amethyst'),409)).error,'level');
 const twins=await Promise.all([call(order),call(order)]);
 assert.deepEqual(twins[0],twins[1]);assert.equal(twins[0].balance,105);
 assert.equal((await call({...buy('secret.LE'),id:order.id},409)).error,'conflict');
 await call(buy('item.sage'),409);
 assert.equal((await call(buy('secret.CE04'))).balance,85);
 const race=await Promise.allSettled([book.buy(uid,buy('secret.LE')),book.buy(uid,buy('secret.LB'))]);
 assert.equal(race.filter(x=>x.status==='fulfilled').length,1);assert.equal(race.find(x=>x.status==='rejected').reason.message,'funds');
 const state=await call(restore);
 assert.equal(state.balance,35);assert.equal(state.owned.length,3);assert.equal(state.revision,4);
 assert.equal((await call(order)).balance,35);
 assert.equal((await db.collection('wallet41/'+uid+'/entries').get()).size,4);
 assert.equal((await book.restore(randomUUID())).balance,0);
 const lab=firebase.initializeApp({apiKey:'demo',projectId:'demo-silk-society'},'play43');
 lab.auth().useEmulator('http://127.0.0.1:9099',{disableWarnings:true});
 lab.firestore().useEmulator('127.0.0.1',8787);
 const {user:tester}=await lab.auth().createUserWithEmailAndPassword(randomUUID()+'@example.test',randomUUID());
 await auth.updateUser(tester.uid,{emailVerified:true});await tester.reload();
 await require('./server43.cjs')({db,auth,uid:tester.uid,token:await tester.getIdToken(true),fs:lab.firestore()});
 await auth.updateUser(uid,{disabled:true});await call(restore,401);
 console.log('OK · vérification du compte, isolation du coffre, accès directs refusés, achats concurrents et restauration');
 await stores();
 if(process.env.WALLET_CHROME){
  const email=randomUUID()+'@example.test',password=randomUUID();
  const test=await auth.createUser({email,password,emailVerified:true});
  const local=server({book,auth}).listen(8081,'127.0.0.1');await once(local,'listening');
  const proc=require('node:child_process').spawn(process.env.WALLET_CHROME,['tests/mobile41.py'],
   {stdio:'inherit',env:{...process.env,TEST_EMAIL:email,TEST_PASS:password}});
  const [code]=await once(proc,'close');assert.equal(code,0);
  assert.equal((await book.restore(test.uid)).revision,3);local.close()
 }
 s.close()
}
async function stores(){
 const customer={uid:randomUUID(),account:randomUUID()},sku='pearls.40',token=randomUUID();
 const response={purchaseType:0,purchaseState:0,consumptionState:0,obfuscatedExternalAccountId:customer.account,productId:sku};
 let attempts=0;
 const play={get:async()=>response,consume:async()=>{if(++attempts===1)throw Error('offline');response.consumptionState=1}};
 const processPlay=()=>reconcilePlay(book,play,customer,sku,token);
 for(const change of [{purchaseState:2},{purchaseType:1},{quantity:2},{obfuscatedExternalAccountId:randomUUID()},{productId:'pearls.130'}]){
  await assert.rejects(reconcilePlay(book,{get:async()=>({...response,...change})},customer,sku,token),/proof/)
 }
 assert.equal((await book.restore(customer.uid)).balance,0);
 await assert.rejects(processPlay(),/offline/);
 assert.equal((await processPlay()).balance,40);assert.equal((await processPlay()).balance,40);assert.equal(attempts,2);
 await assert.rejects(reconcilePlay(book,play,{...customer,uid:randomUUID()},sku,token),/conflict/);
 await book.buy(customer.uid,buy('item.sage'));response.purchaseState=1;
 assert.equal((await processPlay()).balance,-25);assert.equal((await processPlay()).balance,-25);
 response.purchaseState=0;assert.equal((await processPlay()).balance,-25);
 await assert.rejects(book.buy(customer.uid,buy('secret.CE04')),/funds/);
 const id=String(Date.now()),receipt={transactionId:id,productId:'pearls.130',quantity:1,appAccountToken:customer.account,
  type:'Consumable',environment:'Sandbox',inAppOwnershipType:'PURCHASED'};
 const apple={get:async()=>receipt};
 const processApple=()=>reconcileApple(book,apple,customer,id);
 await assert.rejects(reconcileApple(book,apple,{...customer,account:randomUUID()},id),/proof/);
 await assert.rejects(reconcileApple(book,{get:async()=>{throw Error('signature')}},customer,id),/signature/);
 assert.equal((await processApple()).balance,105);assert.equal((await processApple()).balance,105);
 receipt.revocationDate=Date.now();assert.equal((await processApple()).balance,-25);
 const late={channel:'apple',transaction:id+'9',sku,reversed:true};
 await book.settle(customer.uid,late);assert.equal((await book.settle(customer.uid,{...late,reversed:false})).balance,-25);
 console.log('OK · réponses boutiques simulées, reprise après interruption, refus des doublons et annulations hors ordre')
}
run().then(()=>process.exit(0),err=>{console.error(err);process.exit(1)});
