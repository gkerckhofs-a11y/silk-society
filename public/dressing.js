const gentleman=isLord(save.personal)
const ladyRack=[['Velours rubis','Soie ivoire','Nuit noire','Velours émeraude','Velours indigo'],['Sans parure','Perles','Diadème','Perles de lune','Diadème rosé'],['Sans bijou','Broche de saphir',items[1],'Broche améthyste','Collier de jade'],['Sans accessoire',items[0],items[2],'Éventail lilas','Loup doré']]
const lordRack=[[...lordSuits,'Gilet émeraude','Gilet indigo'],['Sans épingle','Épingle dorée','Émeraude','Rosace améthyste','Rosace saphir'],['Sans bijou','Broche de saphir','Rubis de cravate','Améthyste','Jade impérial'],['Sans chaîne','Chaîne argent','Chaîne or','Montre argent','Montre vermeil']]
const options=gentleman?lordRack:ladyRack
const costs=[[0,299,299,240,240],[0,0,149,95,165],[0,0,299,110,175],[0,149,199,115,130]]
const tabsFit=gentleman?['Habits','Épingles','Cravates','Chaînes']:['Robes','Coiffes','Bijoux','Accessoires']
function validLook(o){
 return Array.isArray(o)&&o.length===4&&o.every((i,g)=>Number.isInteger(i)&&options[g][i]!==undefined)
}
let worn=validLook(save.outfit)?[...save.outfit]:[0,0,save.look===items[1]?2:save.look==='Broche de saphir'?1:0,save.look===items[0]?1:save.look===items[2]?2:0],trial=[...worn],group=0,zoom=false,compare=false
function money(p){return p+' perles'}
function charge(g,i){return save.owned.includes(options[g][i])?0:costs[g][i]}
function swatch(g,i){
 if(g&&!i)return '<div class="swatch">—</div>'
 return '<div class="swatch"><canvas data-item="'+g+'-'+i+'" width="216" height="216"></canvas></div>'
}
let tileObserver
function showTiles(base){
 tileObserver?.disconnect()
 const waiting=[]
 let busy=false
 async function draw(){
  if(busy)return
  busy=true
  while(waiting.length){
   const el=waiting.shift()
   if(!el.isConnected)continue
   const [g,i]=el.dataset.item.split('-').map(Number), outfit=base.slice()
   outfit[g]=i
   const [x,y,size]=(gentleman?[[210,335,316],[294,271,75],[211,220,75],[256,379,117]]:[[209,410,395],[210,62,165],[221,metalOf(i)===1?360:247,145],metalOf(i)===1?[111,760,304]:[214,117,129]])[g]
   try{
    const img=await compose(outfit,personal,y+size/2<305)
    el.getContext('2d').drawImage(img,x*2-size,y*2-size,size*2,size*2,0,0,216,216)
   }catch{el.replaceWith(options[g][i])}
   await new Promise(requestAnimationFrame)
  }
  busy=false
 }
 tileObserver=new IntersectionObserver((events,observer)=>{
  for(const entry of events)if(entry.isIntersecting){
   waiting.push(entry.target);observer.unobserve(entry.target)
  }
  draw()
 },{rootMargin:'60px'})
 main.querySelectorAll('[data-item]').forEach(el=>tileObserver.observe(el))
}
let rackGroup=-1,rackMode=0,rackTrait=-1
function shop(){
 let html=''
 options.forEach((row,g)=>row.forEach((name,i)=>{
  if(g&&!i||rackGroup>=0&&g!==rackGroup||rackTrait>=0&&gear[g][i]?.[0]!==rackTrait)return
  const cost=charge(g,i)
  if([!cost,cost>0,!cost||cost>pearls()][rackMode])return
  const state=worn[g]===i?'Porté':cost?money(cost):'Acquis'
  html+=btn(swatch(g,i)+'<span><small>'+tabsFit[g]+'</small><h3>'+name+'</h3><em>'+bonusLabel(g,i)+'</em></span><b>'+state+' · Essayer ›</b>','tryItem('+g+','+i+')','sku')
 }))
 const select=(title,labels,prop,current)=>'<label>'+title+'<select onchange="'+prop+'=Number(this.value);shop()">'+labels.map((v,i)=>'<option value="'+(i-1)+'" '+(current===i-1?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'
 main.innerHTML='<div class="emporium"><div class="tag">The Emporium · '+titleOf(personal)+'</div><h2>La collection de minuit</h2><div class="rackTools">'+btn('◇ '+pearls()+' perles · Mon inventaire','ledger()')+btn('Collection '+(gentleman?'Lady':'Lord'),'otherRack()')+'</div><p>Chaque pièce est présentée sur votre personnage. Essayage libre avant tout achat.</p><div class="rackTools">'+['Boutique','Mes pièces','Dans mon budget'].map((l,i)=>btn(l,'rackMode='+i+';shop()','pill '+(i===rackMode?'selected':''))).join('')+'</div><div class="rackFilters">'+select('Catégorie',['Toutes',...tabsFit],'rackGroup',rackGroup)+select('Bonus',['Tous',...traits],'rackTrait',rackTrait)+'</div><div class="rackGrid">'+(html||'<p>Aucune pièce dans cette sélection.</p>'+btn('Tout afficher','rackGroup=rackTrait=-1;rackMode=0;shop()'))+'</div></div>'
 showTiles([...worn])
}
function closet(){rackGroup=rackTrait=-1;rackMode=1;go(4)}
function presetPanel(){
 return '<details class="presets"><summary>Mes tenues · 3 emplacements</summary>'+[0,1,2].map(n=>{
  const set=save.ensembles?.[n]
  return '<div><span>'+(n+1)+' · '+(validLook(set)?set.map((id,g)=>options[g][id]).join(' · '):'Libre')+'</span>'+(validLook(set)?btn('Essayer','loadSet('+n+')'):'')+btn(set?'Remplacer':'Retenir','keepSet('+n+')')+'</div>'
 }).join('')+'<p>Retenir mémorise uniquement la tenue portée. Essayez-la puis sélectionnez Porter cette tenue pour la remettre.</p></details>'
}
function keepSet(n){
 save.ensembles??={}
 save.ensembles[n]=worn.slice()
 persist()
 document.querySelector('.presets').outerHTML=presetPanel()
 document.querySelector('.presets').open=true
}
function loadSet(n){
 const set=save.ensembles?.[n]
 if(!validLook(set)||set.some((i,g)=>charge(g,i)))return
 trial=[...set];compare=zoom=false;fit()
}
function tryItem(g,i){if(page===4)trial=worn.slice();portrait=false;original=false;group=g;trial[g]=i;compare=false;zoom=g!==0&&!(g===3&&(gentleman||metalOf(i)===1));go(1)}
function turn(d){if(portrait){applyFeature((draft[section]+d+styles[section].length)%styles[section].length);return}tryItem(0,(trial[0]+d+5)%5)}
function choose(g,i){trial[g]=i;compare=false;zoom=g!==0&&!(g===3&&(gentleman||metalOf(i)===1));fit()}
function bill(){return trial.reduce((a,i,g)=>a+charge(g,i),0)}
function confirmLook(){if(!bill())return wear()
box('Solde · '+pearls()+' perles','Garder cette tenue ?',trial.map((i,g)=>charge(g,i)?'<p>'+options[g][i]+' · '+money(charge(g,i))+'</p>':'').join('')+'<p>'+(bill()>pearls()?'Il vous manque '+(bill()-pearls())+' perles. Découvrez une autre fin.':'Après achat · '+(pearls()-bill())+' perles.')+'</p>',(bill()>pearls()?btn('Voir mon solde','ledger()'):btn('Confirmer · '+money(bill()),'wear()','cta'))+btn('Continuer à essayer','dlg.close()'))}
function wear(){if(bill()>pearls())return;save.spent=(save.spent||0)+bill();trial.forEach((i,g)=>{if(charge(g,i))save.owned.push(options[g][i])});worn=[...trial];save.outfit=worn;save.look=options[2][worn[2]];persist();avatar();dlg.close();compare=false;fit()}
function fit(){
let o=compare?worn:trial,d=o[0],file=(gentleman?'suit':'dress')+cutOf(d)+'.webp',changed=worn.some((v,i)=>v!==trial[i])
main.innerHTML='<div class="suite"><div class="mirror '+(portrait?'studio':'')+'" style="--scene:url('+file+')"><div class="figure '+(zoom?'zoom':'')+'" style="aspect-ratio:1/3"><canvas role="img"></canvas></div><button class="prev round" aria-label="'+(portrait?'Option précédente':'Tenue précédente')+'" onclick="turn(-1)">‹</button><button class="next round" aria-label="'+(portrait?'Option suivante':'Tenue suivante')+'" onclick="turn(1)">›</button><button class="round" onclick="zoom=!zoom;fit()" aria-label="'+(zoom?'Voir en pied':'Voir les détails')+'"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="M15 15L22 22M7 10H13'+(zoom?'':'M10 7V13')+'"/></svg></button></div><div class="wardrobe"><div class="tag">The Boudoir</div><h2>' + titleOf(save.personal)+' ' + (save.name||'Victoria') + '</h2><p class="meta">'+(gentleman?'Marquis':'Marquise')+' de Montclair · Niveau '+level()+' · '+pearls()+' perles</p><div class="switcher">'+(window.silkCloud?'':btn('Portrait','switchView(true)',portrait?'chosen':''))+btn('Garde-robe','switchView(false)',!portrait?'chosen':'')+btn('Mes pièces','closet()','')+btn('Personnalité','openSheet()','')+'</div>'+(portrait?faceButtons():dressingPanel(o,changed)+presetPanel())+'</div></div>'
let shown=original?personal:draft;let canvas=$('.figure canvas');canvas.setAttribute('aria-label','' + titleOf(save.personal)+' ' + (save.name||'Victoria') + ' · '+shown.slice(0,8).map((i,g)=>paletteFor(shown)[g][i]).concat(o.map((i,g)=>options[g][i])).join(', '));const accept=main.querySelector('.wardrobe .cta')
const active=main.querySelector(".variants [aria-pressed=true]")
if(active){const rail=active.parentElement;rail.scrollLeft=active.getBoundingClientRect().left-rail.getBoundingClientRect().left-(rail.clientWidth-active.offsetWidth)/2}
if(changed&&accept&&!compare)accept.disabled=true
renderLook(canvas,[...o],[...shown]).then(ok=>{
 if(ok&&canvas.isConnected){
  if(accept)accept.disabled=false
  if(!portrait)showTiles([...o])
 }
});if(window.returnToNovel)main.insertAdjacentHTML("afterbegin",btn("‹ Reprendre les Nuits de Blackwood","enterNight()","link"));else if(window.fromTarot)main.insertAdjacentHTML('afterbegin',btn('‹ Revenir au tarot avec la tenue portée','tarotStart()','link'));let x;let m=$('.mirror');m.ontouchstart=e=>x=e.touches[0].clientX;m.ontouchend=e=>{let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>55)turn(dx<0?1:-1)}
}

function otherRack(){
 const rack=gentleman?ladyRack:lordRack
 box('The Emporium','Collection '+(gentleman?'Lady':'Lord'),
 '<p>Collection à consulter. Seules les pièces adaptées à votre personnage peuvent être équipées.</p>'+
 rack.map((row,g)=>row.map((name,i)=>!i&&g?'':'<p>'+name+' · '+(costs[g][i]?money(costs[g][i]):'Offert')+' · '+bonusLabel(g,i)+'</p>').join('')).join('')+
 '<a class="sub previewLink" href="portrait.html#entree" target="_blank" rel="noopener">Ouvrir le miroir libre ↗</a>')
}
