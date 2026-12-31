// One portrait per character. Each episode has its own existing reading and purchase action.
const Hearts72=(()=>{
 const t=lang48, grade=id=>parseInt(stories[id].difficulty,10), tiers=[null,[0,0,15],[0,0,25],[1,4,45],[2,6,80],[4,9,80]];
 const count=p=>storyIds.filter(id=>p?.earned?.[id+'heart']).length;
 const cost=id=>tiers[grade(id)][2];
 const owns=(p,id)=>!!(p?.runs?.[id]||p?.library69?.[id]||p?.books69?.[id]||p?.earned?.[id+'heart']||Object.keys(p?.archive?.[id]||{}).length||id==='W'&&hasPass52(p));
 const talents={B:['int',6],H:['emp',5],K:['mys',6],O:['aud',5],C:['cha',5],S:['emp',6],
  D:['aud',7],M:['int',7],J:['cha',7],X:['mys',8],Y:['emp',7],T:['int',8],E:['int',7],W:['rus',8],G:['cha',9],R:['rus',9]};
 const score=(p,k)=>p?skill(p,null,k).total:0;
 const label=k=>t(STATS[k],{cha:'Charm',aud:'Boldness',rus:'Cunning',int:'Intelligence',mys:'Mystery',emp:'Empathy'}[k]);
 const check=(name,value,target)=>[name+' '+value+'/'+target,value>=target];
 function criteria(p,id){
  const n=count(p),lvl=p?.level||1,rep=p?.rep||0;
  if(!talents[id])return [];
  const [k,v]=talents[id],[h,l]=tiers[grade(id)];
  const list=[check(label(k),score(p,k),v)];
  if(id==='C'||grade(id)===5)list.push(check(t('Cœurs conquis','Hearts won'),n,h));
  else list.push([t('Cœurs conquis ','Hearts won ')+n+'/'+h+t(' ou niveau ',' or level ')+lvl+'/'+l,n>=h||lvl>=l]);
  if(grade(id)===4||id==='R')list.push(check(t('Réputation','Reputation'),rep,id==='R'?100:50));
  return list
 }
 function gate(p,id){
  if(!storyIds.includes(id)||owns(p,id))return '';
  return criteria(p,id).filter(x=>!x[1]).map(x=>x[0]).join(' · ')
 }
 const checklist=list=>'<ul class="checks73">'+list.map(([name,ok])=>'<li class="'+(ok?'met73':'')+'">'+(ok?'✓ ':ico('lock'))+esc(name)+'</li>').join('')+'</ul>';
 function locked(p,id){
  return pop(local(character28[id]),art(stories[id].portrait,'','wide storyPic28')+'<div translate="no"><p class="letter">'+esc(local(stories[id].hint))+'</p><h3>'+t('Pour obtenir une invitation','To receive an invitation')+'</h3>'+checklist(criteria(p,id))+
   '<p>'+t('Vos talents incluent les bonus de votre tenue et des accessoires portés.','Your talents include bonuses from your current outfit and accessories.')+'</p>'+main('boudoir',t('Mes talents et tenues','My talents and outfits'))+back('close',t('Retour','Back'))+'</div>')
 }
 const cast={
  prince73:['men',t('Prince Alexandre de Valmont','Prince Alexandre de Valmont'),t('On dit que le futur souverain n’a jamais aimé. Ce soir, il vous demande de lui apprendre à mentir à la cour.','They say the future sovereign has never loved. Tonight he asks you to teach him how to lie to the court.')],
  comtesse73:['women',t('Comtesse Isabella di Belladonna','Countess Isabella di Belladonna'),t('La veuve la plus fortunée de Venise garde ses secrets sous clé. À la fin du bal, elle glisse cette clé dans votre gant.','The wealthiest widow in Venice keeps her secrets under lock and key. As the ball ends, she slips that key into your glove.')]
 };
 function legends(p,g){
  return '<section class="legends73" translate="no"><h2>✧ '+t('Cœurs de légende','Legendary hearts')+' ✧</h2><small>'+t('Prochainement','Coming soon')+'</small><div>'+Object.entries(cast).filter(([,v])=>g==='all'||g===v[0]).map(([id,[,name]])=>btn('legend73:'+id,art(id)+'<span>'+name+'</span>','cameo73')).join('')+'</div></section>'
 }
 function goals(p){
  return [check(t('Niveau','Level'),p?.level||1,15),check(t('Cœurs distincts, tous genres confondus','Different hearts across all genders'),count(p),10),
   check(t('Talents à 8 ou plus','Talents at 8 or higher'),Object.keys(STATS).filter(k=>score(p,k)>=8).length,3),
   [t('Conquérir Casanova ou Madame de Merteuil','Win Casanova or Madame de Merteuil'),!!(p?.earned?.Gheart||p?.earned?.Rheart)],
   [t('Porter une tenue de prestige · Palais de glace, Dragon de l’Est ou Apothéose','Wear a prestige outfit · Ice Palace, Dragon of the East or Apotheosis'),['line1x5','line1x6','line1x7'].includes(p?.wear)]]
 }
 function preview(p,id){
  if(!Object.hasOwn(cast,id))return;
  const [,name,teaser]=cast[id];
  return pop(name,'<div class="legend73" translate="no">'+art(id,name)+'<h3>'+t('Prochainement','Coming soon')+'</h3><p class="letter">'+teaser+'</p><h3>'+t('Conditions d’invitation','Invitation requirements')+'</h3>'+checklist(goals(p))+
   '<p>'+t('À venir · Un cœur de diamant, un titre exclusif, une tenue unique, un blason légendaire et une distinction visible à la cour.','Coming rewards · A diamond heart, an exclusive title, a unique outfit, a legendary crest and a distinction visible at court.')+'</p>'+back('close',t('Retour','Back'))+'</div>')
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
  const cta=gateText?ico('lock')+t('Conditions','Requirements')+' · '+price51(cost(id)):r?pending28(r)?t('Reprendre','Continue'):t('Revoir la fin','Read ending'):owns(p,id)?t('Acquis','Owned'):price51(cost(id));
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
   legends(p,g)+names.map((name,i)=>{const group=ids.filter(k=>grade(k)===i);return group.length?'<section class="tier72"><h2><i>'+i+' / 5</i>'+name+'</h2>'+group.map(k=>row(p,k)).join('')+'</section>':''}).join('')+
   btn('shelf:all',t('Toutes les rencontres','All encounters')+ico('next'),'album72')+'</section>'+shortcuts28(p)+
   (window.Vault?btn('vault:open',ico('key')+Vault.label48(),'vault28 access48'):'')+'</div>'
 }
 function turn(id,dir){
  const el=app.querySelector('[data-heart="'+id+'"] .track72');
  if(el)el.scrollBy({left:(dir==='next'?1:-1)*(el.firstElementChild.offsetWidth+10),behavior:'smooth'})
 }
 return {legends,goals,preview,gate,cost,home,locked,turn,sorted}
})();
