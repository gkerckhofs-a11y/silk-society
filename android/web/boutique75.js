// Browse in reading order. A card opens the existing comparison and confirmation dialog.
function promenade(p,category='wear'){
 const t=lang48,clothes=category==='wear',cut=previewCut50(p);
 const groups={ready:[],owned:[],short:[],locked:[]};
 const headings={
  ready:t('À ma portée','Within my budget'),
  owned:clothes?t('Ma garde-robe','My wardrobe'):t('Dans mon écrin','In my collection'),
  short:t('Il me manque des perles','More pearls needed'),
  locked:t('À débloquer en jouant','Unlock through play')
 };
 const ids=clothes?Object.keys(fashion):Object.keys(goods).filter(k=>goods[k][2]===category&&goods[k][1]>0);
 for(const k of ids){
  const [,cost,,bonus]=goods[k];
  if(category!=='bag'&&focusStat!=='all'&&!bonus[focusStat])continue;
  const group=k==='city'||p.owned.includes(k)?'owned':requiredLevel(k)>p.level?'locked':cost>p.coins?'short':'ready';
  groups[group].push(k)
 }
 function card(k,group){
  const [name,cost,,bonus,info,story]=goods[k];
  const worn=clothes?(p.wear||'city')===k&&wornCut50(p)===cut:p[category]===k;
  const label=group==='owned'?(worn?t('Équipé','Equipped'):t('Acquis','Owned')):price51(cost);
  const note=group==='locked'?ico('lock')+t('Niveau ','Level ')+requiredLevel(k):
   group==='short'?t('Il manque ','Short by ')+price51(cost-p.coins):'';
  const details=statline(bonus)||(clothes?t('Sans bonus','No bonus'):info);
  return btn('item:'+k,art(clothes?cutArt(k,cut):k)+
   '<strong>'+esc(name)+'</strong><span>'+esc(details)+'</span>'+
   (story?'<span>'+esc(stories[story].short)+'</span>':'')+
   '<b translate="no">'+label+'</b>'+(note?'<small translate="no">'+note+'</small>':''),
   'piece75'+(worn?' equipped75':''),false,'aria-haspopup="dialog"')
 }
 const sections=Object.entries(groups).map(([group,items])=>{
  if(!items.length)return '';
  items.sort((a,b)=>(group==='locked'?requiredLevel(a)-requiredLevel(b):0)||goods[a][1]-goods[b][1]);
  return '<section class="shelf75" data-stock="'+group+'"><h3 translate="no">'+headings[group]+' <small>'+items.length+'</small></h3>'+
   '<div class="shopgrid">'+items.map(k=>card(k,group)).join('')+'</div></section>'
 }).join('');
 const hint=clothes?t('Un achat inclut les deux coupes. Touchez une tenue pour comparer ses bonus.','Both cuts are included. Tap an outfit to compare bonuses.'):
  category==='bag'?t('Touchez un objet pour voir à quoi il sert.','Tap an item to see how to use it.'):t('Touchez une pièce pour comparer ses bonus.','Tap an item to compare bonuses.');
 return '<div class="counter75" translate="no"><b>'+t('Solde · ','Balance · ')+price51(p.coins)+'</b>'+
  small('earn',t('Gagner des perles','Earn pearls'))+'</div><p class="hint75" translate="no">'+hint+'</p>'+
  (sections||'<p translate="no">'+t('Aucune pièce avec ce talent.','No items match this talent.')+'</p>')+
  (focusStat!=='all'&&category!=='bag'?small('filter:all',t('Tous les talents','All talents')):'')
}
