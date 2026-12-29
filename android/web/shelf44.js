'use strict';
const Shelf44=(()=>{
 const {classic,serial,hash,ok}=Schema44;
 const {books,urls}=Cache44;
 const translate=(fr,en)=>SilkLanguage.current()==='fr'?fr:en;
 const label=x=>translate(x.fr,x.en);
 let index,checking,loading,latest=false;
 const cards=new Map(),original=new Map(),extras=new Set();
 const grades=['','Facile','Accessible','Intermédiaire','Difficile','Expert'];
 function record(id,p=data.p){
  const r=p?.serial44?.[id];
  if(!r||!serial(id))return;
  try{
   Schema44.card(r.card);
   ok(r.card.id===id&&Array.isArray(r.path)&&r.path.length<=60&&r.path.every(n=>Number.isSafeInteger(n)&&n>=0&&n<6));
   return r
  }catch{return}
 }
 const pinned=r=>r&&r.edition44?.id===r.id&&hash(r.edition44.file)?r.edition44:undefined;
 function setup(){
  for(const id of extras){delete stories[id];delete character28[id]}
  extras.clear();
  for(const [id,v] of original)Object.assign(stories[id],v);
  const ids=new Set([...cards.keys(),...Object.keys(data.p?.serial44||{})]);
  for(const id of ids){
   const r=record(id),c=cards.get(id)||r?.card;
   if(!c)continue;
   if(classic(id)){
    const s=stories[id];
    if(!original.has(id))original.set(id,{portrait:s.portrait,difficulty:s.difficulty,grade:s.grade});
    Object.assign(s,{portrait:c.cover||original.get(id).portrait,difficulty:c.level+'/5',grade:grades[c.level]})
   }else if(serial(id)){
    extras.add(id);
    character28[id]=esc(label(c.name));
    stories[id]={short:character28[id],name:character28[id],title:esc(label(c.title)),place:esc(label(c.place)),
     hint:esc(label(c.hint)),gender:c.gender,portrait:c.cover,shelf:c.shelf,difficulty:c.level+'/5',grade:grades[c.level]}
   }
  }
 }
 function update(x){
  if(!x)return;
  index=x;cards.clear();
  for(const c of x.cards)cards.set(c.id,c);
  setup();
  if(!modal.open&&['intro','library'].includes(data.page))render(true)
 }
 function refresh(manual=false){
  if(checking)return checking;
  checking=(async()=>{
   try{if(!index)update(await Cache44.catalogue(null,false))}catch{}
   latest=false;
   try{
    if(navigator.onLine||manual){update(await Cache44.catalogue(index,true));latest=true}
   }catch{}
   if(manual)toast(latest?translate('Bibliothèque à jour','Library up to date'):translate('Actualisation impossible. Vos lectures restent disponibles.','Unable to refresh. Your saved stories are available.'))
  })().finally(()=>{checking=null});
  return checking
 }
 function status(){
  const rev=index?' · nº '+index.revision:'';
  const info=latest?translate('À jour','Up to date'):translate('Sur cet appareil','On this device');
  return '<p class="muted" translate="no">'+translate('Bibliothèque','Library')+rev+' · '+info+'</p>'
 }
 function boot(){
  refresh();
  window.addEventListener('online',()=>refresh());
  let checked=Date.now();
  document.addEventListener('visibilitychange',()=>{
   if(!document.hidden&&Date.now()-checked>300000){checked=Date.now();refresh()}
  });
  const switchLanguage=()=>{setup();if(!modal.open&&['intro','library','serial44','journal','read'].includes(data.page))render(true)};
  document.addEventListener('click',e=>{if(e.target.closest?.('[data-language42]'))switchLanguage()});
  window.addEventListener('languagechange',switchLanguage)
 }
 function source(key){
  let pic=key;
  if(data.page==='read'){
   const r=data.p?.runs[data.story],c=pinned(r),patch=books.get(c?.file);
   if(patch?.pictures&&Object.hasOwn(patch.pictures,key))pic=patch.pictures[key];
   else if(c?.cover&&key===r.id+'00')pic=c.cover
  }
  return hash(pic)?urls.get(pic)||'assets/masquerade.webp':'assets/'+esc(pic)+'.webp'
 }
 function patch(r,sc){
  const c=pinned(r);
  if(!c)return sc;
  const s=books.get(c.file)?.scenes?.[r.scene];
  if(!s)return sc;
  if(s.title)sc.title=label(s.title);
  if(s.body)sc.body=label(s.body);
  for(const q of sc.choices){
   const edit=s.choices?.[q.id];
   if(!edit)continue;
   if(edit.label)q.label=label(edit.label);
   if(edit.success&&q.ok)q.ok.text=label(edit.success);
   if(edit.failure&&q.fail)q.fail.text=label(edit.failure);
   if(edit.dc&&q.stat)q.dc=edit.dc
  }
  return sc
 }
 function list(){return [...extras,...order28]}
 function progress(p,id,filter){
  const r=record(id,p);
  if(filter==='ongoing')return r&&!r.finished;
  if(filter==='won')return !!p.earned[id+'heart'];
  if(filter==='done')return !!r?.ends?.length;
  if(filter==='available')return !p.earned[id+'heart'];
  return true
 }
 function badge(id){
  if(!cards.has(id))return '';
  const c=cards.get(id),r=record(id);
  if(r?.card.file===c.file||data.p?.runs[id]?.edition44?.file===c.file)return '';
  return '<span class="fresh44" translate="no">'+(serial(id)&&!r?translate('Nouveauté','New'):translate('Nouvelle édition','New edition'))+'</span>'
 }
 function invite(id){
  const c=cards.get(id)||record(id)?.card;
  if(!c)return;
  const s=stories[id];
  pop(label(c.name),art(c.cover,'','wide storyPic28')+'<section translate="no">'+title(s.difficulty+' · '+label(c.place),label(c.title))+
   txt(label(c.hint))+'<p class="muted">'+translate('Une fois téléchargée, cette aventure reste lisible hors connexion.','Once downloaded, this story is available offline.')+'</p>'+
   main(data.p?'new44:'+id:'begin:'+id,translate('Recevoir son invitation','Accept the invitation'))+back('close',translate('Plus tard','Later'))+'</section>')
 }
 const retryText=()=>translate('Réessayer','Try again');
 function enter(c,onReady,action){
  if(loading&&document.getElementById('loading44')&&modal.open)return;
  if(books.has(c.file))return onReady();
  const who=data,person=data.p;
  pop(translate('Votre bibliothèque','Your library'),'<p role="status" id="loading44">'+translate('Préparation de votre lecture…','Preparing your story…')+'</p>'+back('close',translate('Annuler','Cancel')));
  const marker=document.getElementById('loading44');
  const current=()=>data===who&&data.p===person&&modal.open&&marker.isConnected;
  const job=loading=Cache44.read(c).then(()=>{if(current()){modal.close();onReady()}}).catch(()=>{
   if(current())pop(translate('Lecture indisponible','Story unavailable'),txt(translate('Connectez-vous pour récupérer cette édition. Votre progression est conservée.','Connect to download this edition. Your progress is safe.'))+main(action,retryText())+back('close',translate('Fermer','Close')))
  }).finally(()=>{if(job===loading)loading=null})
 }
 function classicAction(a,id){
  const p=data.p,c=a==='start'?cards.get(id):pinned(p.runs[id]);
  if(!c||books.has(c.file))return false;
  enter(c,()=>act(a+':'+id),a+':'+id);return true
 }
 function waiting(){
  return '<main class="inner narrow"><h2>'+translate('Votre lecture','Your story')+'</h2>'+main('resume:'+data.story,translate('Retrouver mon édition','Load my edition'))+'</main>'
 }
 function state(r,x){
  let i=0,score=0,log=[];
  for(const n of r.path){
   const s=x.scenes[i],q=s.choices[n];ok(q);
   log.push({s,q});score+=q.points;i=q.next
  }
  return {i,log,score,scene:x.scenes[i],end:i===x.scenes.length?Schema44.ending(x,score):null}
 }
 function write(){
  modal.close();persist();render()
 }
 function open(id,reset){
  const p=data.p,old=record(id),c=reset?(cards.get(id)||old?.card):old?.card;
  if(!p||!c||!serial(id))return;
  enter(c,()=>{
   p.serial44??={};
   if(reset)p.serial44[id]={card:c,path:[],ends:old?.ends||[]};
   p.read44=id;data.page='serial44';write()
  },(reset?'new44:':'open44:')+id)
 }
 function move(id,n,stamp){
  const p=data.p,r=record(id),x=books.get(r?.card.file);
  if(data.page!=='serial44'||p.read44!==id||!x||r.finished||String(r.path.length)!==stamp)return;
  if(n==='next'){
   if(!r.response)return;
   r.response=false;
   const {end}=state(r,x);
   if(end){
    r.finished=true;
    const endingKey=r.card.file+':'+end.minimum;
    if(!r.ends.includes(endingKey))r.ends.push(endingKey);
    if(end.heart&&!p.earned[id+'heart']){
     p.earned[id+'heart']=true;p.xp+=250;p.rep+=25;pay(p,120,'Cœur · '+label(r.card.name));advanceLevels(p,[]);
     r.reward=true
    }
   }
  }else{
   if(r.response||!/^[0-5]$/.test(n)||!state(r,x).scene?.choices[n])return;
   r.path.push(+n);r.response=true
  }
  write()
 }
 function reader(p){
  const id=p.read44,r=record(id),x=books.get(r?.card.file);
  if(!r)return '<main>'+small('library',translate('Accueil','Home'))+'</main>';
  if(!x)return '<main class="inner narrow">'+title(label(r.card.name),label(r.card.title))+main('open44:'+id,translate('Reprendre','Resume'))+'</main>';
  const {scene,end,log}=state(r,x),last=log.at(-1),person=label(r.card.name);
  let page,pic;
  if(r.response){
   pic=last.s.art;
   page=title(person,label(last.s.title))+'<blockquote>'+esc(label(last.q.label))+'</blockquote>'+txt(label(last.q.reply))+main('move44:'+id+':next:'+r.path.length,translate('Poursuivre','Continue'))
  }else if(end){
   pic=end.art;
   page=title(person+' · '+(end.heart?translate('Cœur conquis','Heart won'):translate('Épilogue','Epilogue')),label(end.title))+txt(label(end.body))+
    (r.reward?'<p>+250 XP · +120 '+translate('perles','pearls')+'</p>':'')+main('shelf:all',translate('Voir les cœurs','Discover more'))+small('restart44:'+id,translate('Rejouer','Play again'))
  }else{
   pic=scene.art;
   page=title(person,label(scene.title))+txt(label(scene.body))+scene.choices.map((q,i)=>small('move44:'+id+':'+i+':'+r.path.length,esc(label(q.label)))).join('')
  }
  return '<main translate="no" class="reader paris27"><aside class="stage">'+art(pic,'','cover')+'</aside><section class="page">'+page+'</section></main>'
 }
 function notebook(p){
  const id=p.read44,r=record(id),x=books.get(r?.card.file);
  if(!r)return '';
  const rows=x?state(r,x).log.reverse().map(({s,q})=>'<article class="box"><h3>'+esc(label(s.title))+'</h3><blockquote>'+esc(label(q.label))+'</blockquote>'+txt(label(q.reply))+'</article>').join(''):'';
  return '<section class="inner narrow" translate="no">'+title(translate('Mon carnet','Journal'),label(r.card.name))+txt(label(r.card.title))+
    main('open44:'+id,r.finished?translate('Relire la fin','Read the ending'):translate('Reprendre','Resume'))+small('bookPicker',translate('Archives','Archives'))+rows+'</section>'
 }
 function archives(p,won=false){
  return Object.keys(p.serial44||{}).filter(id=>record(id,p)&&(!won||p.earned[id+'heart'])).map(id=>{
   const r=record(id,p);
   return btn('open44:'+id,art(r.card.cover,'','headshot38')+'<span><b>'+esc(label(r.card.name))+'</b><small>'+esc(label(r.card.title))+'</small></span>'+ico('next'),'bookRow38',false,'data-label38="'+esc(label(r.card.name)+' '+label(r.card.title))+'"')
  }).join('')
 }
 function resume(p){
  const id=p.read44,r=record(id,p);
  return r&&!r.finished?quick28('open44:'+id,'book',translate('Reprendre','Resume')+' · '+esc(label(r.card.name)),esc(label(r.card.title))):''
 }
 function restart(id){
  pop(translate('Rejouer','Play again'),txt(translate('La nouvelle lecture remplacera la partie en cours. Vos récompenses restent acquises.','A new reading replaces this playthrough. You keep your rewards.'))+main('new44:'+id,translate('Recommencer','Restart'))+back('close',translate('Annuler','Cancel')))
 }
 function restore(){
  const p=data.p,c=pinned(p?.runs[data.story]);
  const r=record(p?.read44,p);
  for(const info of [c,r?.card].filter(Boolean)){
   if(!books.has(info.file))Cache44.read(info).then(()=>{
    if(data.p===p&&!modal.open&&['read','serial44','journal'].includes(data.page))render(true)
   }).catch(()=>{})
  }
 }
 return {boot,status,setup,list,source,patch,progress,badge,record,invite,open,move,restart,reader,archives,notebook,resume,
  classicAction,restore,waiting,serial,refresh,cards,translate,books,
  month:day=>index?.months?.[day.slice(0,7)]?.slice(),
  ready:r=>!pinned(r)||books.has(r.edition44.file)}
})();
