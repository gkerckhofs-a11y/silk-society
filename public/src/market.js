const market=(()=>{
 const names=gentleman?['Les manchettes d’émeraude','Le camée de York','Le monocle du juge','Vétiver impérial','Les gants de duel','La canne du marquis','La boussole de Cork','Le sceau de la Couronne']:['Les pendants de rubis','Les perles de Lisbonne','Le face-à-main','Nuit de saphir','Les gants de violette','La bourse de soie','Le journal de satin','Le miroir de poche']
 const notes=gentleman?[
  'Les initiales du joaillier sont gravées à l’envers. Hugh vous a fait promettre de ne jamais dire pourquoi.',
  'Une musicienne de York y a glissé son portrait avant de vous dire adieu.',
  'Le juge voyait à peine à trois pas. Pas une ligne de contrat ne lui échappait.',
  'Un peu de cette eau et vous voici de retour dans le jardin de votre mère.',
  'Le cuir garde la trace blanche d’une lame qui vous a manqué de peu.',
  'Le pommeau se dévisse pour dissimuler un petit billet.',
  'Même dans la brume, la pointe dorée désigne le nord.',
  'Un lion gravé dans l’or. Les plus bavards se taisent à sa vue.'
 ]:[
  'Le joaillier vous conseille de les porter les soirs où vous voulez qu’on se retourne.',
  'À chaque perle, la comtesse associait le nom d’un amour de jeunesse.',
  'Sous les dorures, une lentille grossit la plus fine des ratures.',
  'Le parfum du lilas après la pluie. Votre tante ignore encore le nom du parfumeur.',
  'Un défi brodé au poignet. « Osez. »',
  'Le fermoir claque assez fort pour interrompre une conversation indiscrète.',
  'Certaines pages portent l’empreinte de mots écrits sur la feuille précédente.',
  'La devise au revers vous rappelle que personne ne décide à votre place.'
 ]
 const catalog=[[75,3,1],[165,2,2],[60,1,1],[55,2,1],[65,0,1],[130,3,2],[190,1,3],[180,0,3]]
 catalog.forEach(([price,k,b],i)=>jewelsV.push([names[i],price,k,b,b===3?'Exceptionnel':b===2?'Rare':'Classique',notes[i]]))
 const departments=[
  ['Tenues','Robes et habits de soirée',null],
  ['Objets','Tous les accessoires',null],
  ['Personnages','Une autre destinée',null],
  ['Bijouterie','Parures et porte-bonheur',[6,7,0,3]],
  ['Parfumerie','Senteurs et souvenirs',[9,2]],
  ['Maroquinerie','Gants et accessoires',[10,11,13]],
  ['Curiosités','Enquête et relance',[8,12,4,1,5]],
  ['Revente','Récupérer des perles',null]
 ]
 const hero=()=>gentleman?'julian':'victoria'
 function image(i,title){
  const pos=i-6+(gentleman?8:0),file='scenes/market.webp'
  return '<span class="mArt" role="img" aria-label="'+escapeHtml(title)+'" style="background-image:url('+(window.testArt?.[file]||file)+');background-position:'+pos%4*100/3+'% '+Math.floor(pos/4)*100/3+'%"></span>'
 }
 function departmentsView(){
  const imgs=[vArt('d',2,''),vArt('j',5,''),'<img src="'+(window.testArt?.[(gentleman?'victoria':'julian')+'-art/d2.webp']||(gentleman?'victoria':'julian')+'-art/d2.webp')+'" alt="">',image(6,''),image(9,''),image(10,''),image(12,''),vArt('j',3,'')]
  return '<div class="mGrid">'+[0,3,4,5,6,1,2,7].map(i=>{
   const [label,desc]=departments[i]
   return '<button class="mDept" aria-label="'+label+'" onclick="collection.shop('+i+')">'+imgs[i]+'<span><strong>'+label+'</strong><small>'+desc+'</small></span></button>'
  }).join('')+'</div>'
 }
 function rack(ids,store){
  return '<div class="vRack mRack">'+ids.map(i=>{
   const j=jewelsV[i],own=vOwn(j),slot=vState.slots.indexOf(i)
   const status=slot>=0?'Équipé · '+(slot+1):own?'Dans mon écrin':'1 en stock'
   return '<button class="mProduct '+(slot>=0?'vSelected':'')+'" onclick="vDetail('+i+')">'+vArt('j',i,j[0])+'<strong>'+j[0]+'</strong><small>'+vBonus(j)+'</small><em>'+status+'</em><b>'+(own?(slot>=0?'Retirer':'Équiper'):'◇ '+j[1]+' perles')+'</b></button>'
  }).join('')+'</div>'
 }
 function stock(){
  return [...gowns,...jewelsV].filter(x=>x[1]&&vOwn(x))
 }
 function value(x){
  const order=pearlShop.rows().slice().reverse().find(o=>o.name===x[0]&&o.cost>0)
  return Math.floor((order?.cost||x[1])*40/100)
 }
 function resale(){
  const list=stock()
  return '<div class="mResale"><p>Reprise à 40 % du prix payé, arrondie à la perle inférieure. Les pièces revendues retournent en rayon. Les cadeaux, récits et objets d’histoire restent à vous.</p>'+
    (list.length?list.map(x=>{
     const dress=gowns.includes(x),i=(dress?gowns:jewelsV).indexOf(x)
     return btn(vArt(dress?'d':'j',i,x[0])+'<span>'+x[0]+'<small>'+vBonus(x)+'</small></span><b>+ '+value(x)+' ◇</b>','market.quote('+dress+','+i+')','mSell')
    }).join(''):'<p>Vous n’avez encore aucune pièce à revendre.</p>')+'</div>'
 }
 let pending
 function quote(dress,i){
  const x=(dress?gowns:jewelsV)[i]
  if(!stock().includes(x))return
  const on=dress?vState.gown===i:vState.slots.includes(i)
  pending={dress,i,x}
  box('Revente · '+modelName,x[0],'<p>Prix de reprise · '+value(x)+' perles<br>Solde après revente · '+(pearls()+value(x))+' perles</p>'+
   (on?'<p>'+(dress?'Vous remettrez votre tenue de départ.':'L’objet sera retiré de votre équipement.')+'</p>'+vCompare(dress?gowns[0]:[],x):'')+'<p>Pour récupérer cette pièce, il faudra la racheter au prix du rayon.</p>',
   btn('Revendre · '+value(x)+' perles','market.sell()','cta')+btn('Annuler','dlg.close()'))
 }
 function sell(){
  if(!pending||!dlg.open)return
  const {dress,i,x}=pending;pending=null
  if(!stock().includes(x)||!value(x))return
  if(dress&&vState.gown===i)vState.gown=0
  if(!dress)vState.slots=vState.slots.filter(k=>k!==i)
  const amount=value(x)
  save.owned=save.owned.filter(name=>name!==x[0])
  ;(save.simOrders??=[]).push({name:x[0],resale:amount,owner:hero()})
  pearlShop.log('revente')
  persist();dlg.close();avatar();vPreview=vState.gown;vRender()
  box('Article remis en stock','+'+amount+' perles','<p>'+x[0]+' · Solde de '+pearls()+' perles.</p>',btn('Voir le rayon','dlg.close();collection.shop('+(dress?0:departments.findIndex(d=>d[2]?.includes(i)))+')','cta')+btn('Fermer','dlg.close()'))
 }
 function quest(){
  const item=storyTokens[vStory]
  const found=save.keepsakes?.includes(item)||save.books?.[vStory]?.items.includes(item)||save.memories?.[vStory]?.some(m=>m.items.includes(item))
  const hint=gentleman?'À l’opéra, gagnez la loge par les cintres.':'Au séchoir, laissez Gabriel défaire la première agrafe.'
  const purpose=gentleman?'Ouvre le coffre des décors sur la Sirène.':'Débloque le coffret à musique du vestiaire.'
  return '<div class="mQuest"><h2>Objets d’histoire</h2><p>Conservés entre les aventures, ils ouvrent des choix réservés à votre personnage. Aucun emplacement nécessaire. Revente impossible.</p><div class="setting">'+(found?tokenPicture(gentleman?0:1,item):'<p>◇ Objet à découvrir</p>')+'</div><h3>'+(found?item:'Une piste dans '+bookNames[vStory])+'</h3><p>'+(found?'Obtenu dans '+bookNames[vStory]+'. '+purpose+' À utiliser à l’acte I de '+bookNames[serialId]+'.':hint)+'</p>'+btn(found&&hasSerial()?'Ouvrir la suite':found?'Découvrir la suite':'Retour à l’épisode I',found&&hasSerial()?'openVolume(serialId)':found?'previewSerial()':'openVolume(vStory)','cta')+'</div>'
 }
 function display(store,tab,mirror,head,castCard,tabs){
  const host=main.querySelector('.vLayout')
  const ids=jewelsV.map((_,i)=>i)
  host.className='mLayout'
  if(store){
   host.insertAdjacentHTML('beforebegin',head+(tab<0?pearlShop.menu():btn('‹ Tous les rayons','collection.shop(-1)','pill')+btn('Packs de perles','pearlShop.open()','pill')+'<h2>'+(departments[tab]?.[0]||traits[window.readingShop-1])+'</h2>'))
   if(tab===0){
    host.replaceChildren(mirror)
    const x=gowns[vPreview]
    mirror.querySelector('.vChoice small').textContent=vOwn(x)?(vPreview===vState.gown?'Tenue portée':'Dans ma garde-robe'):'Essayage · 1 en stock'
   }else if(tab<0)host.innerHTML=departmentsView()
   else if(tab===2)host.innerHTML=castCard()
   else if(tab===7)host.innerHTML=resale()
   else host.innerHTML=rack(tab===8?ids.filter(i=>jewelsV[i][2]===window.readingShop-1):departments[tab][2]||ids,true)
  }else{
   host.insertAdjacentHTML('beforebegin',head+tabs(['Garde-robe','Équipement','Objets d’histoire','Ma fiche'],tab,'room'))
   if(tab===0){
    host.replaceChildren(mirror)
    mirror.insertAdjacentHTML('afterend','<h3>Talents avec la tenue portée</h3>'+vStats())
   }else if(tab===1)host.innerHTML='<h2>Mon écrin · '+vState.slots.length+' / 4</h2><p>Chaque objet équipé améliore vos talents ou permet une relance.</p>'+vStats()+rack(ids.filter(i=>vOwn(jewelsV[i])),false)+btn('Voir tous les accessoires','go(4);collection.shop(1)','pill')+btn('Revendre','go(4);collection.shop(7)','pill')
   else if(tab===2)host.innerHTML=quest()
   host.insertAdjacentHTML('afterend','<div class="actions">'+btn('Mon carnet','openShelf()')+btn('Revente','go(4);collection.shop(7)')+'</div>')
  }
 }
 return {image,display,quote,sell}
})()
