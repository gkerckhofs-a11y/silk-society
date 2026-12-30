function canBuy51(p,k){
 return k!=='city'&&!p.owned.includes(k)&&p.level>=requiredLevel(k)&&p.coins>=goods[k][1]
}
function price51(n){return n+lang48(n===1?' perle':' perles',n===1?' pearl':' pearls')}
function card51(p,k,cut){
 const t=lang48,price=goods[k][1],own=k==='city'||p.owned.includes(k);
 const text=own?((p.wear||'city')===k&&wornCut50(p)===cut?t('Portée · Voir les coupes','Wearing · View cuts'):t('Essayer gratuitement','Try on for free')):
  p.level<requiredLevel(k)?t('Débloquer au niveau ','Unlock at level ')+requiredLevel(k):
  p.coins<price?t('Il manque ','Short by ')+price51(price-p.coins):t('Voir et acheter · ','View & buy · ')+price51(price);
 return '<span class="try24" translate="no">'+text+'</span>'
}
function balance51(p,items){
 const t=lang48,ready=items.filter(k=>canBuy51(p,k));
 return '<div class="balance51" translate="no"><b>'+t('Solde · ','Balance · ')+price51(p.coins)+'</b>'+
 (ready.length?small('ready51',t('Voir les tenues à ma portée','See outfits I can afford')+' ('+ready.length+')'):small('earn',t('Gagner des perles','Earn pearls')))+'</div>'
}
function ready51(p){
 const t=lang48,cut=previewCut50(p);
 const items=Object.keys(fashion).filter(k=>canBuy51(p,k)&&(focusStat==='all'||goods[k][3][focusStat])).sort((a,b)=>goods[a][1]-goods[b][1]);
 pop(t('À ma portée','Within my budget'),'<div class="ready51"><p translate="no">'+t('Solde · ','Balance · ')+price51(p.coins)+'. '+t('Choisissez une tenue pour voir ses bonus avant de confirmer.','Pick an outfit to see its bonuses before confirming.')+'</p>'+
 items.map(k=>btn('item:'+k,art(cutArt(k,cut))+'<span>'+esc(goods[k][0])+'</span><b translate="no">'+price51(goods[k][1])+'</b>','item51')).join('')+'</div>')
}
function outfit51(p,k,fromWardrobe){
 const t=lang48,[name,cost,,bonus,info]=goods[k],own=k==='city'||p.owned.includes(k);
 const active=(p.wear||'city')===k,cut=fromWardrobe&&active?wornCut50(p):previewCut50(p);
 const worn=active&&cut===wornCut50(p),level=requiredLevel(k),missing=cost-p.coins;
 let action='',status='',note='';
 if(own){
  status=k==='city'?t('Tenue offerte','Gift outfit'):t('Dans votre garde-robe','In your wardrobe');
  action=k==='city'?main('city:'+cut,worn?t('Déjà portée','Already wearing'):t('Porter la tenue offerte','Wear the gift outfit'),worn):
   main('equip:'+k+':'+cut,worn?t('Ranger cette tenue','Put outfit away'):t('Porter cette coupe · Gratuit','Wear this cut · Free'))
 }else{
  status=t('Prix · ','Price · ')+price51(cost)+'<br>'+t('Solde · ','Balance · ')+price51(p.coins);
  if(p.level<level){
   note=t('Niveau requis · ','Required level · ')+level+t(' — Votre niveau · ',' — Your level · ')+p.level+'<br>'+(nextXP(p)-p.xp)+t(' XP avant le niveau ',' XP to level ')+(p.level+1);
   if(missing>0)note+='<br>'+t('Il manque aussi ','Also short by ')+price51(missing);
   action=main('library',t('Jouer pour progresser','Play to level up'))
  }else if(missing>0){
   note=t('Il manque ','Short by ')+price51(missing);
   action=main('earn',t('Gagner des perles','Earn pearls'))+small('wallet',t('Perles de test · Sans paiement','Test pearls · No payment'))
  }else{
   note=t('Après achat · ','After purchase · ')+price51(p.coins-cost)+'<br>'+t('Les deux coupes sont incluses. Aucun débit bancaire.','Both cuts included. No bank charge.');
   action=main('buy:'+k+':'+cut,t('Acheter et équiper · ','Buy & wear · ')+price51(cost))
  }
 }
 const next={...p,wear:worn||k==='city'?null:k},r=p.runs[data.story];
 const compare=keys.map(s=>{const a=skill(p,r,s).total,b=skill(next,r,s).total;return '<span>'+STATS[s]+' '+a+(a===b?'':' <b> → '+b+'</b>')+'</span>'}).join('');
 pop(name,'<div class="offer51" translate="no"><div>'+art(cutArt(k,cut),'','detail')+'<div><b>'+status+'</b><p>'+(cut==='m'?t('Coupe masculine','Masculine cut'):t('Coupe féminine','Feminine cut'))+'</p>'+btn('viewcut:'+k+':'+(cut==='m'?'f':'m'),t('Voir l’autre coupe','View other cut'),'link')+'</div></div>'+
 (note?'<p>'+note+'</p>':'')+action+'</div><p class="gold">'+statline(bonus)+'</p><p>'+esc(info)+'</p><h3>'+ (worn&&k!=='city'?t('Si vous la rangez','If you put it away'):t('Avec cette tenue','With this outfit'))+'</h3><div class="preview">'+compare+'</div>'+
 (p.wear&&!active?'<p>'+t('Remplace ','Replaces ')+esc(goods[p.wear][0])+'.</p>':'')+
 (cost?window.Wallet41?.link('item.'+k)||'':'')+back('close','Fermer'))
}
