'use strict';
const {createHash}=require('node:crypto');
const {FieldValue}=require('firebase-admin/firestore');
const {articles,credits}=require('./catalog.cjs');
class Rejected extends Error {}
function check(ok,code='invalid'){if(!ok)throw new Rejected(code)}
const hash=value=>createHash('sha256').update(value).digest('hex');
const empty=()=>({balance:0,revision:0,owned:{},recent:[]});
function snapshot(w){
 return {balance:w.balance,revision:w.revision,owned:Object.keys(w.owned),recent:w.recent}
}
function record(t,ref,w,doc,kind,sku,delta){
 const revision=w.revision+1,balance=w.balance+delta;
 check(Number.isSafeInteger(balance)&&Number.isSafeInteger(revision),'limit');
 const entry={revision,kind,sku,delta,balance};
 Object.assign(w,{balance,revision,recent:[entry,...w.recent].slice(0,12)});
 t.set(ref,w);
 t.create(doc,{...entry,at:FieldValue.serverTimestamp()});
 return snapshot(w)
}
function ledger(db){
 const account=uid=>db.collection('wallet41').doc(uid);
 async function restore(uid){
  return snapshot((await account(uid).get()).data()||empty())
 }
 async function buy(uid,{sku,id,expected}){
  const item=articles.get(sku);
  check(item&&typeof id==='string'&&/^[a-f0-9]{32}$/.test(id));
  const ref=account(uid),op=ref.collection('entries').doc('debit-'+id);
  return db.runTransaction(async t=>{
   const [wallet,previous]=await t.getAll(ref,op);
   const w=wallet.data()||empty();
   if(previous.exists){
    check(previous.data().sku===sku&&previous.data().delta===-expected,'conflict');
    return snapshot(w)
   }
   check(expected===item.price,'price');
   check(!Object.hasOwn(w.owned,sku),'owned');
   // Aucun niveau ni résultat de récit n’est importé du coffre.
   if(item.level>1){
    const rank=(await t.get(db.doc('progress41/'+uid))).data()?.level;
    check(Number.isSafeInteger(rank)&&rank>=item.level,'level')
   }
   check(w.balance>=item.price,'funds');
   w.owned[sku]=id;
   return record(t,ref,w,op,'buy',sku,-item.price)
  })
 }
 // Exclusivement pour les adaptateurs serveur après contrôle de la preuve.
 // Un remboursement arrivé avant la confirmation interdit toute livraison ultérieure.
 async function settle(uid,{channel,transaction,sku,reversed,consumed=false}){
  const amount=credits.get(sku);
  check(['play','apple','demo'].includes(channel)&&amount&&typeof reversed==='boolean');
  check(typeof transaction==='string'&&transaction.length>0&&transaction.length<=4096);
  const key=hash(channel+'\0'+transaction),ref=account(uid),proof=db.doc('receipts41/'+key);
  return db.runTransaction(async t=>{
   const [wallet,receipt]=await t.getAll(ref,proof);
   const w=wallet.data()||empty(),old=receipt.data();
   if(old)check(old.uid===uid&&old.sku===sku,'conflict');
   if(old?.reversed||old&&!reversed)return {...snapshot(w),reversed:old.reversed};
   check(!consumed||reversed,'consumed');
   const delta=reversed?(old?-old.amount:0):amount;
   const kind=reversed?'refund':'credit';
   t.set(proof,{uid,channel,sku,amount:old?.amount??amount,reversed,at:FieldValue.serverTimestamp()});
   return {...record(t,ref,w,ref.collection('entries').doc(kind+'-'+key),kind,sku,delta),reversed}
  })
 }
 return {restore,buy,settle}
}
module.exports={ledger,check,Rejected};
