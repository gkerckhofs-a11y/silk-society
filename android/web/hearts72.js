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
 function target(id){
  const [k,v]=talents[id],[h,l]=tiers[grade(id)];
  const need=[label(k)+' '+v];
  need.push(id==='C'||grade(id)===5?h+t(h===1?' cœur conquis':' cœurs conquis',h===1?' heart won':' hearts won'):
    h+t(h===1?' cœur conquis ou niveau ':' cœurs conquis ou niveau ',h===1?' heart won or level ':' hearts won or level ')+l);
  if(grade(id)===4||id==='R')need.push(t('Réputation ','Reputation ')+(id==='R'?100:50));
  return need
 }
 function publicInfo(id,guide){
  const s=stories[id];
  return pop(local(character28[id]),art(s.portrait,'','wide storyPic28')+'<p class="letter">'+esc(local(s.hint))+'</p>'+context48(id,true)+
   '<div class="path74" translate="no"><h3>'+ico('lock')+t('À débloquer en jouant','Unlock through play')+'</h3><ul>'+target(id).map(v=>'<li>'+esc(v)+'</li>').join('')+'</ul>'+
   '<p>'+t('Créez votre personnage et commencez par une rencontre accessible. Les perles ne remplacent pas ces conditions.','Create your character and start with an available encounter. Pearls cannot replace these requirements.')+'</p><p>'+t('Prix une fois les conditions remplies · ','Price once eligible · ')+price51(cost(id))+'</p>'+
   main('begin',t('Créer mon personnage','Create my character'))+back('browse',t('Voir les autres cœurs','View other hearts'))+'</div>'+guide)
 }
 function experience(p){
  return '<p>'+t('Encore ','Earn ')+(nextXP(p)-p.xp)+t(' points d’expérience (XP) pour atteindre le niveau ',' more experience points (XP) to reach level ')+(p.level+1)+'. '+
   t('Ouvrez une nouvelle serrure (+25 XP) ou résolvez une intrigue pour la première fois (+50 XP).','Open a new lock (+25 XP) or solve a plot for the first time (+50 XP).')+'</p>'
 }
 function advice(p,id){
  const [k,v]=talents[id],gap=v-score(p,k),n=count(p),[h,l]=tiers[grade(id)],list=criteria(p,id);
  const items=[];
  if(!list[1][1]){
   const left=h-n;
   items.push([left===1?t('Conquérez encore un cœur','Win one more heart'):t('Conquérez encore ','Win ')+left+t(' cœurs différents',' more different hearts'),
    t('Faites grandir l’attirance et la confiance jusqu’à une fin amoureuse (4 ou 5). Chaque personnage compte une seule fois.','Build attraction and trust for a romantic ending (4 or 5). Each character counts only once.')+
    (id!=='C'&&grade(id)!==5?'<p>'+t('Autre possibilité · atteignez le niveau ','Alternatively, reach level ')+l+'.</p>'+experience(p):'')])
  }
  if(gap>0){
   const spare=p.points||0;
   items.push([t('Il vous manque ','You need ')+gap+t(gap===1?' point en ':' points en ',gap===1?' more point in ':' more points in ')+label(k),
    (spare?t('Dans le Boudoir, touchez +1 à côté de ','In the Boudoir, tap +1 beside ')+label(k)+t('. Points disponibles · ','. Available points · ')+spare+'. ':
    t('Chaque niveau vous donne un point à attribuer dans le Boudoir. ','Each level gives you one point to spend in the Boudoir. '))+
    t('Vous pouvez aussi porter un objet qui améliore ce talent. Les bonus portés sont déjà comptés.','You can also equip an item that improves this talent. Equipped bonuses are already included.')+
    (spare<gap&&(list[1][1]||id==='C'||grade(id)===5)?experience(p):'')])
  }
  if(list[2]&&!list[2][1])items.push([t('Réputation à gagner · ','Reputation needed · ')+((id==='R'?100:50)-p.rep),
   t('Résolvez une nouvelle intrigue (+10) ou conquérez un nouveau cœur (+25).','Solve a new plot (+10) or win a new heart (+25).')]);
  return items.map(([name,body])=>'<div class="step74"><strong>'+name+'</strong><div>'+body+'</div></div>').join('')
 }
 function summary(p,id){
  const [k,v]=talents[id],list=criteria(p,id);
  return [!list[1][1]?target(id)[1]:'',!list[0][1]?label(k)+' '+score(p,k)+'/'+v:'',list[2]&&!list[2][1]?list[2][0]:''].filter(Boolean).join(' · ')
 }
 function available(p){
  const gender=preferences29().gender;
  const ids=sorted(storyIds.filter(id=>!gate(p,id)&&!p.earned[id+'heart']&&(gender==='all'||stories[id].gender===gender)));
  const balance=id=>owns(p,id)?0:cost(id);
  const choices=group=>group.map(id=>{
   const due=balance(id);
   return btn(coverAction28(p,id),esc(local(character28[id]))+' · '+(due?price51(due):t('Acquis','Owned'))+(due>p.coins?' · '+t('Il manque ','Short by ')+price51(due-p.coins):''),'choice74')
  }).join('');
  const ready=choices(ids.filter(id=>balance(id)<=p.coins)),later=choices(ids.filter(id=>balance(id)>p.coins));
  const list=(ready?'<h3>'+t('À jouer maintenant','Play now')+'</h3>'+ready:'')+(later?'<h3>'+t('Il vous manque des perles','More pearls needed')+'</h3>'+later:'');
  return pop(t('Rencontres accessibles','Available encounters'),'<div translate="no" class="path74"><p>'+t('Votre solde · ','Your balance · ')+price51(p.coins)+'</p>'+
   (list||'<p>'+t('Aucun nouveau cœur avec ce filtre.','No new hearts with this filter.')+'</p>')+
   (gender==='all'||target82()!=='all'?'':small('gender:all',t('Voir tous les genres','Show all genders')))+small('earn',t('Gagner des perles','Earn pearls'))+back('close',t('Retour','Back'))+'</div>')
 }
 function locked(p,id){
  return pop(local(character28[id]),'<div class="path74" translate="no"><h3>'+ico('lock')+t('Comment obtenir cette invitation ?','How can I get this invitation?')+'</h3>'+
   advice(p,id)+main('available74',t('Voir les rencontres accessibles','See available encounters'))+
   small('boudoir',t('Boudoir · Talents et tenues','Boudoir · Talents and outfits'))+
   (!criteria(p,id)[0][1]?small('talentShop75:'+talents[id][0],t('Voir les tenues · ','See outfits · ')+label(talents[id][0])):'')+
   '<h3>'+t('Votre progression','Your progress')+'</h3>'+checklist(criteria(p,id))+
   '<p>'+t('Une fois ces conditions remplies, l’épisode coûtera ','Once you qualify, this episode will cost ')+price51(cost(id))+t('. Aucune perle dépensée.','. No pearls spent.')+'</p>'+
   '<p class="letter">'+esc(local(stories[id].hint))+'</p>'+back('close',t('Retour','Back'))+'</div>')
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
  return pop(name,'<div class="legend73" translate="no">'+art(id,name)+'<h3>'+t('Prochainement','Coming soon')+'</h3><p class="letter">'+teaser+'</p><h3>'+t('Conditions d’invitation','Invitation requirements')+'</h3>'+(p?checklist(goals(p)):'<ul class="checks73">'+[t('Niveau 15','Level 15'),t('10 cœurs distincts','10 different hearts'),t('3 talents à 8 ou plus','3 talents at 8 or higher'),...goals(null).slice(3).map(x=>x[0])].map(v=>'<li>'+esc(v)+'</li>').join('')+'</ul>')+(p&&p.level<15?experience(p):'')+'<p>'+t('Ces deux histoires sont en préparation. Même si vous remplissez toutes les conditions, elles ne sont pas encore jouables.','Both stories are in development. Even if you meet every requirement, they are not yet playable.')+'</p>'+
   '<p>'+t('À venir · Un cœur de diamant, un titre exclusif, une tenue unique, un blason légendaire et une distinction visible à la cour.','Coming rewards · A diamond heart, an exclusive title, a unique outfit, a legendary crest and a distinction visible at court.')+'</p>'+back('close',t('Retour','Back'))+'</div>')
 }
 const status=p=>t('Niveau ','Level ')+p.level+' · '+count(p)+' / '+storyIds.length+t(' cœurs',' hearts');
 const sorted=xs=>[...xs].sort((a,b)=>grade(a)-grade(b));
 const local=s=>t(s,window.SilkEnglish?.[s]||s);
 function row(p,id){
  const s=stories[id],r=p.runs[id],extra=Books69.extra(id),second=Salon52.sequels.find(k=>Salon52.heart(k)===id);
  const gateText=gate(p,id),won=p.earned[id+'heart'],many=extra||second;
  const preview=Books69.teaser(id);
  const details='shelf:sagas:'+id;
  function ep(n,image,caption,action,cta,muted=false){
   return btn(action,art(image)+'<span><small>'+t('Épisode ','Episode ')+n+'</small><b>'+esc(caption)+'</b><em>'+cta+'</em></span>','ep72'+(muted?' dim72':''))
  }
  const action=gateText?'invite:'+id:coverAction28(p,id);
  const cta=gateText?ico('lock')+t('Comment débloquer ?','How to unlock'):r?pending28(r)?t('Reprendre','Continue'):t('Revoir la fin','Read ending'):owns(p,id)?t('Acquis','Owned'):price51(cost(id));
  let cards=ep(1,id+'01',Salon52.isSaga(id)?Salon52.title(id):local(s.title),action,cta,!!gateText);
  if(many){
   const b=extra?p.books69?.[id]:p.runs[second],ready=extra?!!(b||Books69.last(p,id)):Salon52.eligible(p,second);
   const owned=extra?!!b:hasPass52(p,stories[second]);
   const price=extra?Books69.sequelPrice(id):stories[second].price;
   const state=b?(extra?!b.end:pending28(b))?t('Reprendre','Continue'):t('Revoir la fin','Read ending'):owned?t('Acquis','Owned'):price51(price);
   cards+=ep(2,extra?id+'15':stories[second].portrait,extra?Books69.catalog[id][2]:Salon52.title(second),
    !ready?details:extra?'read69:'+id:coverAction28(p,second),
    (ready?'':ico('lock')+(extra?t('Finir l’épisode 1','Finish episode 1'):t('Voir les conditions','See requirements'))+' · ')+(extra?Books69.edition(id)+((id==='H'||id==='O'||id==='D')?'':t('','FR · ')):'')+state,!ready);
   cards+=btn(details,'<span>'+t('Épisode 3','Episode 3')+'</span><b>'+t('À venir','Coming soon')+'</b>','soon72')
  }
  cards+=preview;
  return '<article class="heart72" data-heart="'+id+'"><div class="name72">'+btn(gateText?action:many?details:action,art(s.portrait)+'<span><strong>'+esc(local(character28[id]))+'</strong><small>'+(won?ico('heart')+t('Conquis','Won'):esc(local(s.place)))+'</small></span>','identity72')+
   ((many||preview)?'<div class="turn72">'+['prev','next'].map(dir=>btn('turn72:'+id+':'+dir,ico(dir),'',false,'aria-label="'+(dir==='next'?t('Épisode suivant','Next episode'):t('Épisode précédent','Previous episode'))+'"')).join('')+'</div>':'')+
   '</div>'+(gateText?btn(action,ico('lock')+esc(summary(p,id)),'need74'):'')+'<div class="track72">'+cards+'</div></article>'
 }
 function home(p){
  const g=preferences29().gender,ids=sorted(visible29(p,{gender:g,group:'all',progress:'all',difficulty:'all'}).filter(id=>storyIds.includes(id)));
  const active=p.current69,cont=Books69.extra(active)&&(target82()==='all'||stories[active]?.gender===g)&&p.books69?.[active]&&!p.books69[active].end,lead=nextRead28(p);
  const resume=cont?main('read69:'+active,t('Reprendre · ','Continue · ')+Books69.catalog[active][2]):lead?main('resume:'+lead,t('Reprendre · ','Continue · ')+character28[lead]):'';
  const names=t(['','Premiers regards','Jeux de charme','Liaisons secrètes','Désirs interdits','Cœurs insaisissables'],['','First glances','Flirtations','Secret liaisons','Forbidden desires','Elusive hearts']);
  return '<div class="front28"><section class="hearts72" translate="no"><div class="mast72"><div><small>'+status(p)+'</small><h1>'+t('Cœurs à prendre','Hearts to win')+'</h1></div>'+
   btn('shelf:hearts',ico('heart')+t('Mes cœurs','My hearts'),'album72')+'</div>'+
   (target82()!=='all'?small('settings',t('Sexe opposé uniquement · Modifier','Opposite sex only · Edit')):'<div class="filter72">'+Object.keys(genres29).map(k=>btn('gender:'+k,({all:t('Tous','All'),men:t('Hommes','Men'),women:t('Femmes','Women')})[k],'',false,'aria-pressed="'+(k===g)+'"')).join('')+'</div>')+
   btn('available74',t('Qui puis-je séduire maintenant ?','Who can I woo now?'),'now74')+
   (resume?'<div class="continue72">'+resume+'</div>':'')+
   names.map((name,i)=>{const group=ids.filter(k=>grade(k)===i);return group.length?'<section class="tier72"><h2><i>'+i+' / 5</i>'+name+'</h2>'+group.map(k=>row(p,k)).join('')+'</section>':''}).join('')+
   legends(p,g)+btn('shelf:all',t('Toutes les rencontres','All encounters')+ico('next'),'album72')+'</section>'+shortcuts28(p)+
   (window.Vault?btn('vault:open',ico('key')+Vault.label48(),'vault28 access48'):'')+'</div>'
 }
 function turn(id,dir){
  const el=app.querySelector('[data-heart="'+id+'"] .track72');
  if(el)el.scrollBy({left:(dir==='next'?1:-1)*(el.firstElementChild.offsetWidth+10),behavior:'smooth'})
 }
 return {experience,available,publicInfo,legends,goals,preview,gate,cost,home,locked,turn,sorted}
})();
