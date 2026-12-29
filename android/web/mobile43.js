'use strict';
Object.assign(window.SilkEnglish,{
 'Mes rappels de lecture':'Reading reminders',
 'The Social Season · V0.43 · Aucun paiement réel':'The Social Season · V0.43 · No real payments',
 'Laboratoire Google Play · Carte de test uniquement.':'Google Play lab · Test card only.',
 'Vérifier mes achats Google Play':'Check my Google Play purchases'
});
window.Mobile43=(()=>{
 let owner,account;
 const current=()=>window.firebase?.apps?.find(a=>a.name==='vault21')?.auth().currentUser;
 const t=(fr,en)=>SilkLanguage.current()==='fr'?fr:en;
 function bind(user,id){
  if(current()!==user)return;
  owner=user;account=id;
  SilkDevice.recover(id)
 }
 function shop(){
  return '<section translate="no"><h3>Google Play</h3><p>'+
   t('Compte de licence requis. Annulez si Google ne propose pas une carte de test.','A license tester account is required. Cancel unless Google offers a test card.')+'</p>'+
   packs.map(([,n])=>small('economy:play:'+n,n+t(' perles · Test',' pearls · Test'))).join('')+'</section>'
 }
 function order(user,n){
  if(user!==current()||user!==owner||!user.emailVerified||!packs.some(([,amount])=>String(amount)===n))return;
  SilkDevice.order(account,'pearls.'+n)
 }
 async function receipt(id,sku,token){
  const u=current();
  if(!u||owner!==u||account!==id||!u.emailVerified)return;
  try{
   const jwt=await u.getIdToken();
   if(current()!==u)return;
   const res=await fetch('https://europe-west1-silk-society.cloudfunctions.net/wallet43',{
    method:'POST',redirect:'error',headers:{Authorization:'Bearer '+jwt,'Content-Type':'application/json'},
    body:JSON.stringify({action:'play',sku,token}),signal:AbortSignal.timeout(25000)});
   if(!res.ok)throw Error();
   if(current()===u)toast(t('Achat de test vérifié. Restaurez le registre pour actualiser le solde.','Test purchase verified. Restore the ledger to refresh your balance.'))
  }catch{if(current()===u)toast(t('Achat non confirmé. Rouvrez le registre pour réessayer.','Purchase not confirmed. Reopen the ledger to retry.'))}
 }
 function backPress(){
  if(modal.open)act('close');
  else if(data.p&&(data.page!=='library'||libraryTab!=='books'))act('library');
  else if(!data.p&&['houses','faces','talents','sign'].includes(data.page))act('previous');
  else return false;
  return true
 }
 return {backPress,order,bind,shop,receipt}
})();
