const gentleman=isLord(save.personal)
const ladyDresses=['Velours rubis','Soie ivoire','Nuit noire']
const dresses=gentleman?lordSuits:ladyDresses
const lordRack=[lordSuits,['Sans épingle','Épingle dorée','Émeraude'],['Sans bijou','Broche de saphir','Rubis de cravate'],['Sans chaîne','Chaîne argent','Chaîne or']]
const ladyRack=[ladyDresses,['Sans parure','Perles','Diadème'],['Sans bijou','Broche de saphir',items[1]],['Sans accessoire',items[0],items[2]]]
const options=gentleman?lordRack:ladyRack
const costs=[[0,299,299],[0,0,149],[0,0,299],[0,149,199]]
const tabsFit=gentleman?['Habits','Épingles','Cravates','Chaînes']:['Robes','Coiffes','Bijoux','Accessoires']
let worn=save.outfit||[0,0,save.look===items[1]?2:save.look==='Broche de saphir'?1:0,save.look===items[0]?1:save.look===items[2]?2:0],trial=[...worn],group=0,zoom=false,compare=false
function money(p){return p+' perles'}
function charge(g,i){return save.owned.includes(options[g][i])?0:costs[g][i]}
function swatch(g,i){
  if(g&&!i)return '<div class="swatch">—</div>'
  if(gentleman&&g)return '<div class="swatch" style="color:'+[[''],['','#f0cd94','#73c798'],['','#659bd9','#d6596a'],['','#dadbe0','#edc778']][g][i]+';font-size:30px;text-align:center">'+['','✧','◆','⌒'][g]+'</div>'
  const file=gentleman?'suit'+i:g?'piece-'+g+i:'dress'+i
  return '<div class="swatch" style="background-image:url('+file+'.webp)"></div>'
}
function shop(){let html=''
for(let g=0;g<4;g++)for(let i=0;i<3;i++)if(costs[g][i])html+=btn(swatch(g,i)+'<span><h3>'+options[g][i]+'</h3><p>'+bonusLabel(g,i)+' · '+(charge(g,i)?money(costs[g][i]):'Dans ma garde-robe')+'</p></span><b>Essayer ›</b>','tryItem('+g+','+i+')','sku')
main.innerHTML='<div class="list"><div class="tag">The Emporium</div><br><h2>La collection de minuit</h2><p>Essayez chaque pièce avant de l’acquérir. Gagnez des perles en découvrant de nouvelles fins.</p>'+btn('◇ '+pearls()+' perles · Mon inventaire','ledger()','pill')+btn('Collection '+(gentleman?'Lady':'Lord'),'otherRack()','pill')+html+'</div>'}
function tryItem(g,i){portrait=false;original=false;group=g;trial[g]=i;compare=false;zoom=g!==0&&!(g===3&&(gentleman||i===1));go(1)}
function turn(d){if(portrait){applyFeature((draft[section]+d+styles[section].length)%styles[section].length);return}tryItem(0,(trial[0]+d+3)%3)}
function choose(g,i){trial[g]=i;compare=false;zoom=g!==0&&!(g===3&&(gentleman||i===1));fit()}
function bill(){return trial.reduce((a,i,g)=>a+charge(g,i),0)}
function confirmLook(){if(!bill())return wear()
box('Solde · '+pearls()+' perles','Garder cette tenue ?',trial.map((i,g)=>charge(g,i)?'<p>'+options[g][i]+' · '+money(charge(g,i))+'</p>':'').join('')+'<p>'+(bill()>pearls()?'Il vous manque '+(bill()-pearls())+' perles. Découvrez une autre fin.':'Après achat · '+(pearls()-bill())+' perles.')+'</p>',(bill()>pearls()?btn('Voir mon solde','ledger()'):btn('Confirmer · '+money(bill()),'wear()','cta'))+btn('Continuer à essayer','dlg.close()'))}
function wear(){if(bill()>pearls())return;save.spent=(save.spent||0)+bill();trial.forEach((i,g)=>{if(charge(g,i))save.owned.push(options[g][i])});worn=[...trial];save.outfit=worn;save.look=options[2][worn[2]];persist();dlg.close();compare=false;fit()}
function fit(){
let o=compare?worn:trial,d=o[0],file=(gentleman?'suit':'dress')+d+'.webp',changed=worn.some((v,i)=>v!==trial[i])
main.innerHTML='<div class="suite"><div class="mirror '+(portrait?'studio':'')+'" style="--scene:url('+file+')"><div class="figure '+(zoom?'zoom':'')+'" style="aspect-ratio:1/3"><canvas role="img"></canvas></div><button class="prev round" aria-label="'+(portrait?'Option précédente':'Tenue précédente')+'" onclick="turn(-1)">‹</button><button class="next round" aria-label="'+(portrait?'Option suivante':'Tenue suivante')+'" onclick="turn(1)">›</button><button class="round" onclick="zoom=!zoom;fit()" aria-label="'+(zoom?'Voir en pied':'Voir les détails')+'"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="M15 15L22 22M7 10H13'+(zoom?'':'M10 7V13')+'"/></svg></button></div><div class="wardrobe"><div class="tag">The Boudoir</div><h2>' + titleOf(save.personal)+' ' + (save.name||'Victoria') + '</h2><p class="meta">'+(gentleman?'Marquis':'Marquise')+' de Montclair · Niveau '+level()+' · '+pearls()+' perles</p><div class="switcher">'+(window.silkCloud?'':btn('Portrait','switchView(true)',portrait?'chosen':''))+btn('Garde-robe','switchView(false)',!portrait?'chosen':'')+btn('Personnalité','openSheet()','')+'</div>'+(portrait?faceButtons():dressingPanel(o,changed))+'</div></div>'
let shown=original?personal:draft;let canvas=$('.figure canvas');canvas.setAttribute('aria-label','' + titleOf(save.personal)+' ' + (save.name||'Victoria') + ' · '+shown.slice(0,8).map((i,g)=>paletteFor(shown)[g][i]).concat(o.map((i,g)=>options[g][i])).join(', '));renderLook(canvas,[...o],[...shown]);if(window.returnToNovel)main.insertAdjacentHTML("afterbegin",btn("‹ Reprendre les Nuits de Blackwood","enterNight()","link"));else if(window.fromTarot)main.insertAdjacentHTML('afterbegin',btn('‹ Revenir au tarot avec la tenue portée','tarotStart()','link'));let x;let m=$('.mirror');m.ontouchstart=e=>x=e.touches[0].clientX;m.ontouchend=e=>{let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>55)turn(dx<0?1:-1)}
}

function otherRack(){
 const rack=gentleman?ladyRack:lordRack
 box('The Emporium','Collection '+(gentleman?'Lady':'Lord'),
 '<p>Collection à consulter. Seules les pièces adaptées à votre personnage peuvent être équipées.</p>'+
 rack.map((row,g)=>row.map((name,i)=>!i&&g?'':'<p>'+name+' · '+(costs[g][i]?money(costs[g][i]):'Offert')+' · '+bonusLabel(g,i)+'</p>').join('')).join('')+
 '<a class="sub previewLink" href="portrait.html#entree" target="_blank" rel="noopener">Ouvrir le miroir libre ↗</a>')
}
