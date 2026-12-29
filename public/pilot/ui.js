'use strict';
const app=document.querySelector('#app'),modal=document.querySelector('#modal'),notice=document.querySelector('#notice');
const study=window.SilkStudy;
const storeKey='silk.season16.v1'+(study?.suffix||'');
function initial(){return {page:'intro',draft:{house:'',points:{},face:-1,name:'',profile:-1},story:'E',quiet:false,large:false,version:0}}
let focusStat='all';
let data=initial(),unavailable=false,toastTimer,storeTab='wear',journalTab='clues',libraryTab='books',book='E';
let slot=1;
function readSlot(i){try{return JSON.parse(localStorage.getItem(storeKey+'.'+i))}catch{unavailable=true;return null}}
try{slot=Number(localStorage.getItem((study?storeKey+'.selected':'silk.selected')))||1;data=readSlot(slot)||initial()}catch{unavailable=true}
function toast(text){notice.textContent=text;notice.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>notice.classList.remove('show'),3700)}
function persist(){
 try{
  const prev=readSlot(slot);
  if(prev&&prev.version>data.version){window.Vault?.pause?.();data=prev;restoreJournal38();libraryTab=data.shelf||'books';modal.close();render();toast('Une autre fenêtre a progressé. Partie actualisée.');return}
  data.version++;localStorage.setItem(storeKey+'.'+slot,JSON.stringify(data));window.Vault?.changed?.();
 }catch{unavailable=true}
}
const esc=s=>String(s??'').replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
const iconPaths={
 home:'M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z',
 right:'M3 12h17m-7-7 7 7-7 7',next:'m9 5 7 7-7 7',prev:'m15 5-7 7 7 7',
 gem:'m12 1 3.2 7.8L23 12l-7.8 3.2L12 23l-3.2-7.8L1 12l7.8-3.2zM12 9v6M9 12h6',
 mark:'M6 3h12v18l-6-4-6 4z',
 check:'m4 12 5 5L20 6',
 repeat:'M3 12a9 9 0 1 1 2.64 6.36M3 5v7h7',
 key:'M14 4a5 5 0 1 1 1 8L6 21H3v-4l2-2h3v-3l3-3a5 5 0 0 1 3-5Z M16 7h1',
 moon:'M20 15a9 9 0 0 1-11-12 9.5 9.5 0 1 0 11 12Zm-3-13 1.6 3.4L22 7l-3.4 1.6L17 12l-1.6-3.4L12 7l3.4-1.6Z',
 crown:'M3 7l5 4 4-8 4 8 5-4-2 10H5z M5 21h14',

 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 bag:'M4 8h16l1 13H3L4 8Zm4 2V6a4 4 0 0 1 8 0v4',
 archive:'M3 4h18v5H3zM5 9v11h14V9M10 13h4',
 note:'M6 3h14v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM8 3v18m4-13h5m-5 4h4',
 mirror:'M8 21h8m-4-4v4M5 10a7 8 0 1 0 14 0 7 8 0 1 0-14 0ZM9 9l2-3',
 heart:'M12 21 3 12C-2 5 7 0 12 7c5-7 14-2 9 5Z',
 lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 5v2',
 close:'M5 5l14 14M19 5 5 19',
 quill:'m3 21 13-13M7 17c0-7 6-14 14-14-1 6-3 9-7 12l-4 1',
 setting:'M3 7h3m5 0h10M3 17h10m5 0h3M6 7a2.5 2.5 0 1 1 5 0 2.5 2.5 0 1 1-5 0m7 10a2.5 2.5 0 1 1 5 0 2.5 2.5 0 1 1-5 0',
 mail:'M2 5h20v14H2zM2 6l10 8L22 6',
 star:'m12 1 2 8 8 3-8 2-2 9-2-9-8-2 8-3z'
};
const ico=k=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+iconPaths[k]+'"/></svg>';
const flower='<div class="rule">'+ico('star')+'</div>';
const art=(id,alt='',cls='')=>'<img class="'+cls+'" src="assets/'+esc(id)+'.webp" alt="'+esc(alt)+'">';
const btn=(action,body,cls='',disabled=false,extra='')=>'<button type="button" class="'+cls+'" data-do="'+action+'" '+(disabled?'disabled ':'')+extra+'>'+body+'</button>';
const main=(action,label,off=false)=>btn(action,label,'primary',off);
const small=(a,t)=>btn(a,t,'secondary');
const back=(a='back',s='Retour')=>btn(a,s,'link');
const chips=(a,list,v)=>'<div class="tabs">'+Object.entries(list).map(([id,t])=>btn(a+':'+id,t,id===v?'on':'')).join('')+'</div>';
const title=(label,t)=>'<div class="kicker">'+esc(label)+'</div><h1>'+esc(t)+'</h1>';
const coin=n=>'<span class="coin"><i></i>'+n+'</span>';
const plus=n=>(n>0?'+':'')+n;
const statline=o=>Object.entries(o).map(([key,v])=>STATS[key]+' +'+v).join(' · ');
const para=text=>String(text||'').split(/\n+/).filter(Boolean).map(t=>'<p>'+esc(t)+'</p>').join('');
const txt=(text)=>'<div class="narration">'+para(text)+'</div>';
function pop(name,body){
 modal.innerHTML='<header><h2 id="modalName">'+esc(name)+'</h2>'+btn('close',ico('close'),'bare',false,'aria-label="Fermer"')+'</header>'+body;
 if(!modal.open)modal.showModal();modal.scrollTop=0;
}
const crest28='<svg class="sigil28" viewBox="0 0 52 38" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.55"><path d="M7 12Q18 32 26 6Q34 32 45 12L39 29Q26 25 13 29Z M13 33Q26 29 39 33M19 11L16 6M33 11L36 6"/><path fill="currentColor" d="M26 1L28 4 26 7 24 4Z M26 17L28 21 26 24 24 21Z"/><circle cx="6" cy="10" r="2"/><circle cx="46" cy="10" r="2"/></svg>';
const wordmark28='<span>Silk <i>Society</i></span>';
const character28={T:'Capitaine Nemo',O:'Othello',A:'Adèle Baptiste',Y:'Lazare d’Estang',X:'Marquis de Sade',F:'Louise',V:'Lieutenant Adrien',L:'Leyla',P:'Capitaine Sorel',K:'Sultan Nadir',R:'Madame de Merteuil',N:'Lady Noor Grey',J:'Lord Julian Ash',E:'Lady Eleanor',B:'Lord Arthur',C:'Lady Cécilia',S:'Esmeralda',D:'Dracula',G:'Casanova',M:'Edmond Dantès',H:'Heathcliff'};
const order28=['T','A','O','Y','V','F','X','L','P','R','K','J','N','M','S','B','E','H','G','D','C'];
const mini28=()=>'<span class="mini28">'+['T','A','O'].map(k=>art(stories[k].portrait)).join('')+'</span>';
function legalMode38(){return !window.Vault?'offline':window.localCourt?'private':'firebase'}
function legalLink38(){return window.SilkNotices?btn('notices:'+(window.SilkLanguage?.current()||'fr'),'Mentions légales et confidentialité','link info38'):''}
function legal38(lang){
 const en=lang==='en';
 pop(en?'Legal notice and privacy':'Mentions légales et confidentialité',
   '<section class="law38" lang="'+(en?'en':'fr')+'">'+back('notices:'+(en?'fr':'en'),en?'Français':'English')+
   window.SilkNotices.html(en?'en':'fr',legalMode38())+main('close',en?'Close':'Fermer')+'</section>')
}
function intro(){
 const other=[1,2,3].some(n=>n!==slot&&readSlot(n)?.p);
 return '<main class="entry start28">'+art('masquerade','Deux invités au bal masqué','backdrop')+
 '<section><div class="orn28">'+crest28+'</div><h1>'+wordmark28+'</h1><div class="sub">The Art of Seduction</div>'+
 '<p class="letter">Vingt et un cœurs à conquérir.<br>Qui séduirez-vous en premier ?</p>'+
 '<div class="enter28">'+btn('begin','Créer mon personnage'+ico('right'),'primary cta28')+
 btn('browse',mini28()+'Découvrir les 21 cœurs'+ico('next'),'browse28')+
 (other?btn('settings','Retrouver un personnage','link'):'')+
 (window.Vault?btn('vault:open',ico('key')+'Mon compte et mes sauvegardes','vault28'):'')+
 legalLink38()+'</div>'+(window.SilkLanguage?.controls()||'')+'<div class="fine">Roman interactif · 18 ans et plus<br>The Social Season · V0.42 · Aucun paiement réel</div></section></main>'
}
// Les préférences de la galerie restent dans cet emplacement local de sauvegarde.
const genres29={all:'Tous',women:'Femmes',men:'Hommes'};
const progress29={available:'À séduire',ongoing:'En cours',won:'Cœurs conquis',done:'Rencontres terminées'};
const groups29={london:'Londres',legends:'Cœurs de légende',forbidden:'Bibliothèque interdite'};
const difficulties34=Object.fromEntries(storyIds.map(id=>stories[id]).sort((a,b)=>a.difficulty.localeCompare(b.difficulty)).map(s=>[s.difficulty,s.grade+' · '+s.difficulty]));
const difficultyNote34='<p class="difficultyNote34">La difficulté du cœur reste fixe quand votre niveau augmente. Vos talents facilitent les épreuves. La fin exceptionnelle reste plus exigeante.</p>';
function preferences29(){
 const saved=data.discovery||{};
 const valid=(options,value)=>Object.hasOwn(options,value)?value:'all';
 // Les anciennes sauvegardes peuvent être ouvertes directement sur une collection.
 return {gender:valid(genres29,saved.gender),difficulty:valid(difficulties34,saved.difficulty),progress:valid(progress29,saved.progress||data.shelf),group:valid(groups29,saved.group||data.shelf)}
}
// L’ordre suggéré ne dépend ni du portrait, ni de la tenue, ni du titre.
const characters38={women:'Femme',men:'Homme',none:'Non précisé'};
function firstGender38(p,filter='all'){
 if(filter!=='all')return filter;
 return p?.gender==='women'?'men':p?.gender==='men'?'women':'all'
}
function characterGender38(p){
 const first=firstGender38(p),selected=first==='all'?'none':p.gender;
 const note=first==='all'?'Ce choix facultatif change uniquement l’ordre des rencontres.':
  (first==='men'?'Les hommes':'Les femmes')+' apparaissent en premier. Vous pouvez toujours choisir qui séduire.';
 return '<fieldset class="character38"><legend>Genre du personnage</legend><div class="gender29">'+
  Object.entries(characters38).map(([v,t])=>btn('characterGender:'+v,t,'',false,'aria-pressed="'+(v===selected)+'"')).join('')+
  '</div><small role="status">'+note+'</small></fieldset>'
}
function visible29(p,selection){
 const {gender,progress,group,difficulty='all'}=selection;
 const list=order28.filter(id=>{
  if(gender!=='all'&&stories[id].gender!==gender)return false;
  if(difficulty!=='all'&&stories[id].difficulty!==difficulty)return false;
  if(group!=='all'&&storyShelf(id)!==(group==='london'?'books':group))return false;
  if(!p)return true;
  switch(progress){
   case 'ongoing':return pending28(p.runs[id]);
   case 'won':return !!p.earned[id+'heart'];
   case 'available':return !p.earned[id+'heart']&&(id!=='C'||canMeetC(p));
   case 'done':return !!Object.keys(p.archive[id]||{}).length;
   default:return true;
  }
 })
 const first=firstGender38(p,gender);
 if(gender==='all'&&first!=='all')list.sort((a,b)=>Number(stories[b].gender===first)-Number(stories[a].gender===first));
 return list
}
function genderBar29(p,selection){
 return '<div class="gender29" role="group" aria-label="Qui souhaitez-vous séduire ?">'+Object.entries(genres29).map(([v,t])=>{
  const count=visible29(p,{...selection,gender:v}).length;
  return btn('gender:'+v,t+'<span>'+count+'</span>','',false,'aria-pressed="'+(selection.gender===v)+'"')
 }).join('')+'</div>'
}
function filters29(p){
 const f=preferences29();
 function section(type,heading,all,choices){
  return '<fieldset class="criteria29"><legend>'+heading+'</legend>'+Object.entries({all,...choices}).map(([k,label])=>{
   const count=visible29(p,{...f,[type]:k}).length,active=k===f[type];
   return btn(k==='all'?'removeFilter:'+type:(type==='difficulty'?'difficulty:':'shelf:')+k,'<span>'+label+'</span><span>'+count+'</span>'+(active?ico('check'):''),'',false,'aria-pressed="'+active+'"')
  }).join('')+'</fieldset>'
 }
 pop('Filtrer les rencontres',section('difficulty','Difficulté du cœur','Toutes',difficulties34)+difficultyNote34+section('progress','Progression','Toutes les rencontres',progress29)+section('group','Collection','Toutes les collections',groups29)+back('clearFilters','Effacer tous les filtres'))
}
function controls29(p,f){
 const active=[['difficulty',difficulties34],['progress',progress29],['group',groups29]].filter(([k])=>f[k]!=='all');
 const chips=active.map(([k,opts])=>btn('removeFilter:'+k,opts[f[k]]+ico('close'),'chip29',false,'aria-label="Retirer le filtre '+opts[f[k]]+'"')).join('');
 const funnel='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3 5h18l-7 8v6l-4 2v-8z"/></svg>';
 return '<div class="controls29">'+genderBar29(p,f)+btn('collections',funnel+'<span>Filtres</span>','funnel29'+(active.length?' selected':''),false,'aria-label="Filtrer par difficulté, progression ou collection" aria-haspopup="dialog"')+'</div>'+
 (active.length?'<div class="applied29">'+chips+btn('clearFilters','Tout effacer','erase29')+'</div>':'')
}
function resetDiscovery29(key,value){
 data.discovery=key?{...preferences29(),[key]:value}:{gender:'all',progress:'all',group:'all',difficulty:'all'};
}
function returnFocus29(action){
 const anchor=(modal.open?modal:app).querySelector?.('[data-do="'+action+'"]');
 anchor?.focus?.({preventScroll:true})
}
// Le raccourci et le filtre utilisent la même sélection, selon le profil actif.
function firstHearts34(p,f){
 if(f.difficulty!=='all'||storyIds.some(id=>p.earned[id+'heart'])||nextRead28(p))return '';
 const ids=visible29(p,{...f,difficulty:'1/5'});
 if(!ids.length)return '';
 return btn('difficulty:1/5','<span class="faces34">'+ids.map(id=>art(stories[id].portrait)).join('')+'</span><span>Pour commencer <b>'+ids.map(id=>stories[id].short).join(' et ')+'</b></span><span>1/5 '+ico('next')+'</span>','first34');
}
function browse28(id){
 const f=preferences29();
 if(!id){
  const list=visible29(null,f);
  const levels=['all',...Object.keys(difficulties34)].map(k=>btn('difficulty:'+k,k==='all'?'Toutes':k,'',false,'aria-label="'+(difficulties34[k]||'Toutes les difficultés')+'" aria-pressed="'+(k===f.difficulty)+'"')).join('');
  return pop('Qui voulez-vous séduire ?',genderBar29(null,f)+
   '<div class="levels34" role="group" aria-label="Difficulté du cœur">'+levels+'</div>'+
   '<div class="sample28">'+(list.map(k=>btn('browse:'+k,art(stories[k].portrait)+'<span><b>'+character28[k]+'</b><small>'+difficulties34[stories[k].difficulty]+' · '+(k==='C'?'Après un cœur':stories[k].place)+'</small></span>'+ico(k==='C'?'lock':'next'),'sampleRow28')).join('')||'<p>Aucun cœur avec ces filtres.</p>'+back('difficulty:all','Toutes les difficultés'))+'</div>')
 }
 const s=stories[id];
 pop(character28[id],art(s.portrait,'','wide storyPic28')+'<div class="kicker">'+settingOf(id)+'</div><p class="letter">'+s.hint+'</p>'+difficultyNote34+
 (id==='C'?'<p class="muted">Conquérez un premier cœur pour recevoir l’invitation de Cécilia.</p>':main('begin:'+id,'Séduire '+s.short)+'<small class="step29">Créez votre personnage pour recevoir son invitation.</small>')+back('browse','Voir les autres cœurs'))
}
function creator(d,page){
 const step=['houses','faces','talents','sign'].indexOf(page),house=houses[d.house],choice=profiles[d.profile];
 const left='<aside class="stage">'+art(step<2?'ball':d.house,'','cover')+'<div><div class="word">Silk Society</div><div class="sub">The Art of Seduction</div></div></aside>';
 const top='<div class="createHeader">'+back('previous')+'<span>Prologue &nbsp; '+(step+1)+' / 4</span></div>';
 let html='';
 if(!step){
  html=title('Le testament d’Agatha','Choisissez votre Maison')+'<p class="letter">Le notaire a fait servir le thé et n’y a pas touché. Devant lui, six écrins. « Votre grand-mère m’a laissé des instructions détestablement précises. À vous de choisir le nom sous lequel la Cour vous connaîtra. »</p><div class="houses">'+Object.entries(houses).map(([k,v])=>btn('house:'+k,art(k)+'<b>'+k+'</b><span>'+statline(v[1])+'</span>','crest '+(d.house===k?'chosen':''),false,'aria-pressed="'+(d.house===k)+'"')).join('')+'</div>'+
  (house?'<div class="inherit"><em>« '+house[0]+' »</em><p><strong>'+house[2]+'</strong> · '+house[3]+'</p></div>':'<p class="muted center">Touchez un blason pour découvrir votre héritage.</p>')+main('faces','Accepter cet héritage',!house)
 }else if(step===1){
  html=title('La galerie','Votre portrait')+'<p class="letter">« Quel portrait remettrons-nous au maître de cérémonie ? Choisissez avec soin. Dès demain, tout Londres voudra mettre un visage sur votre nom. »</p>'+chips('gallery',{new:'Salon de minuit',classic:'Salon d’origine'},d.gallery||(d.face>=0&&d.face<12?'classic':'new'))+'<div class="faces">'+Array.from({length:12},(_,j)=>j+((d.gallery||(d.face>=0&&d.face<12?'classic':'new'))==='new'?12:0)).map(i=>btn('face:'+i,art('face'+i,'Portrait '+(i+1)),d.face===i?'chosen':'',false,'aria-pressed="'+(d.face===i)+'"')).join('')+'</div>'+(d.face>=0?'<div class="chosenFace">'+art('face'+d.face)+'<span>Portrait retenu · '+(d.face+1)+'</span></div>':'')+'<label for="name">Votre prénom</label><div class="input"><input id="name" autocomplete="off" maxlength="24" placeholder="Camille" value="'+esc(d.name)+'"><span>de '+d.house+'</span></div>'+characterGender38(d)+main('talents','Rencontrer le notaire',d.face===-1||!d.name.trim())
 }else if(step===2){
  let rest=6-Object.values(d.points).reduce((a,b)=>a+b,0);
  html=title('La première danse','Votre tempérament')+'<p class="letter">« Au bal, que faisiez-vous pendant la première danse ? »</p><div class="list">'+profiles.map(([n,t,o],i)=>btn('profile:'+i,'<b>'+n+'</b> '+t+'<small>'+statline(o)+'</small>','answer '+(d.profile===i?'chosen':''))).join('')+'</div>'+small('profile:6','Je répartis mes six points')+
  (d.profile===6?'<h3>'+rest+' point'+(rest>1?'s':'')+' à attribuer</h3>'+keys.map(k=>'<div class="attr">'+STATS[k]+'<div>'+btn('minus:'+k,'−','small',!d.points[k])+' <b>'+(d.points[k]||0)+'</b> '+btn('more:'+k,'+','small',!rest||d.points[k]>=3)+'</div></div>').join(''):'')+main('sign','Relire le testament',rest!==0);
 }else{
  html=title('Signature du registre','Votre entrée à la Cour')+identity(d,choice?.[0]||'Tempérament libre')+stats({base:startStats(d.house,d.points)},null)+
  '<p class="letter">Le notaire prend enfin son thé. « Agatha vous interdit formellement de tomber amoureux avant le dessert. J’en conclus qu’elle comptait bien que vous le feriez. »</p><div class="inherit"><b>'+house[2]+'</b> · '+house[3]+'<p>'+coin(100)+' perles et une tenue de ville vous attendent chez le notaire.</p></div><p>Votre nom, portrait, Maison et répartition de départ seront fixés. Les aventures et les objets feront évoluer vos talents.</p>'+main('seal','Signer le registre')
 }
 return '<main class="onboard">'+left+'<section class="create">'+top+html+'</section></main>';
}
function identity(p,line){return '<div class="identity">'+art('face'+p.face)+'<div><b translate="no">'+esc(p.name)+' de '+p.house+'</b><p>'+esc(line)+'</p></div>'+art(p.house)+'</div>'}
function stats(p,r,edit=false){
 return '<div class="stats">'+keys.map(k=>{
  const n=skill(p,r,k).total;
  return '<div class="stat"><label>'+STATS[k]+' <b>'+n+'</b></label><div class="meter"><div style="width:'+n*10+'%"></div></div>'+
  (edit?'<small>Base '+p.base[k]+' · Maîtrise '+(p.master[k]||0)+'/5</small>'+(p.points&&p.base[k]<10?btn('improve:'+k,'+1','small'):''):'')+'</div>'
 }).join('')+'</div>'
}
function header(p){
 const due=window.Season?.overview?.(p)?.due||0;
 return '<header class="bar mast28"><div>'+btn('library',crest28+wordmark28,'logo',false,'aria-label="Silk Society · Accueil"')+'<div class="tools">'+
 btn('wallet',coin(p.coins),'money',false,'aria-label="'+p.coins+' perles, voir les écrins"')+
 btn('season:home',ico('mail')+(due?'<b>'+due+'</b>':''),'mail28',false,'aria-label="Courrier de la Cour'+(due?', '+due+' à lire':'')+'" title="Courrier de la Cour"')+
 btn('boudoir',art('face'+p.face)+'<span>Boudoir</span>','miniFace',false,'aria-label="Boudoir · Mon personnage" title="Mon Boudoir"')+
 btn('settings',ico('setting'),'bare',false,'aria-label="Réglages"')+'</div></div></header>'
}
function nav(pg){
 const active=pg==='library'?(libraryTab==='books'?'library':'shelf:all'):pg==='court'||pg==='circle'?'soc:enter':pg==='read'?'shelf:all':pg;
 return '<nav class="tabs28" aria-label="Navigation principale">'+
 [['library','home','Accueil'],['shelf:all','heart','Séduire'],['shop','bag','Boutique'],['journal','note','Carnet'],['soc:enter','crown','Cour']].map(([key,icon,label])=>
 btn(key,ico(icon)+label,key===active?'active':'',false,key===active?'aria-current="page"':'')).join('')+'</nav>'
}
function reminder(r){
 const clue=r.clues[0],last=r.history[0];
 return (r.time!=null?'<small>Minuit dans '+r.time+' min</small>':'')+(last?'<details><summary>Me rappeler les faits</summary>'+para(last.label)+para(last.text)+(clue?'<b>Dernier indice</b>'+para(clue):'')+'</details>':'')
}
function bilan(r){
 if(storyShelf(r.id)==='legends'||['N','J','X','Y','T','O','A'].includes(r.id)){
  const tips={
   T:['Repensez à la chaise de son enfance. Qui donc a déjà proposé à Nemo de mener la danse à sa place ? Puis exercez-vous ensemble au signal de retour.','Sous la lentille, une bulle emprisonnée vous indique où chercher.'],
   O:['Othello aimerait qu’on lui donne la réplique. Commencez à flirter avant de quitter la première gondole et gardez pour vous son secret de comédien.','Suivez la lumière depuis le drap du théâtre. Un bout de papier peut arrêter une armée.'],
   A:['Imaginez le lendemain de la première. Adèle a toute une matinée devant elle. Que voudrait-elle en faire ?','Examinez la doublure du rideau, puis comparez les numéros dans les deux registres.'],
   Y:['Lazare peut-il compter sur votre retour même quand son cœur se tait ?','Qui a parlé dans la montre ? Demandez à Rose de vous laisser examiner ce qu’elle garde dans son livre de comptes.'],
   X:['Devant la glace, que vous a-t-il laissé entendre sous le nom du marquis ? Laissez-lui le temps de finir sa phrase.','Une salle vide peut encore applaudir. Regardez sous les fauteuils, puis distinguez les deux commandes de la machine.'],
   F:['Dites à Louise que vous aimeriez la revoir et partagez un peu de votre rêve avec elle.','Qui peut faire venir la lune sur votre terrasse ? Prêtez attention à la sonnette de Louise.'],
   V:['Invitez-le à vous retrouver. Il ose se déclarer quand il sent que vous lui réservez une place.','Un regard complice suffit pour le faire sourire devant l’objectif. Si la pose est ratée, proposez une nouvelle prise.'],
   L:['Leyla a choisi un parfum avec vous. À qui réserverez-vous la dernière miette de sésame ?','Surveillez les tuiles, les feuilles et le sens du vent. La pluie commence bien avant sa première goutte.'],
   P:['Que voit-on depuis le fauteuil bleu ? Et quand le spectacle est fini, osez-vous reprendre la scène ?','Regardez les dauphins à la poupe du brick. Pensez à la cloche du pont-levis et à la lune du théâtre.'],
   K:['À qui Nadir réserve-t-il la seconde moitié de la figue ?','La capitaine Sema sait quelle paire de feux conduit au ponton. Ne vous fiez pas aux reflets.'],
   R:['Souvenez-vous de ce que vous avez promis pour la seconde valse. Que dira le Cercle de votre réponse ?','Vérifiez la lettre à la bougie. Gardez une preuve pour la lecture publique.'],
   N:['Qu’aimerait recevoir Noor de la pièce d’à côté ?','Ada a sondé le passage entre les deux phares. Regardez dans le miroir avant de choisir la plaque.'],
   J:['Quel signal Julian attend-il derrière le rideau ? Gardez votre premier dimanche libre.','Avez-vous demandé à Lucie comment elle souhaitait rendre son nom à la valse ? Le valet connaît le sort du papier manquant.'],
   S:['Esmeralda a choisi sa danse. Qu’aimeriez-vous lui proposer quand la musique se taira ?','Relisez les confidences d’Esmeralda. Qu’est-ce que les autres ont cru comprendre à sa place ?'],
   M:['Les bateaux en papier lui font oublier son rang. Que pouvez-vous lui offrir qui ne s’achète pas ?','Pour sauver Marie, cherchez à qui appartenait la main qui a écrit le billet.'],
   H:['À l’auberge, saurez-vous le faire rire et lui arracher un pari ?','Suivez les vibrations du bois depuis la chambre jusqu’au jardin.'],
   G:['Réussir un tirage ne vous dit pas ce que Casanova désire. Relisez dans le carnet ce qu’il a confié sans public.','Reprenez les indices du carnet dans l’ordre où vous les avez recueillis.']
  };
  const tip=r.end.end===5?'Les sept serrures sont ouvertes. Retrouvez vos lettres dans le courrier de la Cour.':tips[r.id][r.won?0:1];
  return '<details class="review"><summary>'+(r.end.end===5?'Votre souvenir':'Une piste pour rejouer')+'</summary>'+para(tip)+small('reviewlog','Relire mes décisions')+'</details>'
 }
 if(r.id==='C')return '<details class="review"><summary>Le secret de Cécilia</summary>'+para(r.end.end===5?'Vous avez entendu la place qu’elle vous laissait dans son air.':!r.locks.includes(3)?'Au piano, laissez-lui choisir le moment de parler.':!r.locks.includes(5)?'Une danse peut être aussi intime qu’un baiser.':!r.locks.includes(6)?'Quand elle vous parle du vide à côté d’elle, confiez-lui une peur.':!r.won?'Suivez les oiseaux brodés pour retrouver une preuve.':'Une réponse au rossignol et quatre mesures reconnues à leur juste valeur peuvent tout changer.')+'</details>';
 if(r.id==='D')return '<details class="review"><summary>Le secret du comte</summary>'+para(r.end.end===5?'Vous avez délié le livre et ouvert les sept serrures. Une lettre viendra dans trois jours.':r.thirst>=75?'La soif a atteint le seuil critique. Cherchez une façon de vous rapprocher sans nourrir sa faim.':!r.won?'Écoutez la valse. Un mot peut défaire le pacte.':r.end.end===4?'Pour écrire votre avenir, ouvrez les six premières serrures et gardez la soif à 45 ou moins.':'Il faut 70 en attirance, 60 en confiance et trois serrures précises pour le retrouver dimanche. Confiance, Désir et Vulnérabilité.')+small('reviewlog','Relire mes décisions')+'</details>';

 const id=r.id,star=r.end.end===5,love=r.end.end>=4;
 const missing=(love?[1,2,3,4,5,6]:[3,5,6]).filter(n=>!r.locks.includes(n));
 const a=love?90:70,c=love?75:60;
 const tip=id==='E'?['La prochaine fois, laissez Eleanor décider de ce qu’elle veut confier.','Cherchez ce qui la passionne dans le ciel, au-delà de l’enquête.','Elle vous parle de demain. Imaginez un moment ordinaire à deux.','Pour aller plus loin, protégez son secret et gardez un lien avec les étoiles.']:['Arthur observe ce que vous faites des secrets des autres.','Prenez le temps de regarder son travail avec lui.','Donnez-lui une raison de vous revoir après la vente.','Cherchez à préserver la plaque et demandez-vous qui mérite de figurer sur le portrait.'];
 const hint=star?'Les sept serrures sont ouvertes. Votre correspondance se poursuit dans le courrier de la Cour.':(missing.length?'Serrures à retrouver · '+missing.map(n=>locks[n-1]).join(', ')+'. ':'')+
 (r.c<c?'Confiance · '+r.c+' sur '+c+'. '+tip[0]:r.a<a?'Attirance · '+r.a+' sur '+a+'. '+tip[1]:tip[love?3:2]);
 return '<details class="review"><summary>'+(star?'Votre souvenir':love?'Viser l’amour exceptionnel':'Une piste pour rejouer')+'</summary><p>'+hint+'</p>'+small('reviewlog','Relire mes décisions')+'</details>'
}
function settingOf(id){
 const s=stories[id];
 return [s.place,s.setting,difficulties34[s.difficulty]].filter(Boolean).join(' · ')
}
// Une partie attend encore sa lecture tant que la réponse finale ou la scène privée est ouverte.
function pending28(r){return !!r&&(!r.end||!!r.feedback||!!r.private)}
function nextRead28(p){
 if(pending28(p.runs[data.story]))return data.story;
 return [...(p.recent28||[]),...Object.keys(p.runs).reverse()].find(id=>pending28(p.runs[id]));
}
function subtitle28(r,p){
 if(r.draw)return r.draw.revealed?'Résultat du tarot':'Carte à retourner';
 if(r.feedback)return r.end?'Découvrir le dénouement':r.feedback.title;
 if(r.private&&!data.quiet)return 'After Midnight';
 if(r.end)return r.end.endTitle;
 return scene(r,p).title;
}
function hero28(p,id){
 const s=stories[id],r=p.runs[id],running=pending28(r);
 const go=r?'resume:'+id:'invite:'+id;
 const lead=running?'Séduction en cours':p.earned[id+'heart']?'Cœur conquis':id==='Y'?'Cœur de vampire':'Cœur à conquérir';
 const label=running?'Reprendre':r?'Relire la fin':s.gender==='women'?'La séduire':'Le séduire';
 return '<article class="spot28 '+(['T','O','A'].includes(id)?'sultan30 voyage36':id==='S'?'paris':id==='R'?'marquise30':id==='L'?'sultan30 leyla31':id==='Y'?'sultan30 lazare33':id==='X'?'sultan30 sade32':id==='F'?'sultan30 louise32':id==='V'?'sultan30 officier32':id==='P'?'sultan30 pirate31':id==='K'?'sultan30':'portrait')+'" data-hero="'+id+'">'+
 art(id==='T'?'nemo36':id==='A'?'adele36':id==='O'?'othello36':id==='S'?'paris28':id==='R'?'merteuil30':id==='L'?'leyla31':id==='Y'?'lazare33':id==='X'?'sade32':id==='F'?'louise32':id==='V'?'officier32':id==='P'?'pirate31':id==='K'?'sultan30':s.portrait,'','spotPic28')+
 '<div class="spotInk28"><div class="eyebrow28">'+ico('heart')+lead+(r?' · '+s.difficulty:'')+'</div><h1>'+(id==='T'?'<span>Capitaine </span>Nemo':id==='A'?'<span>Adèle </span>Baptiste':id==='R'?'<span>Madame de </span>Merteuil':id==='Y'?'<span>Lazare </span>d’Estang':id==='X'?'<span>Marquis </span>de Sade':id==='V'?'<span>Lieutenant </span>Adrien':id==='P'?'<span>Capitaine </span>Sorel':character28[id])+'</h1>'+
 (r?'<div class="title28">'+s.title.split(' · ')[0]+'</div>':'')+
 (r?'<p class="current28">'+esc(subtitle28(r,p))+'</p><div class="readout28">'+ico('lock')+r.locks.length+' / 7 serrures</div>':
 '<div class="where28">'+s.place+'<span class="grade33">'+difficulties34[s.difficulty]+'</span>'+'</div><p class="hint28">'+s.hint+'</p>')+
 btn(go,label+ico('right'),'cta28 primary',false,'aria-label="'+label+' · '+character28[id]+'"')+'</div></article>'
}
function coverAction28(p,id){
 return id==='C'&&!canMeetC(p)?'unlock':p.runs[id]?'resume:'+id:'invite:'+id
}
function cover28(p,id){
 const s=stories[id],r=p.runs[id],run=pending28(r),locked=id==='C'&&!canMeetC(p),won=p.earned[id+'heart'];
 const count=Object.keys(p.archive[id]||{}).length;
 const status=locked?'Après un cœur':won?'Cœur conquis':run?'En cours':r?'À retenter':'';
 const symbol=locked?'lock':won?'heart':run?'mark':r?'repeat':'gem';
 const action=coverAction28(p,id);
 const note=run?r.locks.length+' / 7 serrures':r?count+' / 5 fins':s.place;
 return btn(action,art(s.portrait)+
 '<span class="state28 '+(won?'won':run?'playing':'')+'">'+ico(symbol)+'<span>'+(status||'<span class="gradeName34">'+s.grade+' · </span>'+s.difficulty)+'</span></span>'+
 '<span class="name28">'+character28[id]+'<small>'+(status?s.difficulty+' · ':'')+note+'</small></span>',
 'jacket28 '+(locked?'locked28':''),false,'aria-label="'+character28[id]+' · '+difficulties34[s.difficulty]+' · '+(run?'Reprendre':r?'Relire la fin':locked?'Condition d’accès':'Séduire')+' · '+note+'"')
}
function quick28(action,icon,title,sub){
 return btn(action,'<span class="quickIcon28">'+ico(icon)+'</span><span><b>'+title+'</b><small>'+sub+'</small></span>'+ico('next'),'quick28')
}
// Le calendrier fait tourner des rencontres du catalogue. Une partie reste toujours accessible.
function invitations30(day=daily()){
 const [y,m]=day.split('-').map(Number),index=(y-2026)*12+m-12;
 const pick=pool=>pool[((index%pool.length)+pool.length)%pool.length];
 return [pick(['N','S','L','F','E','R','A']),pick(['J','K','P','V','M','G','H','B','D','X','Y','T','O'])]
}
function pair30(p,ids){
 const cards=ids.map(id=>{
  const s=stories[id],r=p.runs[id];
  const action=pending28(r)?'Reprendre':r?'Relire la fin':s.gender==='men'?'Le séduire':'La séduire';
  return btn(coverAction28(p,id),art(s.portrait)+'<span><span class="pairGrade34">'+ico('gem')+s.difficulty+'</span><b>'+character28[id]+'</b><small>'+s.title.split(' · ')[0]+'</small><em>'+action+ico('next')+'</em></span>','choice30',false,'data-invitation="'+id+'" aria-label="'+action+' · '+character28[id]+' · '+difficulties34[s.difficulty]+'"')
 }).join('');
 return '<section class="pair30" aria-labelledby="pair-title"><div class="line28"><h2 id="pair-title">Les invitations du mois</h2>'+btn('pairInfo',ico('heart')+'<span>Gratuites</span>','info30',false,'aria-label="Comment fonctionnent les invitations du mois ?"')+'</div><div class="duo30">'+cards+'</div></section>'
}
function month28(p){
 const m=window.Season?.overview?.(p);
 if(!m)return window.Season?.banner(p)||'';
 const label=m.ballWon?'Revoir mon souvenir':m.ballStep?'Reprendre · '+m.ballStep+' sur '+m.ballTotal:'Enquête de 5 minutes';
 return btn('season:date',art(m.ballPic)+'<span class="monthlyText28"><span class="eyebrow28">Les bals de la Société</span>'+
 '<strong>'+m.ballTitle+'</strong><span class="monthlyLine28">'+label+'</span>'+
 '<span class="premise28">'+m.ballPremise+'</span></span>'+ico('next'),'monthly28')
}
function shortcuts28(p){
 const due=window.Season?.overview?.(p)?.due||0;
 const letters=due?(due>1?due+' lettres à lire':'Une lettre à lire'):'Oracle, Gazette et lettres';
 return '<section class="shortcuts28" aria-label="Rendez-vous et souvenirs">'+month28(p)+'<div class="quickList28">'+
 quick28('season:home','mail','Courrier de la Cour',letters)+quick28('shelf:hearts','heart','Mes cœurs','Album et souvenirs')+
 quick28('shelf:after','moon','After Midnight','Scènes privées')+quick28('boudoir','mirror','Mon Boudoir','Tenues et talents')+'</div></section>'
}
function home28(p){
 const next=nextRead28(p),gender=preferences29().gender;
 const first=firstGender38(p,gender),pair=invitations30();
 if(first==='men')pair.reverse();
 const matches=visible29(p,{gender,group:'all'}),available=k=>k!=='C'||canMeetC(p);
 // Une partie en cours reste prioritaire, même si on explore d’autres rencontres.
 const id=next||matches.find(k=>!pair.includes(k)&&!p.runs[k]&&available(k))||matches.find(k=>!p.runs[k]&&available(k))||
   matches.find(k=>available(k)&&!p.earned[k+'heart'])||(matches.includes(data.story)?data.story:matches.find(available));
 const row=matches.filter(k=>k!==id&&!pair.includes(k)).sort((a,b)=>{
  const rank=k=>pending28(p.runs[k])?5:p.runs[k]||!available(k)?0:(k==='C'?2:1)+(stories[k].gender===first?2:0);
  return rank(b)-rank(a)
 });
 return '<div class="front28">'+hero28(p,id)+firstHearts34(p,{gender,group:'all',difficulty:'all'})+pair30(p,pair)+
 '<section class="more28" aria-labelledby="more28"><div class="line28"><h2 id="more28">D’autres cœurs</h2>'+
 btn('shelf:all','Voir tout'+ico('next'),'see28')+
 '<div class="arrows28">'+btn('rail:prev',ico('prev'),'wheel28',false,'aria-label="Portraits précédents"')+btn('rail:next',ico('next'),'wheel28',false,'aria-label="Portraits suivants"')+'</div></div>'+
 genderBar29(p,{gender,group:'all'})+
 '<div class="strip28'+(row.length===2?' pair29':'')+'">'+row.map(k=>cover28(p,k)).join('')+'</div></section>'+shortcuts28(p)+'</div>'
}
function initStories28(){
 const el=app.querySelector('.strip28');if(!el?.children?.length)return;
 const start=app.querySelector('[data-do="rail:prev"]'),end=app.querySelector('[data-do="rail:next"]');
 function update(){
  if(!el.isConnected)return;
  const arrows=start.parentElement;
  if(arrows)arrows.hidden=el.scrollWidth<=el.clientWidth+2;
  start.disabled=el.scrollLeft<2;
  end.disabled=el.scrollLeft+el.clientWidth>=el.scrollWidth-2;
 }
 update();el.addEventListener('scroll',update,{passive:true});
 if(window.ResizeObserver){
  const observer=new ResizeObserver(()=>el.isConnected?update():observer.disconnect());
  observer.observe(el)
 }
 el.addEventListener('keydown',e=>{
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
  e.preventDefault();
  const next=e.key==='ArrowRight'?e.target.nextElementSibling:e.target.previousElementSibling;
  if(next){next.focus({preventScroll:true});next.scrollIntoView({block:'nearest',inline:'nearest'})}
 });
}
function turn28(dir){
 const el=app.querySelector('.strip28');if(!el?.children?.length)return;
 if(el.children.length<2)return;
 const step=el.children[1].offsetLeft-el.children[0].offsetLeft;
 el.scrollBy({left:(dir==='next'?1:-1)*step*Math.max(1,Math.floor(el.clientWidth/step)),behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
// Un portrait par fin découverte, même après avoir commencé une nouvelle lecture.
function portraits32(p){
 const chapters=[],ends=[3,4,5];
 let count=0;
 const order=[data.story,...storyIds.filter(id=>id!==data.story)];
 for(const id of order){
  const archive=p.archive[id];
  if(!archive)continue;
  const n=ends.filter(i=>archive[i]?.privateText).length;
  if(!n)continue;
  count+=n;
  const cells=ends.map(i=>{
   const e=archive[i],name=labelsFor(id)[i];
   if(e?.privateText)return btn('kept:'+id+':'+i,art(data.quiet?stories[id].portrait:privatePortrait(id,e))+'<span>'+esc(name)+'</span>','print32',false,'title="'+esc(e.endTitle)+'"');
   return '<div class="blank32"><div>'+ico('lock')+'</div><span>'+esc(name)+'</span></div>'
  }).join('');
  chapters.push('<section class="folio32"><h2>'+esc(stories[id].name)+'<small>'+n+' / 3</small></h2><div class="triptych32">'+cells+'</div></section>');
 }
 if(!count)return '';
 return (data.quiet?'<p>Les images et les textes intimes sont masqués dans vos préférences.</p>':'<p class="count32">'+count+' / '+storyIds.length*3+' portraits privés · Chaque fin de passion ou d’amour révèle un portrait différent.</p>')+
 '<div class="album32">'+chapters.join('')+'</div>'
}
function library(p){
 if(libraryTab==='books')return home28(p);
 const album=libraryTab==='hearts',after=libraryTab==='after';
 const head='<div class="shelfHead28">'+btn('library',ico('prev')+'Accueil','crumb28')+
 '<h1>'+(album?'Mes cœurs':after?'After Midnight':'Cœurs à conquérir')+'</h1></div>';
 if(album||after){
  const kept=after?portraits32(p):'';
  return '<section class="inner shelves28">'+head+chips('shelf',{all:'Séduire',hearts:'Mes cœurs',after:'After Midnight'},libraryTab)+
   (album?window.Season.collection(p):kept?kept:'<div class="box">Les scènes privées apparaîtront ici après une fin de passion ou d’amour.'+small('shelf:all','Choisir qui séduire')+'</div>')+'</section>'
 }
 const f=preferences29(),list=visible29(p,f);
 const summary=list.length===1?'Une rencontre':list.length+' rencontres';
 const empty=f.progress==='won'?'Aucun cœur conquis avec cette sélection. Une fin d’amour ou d’amour exceptionnel vous permet de gagner un cœur.':f.progress==='ongoing'?'Aucune séduction en cours avec ces filtres.':'Aucune rencontre ne correspond à ces filtres.';
 return '<section class="front28 shelves28 gallery29">'+head+controls29(p,f)+firstHearts34(p,f)+
 '<div class="announcer29" role="status">'+summary+'</div>'+
 (list.length?'<div class="catalog28">'+list.map(id=>{
  const r=p.runs[id],s=stories[id];
  const info=r?esc(subtitle28(r,p)):id==='C'&&!canMeetC(p)?'Une première conquête vous ouvrira sa loge à l’opéra.':s.hint;
  return '<article data-person="'+id+'">'+cover28(p,id)+'<div class="caption28">'+
    '<p>'+info+'</p>'+(r?(!r.end?reminder(r):'')+btn('restart:'+id,ico('repeat')+'Rejouer','again28'):'')+'</div></article>'
 }).join('')+'</div>':'<div class="box empty29">'+ico('heart')+'<p>'+empty+'</p>'+small('clearFilters','Voir tous les cœurs')+'</div>')+
 '<div class="endLinks28">'+small('shelf:hearts','Mes cœurs')+small('shelf:after','After Midnight')+'</div></section>'
}
function readingOptions42(id){
 const themes={
  X:'Jeu de pouvoir entre adultes. « Assez » met fin aux ordres.',
  P:'Captivité temporaire. Votre liberté ne dépend pas de la séduction.',
  Y:'La morsure se choisit séparément du baiser.',
  D:'Sang et danger mortel. La morsure peut être fatale.',
  G:'Les dés font partie du récit. Aucune mise d’argent réel.'
 };
 return (themes[id]?'<p class="muted">'+themes[id]+'</p>':'')+
  (data.quiet?'<p role="status">Les scènes privées sont masquées.</p>':'')+
  small('privacy42:'+id,data.quiet?'Réactiver les scènes privées':'Masquer les scènes privées')
}
function invitation(id){
 if(id==='C'&&!canMeetC(data.p))return pop('La Cinquième Note',art('C00','','wide')+'<div class="kicker">'+settingOf('C')+'</div><p>Conquérez un premier cœur pour recevoir l’invitation de Cécilia. Le bal ne compte pas comme une conquête.</p>'+back('close','Fermer'));
 const s=stories[id];
 pop(character28[id],art(s.portrait,'','wide storyPic28')+'<div class="kicker">'+settingOf(id)+'</div><p class="letter">« '+s.quote+' »</p><h3>'+s.title+'</h3>'+(['N','J','R','K','L','P','V','F','X','Y','T','O','A'].includes(id)?'<p class="facts30">15 scènes · 7 serrures · 5 fins</p>':'')+'<p>'+s.note+' Romance pour adultes. Scènes intimes facultatives.</p>'+difficultyNote34+(s.grade==='Facile'?'<p class="muted">Pour bien débuter · Aucun achat ni tirage de tarot.</p>':s.shelf==='legends'?'<p class="muted">Votre équipement actuel vous accompagne. Vous pouvez aussi visiter la boutique au fil de votre lecture.</p>':'')+main('start:'+id,'Séduire '+s.short)+readingOptions42(id)+back('close','Plus tard'))
}
function styleChoice(){
 return '<div class="cuts"><b>Coupe</b>'+chips('cut',{f:'Féminin',m:'Masculin'},data.cut||'f')+'</div>';
}
const cutArt=(k,cut)=>(({city:'f',sage:'f',amethyst:'f',regalia:'f',ivy:'f',bronze:'f',frost:'f',lilac:'f',blue:'f',ivory:'f',velvet:'m',scarlet:'m'})[k]||'f')===cut?k:k+'-'+cut;
function promenade(p){
 const pieces=Object.keys(fashion).sort((a,b)=>requiredLevel(a)-requiredLevel(b)||goods[a][1]-goods[b][1]).filter(k=>focusStat==='all'||goods[k][3][focusStat]);
 const cut=data.cut||'f';
 if(!pieces.length)return small('filter:all','Afficher toutes les tenues');
 const cards=pieces.map((k,i)=>{
  const [name,price,,stats]=goods[k], [tier,level]=fashion[k];
  const worn=(p.wear||'city')===k&&(p.wornCut||'f')===cut;
  const status=worn?'Portée':k==='city'?'Offerte':p.owned.includes(k)?'Acquise':coin(price);
  const locked=p.level<level&&!p.owned.includes(k);
  return btn('item:'+k,'<span class="rank24">'+tier+' · '+(i+1)+' / '+pieces.length+'</span>'+art(cutArt(k,cut),name)+'<strong>'+name+'</strong><span>'+(statline(stats)||'Sans bonus')+'</span><span class="tag24">'+(locked?ico('lock')+' Niveau '+level+' · ':'')+status+'</span><span class="try24">Essayer</span>','look24',false,'data-look="'+k+'"')
 }).join('');
 const dots=pieces.map((k,i)=>i&&requiredLevel(k)===requiredLevel(pieces[i-1])?'':btn('jump:'+i,'N'+requiredLevel(k),'pin24',false,'aria-label="Niveau '+requiredLevel(k)+'" data-start="'+i+'"')).join('');
 return '<section class="fashion24" aria-label="Défilé de tenues"><div class="rail24">'+cards+'</div>'+
 (pieces.length>1?btn('step:-1','‹','prev24',false,'aria-label="Tenue précédente"')+btn('step:1','›','next24',false,'aria-label="Tenue suivante"')+'<div class="pins24">'+dots+'</div>':'')+
 '<p class="muted center">'+(pieces.length>1?'Balayez pour défiler ou touchez un niveau. ':'')+'Les deux coupes sont comprises. Chaque nouvelle fin après la première rapporte 50 XP.</p></section>'
}
function showLook(index,instant=false){
 const rail=app.querySelector('.rail24');
 if(!rail)return;
 const i=Math.max(0,Math.min(index,rail.children.length-1));
 rail.scrollTo({left:i*rail.clientWidth,behavior:instant||window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
function initLooks(){
 const rail=app.querySelector('.rail24');
 if(!rail?.children)return;
 const items=[...rail.children],prev=app.querySelector('.prev24'),next=app.querySelector('.next24');
 const pins=Array.from(rail.parentElement.querySelectorAll('.pin24'));
 const update=()=>{
  if(!rail.isConnected||!rail.clientWidth)return;
  const n=Math.max(0,Math.min(items.length-1,Math.round(rail.scrollLeft/rail.clientWidth)));
  data.look=items[n].dataset.look;
  if(prev){prev.disabled=n===0;next.disabled=n===items.length-1}
  const active=pins.filter(b=>Number(b.dataset.start)<=n).at(-1);
  pins.forEach(b=>b.setAttribute('aria-current',String(b===active)));
  if(active){const bar=active.parentElement;bar.scrollLeft=active.offsetLeft-(bar.clientWidth-active.offsetWidth)/2}
 };
 showLook(items.findIndex(el=>el.dataset.look===(data.look||data.p.wear||'city')),true);
 update();rail.addEventListener('scroll',update,{passive:true});
 rail.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();
  const i=items.findIndex(el=>el.dataset.look===data.look)+(e.key==='ArrowRight'?1:-1);
  if(items[i]){items[i].focus({preventScroll:true});showLook(i)}
 })
}
function price42(price){
 if(window.SilkLanguage?.current()!=='en')return price+' €';
 return new Intl.NumberFormat('en-IE',{style:'currency',currency:'EUR'}).format(Number(price.replace(',','.')))
}
function shop(p){
 const tabs={wear:'Tenues',access:'Accessoires',jewel:'Bijoux',scent:'Parfums',bag:'Curiosités',pearls:'Perles'};
 let pack=storeTab==='pearls',r=p.runs[nextRead28(p)];
 const gear=['wear','access','jewel','scent'].includes(storeTab);
 const filters=gear?'<details class="filter"><summary>Talent recherché · '+(STATS[focusStat]||'Tous')+'</summary>'+chips('filter',{all:'Tous',...STATS},focusStat)+'</details>':'';
 const listing=Object.entries(goods).sort(([a],[b])=>requiredLevel(a)-requiredLevel(b)||goods[a][1]-goods[b][1]).filter(([,v])=>v[1]&&v[2]===storeTab&&(!gear||focusStat==='all'||v[3][focusStat])).map(([k,[name,cost,type,b,info,id]])=>btn('item:'+k,art(type==='wear'?cutArt(k,data.cut||'f'):k)+'<div>'+(p.level<requiredLevel(k)?'<small>Disponible au niveau '+requiredLevel(k)+'</small>':'')+'<b>'+name+'</b><small>'+(statline(b)||info)+'</small>'+(id?'<small>'+stories[id].short+'</small>':'')+'<strong>'+(p.owned.includes(k)?p[type]===k&&(type!=='wear'||(p.wornCut||'f')===(data.cut||'f'))?'Équipé':'Acquis':coin(cost))+'</strong></div>','item')).join('');
 const packsHTML='<p class="box">Achats simulés. Aucune carte bancaire, aucun débit réel. Ces perles restent fictives et ne seront pas converties en crédits payants.</p><div class="list">'+packs.map(([n,v,c],i)=>btn('pack:'+i,coin(v)+'<b>'+n+'</b><span>'+price42(c)+'</span>','pack')).join('')+'</div>'+small('earn','Gagner des perles')+small('ledger','Consulter mes opérations');
 return '<section class="inner shop24"><div class="split"><h2>Bond Street</h2><span>Niveau '+p.level+'</span></div>'+(r?'<div class="prompt">'+btn('resume:'+r.id,r.shopping&&['E','B'].includes(r.id)?'Rejoindre la réception':'Reprendre avec '+stories[r.id].short,'primary')+'</div>':'')+
 chips('tab',tabs,storeTab)+'<div class="controls24">'+(storeTab==='wear'?styleChoice():'')+filters+'</div>'+(storeTab==='wear'?promenade(p):pack?packsHTML:'<p class="muted">Touchez une pièce pour l’examiner. '+(storeTab==='wear'?'Un achat débloque les deux coupes. Les bonus sont identiques.':storeTab==='bag'?'Les présents s’utilisent au fil de vos rencontres.':'L’achat équipe la pièce. Vous pouvez la ranger dans le Boudoir.')+'</p><div class="shopgrid">'+(listing||small('filter:all','Aucun résultat · Voir tout'))+'</div>')+'</section>'
}
function goodsInfo(p,k,fromWardrobe=false){
 const [name,cost,type,b,info,id]=goods[k],own=p.owned.includes(k),gear=['wear','access','jewel','scent'].includes(type),r=p.runs[data.story];
 const cut=fromWardrobe&&(p.wear||'city')===k?p.wornCut||'f':data.cut||'f';
 const changeCut=type==='wear'&&p.wear===k&&(p.wornCut||'f')!==cut;
 let h=art(type==='wear'?cutArt(k,cut):k,'','detail')+(type==='wear'?'<p class="center">'+(cut==='m'?'Habit de soirée':'Robe de bal')+' · '+btn('viewcut:'+k+':'+(cut==='m'?'f':'m'),'Voir l’autre coupe','link')+'</p>':'')+'<p class="gold">'+statline(b)+'</p><p>'+esc(info)+'</p>'+(id?'<p>Objet de l’aventure '+storyOwner(id)+'. Un exemplaire par nouvelle lecture.</p>':'');
 if(gear){
  const next={...p,[type]:k==='city'||p[type]===k&&!changeCut?null:k};
  h+='<h3>'+(p[type]===k&&!changeCut?'Si vous rangez cette pièce':'Essayage sur votre fiche')+'</h3><div class="preview">'+keys.map(s=>{const before=skill(p,r,s).total,after=skill(next,r,s).total;return '<span>'+STATS[s]+' '+before+(before===after?'':' <b> → '+after+'</b>')+'</span>'}).join('')+'</div>';
  if(p[type]&&p[type]!==k)h+='<p>Remplace '+goods[p[type]][0]+'.</p>';
 }
 if(k==='city')h+=main('city:'+cut,'Porter la tenue offerte');
 else if(!own&&p.level<requiredLevel(k))h+='<div class="note">Achat au niveau '+requiredLevel(k)+' · '+coin(cost)+'<p>Votre niveau · '+p.level+' · '+(nextXP(p)-p.xp)+' XP avant le niveau suivant.</p></div>'+small('library','Gagner de l’expérience');
 else if(!own)h+='<p>Simulation · Aucun débit réel.</p><p>Solde après achat · '+(p.coins>=cost?coin(p.coins-cost):'il manque '+(cost-p.coins)+' perles')+'</p>'+ (p.coins>=cost?main('buy:'+k+':'+cut,(gear?'Acheter et équiper · ':'Acheter · ')+cost+' perles'):main('wallet','Voir les écrins de perles'));
 else if(gear)h+=main('equip:'+k+':'+cut,changeCut?'Porter cette coupe · Gratuit':p[type]===k?'Ranger dans mon écrin':'Équiper');
 else h+='<p>Dans votre collection.</p>';
 if(cost)h+=window.Wallet41?.link('item.'+k)||'';
 pop(name,h+back('close','Fermer'))
}
function boudoir(p,r){
 return '<section class="inner narrow">'+title('Mon personnage','Boudoir')+identity(p,(data.titleStyle===2?'':(data.titleStyle===1?({Chevalier:'Chevalière',Baron:'Baronne',Vicomte:'Vicomtesse',Comte:'Comtesse',Marquis:'Marquise',Duc:'Duchesse',Prince:'Princesse',Roi:'Reine'})[rank(p)]:rank(p))+' · ')+'Niveau '+p.level+' · '+p.xp+' / '+nextXP(p)+' XP')+'<p>Réputation '+p.rep+' &nbsp; · &nbsp; Scandale '+p.scandal+' &nbsp; · &nbsp; Jetons '+p.tokens+'</p>'+
 characterGender38(p)+
 (p.points?'<div class="box">'+p.points+' point(s) à attribuer</div>':'')+stats(p,r,true)+'<details><summary>Que change mon niveau ?</summary><p>Chaque niveau vous donne un point à attribuer, un jeton et 25 perles. Réussir cinq épreuves différentes avec le même talent le fait aussi progresser. Chaque talent, équipement inclus, est plafonné à 10.</p><p>Les seuils restent fixes. Vos talents améliorent vos chances de réussir un geste. Les confidences, les promesses et les choix qui ouvrent le cœur dépendent de la personne.</p></details><h2>Mon héritage</h2><p>'+houses[p.house][2]+' · '+houses[p.house][3]+'</p>'+
 ['wear','access','jewel','scent','bag','proof'].map((type,i)=>{const a=p.owned.filter(k=>goods[k][2]===type);if(type==='wear')a.unshift('city');return '<h3>'+['Garde-robe','Accessoires et souvenirs','Bijoux','Parfums','Objets d’aventure','Preuves conservées'][i]+'</h3>'+(a.length?'<div class="icons">'+a.map(k=>btn('wardrobe:'+k,art(type==='wear'?cutArt(k,(p.wear||'city')===k?p.wornCut||'f':data.cut||'f'):k)+'<span>'+goods[k][0]+((p[type]===k||k==='city'&&!p.wear)?' · Équipé':r&&goods[k][5]===r.id&&!r.bag.includes(k)?' · Utilisé':'')+'</span>',(p[type]===k||k==='city'&&!p.wear)?'chosen':'')).join('')+'</div>':'<p class="muted">'+(i===0?'Tenue de ville · Équipée, sans bonus.':'Aucune pièce pour le moment.')+'</p>')}).join('')+small('shop','Visiter Bond Street')+'</section>'
}
const journalTabs38={clues:'Indices',secrets:'Secrets',log:'Décisions',ends:'Fins'};
function books38(p){
 const recent=[data.story,...(p.recent28||[]),...Object.keys(p.runs).reverse()];
 return [...new Set(recent)].filter(id=>stories[id]&&p.runs[id]).sort((a,b)=>Number(pending28(p.runs[b]))-Number(pending28(p.runs[a])))
}
function stateBook38(p,id){
 const r=p.runs[id];
 if(!r)return id==='C'&&!canMeetC(p)?'Après une conquête':'À découvrir';
 if(pending28(r))return id===nextRead28(p)?'Lecture en cours':'En pause';
 return p.earned[id+'heart']?'Cœur conquis':'Terminée'
}
function bookRows38(p,ids){
 return ids.map(id=>{
  const s=stories[id],r=p.runs[id],state=stateBook38(p,id);
  const label=character28[id],details=state+' · '+subtitle28(r,p);
  return btn('book:'+id,art(s.portrait,'','headshot38')+'<span><b>'+esc(label)+'</b><i>'+esc(s.title)+'</i><small>'+esc(details)+'</small></span>'+ico(id===book?'check':'next'),'bookRow38',false,
   'data-label38="'+esc([s.name,label,s.title,s.place].join(' '))+'"'+(id===book?' aria-current="true"':''))
 }).join('')
}
function bookPicker38(p){
 const mine=books38(p),active=nextRead28(p);
 const search=mine.length>4?'<label class="find38">'+ico('book')+'<input type="search" autocomplete="off" id="findBook38" placeholder="Nom, titre ou lieu" aria-label="Rechercher une histoire"></label>':'';
 function chapter(title,ids){
  return ids.length?'<section class="index38"><h3>'+title+'</h3>'+bookRows38(p,ids)+'</section>':''
 }
 pop('Archives','<div class="picker38">'+search+
  chapter('Partie en cours',mine.filter(id=>id===active))+
  chapter('En pause',mine.filter(id=>id!==active&&pending28(p.runs[id])))+
  chapter('Terminées',mine.filter(id=>!pending28(p.runs[id])))+
  (!mine.length?'<p>Vos histoires apparaîtront ici dès votre première rencontre.</p>':'')+
  '<p id="none38" role="status" hidden>Aucune histoire trouvée.</p>'+back('close','Retour au carnet')+'</div>')
}
function filterBooks38(text){
 const plain=s=>s.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').replace(/['’\s-]+/g,' ').trim();
 const query=plain(text);let seen=0;
 for(const b of modal.querySelectorAll('[data-label38]')){b.hidden=!plain(b.dataset.label38).includes(query);if(!b.hidden)seen++}
 for(const group of modal.querySelectorAll('.index38'))group.hidden=!group.querySelector('.bookRow38:not([hidden])');
 modal.querySelector('#none38').hidden=seen>0
}
function pageBook38(p,r){
 const notes=p.notes[book]||[],arch=p.archive[book]||{};
 if(journalTab==='secrets')return carnet35(p,r,true);
 if(journalTab==='ends'){
  const names=labelsFor(book).slice(1),got=names.filter((_,i)=>arch[i+1]).length;
  return '<h2>Fins découvertes · '+got+' / '+names.length+'</h2>'+names.map((name,i)=>{
    const end=arch[i+1];
    return btn('kept:'+book+':'+(i+1),ico(end?'book':'lock')+'<span><b>'+esc(name)+'</b><small>'+esc(end?.endTitle||'À découvrir')+'</small></span>'+(end?ico('next'):''),'ending38',!end)
  }).join('')
 }
 if(journalTab==='log'){
  return '<h2>Mes décisions · '+r.history.length+'</h2>'+(r.history.map((h,i)=>'<details class="decision38"'+(!i?' open':'')+'><summary>'+esc(h.title)+'</summary><b>Mon choix</b>'+para(h.label)+'<b>Sa réaction</b>'+para(h.text)+'</details>').join('')||'<p class="quiet38">Votre premier choix et sa conséquence apparaîtront ici.</p>')
 }
 const now=notes.filter(n=>r.clues.includes(n.text)),old=notes.filter(n=>!r.clues.includes(n.text));
 const draw=list=>list.map(n=>'<article class="note"><strong>'+esc(n.title)+'</strong>'+para(n.text)+'</article>').join('');
 return '<h2>Indices de cette lecture · '+now.length+'</h2>'+(draw(now)||'<p class="quiet38">Aucun indice pour l’instant. Les prochains apparaîtront ici, du plus récent au plus ancien.</p>')+
  (old.length?'<details class="previous38"><summary>Indices des lectures précédentes · '+old.length+'</summary>'+draw(old)+'</details>':'')
}
function journal(p){
 const active=nextRead28(p);
 if(!p.runs[book])book=active||'';
 const picker=btn('bookPicker',ico('archive')+'<span>Archives</span>','switch38',false,'aria-haspopup="dialog"');
 if(!book){
  const has=books38(p).length;
  return '<section class="inner narrow blank38">'+ico('note')+'<h1>Mon carnet</h1><p>'+(has?'Vous n’avez aucune partie en cours. Les histoires terminées vous attendent dans les archives.':'Votre carnet s’ouvrira au premier rendez-vous. Il gardera vos indices, vos secrets, vos décisions et les fins que vous aurez découvertes.')+'</p>'+(has?main('bookPicker','Ouvrir les archives'):'')+small('shelf:all','Découvrir les '+storyIds.length+' cœurs')+'</section>'
 }
 const s=stories[book],r=p.runs[book],name=character28[book],archived=active!==book;
 const bar='<div class="ribbon38"><div class="heroBook38">'+art(s.portrait,'','headshot38')+
   '<div><div class="eyebrowBook38">'+(archived?'Archives':'Carnet')+' · '+esc(stateBook38(p,book))+'</div><h1 tabindex="-1" id="journalTitle38">'+esc(name)+'</h1><div class="subtitleBook38">'+esc(s.title)+'</div></div>'+
   picker+'</div><div role="group" aria-label="Rubriques du carnet" class="tabsBook38">'+
   Object.entries(journalTabs38).map(([v,label])=>btn('journalTab:'+v,label,'',false,'aria-pressed="'+(v===journalTab)+'"')).join('')+'</div></div>';
 const panel='<div class="moment38"><div><small>'+(!pending28(r)?'Épilogue':r.draw?'Tarot':r.feedback?'Votre dernier choix':archived?'Scène en pause':'Scène en cours')+'</small><strong>'+esc(subtitle28(r,p))+'</strong><span class="score38">Attirance <b>'+r.a+'</b> · Confiance <b>'+r.c+'</b></span></div>'+
   btn('bookBonds:'+book,'<span>'+ico('lock')+' '+r.locks.length+'/7</span><span>Notre lien</span>','bonds38',false,'aria-label="Notre lien avec '+esc(name)+'. Attirance '+r.a+', confiance '+r.c+', '+r.locks.length+' serrure'+(r.locks.length>1?'s':'')+' sur 7"')+'</div>'+
   '<div class="sheet38">'+pageBook38(p,r)+'</div>';
 const resume=btn('resume:'+book,ico('book')+'<span>'+(pending28(r)?'Reprendre avec '+esc(s.short):'Revoir la fin · '+esc(s.short))+'</span>','goBook38');
 const backToActive=archived&&active?btn('book:'+active,ico('prev')+'Retour au carnet actif','backBook38'):'';
 return '<section class="journal38" data-journal38="'+book+'">'+bar+backToActive+panel+'</section><div class="footBook38">'+resume+'</div>'
}
function restoreJournal38(){
 const saved=data.journal38;
 book=data.p?.runs[saved?.id]?saved.id:(data.p&&nextRead28(data.p)||'');
 journalTab=Object.hasOwn(journalTabs38,saved?.tab)?saved.tab:'clues'
}
function relation(r){
 return '<div class="relation"><div class="counters"><span>'+ico('heart')+' Attirance <b>'+r.a+'</b></span><span>Confiance <b>'+r.c+'</b></span></div><div class="locks">'+locks.map((x,i)=>'<span class="'+(r.locks.includes(i+1)?'open':'')+'" title="'+x+'">'+ico(r.locks.includes(i+1)?'heart':'lock')+'<small>'+x+'</small></span>').join('')+'</div></div>'
}
function options(p,r,sc){
 return '<div class="list">'+sc.choices.map(q=>{
  const n=q.stat?skill(p,r,q.stat,q):null,ch=n?odds(n.total,q.dc):100;
  const meta=[q.locked||q.hint,n&&!q.locked?STATS[q.stat]+' '+n.total+' / seuil '+q.dc:'',q.minutes?q.minutes+' min':''].filter(Boolean).join(' · ');
  return btn('pick:'+q.id,'<span class="circle">'+q.id+'</span><span>'+esc(q.label)+(meta?'<small>'+esc(meta)+'</small>':'')+'</span>'+(q.locked?ico('lock'):n?'<strong>'+ch.toLocaleString(window.SilkLanguage?.locale()||'fr-FR')+' %</strong>':''),'choice',!available(r,q)||!ch)
 }).join('')+'</div>'
}
function progress(r){return '<div class="progressbar">'+btn('bonds','<span class="duo34"><span>Attirance <b>'+r.a+'</b></span><span>Confiance <b>'+r.c+'</b></span></span>'+ico('lock')+r.locks.length+'/7','bare lien34',false,'aria-label="Attirance '+r.a+', confiance '+r.c+', '+r.locks.length+' serrures sur 7. Voir le lien"')+(r.time!==null?'<b>Minuit dans '+r.time+' min</b>':'')+btn('journal',ico('note')+' Carnet','bare')+'</div>'}
function drawPanel(p,r){
 const d=r.draw,m=d.q.dc-d.total-d.value-(d.adjust||0),ok=m<=0;
 let h=title(stories[r.id].short+' · Tarot',STATS[d.q.stat]+' contre '+d.q.dc)+'<p class="letter">'+esc(d.q.label)+'</p><p>'+esc(d.detail)+' · '+d.chance.toLocaleString(window.SilkLanguage?.locale()||'fr-FR')+' %</p>';
 h+='<details><summary>Comment lire le tarot ?</summary><p>Votre talent et vos objets valent '+d.total+'. Il faut atteindre '+d.q.dc+' avec la carte. Chacune des huit cartes a une chance sur huit de sortir. Une réussite ne garantit pas que votre geste plaise.</p>'+arcana.map((name,i)=>'<div class="split">'+name+'<b>'+plus(i-3)+'</b></div>').join('')+'</details>';
 if(!d.revealed)return '<div class="draw">'+h+btn('reveal',ico('star')+'<span>Silk Society</span>','backcard')+main('reveal',d.used?'Retourner ma seconde carte':'Retourner la carte')+'</div>';
 if(d.replayed)h+='<p>Seconde chance · Vous retrouvez la carte de cette scène.</p>';
 const opts=remedies(p,r);
 return '<div class="draw">'+h+'<div class="roll">'+art('t'+(d.value+3),arcana[d.value+3],'tarot')+'<div><h2>'+arcana[d.value+3]+'</h2><p>'+d.total+' '+plus(d.value)+(d.adjust?' + '+d.adjust:'')+' = <b>'+(d.q.dc-m)+'</b></p><strong class="'+(ok?'win':'loss')+'">'+(ok?'Réussite':'Échec · il manque '+m+' point'+(m>1?'s':''))+'</strong></div></div>'+
 main('settle:accept',ok?'Découvrir la suite':'Accepter l’échec · gratuit')+
 (opts.length?'<h3>Le Cabinet du Destin</h3><p class="muted">Un seul recours pour ce tirage. Une seconde carte remplace la première.</p>'+opts.map(([key,name,price])=>small('remedy:'+key,name+(price?' · '+coin(price):''))).join(''):'')+(!ok?back('shop','Voir la boutique pour la suite'):'')+'</div>'
}
function outcome(p,r){
 const f=r.feedback,e=r.end;
 return title(e?labelsFor(r.id)[e.end]:f.test?f.ok?'Épreuve réussie':'Épreuve manquée':'Votre décision',e?.endTitle||f.title)+txt(f.text)+reaction34(r)+
 (f.clues.length?'<div class="note"><b>Dans votre carnet</b>'+f.clues.map(x=>para(x)).join('')+'</div>':'')+
 '<div class="reward">'+[f.a?'Attirance '+plus(f.a):'',f.c?'Confiance '+plus(f.c):'',...f.msg].filter(Boolean).map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>'+
 (e?endOptions(e,r.id):['E','B'].includes(r.id)&&f.src.endsWith('00')?main('street','Flâner à Bond Street')+small('continue','Aller directement à la réception')+(!f.test?back('demo','Essayer le tarot sans enjeu'):''):main('continue','Poursuivre')+(storyShelf(r.id)==='legends'&&stories[r.id].grade!=='Facile'&&f.src.endsWith('00')?small('street','Choisir mon équipement à Bond Street'):''))+
 (p.points&&!e?small('boudoir','Attribuer mes points · '+p.points):'')
}
function endOptions(e,id){
 return e.privateText&&!data.quiet?main('private','Voir la scène intime')+small('epilogue',['S','V','F','X','Y','T','O','A'].includes(id)?'Passer à l’épilogue':'Fondu au matin'):main('epilogue','Lire l’épilogue')
}
// Le prénom reste du texte, y compris les espaces et les caractères combinés.
function epilogueText(e){
 const name=e.nameTiles;
 if(!name||typeof name!=='string')return txt(e.epilogue);
 const separator='\n\n'+name+'\n\n',at=e.epilogue.indexOf(separator);
 if(at<0)return txt(e.epilogue);
 const glyphs=typeof Intl.Segmenter==='function'
  ?Array.from(new Intl.Segmenter('fr',{granularity:'grapheme'}).segment(name),item=>item.segment)
  :Array.from(name.normalize('NFC'));
 const tiles=glyphs.map((letter,i)=>'<span aria-hidden="true" style="--step:'+i+'">'+esc(letter)+'</span>').join('');
 return '<div class="narration">'+para(e.epilogue.slice(0,at))+
  '<div class="tiles27" dir="auto" role="img" aria-label="'+esc(name)+'">'+tiles+'</div>'+
  para(e.epilogue.slice(at+separator.length))+'</div>';
}
function privatePortrait(id,e){
 const variant=({3:'passion',4:'amour'})[e.end];
 return id+(variant||'tendre')
}
// Les intuitions restent facultatives, y compris au retour au dernier choix décisif.
function question34(p,r){
 const row=fiche34(p,r),reprise=r.aid34?.from===r.scene;
 return (reprise?'<div class="retour34"><b>Seconde chance</b><p>'+esc(row?.pair[0]||'Avec ce que vous savez maintenant, que choisirez-vous de faire autrement ?')+'</p></div>':'')+
  (row?'<div class="piste34">'+btn('insight:'+r.scene,row.known?'Relire ma confidence':reprise?'Voir les indices':'Une intuition · Gratuit','cle34')+'</div>':'');
}
function voir34(p,r){
 const f=fiche34(p,r);if(!f)return;
 const n=notice35(p,'C'+r.scene);
 let body='<p class="nom34">'+esc(scene(r,p).title)+'</p><div class="retour34"><b>Votre intuition · offerte</b><p>'+esc(f.pair[0])+'</p></div>';
 if(f.known)body+='<div class="retour34"><b>Votre confidence · acquise</b><p>'+esc(f.pair[1])+'</p></div>';
 else body+='<p>Une confidence éclaire ce que '+esc(stories[r.id].short)+' apprécie. Elle reste dans votre carnet pour les prochaines lectures.</p>'+
  (p.coins>=n.price?small('offerTip:'+r.scene,'Découvrir la confidence · '+n.price+' perles'):'<p>Solde de '+p.coins+' perles sur les '+n.price+' requises. L’intuition reste gratuite.</p>');
 pop('Un mot en aparté',body+main('close','Revenir à mon choix')+small('secrets:'+r.id,'Feuilleter mes secrets'));
}
function offre34(p,r,k){
 if(!r||k!==r.scene||!fiche34(p,r)?.canBuy)return;
 montrer35(p,'C'+k,true);
}
function reaction34(r){
 const msg=alerte34(r);
 return msg?'<div class="retour34"><b>Entre les lignes</b><p>'+esc(msg)+'</p></div>':'';
}
function etiquette35(n){
 return n.owned?'Relire':n.price+' perles';
}
function entete35(id){
 return '<div class="tete35">'+art(stories[id].portrait,stories[id].name,'profil35')+'<div><small>Carnet de secrets</small><h3>'+esc(character28[id])+'</h3><div class="bookSub38">'+esc(stories[id].title)+'</div></div></div>';
}
function bouton35(n){
 return btn('secret:'+n.key,'<span>'+n.name+'</span><b>'+etiquette35(n)+'</b>','ligne35'+(n.owned?' lu35':''));
}
function pli35(n){
 return btn('secret:'+n.key,'<span class="sceau35" aria-hidden="true">S</span><span><small>Lettre intime</small><strong>'+esc(n.title)+'</strong><em>'+etiquette35(n)+'</em></span>','enveloppe35');
}
function carnet35(p,r,inline=false){
 historique35(p,r);
 const id=r.id,letter=notice35(p,'L'+id);
 const byScene=Object.keys(conseils34[id]).map(src=>[notice35(p,'C'+src),notice35(p,'R'+src)]).filter(row=>row[0]);
 const acquired=[letter,...byScene.flat()].filter(n=>n?.owned).length;
 let html='<div class="carnet35">'+(inline?'':entete35(id))+'<div class="solde35"><span>'+acquired+' secret'+(acquired===1?'':'s')+' acquis</span><span>'+p.coins+' perles</span></div>'+pli35(letter);
 html+='<p class="regle35">Chaque texte rejoint ce carnet dès son achat. Vous pourrez le relire gratuitement avec ce profil.</p>';
 if(byScene.length){
  html+='<h3>Les instants partagés</h3>';
  for(const [conf,rev] of byScene.reverse()){
   html+='<div class="moment35"><strong>'+esc(conf.title)+'</strong>'+bouton35(conf)+(rev?bouton35(rev):'')+'</div>';
  }
 }
 if(!accomplie35(r))html+='<p class="regle35">Les confidences apparaissent au fil des scènes. À l’épilogue, les révélations éclaireront vos choix.</p>';
 return html+'</div>';
}
function feuilleter35(p,id){
 const r=p.runs[id];if(!r||!secrets35[id])return;
 pop('Mes secrets',carnet35(p,r)+small('close','Refermer'));
}
function montrer35(p,key,current=false){
 const n=notice35(p,key);if(!n)return;
 const desc={C:'Une piste concrète pour ce passage, à retrouver dans vos prochaines lectures.',R:'Dans ses propres mots, ce qui comptait à cet instant et une piste pour rejouer la scène.',L:'Une lettre personnelle sur un désir ou un souvenir que le personnage garde pour lui.'};
 const backLink=current?small('insight:'+n.src,'Garder mon intuition gratuite'):(data.page==='journal'&&book===n.id&&journalTab==='secrets'?small('close','Retour aux secrets'):small('secrets:'+n.id,'Voir mes secrets'));
 let s='<div class="carnet35">'+entete35(n.id)+'<div class="papier35"><h3>'+esc(n.title)+'</h3>';
 if(n.kind==='R')s+='<small>Votre choix dans « '+esc(n.at)+' »</small><blockquote>'+esc(n.quote)+'</blockquote>';
 if(n.owned){
  s+=n.body.split(/\n+/).map(t=>'<p>'+esc(t)+'</p>').join('')+(n.kind==='C'?'':'<div class="signature35">'+esc(stories[n.id].short)+'</div>')+'</div>'+
    '<p class="regle35">Dans votre carnet · Relecture gratuite</p></div>';
  return pop(n.name,s+backLink+(data.page==='journal'?'':main('close','Refermer')));
 }
 s+='<p>'+esc(desc[n.kind])+'</p></div><p class="regle35">Ce texte reste dans votre carnet. Il ne modifie ni les choix passés, ni les sentiments et ne garantit aucune fin.</p>';
 const ok=p.coins>=n.price;
 s+='<div class="solde35"><span>'+n.price+' perles</span><span>'+(ok?'Solde après achat · '+(p.coins-n.price):'Solde · '+p.coins+' perles')+'</span></div></div>';
 if(ok)s+=main((current?'confirmTip:'+n.src:'confirmSecret:'+n.key),'Dépenser '+n.price+' perles');
 else s+='<p>Il vous manque '+(n.price-p.coins)+' perles. Vous pouvez revenir plus tard.</p>';
 s+=window.Wallet41?.link('secret.'+n.key)||'';
 pop(n.name,s+backLink+small('close','Fermer sans acheter'));
}
function deuxieme34(p,r){
 historique35(p,r);
 const point=retour34(p,r),src=moment35(p,r,point),n=src&&notice35(p,'R'+src);
 let s=point?'<div class="retour34"><b>Vous espériez l’amour ?</b><h3>'+esc(point.title)+'</h3><p>À cet instant, un autre choix pouvait encore changer la suite.</p>'+small('retryInfo:'+point.source,'Ma seconde chance · Gratuite')+'</div>':'';
 s+='<section class="carnet35 fin35"><small>Entre les lignes</small>';
 if(n){
  s+='<h3>'+esc(n.title)+'</h3><p>Dans « '+esc(n.at)+' », qu’aurait voulu vous dire '+esc(stories[r.id].short)+' ?</p>'+bouton35(n);
 }
 s+=pli35(notice35(p,'L'+r.id))+small('secrets:'+r.id,'Ouvrir mon carnet de secrets')+'</section>';
 return s;
}

function confirmerRetour34(p,r,k){
 const point=retour34(p,r);
 if(!point||point.source!==k)return;
 pop('Une seconde chance','<h3>'+esc(point.title)+'</h3><p>Vous aviez choisi</p><blockquote>'+esc(point.old)+'</blockquote>'+
 '<p>Reprenez ici une seule fois pour tenter de gagner son cœur. La fin exceptionnelle exige une lecture sans reprise.</p>'+
 '<p>Votre première fin, vos achats et vos gains restent acquis. Les cartes déjà tirées sont conservées. Les sentiments et les choix suivants seront rejoués.</p>'+
 main('retryNow:'+k,'Reprendre gratuitement')+small('close','Garder cette fin'));
}
function storyView(p,r){
 aide34(r);
 let artwork,panel; const end=r.end;
 if(r.draw){artwork=scene(r,p).art||r.scene.slice(0,3);panel=drawPanel(p,r)}
 else if(r.feedback){artwork=r.feedback.art;panel=outcome(p,r)}
 else if(end){
  if(r.private&&!data.quiet){artwork=privatePortrait(r.id,end);panel=title('After Midnight',end.endTitle)+txt(end.privateText)+main('epilogue',['S','V','F','X','Y','T','O','A'].includes(r.id)?'Lire l’épilogue':'À l’aube')}
  else{artwork=storyShelf(r.id)==='legends'||['N','J','X','Y','T','O','A'].includes(r.id)?r.id+'14':r.id==='C'?(end.end===1?'C13':'C12'):r.id==='D'?(end.end===2?'D06':end.end===1?'D01':'D08'):r.id==='E'?'E12':'B11';panel=title('Épilogue · '+labelsFor(r.id)[end.end],end.endTitle)+epilogueText(end)+(end.privateText&&!data.quiet?small('shelf:after','After Midnight · '+[3,4,5].filter(n=>p.archive[r.id][n]?.privateText).length+' / 3 portraits'):'')+relation(r)+deuxieme34(p,r)+bilan(r)+(r.id!=='C'&&end.end>=4&&canMeetC(p)&&!p.runs.C?'<article class="invite">'+art('C00','Lady Cécilia Vale','wide')+'<div class="inside"><div class="kicker">Nouvelle invitation · Offerte</div><h2>La Cinquième Note</h2><p>« On dit que vous savez faire perdre la tête à quelqu’un. Pourriez-vous retourner une salle entière ? »</p>'+main('invite:C','Lire la lettre de Cécilia')+'</div></article>':'')+small('album','Voir mes cœurs')+(study?.feedback(data,r)||'')+'<p>'+(r.won?'Intrigue résolue':'Intrigue inachevée')+(end.end>=4?' · Cœur rare obtenu':'')+'</p>'+(end.end>=4?(p.member?main('soc:heart:'+r.id,'Partager ma conquête'):small('soc:enter','Rejoindre la Cour pour partager')):'')+main('shelf:all','Voir les cœurs à conquérir')+small('restart:'+r.id,'Rejouer cette rencontre')}
 }else{
  const sc=scene(r,p); artwork=sc.art||r.scene;
  panel=title(stories[r.id].short+(sc.timeLabel?' · '+sc.timeLabel:''),sc.title)+txt(sc.body)+flower+question34(p,r)+(p.member&&sc.choices.length>1?small('soc:ask','Demander conseil à une amie'):'')+(sc.choices.some(q=>q.stat)&&!r.history.length?'<div class="aidePct34">Le pourcentage indique la chance de réussir le geste. Seule sa réaction vous dira si vous lui plaisez.</div>':'')+options(p,r,sc)
 }
 const shown=costume32(r,artwork,data.quiet);
 return '<main class="reader '+(shown.endsWith('soir')||['S','R','N','J','K','L','P','V','F','X','Y','T','O','A'].includes(r.id)?'paris27 ':'')+(r.private&&!data.quiet?'intimate':'')+'"><aside class="stage">'+art(shown,'',r.private&&!data.quiet?'cover portrait32':'cover')+'</aside><section class="page">'+progress(r)+(r.id==='D'?'<div class="thirst"><label for="blood">Soif du comte · '+r.thirst+'/100'+(r.thirst>=75?' · Danger':'')+'</label><meter id="blood" max="100" low="45" high="75" optimum="0" value="'+r.thirst+'"></meter></div>':'')+panel+'</section></main>'
}
function render(stay=false){
 if(data.p&&!data.p.archive24){const xp=creditArchive(data.p);persist();if(xp)toast("Fins déjà découvertes · +"+xp+" XP")}
 const p=data.p,r=p?.runs[data.story],page=data.page,reading=p&&nextRead28(p);if(page!=='circle')window.Circles?.stop();
 document.documentElement.classList.toggle('large',!!data.large);
 let view=page==='season'&&window.Season?.testing()?'<main>'+window.Season.view(p)+'</main>':!p?page==='intro'?intro():creator(data.draft,page):header(p)+
  (page==='read'&&r?storyView(p,r):'<main>'+(page==='season'?window.Season.view(p):page==='circle'?window.Circles.draw(p):page==='court'?window.Society.page(p):page==='shop'?shop(p):page==='journal'?journal(p):page==='boudoir'?boudoir(p,r):library(p))+'</main>')+
  (page!=='season'&&page!=='read'&&reading&&page!=='library'&&page!=='shop'&&page!=='journal'?'<div class="resume">'+btn('resume:'+reading,ico('book')+' Reprendre avec '+stories[reading].short,'bare')+'</div>':'')+nav(page);
 app.innerHTML=(unavailable?'<div class="error">Sauvegarde locale indisponible sur ce navigateur.</div>':'')+view;
 if(page==='shop'&&storeTab==='wear')initLooks();
 if(page==='library'&&libraryTab==='books')initStories28();
 if(!stay)window.scrollTo(0,0);study?.status();
}
function advance(p,r){delete r.feedback;delete r.shopping;data.page='read'}
function openKeepsake(p,id,n,show=false){
 const e=p.archive[id][n];
 if(!e)return;
 pop(e.endTitle,'<p class="bookSub38">'+esc(character28[id])+' · '+esc(stories[id].title)+'</p>'+art(show&&!data.quiet?privatePortrait(id,e):id+'01','',show&&!data.quiet?'memory32':'wide')+txt(e.text)+(e.privateText&&!data.quiet?(show?txt(e.privateText):small('preview:'+id+':'+n,'Voir la scène privée')):'')+epilogueText(e)+back('close','Refermer'))
}
function daily(){return new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Brussels'}).format(new Date())}
function weekly(){
 const day=new Date(daily());day.setUTCDate(day.getUTCDate()-(day.getUTCDay()+6)%7);return day.toISOString().slice(0,10)
}
function missions(p){
 const week=weekly(),b=p.missions?.[week]||{skills:[],clues:[]};
 return [['day'+daily(),'Ouvrir mon courrier du jour',2,1,1],['clue'+week,'Découvrir deux indices cette semaine',5,b.clues.length,2],['skill'+week,'Réussir deux épreuves cette semaine',5,b.skills.length,2]]
}
function showEarnings(p){pop('Gagner des perles','<p>Jour et semaine de Bruxelles. Les défis reprennent le lundi.</p>'+missions(p).map(([id,t,n,v,max])=>btn('claim:'+id,t+' · '+Math.min(max,v)+'/'+max+'<br>'+(p.earned[id]?'Reçu':'Recevoir '+coin(n)),'secondary',p.earned[id]||v<max)).join(''))}
function checkMission(p,r){
 if(!r.feedback)return;
 const f=r.feedback;p.missions??={};
 const b=p.missions[weekly()]??={skills:[],clues:[]};
 if(f.test&&f.ok&&!b.skills.includes(f.src))b.skills.push(f.src);
 b.clues=[...new Set([...b.clues,...f.clues])];
}
function settings(){
 pop('Préférences',(window.SilkLanguage?.controls()||'')+'<p>Sauvegarde automatique sur cet appareil. Pour changer d’appareil, déposez une copie dans le coffre. Tous les achats sont simulés.</p>'+
 (window.Vault?small('vault:open','Mon compte et mes sauvegardes')+(window.Vault?.indicator?.()||'')+
 ((data.p?.member||data.participant)?'<details class="notice38"><summary>Mes références pour l’effacement</summary>'+
 (data.p?.member?'<p>Cour · '+esc(data.p.member)+'</p>':'')+(data.participant?'<p>Test · '+esc(data.participant)+'</p>':'')+
 '<a class="link" href="suppression.html" target="_blank" rel="noopener noreferrer">Comment demander l’effacement</a></details>':''):'')+legalLink38()+(study?.settings(data)||'')+small('quiet',data.quiet?'Réactiver les scènes privées':'Masquer les scènes privées')+small('large',data.large?'Taille de texte normale':'Agrandir le texte')+
 small('titleStyle','Titre affiché · '+['Chevalier','Chevalière','Masqué'][data.titleStyle||0])+
 '<h3>Changer de personnage</h3><p>Trois places indépendantes pour vos essais. La partie en cours reste disponible.</p>'+[1,2,3].map(n=>btn('slot:'+n,'Profil '+n+' · '+esc((n===slot?data:readSlot(n))?.p?.name||'À créer'),'secondary',n===slot)).join('')+
 '<h3>Aide</h3><p>Les objets modifient vos chances avant le choix. Les pourcentages indiquent si votre action réussit. La réaction de l’autre dépend de ce que vous avez compris.</p><p>Pour conquérir un cœur, atteignez une fin d’amour ou d’amour exceptionnel. Résoudre l’intrigue ne suffit pas toujours. Casanova et la marquise de Merteuil sont classés Expert. La difficulté du cœur reste fixe quel que soit votre niveau. Les tirages réussis ne garantissent pas la conquête. Relisez vos indices dans le carnet.</p><p>Aux moments décisifs, consultez une intuition offerte. Une confidence coûte 20 perles. Après l’épilogue, les révélations à 30 perles reviennent sur les scènes que vous avez vécues. Une lettre intime à 50 perles dévoile un souvenir personnel. Chaque texte reste dans Carnet › Secrets sur ce profil. Les achats sont facultatifs et n’ont aucun effet direct sur les sentiments. Une seconde chance offerte peut vous ramener à un choix décisif après l’épilogue. Seule une lecture sans reprise peut mener à la fin exceptionnelle.</p>'+small('reset','Effacer ce profil de test'))
}
function act(action){
 const [a,k,n,stamp]=action.split(':'),d=data.draft,p=data.p,r=p?.runs[data.story];
 let stay=false,feedback=r?.feedback;
 const before=study?.before(data,a,k);
 if(study?.handle(data,a,k))return;
 switch(a){
  case 'notices':return legal38(k);
  case 'close':if(window.Vault?.dismiss?.())return;modal.close();return;
  case 'economy':return window.Wallet41?.action(k,n);
  case 'vault':return window.Vault?.action(k);
  case 'season':window.Season.action(k,n,stamp);return;
  case 'circle':return window.Circles.act(k,n);
  case 'socstyle':window.Society.act('style',k);return;
  case 'soc':window.Society.act(k,n);return;
  case 'browse':return browse28(k);
  case 'rail':return turn28(k);
  case 'unlock':return pop('Lady Cécilia',art('C00','','wide storyPic28')+'<div class="kicker">'+settingOf('C')+'</div><h3>La Cinquième Note</h3><p>Décrochez une fin d’amour ou d’amour exceptionnel avec un autre personnage pour recevoir sa lettre. Le bal ne compte pas comme une conquête.</p>'+main('close','Compris'));
  case 'pairInfo':return pop('Les invitations du mois','<p>Chaque mois, la Société met à l’honneur deux personnes à séduire. Acceptez les deux invitations si le cœur vous en dit. Chaque conquête est gratuite et avance à votre rythme.</p><p>Une fin d’amour ou d’amour exceptionnel ajoute le cœur à votre album. Au changement de mois, retrouvez vos rencontres dans l’onglet Séduire.</p><p>Les bals proposent une courte enquête. Vous y gagnez un souvenir, sans conquérir de cœur.</p>'+main('close','Choisir une invitation'));
  case 'collections':return filters29(p);
  case 'characterGender':
   if(!Object.hasOwn(characters38,k))return;
   for(const target of [d,p])if(target){if(k==='none')delete target.gender;else target.gender=k}
   stay=true;break;
  case 'gender':
   if(!Object.hasOwn(genres29,k))return;
   resetDiscovery29('gender',k);
   if(!p){persist();browse28();returnFocus29(action);return}
   stay=true;break;
  case 'difficulty':
   if(k!=='all'&&!Object.hasOwn(difficulties34,k))return;
   if(p&&libraryTab==='books')data.discovery={gender:preferences29().gender,progress:'all',group:'all',difficulty:k};
   else resetDiscovery29('difficulty',k);
   if(!p){persist();browse28();returnFocus29(action);return}
   data.page='library';data.shelf=libraryTab='all';break;
  case 'removeFilter':
   if(!['progress','group','difficulty'].includes(k))return;
   resetDiscovery29(k,'all');data.shelf=libraryTab='all';break;
  case 'clearFilters':resetDiscovery29();data.shelf=libraryTab='all';break;
  case 'begin':
   if(k&&k!=='C'&&storyIds.includes(k))d.firstStory=k;
   else delete d.firstStory;
   modal.close();
   if(study?.ask(data))return;
   data.page='houses';break;
  case 'previous':data.page=['intro','houses','faces','talents'][['houses','faces','talents','sign'].indexOf(data.page)];break;
  case 'house':d.house=k;stay=true;break;
  case 'faces':case 'talents':case 'sign':data.page=a;break;
  case 'gallery':d.gallery=k;stay=true;break;
  case 'face':d.face=+k;stay=true;break;
  case 'profile':d.profile=+k;d.points={...profiles[k]?.[2]};stay=k!=='6';break;
  case 'more':case 'minus': d.points[k]=(d.points[k]||0)+(a==='more'?1:-1);stay=true;break;
  case 'seal':if(!p){data.p=profile(d);data.shelf=libraryTab='books';data.page='library'}break;
  case 'reviewlog':book=data.story;journalTab='log';data.page='journal';break;
  case 'album':data.page='library';data.shelf=libraryTab='hearts';break;
  case 'shelf':
   data.page='library';
   if(Object.hasOwn(groups29,k)||Object.hasOwn(progress29,k)){
    resetDiscovery29(Object.hasOwn(groups29,k)?'group':'progress',k);
    data.shelf=libraryTab='all';
   }else{
    if(k==='all')data.discovery={gender:preferences29().gender,group:'all',progress:'all'};
    data.shelf=libraryTab=k
   }
   break;
  case 'bookPicker':return bookPicker38(p);
  case 'bookBonds':if(p.runs[k])pop(character28[k],'<p class="bookSub38">'+esc(stories[k].title)+'</p>'+relation(p.runs[k])+main('close','Retour au carnet'));return;
  case 'book':if(!storyIds.includes(k)||!p.runs[k])return;book=k;break;
  case 'journalTab':if(!Object.hasOwn(journalTabs38,k))return;journalTab=k;break;
  case 'library':case 'journal':case 'shop':case 'boudoir':
   if(a==='journal'){
    if(data.page==='journal'&&book===(nextRead28(p)||''))return window.scrollTo(0,0);
    const id=nextRead28(p)||'';
    book=id;journalTab=data.journal38?.id===id&&Object.hasOwn(journalTabs38,data.journal38.tab)?data.journal38.tab:'clues'
   }
   if(a==='shop')storeTab='wear';
   data.shelf=libraryTab='books';data.page=a;break;
  case 'privacy42':
   if(!p||!storyIds.includes(k))return;
   data.quiet=!data.quiet;
   if(data.quiet)for(const run of Object.values(p.runs))delete run.private;
   persist();render(true);invitation(k);return;
  case 'invite':invitation(k);return;
  case 'resume':if(!p.runs[k])return;data.story=k;data.page='read';delete p.runs[k].shopping;break;
  case 'restart':pop('Rejouer cette aventure','<p>Votre progression de cette lecture sera remplacée. Vous gardez vos perles, vos achats, vos découvertes et vos fins. Les récompenses déjà obtenues ne seront pas versées une seconde fois.</p>'+main('start:'+k,'Recommencer gratuitement')+back('close','Annuler'));return;
  case 'start':data.story=k;startRun(p,k);data.page='read';break;
  case 'street':delete r.feedback;r.shopping=true;storeTab='wear';data.page='shop';break;
  case 'step':{const rail=app.querySelector('.rail24');showLook(Math.round(rail.scrollLeft/rail.clientWidth)+Number(k));return}
  case 'jump':showLook(+k,true);return;
  case 'city':p.wear=null;p.wornCut=k;stay=true;break;
  case 'filter':focusStat=k;stay=true;break;
  case 'tab':if(k!==storeTab)focusStat='all';storeTab=k;stay=true;break;
  case 'wallet':data.page='shop';storeTab='pearls';break;
  case 'cut':data.cut=k;stay=true;break;
  case 'viewcut':data.cut=n;persist();render(true);goodsInfo(p,k);return;
  case 'wardrobe':goodsInfo(p,k,true);return;
  case 'item':if(goods[k][2]==='wear')data.look=k;goodsInfo(p,k);return;
  case 'buy':buy(p,k);if(goods[k][2]==='wear')p.wornCut=n||data.cut||'f';toast(goods[k][0]+' · '+(goods[k][2]==='bag'?'ajouté à vos objets':'équipement mis à jour'));stay=true;break;
  case 'equip':if(goods[k][2]==='wear'){if(p.wear!==k||(p.wornCut||'f')===n)equip(p,k);p.wornCut=n||'f'}else equip(p,k);toast('Équipement modifié');stay=true;break;
  case 'pack':pop('Achat simulé','<p>'+packs[k][0]+' · '+price42(packs[k][2])+' fictifs</p><p>Solde après simulation : '+coin(p.coins+packs[k][1])+'</p>'+main('packYes:'+k,'Simuler l’achat · '+packs[k][1]+' perles')+back('close','Annuler'));return;
  case 'packYes':pay(p,packs[k][1],'Simulation · '+packs[k][0]);toast('Simulation réussie · Aucun débit réel');stay=true;break;
  case 'earn':showEarnings(p);return;
  case 'claim':{const m=missions(p).find(x=>x[0]===k);if(m&&!p.earned[k]&&m[3]>=m[4]){pay(p,m[2],m[1]);p.earned[k]=true;persist();render(true);showEarnings(p)}return}
  case 'ledger':pop('Mes opérations','<p>Solde actuel · '+coin(p.coins)+'</p>'+p.ledger.map(([why,v])=>'<p class="split">'+esc(why)+'<b>'+plus(v)+'</b></p>').join(''));return;
  case 'bonds':pop(stories[r.id].name,relation(r)+'<p>Chaque serrure garde la mémoire d’une rencontre. L’attirance et la confiance sont deux chemins distincts.</p>'+stats(p,r)+small('boudoir','Ma fiche de personnage'));return;
  case 'secrets':feuilleter35(p,k);return;
  case 'secret':montrer35(p,k);return;
  case 'confirmSecret':
   if(!obtenir35(p,k))return;
   if(k[1]===data.story)study?.after(data,a,k,before);
   persist();render(true);if(data.p===p)montrer35(p,k);return;
  case 'insight':if(r&&r.scene===k)voir34(p,r);return;
  case 'offerTip':offre34(p,r,k);return;
  case 'confirmTip':
   if(!acheterConseil34(p,r,k))return;
   study?.after(data,a,k,before);persist();render(true);
   if(data.p===p)voir34(p,r);
   return;
  case 'retryInfo':confirmerRetour34(p,r,k);return;
  case 'retryNow':
   if(!reprendre34(p,r,k))return;
   data.page='read';break;
  case 'pick':{
   const q=scene(r,p).choices.find(x=>x.id===k);
   if(q.ok.consume){pop('Utiliser cet objet ?','<p>'+esc(goods[q.ok.consume][0])+' quittera votre inventaire pour cette lecture.</p>'+main('give:'+k,'Confirmer mon choix')+back('close','Garder cet objet'));return}
   choose(p,r,k);break;
  }
  case 'give':choose(p,r,k);break;
  case 'continue':advance(p,r);break;
  case 'demo':{
   const v=card();
   pop('Essai sans enjeu',art('t'+(v+3),arcana[v+3],'detail')+'<h3>'+arcana[v+3]+'</h3><p>Pour un talent de 6 face à un seuil de 7, quatre des huit cartes suffisent. Votre chance de réussite est de 50 %.</p><p>6 '+plus(v)+' = '+(v+6)+' · '+(v>=1?'Réussite':'Échec')+'</p><p>Ce tirage ne change rien à votre aventure.</p>'+small('close','Refermer'));return
  }
  case 'reveal':r.draw.revealed=true;break;
  case 'remedy':{
   const o=remedies(p,r).find(x=>x[0]===k);
   if(!o)return;
   pop('Infléchir le destin','<p>'+esc(o[1])+'</p>'+(o[2]?'<p>Coût · '+coin(o[2])+'   Solde · '+coin(p.coins)+'</p>':'')+
   '<p>'+(k==='correct'?'Cette épreuve sera réussie.':'La nouvelle carte sera définitive, y compris si elle est moins favorable.')+'</p>'+
   (p.coins>=o[2]?main('settle:'+k,'Confirmer'):main('wallet','Voir les perles'))+back('close','Annuler'));return;
  }
  case 'settle':settle(p,r,k);break;
  case 'private':delete r.feedback;r.private=true;break;
  case 'epilogue':delete r.feedback;delete r.private;historique35(p,r);break;
  case 'kept':case 'preview':openKeepsake(p,k,n,a==='preview');return;
  case 'improve':pop('Développer mon talent','<p>'+STATS[k]+' · '+p.base[k]+' → '+(p.base[k]+1)+'</p><p>Cette attribution est permanente.</p>'+main('improveYes:'+k,'Attribuer un point')+back('close','Annuler'));return;
  case 'improveYes':improve(p,k);stay=true;break;
  case 'settings':settings();study?.status();return;
  case 'titleStyle':case 'quiet':case 'large':data[a]=a==='titleStyle'?((data[a]||0)+1)%3:!data[a];if(data.quiet&&r)delete r.private;persist();render(true);settings();study?.status();return;
  case 'slot':if(k!=slot)window.Vault?.lock?.();focusStat='all';storeTab='wear';journalTab='clues';if(unavailable){toast('Stockage local indisponible. Gardez cette partie ouverte.');return}slot=+k;data=readSlot(slot)||initial();restoreJournal38();libraryTab=data.shelf||'books';try{localStorage.setItem((study?storeKey+'.selected':'silk.selected'),k)}catch{}break;
  case 'reset':pop('Effacer ce profil ?','<p>Les personnages, souvenirs, perles et parties de la place '+slot+' seront perdus dans ce navigateur. Les autres places ne changeront pas.</p>'+main('wipe','Effacer cette place')+back('close','Annuler'));return;
  case 'wipe':{window.Vault?.lock?.();const v=data.version;data=initial();data.version=v;libraryTab='books';break}
  default:return;
 }
 if(data.page==='journal'&&data.p&&a!=='slot')data.journal38={id:book,tab:journalTab};
 if((a==='resume'||a==='start')&&p){p.recent28=[k,...(p.recent28||[]).filter(id=>id!==k)].slice(0,storyIds.length)}
 if(r&&!feedback&&r.feedback)checkMission(p,r);
 if(data.p)window.Season?.track(data.p);study?.after(data,a,k,before);if(p?.member&&r?.end&&!feedback&&r.feedback)window.Society?.sync();modal.close();persist();render(stay);
 if(a==='gender'||a==='characterGender'||a==='journalTab')returnFocus29(action);
 if(a==='book'||a==='journal')app.querySelector('#journalTitle38')?.focus?.({preventScroll:true});
 if(a==='clearFilters'||a==='difficulty'||a==='removeFilter'||(a==='shelf'&&(Object.hasOwn(groups29,k)||Object.hasOwn(progress29,k))))returnFocus29('collections');
 if(a==='seal'&&!p&&data.p){
  const first=data.draft?.firstStory;
  if(first){delete data.draft.firstStory;persist()}
  const next=()=>{if(storyIds.includes(first))invitation(first)};
  if(window.Vault?.offer&&window.SilkNotices)window.Vault.offer(next);
  else next()
 }
 if(a==='profile'&&k==='6')app.querySelector('.attr')?.scrollIntoView({block:'center'});
 if(a==='house'&&window.innerWidth<650)app.querySelector('.inherit')?.scrollIntoView({block:'nearest'});
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-do]');
 if(!b||b.disabled)return;
 try{act(b.dataset.do)}catch(err){console.error(err);toast(err.message)}
});
modal.addEventListener('click',e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left)act('close')});
modal.addEventListener('cancel',e=>{if(window.Vault?.dismiss?.())e.preventDefault()});
modal.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&e.target?.matches?.('#mail21,#pass21,#passConfirm38')){
  e.preventDefault();modal.querySelector('[data-submit38]')?.click()
 }
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)window.Vault?.mask?.()});
document.addEventListener('input',e=>{
 if(e.target.id==='findBook38')return filterBooks38(e.target.value);
 if(e.target.id!=='name')return;
 data.draft.name=e.target.value;
 app.querySelector('[data-do="talents"]').disabled=data.draft.face===-1||!data.draft.name.trim();
 persist()
});
restoreJournal38();
libraryTab=data.shelf||'books';if(data.p&&window.Season){window.Season.track(data.p);persist()}render();study?.init();window.Society?.init();
if(window.Vault&&window.location?.hash==='#suppression')window.Vault.action('open');
