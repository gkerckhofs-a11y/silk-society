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
  if(prev&&prev.version>data.version){data=prev;modal.close();render();toast('Une autre fenêtre a progressé. Partie actualisée.');return}
  data.version++;localStorage.setItem(storeKey+'.'+slot,JSON.stringify(data));
 }catch{unavailable=true}
}
const esc=s=>String(s??'').replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
const iconPaths={
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 bag:'M4 8h16l1 13H3L4 8Zm4 2V6a4 4 0 0 1 8 0v4',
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
function intro(){
 return '<main class="entry">'+art('masquerade','Bal masqué dans la bibliothèque','backdrop')+'<section><div class="kicker">Londres &nbsp; · &nbsp; 1817</div><h1>Silk Society</h1><div class="sub">The Art of Seduction</div>'+flower+
 '<p class="letter">Sept serrures pour un cœur.<br>Qui saurez-vous séduire ?</p>'+main('begin','Entrer dans le monde')+
 (window.Vault?small('vault:open','Mon compte et mes sauvegardes'):'')+
 ([1,2,3].some(n=>n!==slot&&readSlot(n)?.p)?back('settings','Retrouver un personnage'):'')+
 '<div class="fine">Roman interactif pour adultes · 18 ans et plus<br>The Social Season · V0.26 · Aucun paiement réel</div></section></main>';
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
  html=title('La galerie','Votre portrait')+'<p class="letter">« Quel portrait remettrons-nous au maître de cérémonie ? Choisissez avec soin. Dès demain, tout Londres voudra mettre un visage sur votre nom. »</p>'+chips('gallery',{new:'Salon de minuit',classic:'Salon d’origine'},d.gallery||(d.face>=0&&d.face<12?'classic':'new'))+'<div class="faces">'+Array.from({length:12},(_,j)=>j+((d.gallery||(d.face>=0&&d.face<12?'classic':'new'))==='new'?12:0)).map(i=>btn('face:'+i,art('face'+i,'Portrait '+(i+1)),d.face===i?'chosen':'',false,'aria-pressed="'+(d.face===i)+'"')).join('')+'</div>'+(d.face>=0?'<div class="chosenFace">'+art('face'+d.face)+'<span>Portrait retenu · '+(d.face+1)+'</span></div>':'')+'<label for="name">Votre prénom</label><div class="input"><input id="name" autocomplete="off" maxlength="24" placeholder="Camille" value="'+esc(d.name)+'"><span>de '+d.house+'</span></div>'+main('talents','Rencontrer le notaire',d.face===-1||!d.name.trim())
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
function identity(p,line){return '<div class="identity">'+art('face'+p.face)+'<div><b>'+esc(p.name)+' de '+p.house+'</b><p>'+esc(line)+'</p></div>'+art(p.house)+'</div>'}
function stats(p,r,edit=false){
 return '<div class="stats">'+keys.map(k=>{
  const n=skill(p,r,k).total;
  return '<div class="stat"><label>'+STATS[k]+' <b>'+n+'</b></label><div class="meter"><div style="width:'+n*10+'%"></div></div>'+
  (edit?'<small>Base '+p.base[k]+' · Maîtrise '+(p.master[k]||0)+'/5</small>'+(p.points&&p.base[k]<10?btn('improve:'+k,'+1','small'):''):'')+'</div>'
 }).join('')+'</div>'
}
function header(p){
 return '<header class="bar"><div>'+btn('library','Silk Society','logo')+'<div class="tools">'+btn('wallet',coin(p.coins),'money',false,'aria-label="'+p.coins+' perles, voir les écrins"')+btn('boudoir',art('face'+p.face,'Mon personnage'),'miniFace')+btn('settings',ico('setting'),'bare',false,'aria-label="Réglages"')+'</div></div></header>'
}
function nav(pg){
 return '<nav>'+[['library','book','Bibliothèque'],['boudoir','mirror','Boudoir'],['shop','bag','Boutique'],['journal','note','Carnet'],['soc:enter','star','Cour']].map(([key,icon,label])=>btn(key,ico(icon)+label,(key===pg||key==='soc:enter'&&pg==='court')?'active':'')).join('')+'</nav>'
}
function reminder(r){
 const clue=r.clues[0],last=r.history[0];
 return (r.time!==null?'<small>Minuit dans '+r.time+' min</small>':'')+(last?'<details><summary>Me rappeler les faits</summary>'+para(last.label)+para(last.text)+(clue?'<b>Dernier indice</b>'+para(clue):'')+'</details>':'')
}
function bilan(r){
 if(storyShelf(r.id)==='legends'){
  const tips={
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
function settingOf(id,full=false){
 const s=stories[id];
 if(s.shelf==='legends')return s.date+(s.expert?' · Difficulté · Expert':'');
 return s.date+(id==='D'?' · Carpates':' · Londres')+(full?', 1817':'')
}
function featuredStories(p){
 const current=p.runs[data.story];
 const resume=current&&!current.end&&storyShelf(current.id)==='legends';
 return '<div class="featured26">'+
 btn('shelf:legends','<span class="kicker">Trois rencontres offertes</span><strong>Les grands séducteurs</strong><span>Edmond Dantès, Heathcliff et Casanova</span><span class="featurelink">'+(resume?'Retrouver ma lecture':'Découvrir les récits')+' &nbsp;›</span>','featured23 legends26')+
 btn('shelf:forbidden','<span class="kicker">Bibliothèque interdite</span><strong>Le comte Dracula</strong><span>'+(p.runs.D?p.runs.D.end?'Retrouver votre histoire':'Reprendre au château':'Découvrir son invitation')+'</span>','featured23')+'</div>'
}
function library(p){
 const cards=Object.entries(stories).filter(([id])=>storyShelf(id)===libraryTab).sort(([a],[b])=>{
  if(libraryTab!=='legends')return 0;
  const priority=k=>p.runs[k]&&!p.runs[k].end?k===data.story?2:1:0;
  return priority(b)-priority(a)
 }).map(([id,s])=>{
  if(id==='C'&&!canMeetC(p))return '';
  const r=p.runs[id],stars=Object.keys(p.archive[id]||{}).length;
  return '<article class="invite"><div class="banner">'+art(s.portrait,s.name)+'<span>'+ (p.earned[id+'heart']?'Cœur conquis':r&&!r.end?'En cours':'Invitation offerte')+'</span></div><div class="inside"><div class="kicker">'+settingOf(id)+'</div><h2>'+s.name+'</h2><i>'+s.title+'</i><p>'+(r&&!r.end?'<b>'+esc(r.feedback?.title||scene(r,p).title)+'</b><br>'+r.locks.length+' / 7 serrures ouvertes':s.hint)+'</p>'+(r&&!r.end?reminder(r):'')+
   (r?main('resume:'+id,r.end?'Retrouver ma fin':'Reprendre l’aventure')+small('restart:'+id,'Rejouer · '+stars+' / 5 fins'):main('invite:'+id,'Lire son invitation'))+'</div></article>'
 }).join('');
 const after=Object.entries(p.archive).map(([id,a])=>Object.values(a).filter(x=>x.end>=3).map(e=>btn('kept:'+id+':'+e.end,art(id+(data.quiet?'01':'tendre'))+'<h3>'+e.endTitle+'</h3>'+stories[id].name,'souvenir')).join('')).join('');
 return '<section class="inner">'+title(libraryTab==='legends'?'Les grands séducteurs':'Silk Society','Bibliothèque')+(libraryTab==='books'?featuredStories(p):'')+(window.Season?.banner(p)||'')+chips('shelf',{books:'Invitations',legends:'Les grands séducteurs',forbidden:'Bibliothèque interdite',hearts:'Mes cœurs',after:'After Midnight'},libraryTab)+
 (libraryTab==='hearts'?window.Season.collection(p):libraryTab==='after'?'<div class="cards">'+(after||'<p class="muted">Les souvenirs intimes de vos rencontres apparaîtront ici. Ils se débloquent avec les fins de passion ou d’amour.</p>')+'</div>':(libraryTab==='legends'?'<div class="legendintro"><h2>Les grands séducteurs</h2><p>Trois voyages dans le temps, sept serrures par cœur. Chaque histoire est offerte. Gardez votre personnage et emportez vos souvenirs d’une aventure à l’autre.</p></div>':libraryTab==='forbidden'?'<section class="forbidden"><div class="kicker">The Forbidden Library · I</div><h2>La septième fenêtre</h2><p>Certains livres vous laissent entrer. Celui-ci demande un souvenir pour vous laisser sortir.</p></section>':'')+'<div class="cards">'+cards+'</div>')+'</section>'
}
function invitation(id){
 if(id==='C'&&!canMeetC(data.p))return pop('La Cinquième Note',art('C00','','wide')+'<p>Gagnez un premier cœur dans l’une des six autres grandes aventures pour recevoir l’invitation de Cécilia. Les rencontres du mois ne comptent pas ici.</p>'+back('close','Fermer'));
 const s=stories[id];
 pop(s.short,art(s.portrait,'','wide')+'<div class="kicker">'+settingOf(id,true)+'</div><p class="letter">« '+s.quote+' »</p><h3>'+s.title+'</h3><p>'+s.note+' Romance pour adultes. Scènes intimes facultatives.</p>'+(s.shelf==='legends'?'<p class="muted">Votre équipement actuel vous accompagne. Vous pouvez aussi visiter la boutique au fil de votre lecture.</p>':'')+main('start:'+id,'Accepter l’invitation')+back('close','Plus tard'))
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
function shop(p){
 const tabs={wear:'Tenues',access:'Accessoires',jewel:'Bijoux',scent:'Parfums',bag:'Curiosités',pearls:'Perles'};
 let pack=storeTab==='pearls',r=p.runs[data.story];
 const gear=['wear','access','jewel','scent'].includes(storeTab);
 const filters=gear?'<details class="filter"><summary>Talent recherché · '+(STATS[focusStat]||'Tous')+'</summary>'+chips('filter',{all:'Tous',...STATS},focusStat)+'</details>':'';
 const listing=Object.entries(goods).sort(([a],[b])=>requiredLevel(a)-requiredLevel(b)||goods[a][1]-goods[b][1]).filter(([,v])=>v[1]&&v[2]===storeTab&&(!gear||focusStat==='all'||v[3][focusStat])).map(([k,[name,cost,type,b,info,id]])=>btn('item:'+k,art(type==='wear'?cutArt(k,data.cut||'f'):k)+'<div>'+(p.level<requiredLevel(k)?'<small>Disponible au niveau '+requiredLevel(k)+'</small>':'')+'<b>'+name+'</b><small>'+(statline(b)||info)+'</small>'+(id?'<small>'+stories[id].short+'</small>':'')+'<strong>'+(p.owned.includes(k)?p[type]===k&&(type!=='wear'||(p.wornCut||'f')===(data.cut||'f'))?'Équipé':'Acquis':coin(cost))+'</strong></div>','item')).join('');
 const packsHTML='<p class="box">Achats simulés. Aucune carte bancaire, aucun débit réel.</p><div class="list">'+packs.map(([n,v,c],i)=>btn('pack:'+i,coin(v)+'<b>'+n+'</b><span>'+c+' €</span>','pack')).join('')+'</div>'+small('earn','Gagner des perles')+small('ledger','Consulter mes opérations');
 return '<section class="inner shop24"><div class="split"><h2>Bond Street</h2><span>Niveau '+p.level+'</span></div>'+(r&&!r.end?'<div class="prompt">'+btn('resume:'+r.id,r.shopping&&['E','B'].includes(r.id)?'Rejoindre la réception':'Reprendre avec '+stories[r.id].short,'primary')+'</div>':'')+
 chips('tab',tabs,storeTab)+'<div class="controls24">'+(storeTab==='wear'?styleChoice():'')+filters+'</div>'+(storeTab==='wear'?promenade(p):pack?packsHTML:'<p class="muted">Touchez une pièce pour l’examiner. '+(storeTab==='wear'?'Un achat débloque les deux coupes. Les bonus sont identiques.':storeTab==='bag'?'Les présents s’utilisent au fil de vos rencontres.':'L’achat équipe la pièce. Vous pouvez la ranger dans le Boudoir.')+'</p><div class="shopgrid">'+(listing||small('filter:all','Aucun résultat · Voir tout'))+'</div>')+'</section>'
}
function goodsInfo(p,k,fromWardrobe=false){
 const [name,cost,type,b,info,id]=goods[k],own=p.owned.includes(k),gear=['wear','access','jewel','scent'].includes(type),r=p.runs[data.story];
 const cut=fromWardrobe&&(p.wear||'city')===k?p.wornCut||'f':data.cut||'f';
 const changeCut=type==='wear'&&p.wear===k&&(p.wornCut||'f')!==cut;
 let h=art(type==='wear'?cutArt(k,cut):k,'','detail')+(type==='wear'?'<p class="center">'+(cut==='m'?'Habit de soirée':'Robe de bal')+' · '+btn('viewcut:'+k+':'+(cut==='m'?'f':'m'),'Voir l’autre coupe','link')+'</p>':'')+'<p class="gold">'+statline(b)+'</p><p>'+esc(info)+'</p>'+(id?'<p>Objet de l’aventure de '+stories[id].short+'. Un exemplaire par nouvelle lecture.</p>':'');
 if(gear){
  const next={...p,[type]:k==='city'||p[type]===k&&!changeCut?null:k};
  h+='<h3>'+(p[type]===k&&!changeCut?'Si vous rangez cette pièce':'Essayage sur votre fiche')+'</h3><div class="preview">'+keys.map(s=>{const before=skill(p,r,s).total,after=skill(next,r,s).total;return '<span>'+STATS[s]+' '+before+(before===after?'':' <b> → '+after+'</b>')+'</span>'}).join('')+'</div>';
  if(p[type]&&p[type]!==k)h+='<p>Remplace '+goods[p[type]][0]+'.</p>';
 }
 if(k==='city')h+=main('city:'+cut,'Porter la tenue offerte');
 else if(!own&&p.level<requiredLevel(k))h+='<div class="note">Achat au niveau '+requiredLevel(k)+' · '+coin(cost)+'<p>Votre niveau · '+p.level+' · '+(nextXP(p)-p.xp)+' XP avant le niveau suivant.</p></div>'+small('library','Gagner de l’expérience');
 else if(!own)h+='<p>Solde après achat · '+(p.coins>=cost?coin(p.coins-cost):'il manque '+(cost-p.coins)+' perles')+'</p>'+ (p.coins>=cost?main('buy:'+k+':'+cut,(gear?'Acheter et équiper · ':'Acheter · ')+cost+' perles'):main('wallet','Voir les écrins de perles'));
 else if(gear)h+=main('equip:'+k+':'+cut,changeCut?'Porter cette coupe · Gratuit':p[type]===k?'Ranger dans mon écrin':'Équiper');
 else h+='<p>Dans votre collection.</p>';
 pop(name,h+back('close','Fermer'))
}
function boudoir(p,r){
 return '<section class="inner narrow">'+title('Mon personnage','Boudoir')+identity(p,(data.titleStyle===2?'':(data.titleStyle===1?({Chevalier:'Chevalière',Baron:'Baronne',Vicomte:'Vicomtesse',Comte:'Comtesse',Marquis:'Marquise',Duc:'Duchesse',Prince:'Princesse',Roi:'Reine'})[rank(p)]:rank(p))+' · ')+'Niveau '+p.level+' · '+p.xp+' / '+nextXP(p)+' XP')+'<p>Réputation '+p.rep+' &nbsp; · &nbsp; Scandale '+p.scandal+' &nbsp; · &nbsp; Jetons '+p.tokens+'</p>'+
 (p.points?'<div class="box">'+p.points+' point(s) à attribuer</div>':'')+stats(p,r,true)+'<h2>Mon héritage</h2><p>'+houses[p.house][2]+' · '+houses[p.house][3]+'</p>'+
 ['wear','access','jewel','scent','bag','proof'].map((type,i)=>{const a=p.owned.filter(k=>goods[k][2]===type);if(type==='wear')a.unshift('city');return '<h3>'+['Garde-robe','Accessoires et souvenirs','Bijoux','Parfums','Objets d’aventure','Preuves conservées'][i]+'</h3>'+(a.length?'<div class="icons">'+a.map(k=>btn('wardrobe:'+k,art(type==='wear'?cutArt(k,(p.wear||'city')===k?p.wornCut||'f':data.cut||'f'):k)+'<span>'+goods[k][0]+((p[type]===k||k==='city'&&!p.wear)?' · Équipé':r&&goods[k][5]===r.id&&!r.bag.includes(k)?' · Utilisé':'')+'</span>',(p[type]===k||k==='city'&&!p.wear)?'chosen':'')).join('')+'</div>':'<p class="muted">'+(i===0?'Tenue de ville · Équipée, sans bonus.':'Aucune pièce pour le moment.')+'</p>')}).join('')+small('shop','Visiter Bond Street')+'</section>'
}
function journal(p){
 const r=p.runs[book];
 return '<section class="inner narrow">'+title('Votre mémoire','Carnet')+chips('book',Object.fromEntries(storyIds.map(id=>[id,stories[id].short])),book)+(r?relation(r)+chips('journalTab',{clues:'Indices',log:'Décisions',ends:'Fins'},journalTab)+
 (journalTab==='clues'?p.notes[book].map(n=>'<article class="note"><strong>'+esc(n.title)+'</strong>'+para(n.text)+(r.clues.includes(n.text)?'':'<small>Lecture précédente</small>')+'</article>').join('')||'<p>Vous n’avez pas encore recueilli d’indice.</p>':journalTab==='log'?r.history.map(h=>'<details><summary>'+esc(h.title)+'</summary>'+para(h.label)+para(h.text)+'</details>').join('')||'<p>Votre première décision apparaîtra ici.</p>':labelsFor(book).slice(1).map((name,i)=>btn('kept:'+book+':'+(i+1),name+' · '+(p.archive[book][i+1]?.endTitle||'À découvrir'),'secondary',!p.archive[book][i+1])).join(''))+small('resume:'+book,r.end?'Voir ma fin':'Reprendre'):'<p>Acceptez votre invitation pour ouvrir cette page.</p>'+main('invite:'+book,'Voir son invitation'))+'</section>'
}
function relation(r){
 return '<div class="relation"><div class="counters"><span>'+ico('heart')+' Attirance <b>'+r.a+'</b></span><span>Confiance <b>'+r.c+'</b></span></div><div class="locks">'+locks.map((x,i)=>'<span class="'+(r.locks.includes(i+1)?'open':'')+'" title="'+x+'">'+ico(r.locks.includes(i+1)?'heart':'lock')+'<small>'+x+'</small></span>').join('')+'</div></div>'
}
function options(p,r,sc){
 return '<div class="list">'+sc.choices.map(q=>{
  const n=q.stat?skill(p,r,q.stat,q):null,ch=n?odds(n.total,q.dc):100;
  const meta=[q.locked||q.hint,n&&!q.locked?STATS[q.stat]+' '+n.total+' / seuil '+q.dc:'',q.minutes?q.minutes+' min':''].filter(Boolean).join(' · ');
  return btn('pick:'+q.id,'<span class="circle">'+q.id+'</span><span>'+esc(q.label)+(meta?'<small>'+esc(meta)+'</small>':'')+'</span>'+(q.locked?ico('lock'):n?'<strong>'+ch.toLocaleString('fr-FR')+' %</strong>':''),'choice',!available(r,q)||!ch)
 }).join('')+'</div>'
}
function progress(r){return '<div class="progressbar">'+btn('bonds',ico('heart')+r.a+' <span>·</span> '+ico('lock')+r.locks.length+'/7','bare')+(r.time!==null?'<b>Minuit dans '+r.time+' min</b>':'')+btn('journal',ico('note')+' Carnet','bare')+'</div>'}
function drawPanel(p,r){
 const d=r.draw,m=d.q.dc-d.total-d.value-(d.adjust||0),ok=m<=0;
 let h=title(stories[r.id].short+' · Tarot',STATS[d.q.stat]+' contre '+d.q.dc)+'<p class="letter">'+esc(d.q.label)+'</p><p>'+esc(d.detail)+' · '+d.chance.toLocaleString('fr-FR')+' %</p>';
 h+='<details><summary>Comment lire le tarot ?</summary><p>Votre talent et vos objets valent '+d.total+'. Il faut atteindre '+d.q.dc+' avec la carte. Chacune des huit cartes a une chance sur huit de sortir. Une réussite ne garantit pas que votre geste plaise.</p>'+arcana.map((name,i)=>'<div class="split">'+name+'<b>'+plus(i-3)+'</b></div>').join('')+'</details>';
 if(!d.revealed)return '<div class="draw">'+h+btn('reveal',ico('star')+'<span>Silk Society</span>','backcard')+main('reveal',d.used?'Retourner ma seconde carte':'Retourner la carte')+'</div>';
 const opts=remedies(p,r);
 return '<div class="draw">'+h+'<div class="roll">'+art('t'+(d.value+3),arcana[d.value+3],'tarot')+'<div><h2>'+arcana[d.value+3]+'</h2><p>'+d.total+' '+plus(d.value)+(d.adjust?' + '+d.adjust:'')+' = <b>'+(d.q.dc-m)+'</b></p><strong class="'+(ok?'win':'loss')+'">'+(ok?'Réussite':'Échec · il manque '+m+' point'+(m>1?'s':''))+'</strong></div></div>'+
 main('settle:accept',ok?'Découvrir la suite':'Accepter l’échec · gratuit')+
 (opts.length?'<h3>Le Cabinet du Destin</h3><p class="muted">Un seul recours pour ce tirage. Une seconde carte remplace la première.</p>'+opts.map(([key,name,price])=>small('remedy:'+key,name+(price?' · '+coin(price):''))).join(''):'')+(!ok?back('shop','Voir la boutique pour la suite'):'')+'</div>'
}
function outcome(p,r){
 const f=r.feedback,e=r.end;
 return title(e?labelsFor(r.id)[e.end]:f.test?f.ok?'Épreuve réussie':'Épreuve manquée':'Votre décision',e?.endTitle||f.title)+txt(f.text)+
 (f.clues.length?'<div class="note"><b>Dans votre carnet</b>'+f.clues.map(x=>para(x)).join('')+'</div>':'')+
 '<div class="reward">'+[f.a?'Attirance '+plus(f.a):'',f.c?'Confiance '+plus(f.c):'',...f.msg].filter(Boolean).map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>'+
 (e?endOptions(e):['E','B'].includes(r.id)&&f.src.endsWith('00')?main('street','Flâner à Bond Street')+small('continue','Aller directement à la réception')+(!f.test?back('demo','Essayer le tarot sans enjeu'):''):main('continue','Poursuivre')+(storyShelf(r.id)==='legends'&&f.src.endsWith('00')?small('street','Choisir mon équipement à Bond Street'):''))+
 (p.points&&!e?small('boudoir','Attribuer mes points · '+p.points):'')
}
function endOptions(e){return e.privateText&&!data.quiet?main('private','Voir la scène intime')+small('epilogue','Fondu au matin'):main('epilogue','Lire l’épilogue')}
function storyView(p,r){
 let artwork,panel; const end=r.end;
 if(r.draw){artwork=scene(r,p).art||r.scene.slice(0,3);panel=drawPanel(p,r)}
 else if(r.feedback){artwork=r.feedback.art;panel=outcome(p,r)}
 else if(end){
  if(r.private&&!data.quiet){artwork=r.id+'tendre';panel=title('After Midnight',end.endTitle)+txt(end.privateText)+main('epilogue','À l’aube')}
  else{artwork=storyShelf(r.id)==='legends'?r.id+'14':r.id==='C'?(end.end===1?'C13':'C12'):r.id==='D'?(end.end===2?'D06':end.end===1?'D01':'D08'):r.id==='E'?'E12':'B11';panel=title('Épilogue · '+labelsFor(r.id)[end.end],end.endTitle)+txt(end.epilogue)+relation(r)+bilan(r)+(r.id!=='C'&&end.end>=4&&canMeetC(p)&&!p.runs.C?'<article class="invite">'+art('C00','Lady Cécilia Vale','wide')+'<div class="inside"><div class="kicker">Nouvelle invitation · Offerte</div><h2>La Cinquième Note</h2><p>« On dit que vous savez faire perdre la tête à quelqu’un. Pourriez-vous retourner une salle entière ? »</p>'+main('invite:C','Lire la lettre de Cécilia')+'</div></article>':'')+small('album','Voir mes cœurs')+(study?.feedback(data,r)||'')+'<p>'+(r.won?'Intrigue résolue':'Intrigue inachevée')+(end.end>=4?' · Cœur rare obtenu':'')+'</p>'+(end.end>=4?(p.member?main('soc:heart:'+r.id,'Partager ma conquête'):small('soc:enter','Rejoindre la Cour pour partager')):'')+main('library',storyShelf(r.id)==='legends'?'Retrouver les grands séducteurs':'Retourner à la Bibliothèque')+small('restart:'+r.id,'Rejouer cette rencontre')}
 }else{
  const sc=scene(r,p); artwork=sc.art||r.scene;
  panel=title(stories[r.id].short+(sc.timeLabel?' · '+sc.timeLabel:''),sc.title)+txt(sc.body)+flower+(p.member&&sc.choices.length>1?small('soc:ask','Demander conseil à une amie'):'')+options(p,r,sc)
 }
 return '<main class="reader '+(r.private&&!data.quiet?'intimate':'')+'"><aside class="stage">'+art(artwork,'','cover')+'</aside><section class="page">'+progress(r)+(r.id==='D'?'<div class="thirst"><label for="blood">Soif du comte · '+r.thirst+'/100'+(r.thirst>=75?' · Danger':'')+'</label><meter id="blood" max="100" low="45" high="75" optimum="0" value="'+r.thirst+'"></meter></div>':'')+panel+'</section></main>'
}
function render(stay=false){
 if(data.p&&!data.p.archive24){const xp=creditArchive(data.p);persist();if(xp)toast("Fins déjà découvertes · +"+xp+" XP")}
 const p=data.p,r=p?.runs[data.story],page=data.page;if(page!=='circle')window.Circles?.stop();
 document.documentElement.classList.toggle('large',!!data.large);
 let view=page==='season'&&window.Season?.testing()?'<main>'+window.Season.view(p)+'</main>':!p?page==='intro'?intro():creator(data.draft,page):header(p)+
  (page==='read'&&r?storyView(p,r):'<main>'+(page==='season'?window.Season.view(p):page==='circle'?window.Circles.draw(p):page==='court'?window.Society.page(p):page==='shop'?shop(p):page==='journal'?journal(p):page==='boudoir'?boudoir(p,r):library(p))+'</main>')+
  (page!=='season'&&page!=='read'&&r&&!r.end&&page!=='library'&&page!=='shop'?'<div class="resume">'+btn('resume:'+r.id,ico('book')+' Reprendre avec '+stories[r.id].short,'bare')+'</div>':'')+nav(page);
 app.innerHTML=(unavailable?'<div class="error">Sauvegarde locale indisponible sur ce navigateur.</div>':'')+view;
 if(page==='shop'&&storeTab==='wear')initLooks();
 if(!stay)window.scrollTo(0,0);study?.status();
}
function advance(p,r){delete r.feedback;delete r.shopping;data.page='read'}
function openKeepsake(p,id,n,show=false){
 const e=p.archive[id][n];
 if(!e)return;
 pop(e.endTitle,art(id+(show&&!data.quiet?'tendre':'01'),'','wide')+txt(e.text)+(e.privateText&&!data.quiet?(show?txt(e.privateText):small('preview:'+id+':'+n,'Voir la scène privée')):'')+txt(e.epilogue)+back('close','Refermer'))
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
 pop('Préférences','<p>Sauvegarde automatique sur cet appareil. Pour changer d’appareil, déposez une copie dans le coffre. Tous les achats sont simulés.</p>'+
 (window.Vault?small('vault:open','Mon compte et mes sauvegardes'):'')+(study?.settings(data)||'')+small('quiet',data.quiet?'Réactiver les scènes privées':'Masquer les scènes privées')+small('large',data.large?'Taille de texte normale':'Agrandir le texte')+
 small('titleStyle','Titre affiché · '+['Chevalier','Chevalière','Masqué'][data.titleStyle||0])+
 '<h3>Changer de personnage</h3><p>Trois places indépendantes pour vos essais. La partie en cours reste disponible.</p>'+[1,2,3].map(n=>btn('slot:'+n,'Profil '+n+' · '+esc((n===slot?data:readSlot(n))?.p?.name||'À créer'),'secondary',n===slot)).join('')+
 '<h3>Aide</h3><p>Les objets modifient vos chances avant le choix. Les pourcentages indiquent si votre action réussit. La réaction de l’autre dépend de ce que vous avez compris.</p><p>Les grands séducteurs vous emmènent hors du Londres de 1817. Chez Casanova, la difficulté est experte. Les tirages réussis ne garantissent pas la conquête. Relisez vos indices dans le carnet.</p>'+small('reset','Effacer ce profil de test'))
}
function act(action){
 const [a,k,n,stamp]=action.split(':'),d=data.draft,p=data.p,r=p?.runs[data.story];
 let stay=false,feedback=r?.feedback;
 const before=study?.before(data,a,k);
 if(study?.handle(data,a,k))return;
 switch(a){
  case 'close':modal.close();return;
  case 'vault':window.Vault.action(k);return;
  case 'season':window.Season.action(k,n,stamp);return;
  case 'circle':return window.Circles.act(k,n);
  case 'socstyle':window.Society.act('style',k);return;
  case 'soc':window.Society.act(k,n);return;
  case 'begin':if(study?.ask(data))return;data.page='houses';break;
  case 'previous':data.page=['intro','houses','faces','talents'][['houses','faces','talents','sign'].indexOf(data.page)];break;
  case 'house':d.house=k;stay=true;break;
  case 'faces':case 'talents':case 'sign':data.page=a;break;
  case 'gallery':d.gallery=k;stay=true;break;
  case 'face':d.face=+k;stay=true;break;
  case 'profile':d.profile=+k;d.points={...profiles[k]?.[2]};stay=k!=='6';break;
  case 'more':case 'minus': d.points[k]=(d.points[k]||0)+(a==='more'?1:-1);stay=true;break;
  case 'seal':if(!p){data.p=profile(d);data.page='library'}break;
  case 'reviewlog':book=data.story;journalTab='log';data.page='journal';break;
  case 'album':data.page='library';data.shelf=libraryTab='hearts';break;
  case 'shelf':data.shelf=libraryTab=k;break;
  case 'book':book=k;break;
  case 'journalTab':journalTab=k;stay=true;break;
  case 'library':case 'journal':case 'shop':case 'boudoir':
   if(a==='journal'){book=data.story;journalTab='clues'}
   if(a==='shop')storeTab='wear';
   data.shelf=libraryTab=a==='library'?storyShelf(data.story):'books';data.page=a;break;
  case 'invite':invitation(k);return;
  case 'resume':data.story=k;data.page='read';delete p.runs[k].shopping;break;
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
  case 'pack':pop('Achat simulé','<p>'+packs[k][0]+' · '+packs[k][2]+' € fictifs</p><p>Solde après simulation : '+coin(p.coins+packs[k][1])+'</p>'+main('packYes:'+k,'Simuler l’achat · '+packs[k][1]+' perles')+back('close','Annuler'));return;
  case 'packYes':pay(p,packs[k][1],'Simulation · '+packs[k][0]);toast('Simulation réussie · Aucun débit réel');stay=true;break;
  case 'earn':showEarnings(p);return;
  case 'claim':{const m=missions(p).find(x=>x[0]===k);if(m&&!p.earned[k]&&m[3]>=m[4]){pay(p,m[2],m[1]);p.earned[k]=true;persist();render(true);showEarnings(p)}return}
  case 'ledger':pop('Mes opérations','<p>Solde actuel · '+coin(p.coins)+'</p>'+p.ledger.map(([why,v])=>'<p class="split">'+esc(why)+'<b>'+plus(v)+'</b></p>').join(''));return;
  case 'bonds':pop(stories[r.id].name,relation(r)+'<p>Chaque serrure garde la mémoire d’une rencontre. L’attirance et la confiance sont deux chemins distincts.</p>'+stats(p,r)+small('boudoir','Ma fiche de personnage'));return;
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
  case 'epilogue':delete r.feedback;delete r.private;break;
  case 'kept':case 'preview':openKeepsake(p,k,n,a==='preview');return;
  case 'improve':pop('Développer mon talent','<p>'+STATS[k]+' · '+p.base[k]+' → '+(p.base[k]+1)+'</p><p>Cette attribution est permanente.</p>'+main('improveYes:'+k,'Attribuer un point')+back('close','Annuler'));return;
  case 'improveYes':improve(p,k);stay=true;break;
  case 'settings':settings();study?.status();return;
  case 'titleStyle':case 'quiet':case 'large':data[a]=a==='titleStyle'?((data[a]||0)+1)%3:!data[a];if(data.quiet&&r)delete r.private;persist();render(true);settings();study?.status();return;
  case 'slot':focusStat='all';if(unavailable){toast('Stockage local indisponible. Gardez cette partie ouverte.');return}slot=+k;data=readSlot(slot)||initial();book=data.story;libraryTab=data.shelf||'books';try{localStorage.setItem((study?storeKey+'.selected':'silk.selected'),k)}catch{}break;
  case 'reset':pop('Effacer ce profil ?','<p>Les personnages, souvenirs, perles et parties de la place '+slot+' seront perdus dans ce navigateur. Les autres places ne changeront pas.</p>'+main('wipe','Effacer cette place')+back('close','Annuler'));return;
  case 'wipe':{const v=data.version;data=initial();data.version=v;libraryTab='books';break}
  default:return;
 }
 if(r&&!feedback&&r.feedback)checkMission(p,r);
 if(data.p)window.Season?.track(data.p);study?.after(data,a,k,before);if(p?.member&&r?.end&&!feedback&&r.feedback)window.Society?.sync();modal.close();persist();render(stay);
 if(a==='profile'&&k==='6')app.querySelector('.attr')?.scrollIntoView({block:'center'});
 if(a==='house'&&window.innerWidth<650)app.querySelector('.inherit')?.scrollIntoView({block:'nearest'});
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-do]');
 if(!b||b.disabled)return;
 try{act(b.dataset.do)}catch(err){console.error(err);toast(err.message)}
});
modal.addEventListener('click',e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left)modal.close()});
document.addEventListener('input',e=>{
 if(e.target.id!=='name')return;
 data.draft.name=e.target.value;
 app.querySelector('[data-do="talents"]').disabled=data.draft.face===-1||!data.draft.name.trim();
 persist()
});
book=data.story;
libraryTab=data.shelf||'books';if(data.p&&window.Season){window.Season.track(data.p);persist()}render();study?.init();window.Society?.init();
