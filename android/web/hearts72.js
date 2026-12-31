// One portrait per character. Each episode has its own existing reading and purchase action.
const Hearts72=(()=>{
 const t=lang48, grade=id=>parseInt(stories[id].difficulty,10), tiers=[null,[0,0,15],[0,0,25],[1,4,45],[2,6,80],[4,9,80]];
 const count=p=>storyIds.filter(id=>p?.earned?.[id+'heart']).length;
 const cost=id=>tiers[grade(id)][2];
 const owns=(p,id)=>!!(p?.runs?.[id]||p?.library69?.[id]||p?.books69?.[id]||p?.earned?.[id+'heart']||Object.keys(p?.archive?.[id]||{}).length||id==='W'&&hasPass52(p));
 function gate(p,id){
  if(!storyIds.includes(id)||owns(p,id))return '';
  const [hearts,level]=tiers[grade(id)],n=count(p);
  if(id==='C')return n?'':t('1 cœur conquis','1 heart won');
  if(n>=hearts||(p?.level||1)>=level)return '';
  return hearts+t(hearts===1?' cœur ou niveau ':' cœurs ou niveau ',hearts===1?' heart or level ':' hearts or level ')+level
 }
 function locked(p,id){
  return pop(character28[id],art(stories[id].portrait,'','wide storyPic28')+'<div translate="no"><p class="letter">'+esc(stories[id].hint)+'</p><h3>'+ico('lock')+gate(p,id)+'</h3><p>'+status(p)+'</p>'+back('close',t('Retour','Back'))+'</div>')
 }
 const status=p=>t('Niveau ','Level ')+p.level+' · '+count(p)+' / '+storyIds.length+t(' cœurs',' hearts');
 const sorted=xs=>[...xs].sort((a,b)=>grade(a)-grade(b));
 const local=s=>t(s,window.SilkEnglish?.[s]||s);
 function row(p,id){
  const s=stories[id],r=p.runs[id],extra=Books69.extra(id),second=Salon52.sequels.find(k=>Salon52.heart(k)===id);
  const gateText=gate(p,id),won=p.earned[id+'heart'],many=extra||second;
  const details='shelf:sagas:'+id;
  function ep(n,image,caption,action,cta,muted=false){
   return btn(action,art(image)+'<span><small>'+t('Épisode ','Episode ')+n+'</small><b>'+esc(caption)+'</b><em>'+cta+'</em></span>','ep72'+(muted?' dim72':''))
  }
  const action=gateText?'invite:'+id:coverAction28(p,id);
  const cta=gateText?ico('lock')+gateText+' · '+price51(cost(id)):r?pending28(r)?t('Reprendre','Continue'):t('Revoir la fin','Read ending'):owns(p,id)?t('Acquis','Owned'):price51(cost(id));
  let cards=ep(1,id+'01',Salon52.isSaga(id)?Salon52.title(id):local(s.title),action,cta,!!gateText);
  if(many){
   const b=extra?p.books69?.[id]:p.runs[second],ready=extra?!!(b||Books69.last(p,id)):Salon52.eligible(p,second);
   const owned=extra?!!b:hasPass52(p,stories[second]);
   const price=extra?Books69.sequelPrice(id):stories[second].price;
   const state=b?(extra?!b.end:pending28(b))?t('Reprendre','Continue'):t('Revoir la fin','Read ending'):owned?t('Acquis','Owned'):price51(price);
   cards+=ep(2,extra?id+'15':stories[second].portrait,extra?Books69.catalog[id][2]:Salon52.title(second),
    !ready?details:extra?'read69:'+id:coverAction28(p,second),
    (ready?'':ico('lock'))+(extra?Books69.edition(id)+t('','FR · '):'')+state,!ready);
   cards+=btn(details,'<span>'+t('Épisode 3','Episode 3')+'</span><b>'+t('À venir','Coming soon')+'</b>','soon72')
  }
  return '<article class="heart72" data-heart="'+id+'"><div class="name72">'+btn(many?details:action,art(s.portrait)+'<span><strong>'+esc(local(character28[id]))+'</strong><small>'+(won?ico('heart')+t('Conquis','Won'):esc(local(s.place)))+'</small></span>','identity72')+
   (many?'<div class="turn72">'+['prev','next'].map(dir=>btn('turn72:'+id+':'+dir,ico(dir),'',false,'aria-label="'+(dir==='next'?t('Épisode suivant','Next episode'):t('Épisode précédent','Previous episode'))+'"')).join('')+'</div>':'')+
   '</div><div class="track72">'+cards+'</div></article>'
 }
 function home(p){
  const g=preferences29().gender,ids=sorted(visible29(p,{gender:g,group:'all',progress:'all',difficulty:'all'}).filter(id=>storyIds.includes(id)));
  const active=p.current69,cont=Books69.extra(active)&&p.books69?.[active]&&!p.books69[active].end,lead=nextRead28(p);
  const resume=cont?main('read69:'+active,t('Reprendre · ','Continue · ')+Books69.catalog[active][2]):lead?main('resume:'+lead,t('Reprendre · ','Continue · ')+character28[lead]):'';
  const names=t(['','Premiers regards','Jeux de charme','Liaisons secrètes','Désirs interdits','Cœurs insaisissables'],['','First glances','Flirtations','Secret liaisons','Forbidden desires','Elusive hearts']);
  return '<div class="front28"><section class="hearts72" translate="no"><div class="mast72"><div><small>'+status(p)+'</small><h1>'+t('Cœurs à prendre','Hearts to win')+'</h1></div>'+
   btn('shelf:hearts',ico('heart')+t('Mes cœurs','My hearts'),'album72')+'</div>'+
   '<div class="filter72">'+Object.keys(genres29).map(k=>btn('gender:'+k,({all:t('Tous','All'),men:t('Hommes','Men'),women:t('Femmes','Women')})[k],'',false,'aria-pressed="'+(k===g)+'"')).join('')+'</div>'+
   (resume?'<div class="continue72">'+resume+'</div>':'')+
   names.map((name,i)=>{const group=ids.filter(k=>grade(k)===i);return group.length?'<section class="tier72"><h2><i>'+i+' / 5</i>'+name+'</h2>'+group.map(k=>row(p,k)).join('')+'</section>':''}).join('')+
   btn('shelf:all',t('Toutes les rencontres','All encounters')+ico('next'),'album72')+'</section>'+shortcuts28(p)+
   (window.Vault?btn('vault:open',ico('key')+Vault.label48(),'vault28 access48'):'')+'</div>'
 }
 function turn(id,dir){
  const el=app.querySelector('[data-heart="'+id+'"] .track72');
  if(el)el.scrollBy({left:(dir==='next'?1:-1)*(el.firstElementChild.offsetWidth+10),behavior:'smooth'})
 }
 return {gate,cost,home,locked,turn,sorted}
})();
