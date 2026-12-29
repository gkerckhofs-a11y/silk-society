'use strict';
// Adaptateurs sans route publique. Aucune clé, aucun identifiant d'application par défaut.
const {GoogleAuth}=require('google-auth-library');
const {check}=require('./ledger.cjs');
const {credits}=require('./catalog.cjs');

// L'identifiant opaque UUID est attribué au compte par le serveur, jamais choisi par le client.
function binding(account){
 check(typeof account==='string'&&/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(account),'account')
}
function playApi(packageName){
 check(/^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)+$/.test(packageName));
 const auth=new GoogleAuth({scopes:['https://www.googleapis.com/auth/androidpublisher']});
 const url=(sku,token)=>'https://androidpublisher.googleapis.com/androidpublisher/v3/applications/'+packageName+
  '/purchases/products/'+encodeURIComponent(sku)+'/tokens/'+encodeURIComponent(token);
 return {
  get:async(sku,token)=>(await auth.request({url:url(sku,token),timeout:10000})).data,
  consume:async(sku,token)=>auth.request({method:'POST',url:url(sku,token)+':consume',timeout:10000})
 }
}
function appleApi({key,keyId,issuer,bundleId,roots}){
 const {AppStoreServerAPIClient,SignedDataVerifier,Environment,Type,InAppOwnershipType}=require('@apple/app-store-server-library');
 check(roots?.length>0&&bundleId);
 const client=new AppStoreServerAPIClient(key,keyId,issuer,bundleId,Environment.SANDBOX);
 const verifier=new SignedDataVerifier(roots,true,Environment.SANDBOX,bundleId);
 return {get:async id=>{
  const {signedTransactionInfo}=await client.getTransactionInfo(id);
  check(signedTransactionInfo);
  return verifier.verifyAndDecodeTransaction(signedTransactionInfo)
 }}
}
// Uniquement pour la recette. Les preuves sont relues à la source, y compris au remboursement.
async function reconcilePlay(book,api,{uid,account},sku,token){
 binding(account);
 check(credits.has(sku)&&typeof token==='string'&&/^[A-Za-z0-9._~+=-]{5,4096}$/.test(token));
 const p=await api.get(sku,token);
 check(p.purchaseType===0&&p.obfuscatedExternalAccountId===account&&
  (p.productId===undefined||p.productId===sku)&&(p.purchaseToken===undefined||p.purchaseToken===token)&&
  (p.quantity===undefined||p.quantity===1)&&[0,1].includes(p.purchaseState)&&[0,1].includes(p.consumptionState),'proof');
 const result=await book.settle(uid,{channel:'play',transaction:token,sku,reversed:p.purchaseState===1,consumed:p.consumptionState===1});
 // Si la consommation échoue, rejouer la même requête sans recréditer.
 if(!result.reversed&&p.consumptionState===0)await api.consume(sku,token);
 return result
}
async function reconcileApple(book,api,{uid,account},id){
 const {AppStoreServerAPIClient,SignedDataVerifier,Environment,Type,InAppOwnershipType}=require('@apple/app-store-server-library');
 binding(account);
 check(typeof id==='string'&&/^\d{1,40}$/.test(id));
 const p=await api.get(id);
 check(p.transactionId===id&&p.environment===Environment.SANDBOX&&p.appAccountToken===account&&
  p.inAppOwnershipType===InAppOwnershipType.PURCHASED&&p.type===Type.CONSUMABLE&&p.quantity===1&&credits.has(p.productId),'proof');
 return book.settle(uid,{channel:'apple',transaction:id,sku:p.productId,reversed:p.revocationDate!=null})
}
module.exports={playApi,appleApi,reconcilePlay,reconcileApple};
