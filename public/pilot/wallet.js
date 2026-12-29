'use strict';
// Laboratoire local. Les droits du compte ne sont jamais copiés dans un profil de jeu.
window.Wallet41=(()=>{
 if(!window.SilkEnvironment?.emulator||location.protocol!=='http:'||location.port!=='8080')return;
 let busy=false,offer=null;
 const user=()=>window.firebase?.apps?.find(a=>a.name==='vault21')?.auth().currentUser;
 const link=sku=>user()?.emailVerified?small('economy:quote:'+sku,'Essayer avec les perles de test du compte'):'';
 const backToBook=()=>back('economy:restore','Mon registre de test');
 const label=sku=>{
  const [type,key]=sku.split('.');
  if(type==='item')return goods[key][0];
  if(type==='pearls')return 'Écrin de test';
  const src=key.slice(1);
  return nature35[key[0]]+' · '+stories[src[0]].short+(src.length>1?' · '+src:'')
 };
 function detail(sku){
  const [type,key]=sku.split('.');
  if(type==='item')return art(key,'','detail')+'<p>'+esc(goods[key][4]||goods[key][0])+'</p>';
  const src=key.slice(1),s=secrets35[src[0]];
  return para(key[0]==='L'?s.lettre:key[0]==='C'?conseils34[src[0]][src][1]:s.scenes[src][1])
 }
 function show(w,note){
  let h='<p class="box">Recette locale · Aucun paiement réel. Les perles et les collections de ce test restent séparées du personnage.</p>'+
   '<h3>'+w.balance+' perles de test</h3>'+(note?'<p role="status">'+esc(note)+'</p>':'');
  if(!w.revision)h+=main('economy:welcome','Recevoir 130 perles de test · Gratuit');
  else h+='<h3>Ma collection</h3>'+w.owned.map(s=>small('economy:read:'+s,esc(label(s)))).join('')+
   '<p>Dans les fiches des objets et des secrets, choisissez « Essayer avec les perles de test du compte ».</p>'+
   ['item.sage','secret.LE'].filter(s=>!w.owned.includes(s)).map(s=>small('economy:quote:'+s,esc(label(s)))).join('');
  h+=small('economy:restore','Restaurer mes achats')+'<h3>Dernières opérations</h3>'+
   w.recent.map(e=>'<p class="split">'+esc(label(e.sku))+'<b>'+plus(e.delta)+'</b></p>').join('');
  pop('Registre de test',h+back('vault:open','Mon coffre'))
 }
 async function action(k,sku){
  if(busy)return;
  const u=user();
  if(!u?.emailVerified)return window.Vault.action('open');
  const pending=offer;offer=null;
  const body={action:'restore'};
  if(k==='welcome')body.action='welcome';
  if(k==='confirm'){
   if(!pending||pending.uid!==u.uid||pending.sku!==sku)return;
   Object.assign(body,{action:'buy',sku,id:pending.id,expected:pending.expected})
  }
  busy=true;
  const marker=modal.firstChild;
  const active=()=>user()===u&&modal.open&&modal.firstChild===marker;
  try{
   const token=await u.getIdToken();
   if(!active())return;
   const response=await fetch('http://127.0.0.1:8081/wallet41',{method:'POST',redirect:'error',
    headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(10000)});
   const w=await response.json();
   if(!active())return;
   if(!response.ok){
    const reason={funds:'Solde insuffisant.',owned:'Déjà dans votre collection.',price:'Prix modifié. Vérifiez le nouveau prix.',level:'Niveau du compte insuffisant. Le niveau du jeu local ne compte pas ici.',auth:'Reconnectez-vous au coffre avec une adresse vérifiée.'};
    return pop('Registre de test','<p>'+esc(reason[w.error]||'Opération non confirmée. Consultez le registre.')+'</p>'+backToBook())
   }
   if(k==='read'||k==='quote'){
    if(w.owned.includes(sku))return pop(label(sku),detail(sku)+backToBook());
    if(k==='read')return show(w,'Cette acquisition ne figure pas dans votre registre.');
    const [type,key]=sku.split('.'),expected=type==='item'?goods[key][1]:prix35[key[0]];
    const left=w.balance-expected;
    offer={sku,expected,uid:u.uid,id:crypto.randomUUID().replaceAll('-','')};
    return pop(label(sku),'<p>Collection de test du compte · Aucun effet sur la partie locale. Aucune fin garantie.</p>'+
     '<p>Solde actuel · '+w.balance+' perles de test</p>'+
     (left>=0?'<p>Solde après achat · '+left+'</p>'+main('economy:confirm:'+sku,'Dépenser '+expected+' perles de test'):'<p>Prix · '+expected+' perles. Solde insuffisant.</p>')+backToBook())
   }
   show(w,k==='confirm'?'Acquisition enregistrée.':k==='restore'?'Registre relu sur le serveur.':'')
  }catch{
   if(active())pop('Registre indisponible','<p>Impossible de confirmer le solde. Restaurez vos achats avant de réessayer.</p>'+backToBook())
  }finally{busy=false}
 }
 return {action,link}
})();
