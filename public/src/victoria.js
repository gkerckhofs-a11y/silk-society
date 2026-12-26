// Fixed illustrations and a separate four-slot loadout. IDs are stable across saves.
const vDemo=document.body?.classList.contains('vDemo')
const gowns=[
 ['The Debut',0,2,1,'Mousseline ivoire et perles'],
 ['Afternoon Tea',149,1,1,'Velours paon et soie sauge'],
 ['The Royal Ball',299,3,2,'Satin rubis brodé d’or'],
 ['Midnight Lace',399,0,2,'Dentelle noire sur soie prune']
]
const jewelsV=[
 ['Le Rubis de la reine',140,3,2,'Épique','Le fermoir porte la date du premier bal de la reine.'],
 ['L’Éventail des secrets',0,1,1,'Rare','Sur chaque brin, une initiale de la main de Victoria.'],
 ['Le Jasmin de minuit',0,2,1,'Rare','Ce parfum trahit une visite nocturne au jardin d’hiver.'],
 ['La Bague de la comtesse',120,0,2,'Épique','La comtesse la laissa sur la table avant de disparaître.'],
 ['Le Carnet des confidences',90,1,2,'Rare','Des noms, des dettes et une dernière page arrachée.'],
 ['La Lune de Blackwood',200,null,0,'Légendaire','On dit que l’améthyste conserve le souvenir des destins refusés.']
]
const vState=save.victoria??={active:false,gown:0,slots:[]}
const vActive=()=>vState.active&&!gentleman
const vOwn=item=>!item[1]||save.owned.includes(item[0])
vState.slots=[...new Set(vState.slots)].filter(i=>Number.isInteger(i)&&jewelsV[i]&&vOwn(jewelsV[i])).slice(0,4)
if(!Number.isInteger(vState.gown)||!gowns[vState.gown]||!vOwn(gowns[vState.gown]))vState.gown=0
const vBonus=item=>item[2]==null?'1 relance par aventure':'+'+item[3]+' '+traits[item[2]]
const vLoad=()=>[gowns[vState.gown],...vState.slots.map(i=>jewelsV[i])]
const vBuff=k=>vLoad().reduce((n,item)=>n+(item[2]===k?item[3]:0),0)
const vMoon=run=>vActive()&&vState.slots.includes(5)&&!run.moonUsed

