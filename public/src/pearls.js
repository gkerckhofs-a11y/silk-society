// Simulation only. The client never submits payment or collection data.
const pearlShop=(()=>{
 const study=!!document.body?.classList.contains('study')
 const packs=[
  {name:'Bouton de rose',qty:150,cents:199},
  {name:'Camélia',qty:350,cents:399},
  {name:'Orchidée',qty:800,cents:799}
 ]
 const euro=cents=>(cents/100).toFixed(2).replace('.',',')+' €'
 const rows=()=>save.simOrders||[]
 const sum=key=>rows().reduce((n,r)=>n+(r[key]||0),0)
 const credit=()=>sum('qty')
 const session=()=>save.study
 function log(kind,value=''){
  if(!study)return
  const trial=session()
  trial.counts[kind]=(trial.counts[kind]||0)+1
  if(kind==='pack_consulte'||kind==='annulation'){const counts=(trial.byPack??={pack_consulte:{},annulation:{}})[kind];counts[value]=(counts[value]||0)+1}
  persist()
 }
 function purchased(name,cost){
  ;(save.simOrders??=[]).push({name,cost})
  log('article',name)
 }
 const warning='<p class="pNote">Simulation uniquement · Aucun débit réel</p>'
 const menu=()=>'<button class="pBanner" onclick="pearlShop.open()"><span class="pearlsMark" aria-hidden="true"></span><span><b>Le comptoir des perles</b><em>Packs simulés · Aucun débit réel</em></span><i>›</i></button>'
 let pending=null,order=null,serial=0
 function open(request=null){
  pending=request
  order=null
  log(request?'solde_insuffisant':'comptoir',request?.name)
  catalog()
 }
 function catalog(){
  const short=pending?pending.price-pearls():0
  const message=pending?'<p>'+escapeHtml(pending.name)+' · '+pending.price+' perles<br>Il vous manque <b>'+short+' perles</b>.</p>':''
  const offers=packs.map((p,i)=>'<button class="pOffer" onclick="pearlShop.select('+i+')"><span class="pearlsMark"></span><span><b>'+p.qty+' perles</b><em>'+p.name+' · '+euro(Math.round(100*p.cents/p.qty))+' / 100</em></span><strong>'+euro(p.cents)+'</strong></button>').join('')
  box('Solde · '+pearls()+' perles','Le comptoir des perles',warning+message+offers+
   (study?'<p class="pSmall">Première fin +30 perles · Chaque autre fin inédite +10.</p>':'<p class="pSmall">Vous pouvez aussi gagner 120 perles par nouvelle fin.</p>'),
   btn('Continuer sans pack','pearlShop.leave()','pill')+btn('Historique et solde','pearlShop.history()','pill'))
 }
 function select(i){
  if(order||!packs[i])return
  const p=packs[i]
  order={i,id:++serial}
  log('pack_consulte',p.name)
  const left=pending?pending.price-pearls()-p.qty:0
  box('Simulation · '+p.name,'Ajouter '+p.qty+' perles ?',warning+
   '<div class="pBill"><p>Prix simulé <b>'+euro(p.cents)+'</b></p><p>Solde actuel <b>'+pearls()+'</b></p><p>Nouveau solde <b>'+(pearls()+p.qty)+' perles</b></p><p>À payer <b>0,00 €</b></p></div>'+
   (pending?'<p>'+(left>0?'Il manquera encore '+left+' perles. ':'')+'L’article reste à confirmer séparément.</p>':''),
   btn('Simuler l’achat · '+euro(p.cents),'pearlShop.confirm('+order.id+')','cta')+btn('Annuler','pearlShop.cancel()','pill'))
 }
 function cancel(){
  if(order)log('annulation',packs[order.i].name)
  order=null;catalog()
 }
 function leave(){
  if(order)log('annulation',packs[order.i].name)
  order=null;pending=null;dlg.close()
 }
 function confirm(id){
  if(!order||id!==order.id||!dlg.open)return
  const p=packs[order.i]
  order=null
  if(rows().length>=100)return box("Essai","Limite de simulation","<p>Le registre est complet. Aucun débit.</p>")
  ;(save.simOrders??=[]).push({...p})
  log('pack_confirme',p.name)
  persist();if(study)collection.refresh();else vRender()
  const resume=pending?btn(pearls()>=pending.price?'Revoir mon article':'Revoir les packs','pearlShop.resume()','cta'):''
  box('Reçu de simulation','+'+p.qty+' perles',warning+'<p>Solde · '+pearls()+' perles</p><p>Montant simulé · '+euro(p.cents)+'</p>',resume+btn(study&&page!==4?'Fermer':'Retour à la boutique','pearlShop.leave()','pill'))
 }
 function resume(){
  if(!pending)return
  if(pearls()<pending.price)return catalog()
  if(pending.kind){const {kind}=pending;pending=null;return collection.offer(kind)}
  const {dress,i,replace}=pending
  pending=null;vConfirm(dress,i,replace)
 }
 function history(){
  const list=rows().slice().reverse().map(r=>'<p>'+escapeHtml(r.name)+'<b>'+(r.resale?'Reprise +'+r.resale+' perles':r.qty?'+'+r.qty+' · '+euro(r.cents):'−'+r.cost+' perles')+'</b></p>').join('')
  const reward=pearls()-startingPearls()-credit()-sum('resale')+(save.spent||0)
  box('Solde · '+pearls()+' perles','Mes perles',warning+
   '<div class="pBill"><p>Départ <b>'+startingPearls()+'</b></p><p>Récompenses <b>+'+reward+'</b></p><p>Packs <b>+'+credit()+'</b></p><p>Reventes <b>+'+sum('resale')+'</b></p><p>Utilisées <b>−'+(save.spent||0)+'</b></p><p>Total simulé <b>'+euro(sum('cents'))+'</b></p></div><h3>Achats de la collection</h3><div class="pBill">'+(list||'Aucune opération pour le moment.')+'</div>',
   (study?btn('Gagner des perles','rewardsUI.show()','cta'):'')+btn('Voir les packs','pearlShop.open()','cta')+btn('Fermer','pearlShop.leave()','pill'))
 }
 function quitOrder(){if(order)log('annulation',packs[order.i].name);order=null;pending=null}
 if(typeof dlg!=='undefined'&&dlg.addEventListener)dlg.addEventListener('close',()=>{if(!dlg.open)quitOrder()})
 return {study,credit,open,menu,select,cancel,confirm,leave,resume,history,purchased,log,rows,sum,euro}
})()
