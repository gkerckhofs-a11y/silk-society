// One wallet per test. Only the active reader's fields are loaded by the RPG engine.
const collection=(()=>{
 const next=gentleman?'victoria':'julian', other=gentleman?'Lady Victoria':'Lord Julian'
 const heroPrice=350, episodePrice=250
 const titles=gentleman?'Lot n° 17 et Le cygne de porcelaine':'La septième loge et La marée des disparus'
 const art=(key)=>window.testArt?.[key]||key
 const face=()=>'<img alt="" src="'+art(next+'-art/d2.webp')+'">'
 const wallet=()=>btn('◇ '+pearls()+' perles','ledger()','pill')
 let filter=0,shopTab=0
 function tabs(list,selected,fn){
  return '<div class="sTabs">'+list.map((name,i)=>'<button aria-pressed="'+(selected===i)+'" onclick="collection.'+fn+'('+i+')">'+name+'</button>').join('')+'</div>'
 }
 function navigation(n){
  nav.innerHTML=['Bibliothèque','Boudoir','Boutique'].map((t,i)=>{
   const k=[0,1,4][i]
   return '<button '+(k===n?'class="on" aria-current="page"':'')+' onclick="go('+k+')">'+icon(k)+t+'</button>'
  }).join('')
 }
 function heading(section){
  document.querySelector('.sWallet').innerHTML=wallet()
  return '<div class="row sTop">'+btn(vArt('d',vState.gown,'')+'<span>'+modelName+'<small>Niveau '+level()+' · Changer ›</small></span>','collection.cast()','sPlayer')+'</div><h1>'+section+'</h1>'
 }
 function castCard(){
  return '<div class="sCast">'+face()+'<div><small>'+(save.companion?'Dans ma collection':'Nouveau personnage')+'</small><h3>'+other+'</h3><p>'+titles+'</p><p>'+(save.companion?'Retrouver sa progression et ses tenues.':'Premier récit inclus, suite vendue séparément. Équipement et progression individuels.')+'</p>'+
   btn(save.companion?'Jouer avec '+other:'Débloquer · '+heroPrice+' perles',save.companion?'collection.switchHero()':"collection.offer('hero')",'cta')+'</div></div>'
 }
 function cast(){
  box('Solde commun · '+pearls()+' perles','Mes personnages','<p>Vous incarnez '+modelName+'. Vos lectures et vos objets restent associés à ce personnage.</p>'+castCard())
 }
 function switchHero(){
  if(!save.companion||switchHero.pending)return
  const {study,spent=0,simOrders=[],companion,...active}=save
  const swapped={...companion,companion:active,spent,simOrders,study:{...study,first:study.first||study.model,model:next}}
  if(!studyWrite(swapped))return box('Changement impossible','Stockage indisponible','<p>Votre personnage actuel reste actif. Autorisez le stockage dans cet onglet pour changer de personnage.</p>')
  switchHero.pending=true
  location.replace('#'+next)
 }
 function library(i=filter){
  filter=i
  main.className='victoria sLibrary'+(gentleman?' julian':'')
  const known=hasSerial()
  const books=[
   {id:vStory,art:gentleman?10:35,genre:'Secrets de famille',tag:'I',label:'Offert',desc:gentleman?'Un an après la mort d’Iris, une main familière écarte le rideau de la loge condamnée.':'Aux enchères de Bath, on vend votre lettre la plus intime. Celle que vous n’avez jamais envoyée.',owned:true},
   {id:serialId,art:gentleman?64:81,genre:'After Midnight',tag:'II',label:known?'Acquis':episodePrice+' perles',desc:gentleman?'Au large de Dublin, une pièce de théâtre fait disparaître ses comédiens. Hugh est le prochain.':'Au bal masqué des bains, votre double s’apprête à épouser Gabriel. Vous avez jusqu’à onze heures.',owned:known}
  ]
  const visible=books.filter((b,j)=>!i||i===j+1||i===3&&b.owned)
  const cards=visible.map(b=>{
   const p=save.books?.[b.id],done=save.collections?.[b.id]?.includes(p?.id),isFirst=b.id===vStory
   const label=!b.owned?'Lire l’extrait gratuit':done?'Revoir la fin':p?'Reprendre l’épisode '+b.tag:'Lire l’épisode '+b.tag
   return '<article class="sBook"><div class="sArt">'+scenePicture({title:bookNames[b.id],art:b.art})+'<span>'+b.label+'</span></div><div class="sBody"><small>Épisode '+b.tag+' · '+b.genre+'</small><h2>'+bookNames[b.id]+'</h2><p>'+b.desc+'</p><div class="sBuy">'+btn(label,b.owned?"openVolume('"+b.id+"')":"previewSerial()",isFirst?'cta startStory':'cta')+(b.owned?'':btn('Acheter · '+episodePrice+' perles','offerSerial()','pill'))+'</div></div></article>'
  }).join('')
  main.innerHTML=heading('Bibliothèque')+tabs(['Tout','Secrets de famille','After Midnight','Mes livres'],filter,'library')+'<div class="sBooks">'+cards+'</div><div class="actions">'+btn('Carnet des aventures','openShelf()')+btn('Mes personnages','collection.cast()')+'</div>'
 }
 function offer(kind){
  const hero=kind==='hero',price=hero?heroPrice:episodePrice,name=hero?other:bookNames[serialId]
  if(hero?save.companion:hasSerial())return
  const cost='<div class="pBill"><p>Solde commun <b>'+pearls()+' perles</b></p><p>Prix <b>'+price+' perles</b></p>'+(pearls()>=price?'<p>Après achat <b>'+(pearls()-price)+' perles</b></p>':'')+'</div>'
  box('Simulation · Aucun débit réel',name,'<p>'+(hero?'Inclut son premier livre, sa tenue initiale et deux objets. Le solde est partagé entre les deux personnages.':'Épisode II de '+modelName+'. Toutes les relectures sont incluses.')+'</p>'+cost+(price>pearls()?'<p>Il vous manque '+(price-pearls())+' perles.</p>':''),
   btn(price>pearls()?'Voir les packs':'Confirmer · '+price+' perles',"collection.confirm('"+kind+"')",'cta')+btn('Annuler',hero?'dlg.close()':'declineSerial()'))
 }
 function confirm(kind){
  const hero=kind==='hero',price=hero?heroPrice:episodePrice,name=hero?other:bookNames[serialId]
  if(!dlg.open||!['hero','episode'].includes(kind)||(hero?save.companion:hasSerial()))return
  if(pearls()<price)return pearlShop.open({kind,price,name})
  if(hero){
   const {study:unused,...character}=freshStudy(next)
   save.companion=character
  }else (save.episodes??={})[serialId]='pearls'
  save.spent=(save.spent||0)+price
  pearlShop.purchased(name,price)
  pearlShop.log(hero?'personnage_achat':'suite_achat')
  persist()
  if(!hero)return openVolume(serialId)
  refresh()
  box('Personnage débloqué',other,'<p>'+titles+'</p><p>Votre premier récit est disponible. Solde commun · '+pearls()+' perles.</p>',btn('Jouer avec '+other,'collection.switchHero()','cta')+btn('Rester avec '+modelName,'dlg.close()'))
 }
 function shop(i){
  shopTab=i;vPreview=vState.gown;vRender()
 }
 function refresh(){
  if(page===0)library()
  else vRender()
 }
 function enter(n){
  navigation(n)
  if(n===0){library(0);return true}
  if(n===4)shopTab=window.readingShop?1:0
  return false
 }
 function finishRoom(){
  const store=page===4
  const mirror=main.querySelector('.vMirror'),boxEl=main.querySelector('.vBox')
  const head=heading(store?'Boutique':'Boudoir')
  if(store){
   boxEl.querySelector('.actions').remove()
   main.querySelector('.vLayout').insertAdjacentHTML('beforebegin',head+pearlShop.menu()+tabs(['Tenues','Objets','Personnages'],shopTab,'shop'))
   if(shopTab===2)main.querySelector('.vLayout').innerHTML=castCard()
   else{
    if(shopTab===1)mirror.remove()
    else boxEl.remove()
    main.querySelector('.vLayout').classList.add('sSingle')
   }
  }else{
   main.querySelector('.vLayout').insertAdjacentHTML('beforebegin',head+'<div class="actions">'+btn('Ma fiche','collection.sheet()')+btn('Mon carnet','openShelf()')+'</div>')
   boxEl.querySelector('.actions').remove()
  }
 }
 function sheet(){
  const r=dance.stats(save)
  const specialty=pathways[save.paths?.[serialId]]
  const rows=traits.map((t,k)=>'<p><b>'+t+' · '+total(k)+'</b><br><small>Base '+save.base[k]+' · Récits +'+gained(k)+' · Équipement +'+vBuff(k)+'</small></p>').join('')
  box('Niveau '+level()+' · '+r.rank,modelName,'<p>'+r.fame+' de réputation · '+r.endings+' fins découvertes</p><p>'+(specialty?'Spécialité · '+specialty[1]:'Spécialité à choisir dans l’épisode II')+'</p>'+rows+'<h3>Équipement porté</h3>'+vLoad().map(a=>'<p>'+a[0]+' · '+vBonus(a)+'</p>').join(''),btn('Mon carnet','openShelf()')+btn('Tester le tarot','tarotStart()'))
 }
 return {enter,library,shop,refresh,cast,switchHero,offer,confirm,finishRoom,sheet,episodePrice}
})()