let vPreview=0
function victoriaNav(n){
 if(vDemo){
  nav.innerHTML=['Boudoir','Boutique','Tarot'].map((t,i)=>btn(t,['go(1)','go(4)','tarotStart()'][i],n===[1,4,0][i]?'on':'')).join('')
  if(n===0){tarotStart();return true}
 }
 if(gentleman||![1,4].includes(n))return false
 if(vActive()){vPreview=vState.gown;vRender();return true}
 if(n===1)fit();else shop()
 main.insertAdjacentHTML('afterbegin',btn('<img src="victoria-art/d2.webp" alt=""><span><small>Nouvelle collection</small><br>Lady Victoria · Découvrir l’écrin ›</span>','vInvite()','vInvite'))
 return true
}
function vInvite(){
 box('Collection illustrée','Lady Victoria','<p>Essayez les quatre robes et composez votre écrin. Les bonus de cette collection remplacent ceux de votre tenue classique. Votre identité et vos achats restent intacts.</p>',btn('Ouvrir la collection','vSwitch(true)','cta'))
}
function vSwitch(on){
 vState.active=on
 persist();avatar();go(page)
}
function vArt(type,i,name){
 return '<img src="victoria-art/'+type+i+'.webp" alt="'+name+'">'
}
function vStats(){
 return '<div class="vStats">'+traits.map((t,k)=>'<span>'+t+'<b>'+total(k)+'</b><small>dont +'+vBuff(k)+'</small></span>').join('')+'</div>'
}
function vRender(){
 main.className='victoria'
 const shopMode=page===4
 const current=gowns[vPreview],owned=vOwn(current),same=vPreview===vState.gown
 const row=gowns.map((g,i)=>btn(vArt('d',i,g[0])+'<span>'+(i===vState.gown?'Portée':vOwn(g)?'Acquise':'◇ '+g[1])+'</span>','vPreview='+i+';vRender()',i===vPreview?'vSelected':'')).join('')
 const rack=jewelsV.map((j,i)=>{
  if(!shopMode&&!vOwn(j))return ''
  const slot=vState.slots.indexOf(i)
  return btn(vArt('j',i,j[0])+'<span>'+j[0]+'</span><small>'+vBonus(j)+'</small><b>'+(slot>=0?'✓ Équipé · '+(slot+1):vOwn(j)?'Équiper':'◇ '+j[1])+'</b>','vDetail('+i+')',slot>=0?'vSelected':'')
 }).join('')
 const back=window.returnToNovel?btn('‹ Reprendre Blackwood','enterNight()'):window.fromTarot?btn('‹ Retour au tarot','tarotStart()'):''
 main.innerHTML=back+'<div class="row"><small>'+(shopMode?'The Emporium':'The Boudoir')+'</small>'+btn('◇ '+pearls()+' perles','ledger()')+'</div><div class="vLayout"><div class="vMirror">'+
 btn(vArt('d',vPreview,current[0]),'vZoom()','vFull')+
 '<div class="vChoice"><small>'+(same?'Tenue portée':'Essayage')+'</small><h2>'+current[0]+'</h2><p>'+current[4]+'</p><strong>'+vBonus(current)+'</strong><div class="vRow">'+row+'</div>'+
 (same?btn(shopMode?'Mon boudoir':'Voir la boutique','go('+(shopMode?1:4)+')','cta'):btn(owned?'Porter cette robe':'Acheter · '+current[1]+' perles','vConfirm(true,'+vPreview+')','cta'))+'</div></div>'+
 '<div class="vBox"><div class="row"><h2>'+(shopMode?'Les objets':'Mon écrin')+'</h2><strong>'+vState.slots.length+' / 4 équipés</strong></div>'+
 '<p>Choisissez jusqu’à quatre objets. Leurs effets s’ajoutent à la robe portée, sans modifier l’illustration.</p>'+
 '<div class="vRack '+(!shopMode&&jewelsV.filter(vOwn).length<=4?'ownedOnly':'')+'">'+rack+'</div>'+
 (!shopMode&&jewelsV.some(j=>!vOwn(j))?btn('Découvrir les objets en boutique ›','go(4)','vShopLink'):'')+'<h3>Talents avec la tenue portée</h3>'+vStats()+
 '<div class="actions">'+btn('Tester le tarot','tarotStart()','cta')+btn('Ma fiche','openSheet()')+'</div>'+
 (vDemo?'':btn('Revenir à la garde-robe classique','vSwitch(false)','pill'))+'</div></div>'
}
function vZoom(){box('Lady Victoria',gowns[vPreview][0],'<div class="vZoom">'+vArt('d',vPreview,'Robe en pied')+'</div>')}
function vDetail(i){
 const item=jewelsV[i],on=vState.slots.includes(i),full=vState.slots.length===4
 const body='<div class="vDetail">'+vArt('j',i,item[0])+'<strong>'+vBonus(item)+'</strong><p>'+item[5]+'</p></div>'
 const action=on?btn('Retirer de l’écrin','vRemove('+i+')','cta'):btn((vOwn(item)?'':item[1]+' perles · ')+(full?'Choisir un remplacement':'Équiper'),'vConfirm(false,'+i+')','cta')
 box(item[4],item[0],body,action)
}
function vRemove(i){
 vState.slots=vState.slots.filter(id=>id!==i)
 persist();dlg.close();vRender()
}
function vConfirm(dress,i,replace=-1){
 const item=(dress?gowns:jewelsV)[i],price=vOwn(item)?0:item[1]
 if(price>pearls())return box('Solde · '+pearls()+' perles',item[0],'<p>Il vous manque '+(price-pearls())+' perles.</p>',btn('Fermer','dlg.close()'))
 if(!dress&&vState.slots.length===4&&replace===-1){
  return box('Quatre places occupées','Quel objet retirer ?','<p>Pour équiper '+item[0]+', choisissez un objet. Il restera dans votre collection.</p>'+vState.slots.map(id=>btn(jewelsV[id][0]+' · '+vBonus(jewelsV[id]),'vConfirm(false,'+i+','+id+')','vReplace')).join(''))
 }
 if(!price)return vApply(dress,i,replace,0)
 box('Achat en perles virtuelles',item[0],'<p>'+vBonus(item)+'</p><p>Solde après achat · '+(pearls()-price)+' perles</p>'+ (replace>=0?'<p>Remplace '+jewelsV[replace][0]+'.</p>':''),btn('Confirmer · '+price+' perles','vApply('+[dress,i,replace,price].join(',')+')','cta'))
}
function vApply(dress,i,replace,price){
 const item=(dress?gowns:jewelsV)[i],slot=vState.slots.indexOf(replace)
 if(!vActive()||!item||price!==(vOwn(item)?0:item[1])||price>pearls())return
 if(!dress&&(vState.slots.includes(i)||(slot<0&&vState.slots.length>=4)))return
 if(price){save.spent=(save.spent||0)+price;save.owned.push(item[0])}
 if(dress)vState.gown=i
 else if(slot>=0)vState.slots[slot]=i
 else vState.slots.push(i)
 persist();dlg.close();avatar();vRender()
}
