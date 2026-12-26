let volume,reading
function escapeHtml(v){return String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
const startingPearls=()=>window.studyMode?150:typeof vDemo!=='undefined'&&vDemo?1800:500
const pearls=()=>startingPearls()+(typeof pearlShop==="undefined"?0:pearlShop.credit())+dance.stats(save).reward+(save.blackwoodEndings?.length||0)*150+Object.values(save.collections||{}).reduce((n,a)=>n+a.length,0)*120-(save.spent||0)
async function openVolume(id,replay=false){
 dlg.close()
 try{
  const classic=!replay&&['lot','loge'].includes(id)&&save.books?.[id]&&!save.books[id].edition
  const book=window.testStories?.[id]||await (await fetch('stories/'+(classic?'classic/':'')+id+'.json')).json()
  storyCore.check(book)
  if(book.id!==id)throw Error()
  window.readingShop=null
  if(replay&&save.books?.[id]?.trail.length)archiveRun(id,volume)
  volume=book
  save.books??={}
  if(!save.books[id]||replay){save.books[id]=storyCore.start(book);if(replay)persist()}
  reading=save.books[id]
  if(book.origin&&!reading.trail.length&&!reading.roll){
   if(reading.origin==null)reading.origin=save.origins?.[id]??null
   reading.romance=true
  }
  if(!replay&&!reading.trail.length)persist()
  renderBook()
 }catch{box('The Library','Lecture indisponible','<p>Vérifiez votre connexion et réessayez.</p>')}
}
function newEdition(){
 box('Édition longue',volume.title,'<p>Recommencer au premier chapitre remplacera la lecture en cours. Vos fins, vos achats et vos récompenses seront conservés.</p>',btn('Commencer la version longue','openVolume(volume.id,true)','cta')+btn('Continuer ma lecture','dlg.close()'))
}
function actBook(i){
 storyCore.choose(volume,reading,i,storyOutfit(),(k,d)=>odds(total(k),d),()=>1+Math.floor(Math.random()*100),vActive()?vState.slots:[])
 if(reading.roll)snapshotDraw()
 saveBook()
}
function vRetryBook(){
 if(!reading.roll||reading.roll.r<=reading.roll.p||!vMoon(reading))return
 snapshotDraw()
 reading.moonUsed=true
 reading.roll.r=1+Math.floor(Math.random()*100)
 saveBook()
}
function acceptBook(){storyCore.settleRoll(volume,reading);saveBook()}
function saveBook(){
 if(volume.scenes[reading.id].end){
  if(volume.love&&reading.romance){
   reading.won=storyCore.relation(volume,reading).won
   if(reading.won)(save.conquests??={})[volume.id]=volume.love
  }
  save.collections??={}
  const ends=save.collections[volume.id]??=[]
  reading.fresh=!ends.includes(reading.id)
  if(reading.fresh)ends.push(reading.id)
  if(ends.length===1&&reading.fresh){
   save.bookSkills??={}
   save.bookSkills[volume.id]=volume.reward
  }
 }
 persist();renderBook()
}
function renderBook(){
 const n=volume.scenes[reading.id],roll=reading.roll,last=reading.trail.at(-1)
 const previous=last&&volume.scenes[last.id].choices[last.i]
 const count=save.collections?.[volume.id]?.length||0
 const copy=s=>escapeHtml(s.replaceAll('{name}',save.name||'Victoria'))
 const trophy=reading.fresh?'Nouvelle fin · +10 de réputation · +120 perles'+(count===1?' · +1 en '+traits[volume.reward]:''):'Fin déjà découverte'
 const back=volume.id===vStory?btn('‹ Boudoir','go(1)','pill'):btn('‹ Bibliothèque','go(0)','pill')
 const old=volume.id===vStory&&!volume.edition
 let html=(old?btn('Version courte · Découvrir la version longue','newEdition()','pill'):'')+'<div class="tag">'+escapeHtml(volume.title)+(n.act?' · Acte '+n.act:'')+'</div><h1>'+escapeHtml(n.title)+'</h1>'
 const opening=volume.origin&&reading.origin==null&&!reading.trail.length&&!roll
 if(opening){
  const o=volume.origin
  html='<div class="tag">'+o.name+' · Prologue</div><h1>'+o.title+'</h1>'+originStory(o)+o.options.map(([label],i)=>btn(label,'pickOrigin('+i+')','risk')).join('')
 }else if(volume.love){
   if(reading.id===volume.origin.echo&&reading.origin!=null&&!roll)html+='<p>'+volume.origin.options[reading.origin][2]+'</p>'
   if(!reading.trail.length)html+='<p><em>'+volume.goal+'</em></p>'
   if(previous?.beat&&last.ok)html+='<p class="reaction">'+previous.beat+'</p>'
   if(!n.end)html+=relationship(volume,reading)
 }
 if(opening){ /* choices above */ }else if(roll){
   const c=n.choices[roll.i],j=resultOf(roll.r,roll.p)
   html+='<div class="draw"><p>'+copy(c.label)+'</p>'+cardImg(j)+'<h2>'+arcana[j]+'</h2><p>'+traits[c.skill]+' · '+outcomes[j]+' · '+drawExplanation(c,roll)+(roll.r>roll.p&&vMoon(reading)?btn('Relancer · '+rerollName,'vRetryBook()'):'')+btn('Accepter le tirage','acceptBook()','cta')+'</div>'
 }else{
   if(previous&&last.ok&&previous.give)html+='<div class="news">Souvenir · '+escapeHtml(previous.give)+'</div>'
   if(previous&&!last.ok&&previous.miss)html+='<p><i>'+copy(previous.miss)+'</i></p>'
   html+=copy(storyCore.prose(n,reading)).split('\n').map(s=>'<p>'+s+'</p>').join('')
   if(n.end&&volume.love)html+=conclusion(n)
   html+=n.end?'<div class="points">'+trophy+'</div>'+btn(volume.love&&!reading.won?'Retenter la séduction':'Relire cette nouvelle','openVolume(volume.id,true)','cta'):n.choices.map((c,i)=>{
    if(!storyCore.visible(c,reading))return ''
    const info=[c.need,c.relic!=null&&jewelsV[c.relic][0],c.wear&&options[c.wear[0]][c.wear[1]],c.skill!=null&&traits[c.skill]+' · '+odds(total(c.skill),c.difficulty)+' %'].filter(Boolean).join(' · ')
    const ok=storyCore.allowed(c,reading,storyOutfit(),vActive()?vState.slots:[])
    return '<button class="risk" '+(ok?'':'disabled')+' onclick="actBook('+i+')"><span>'+copy(c.label)+'<small>'+(ok?'':'Verrouillé · ')+(escapeHtml(info)||'Choix libre')+'</small></span>›</button>'
   }).join('')
 }
 main.className='nightPage'
 main.innerHTML='<div data-reading class="tarTop">'+back+btn('Carnet · '+count+' / '+(volume.id===vStory?5:3),'bookJournal()','pill')+'</div><div class="spreadTar"><aside class="setting">'+(opening?scenePicture(volume.origin):n.art!=null?scenePicture(n):'<div class="nightImage" style="'+(volume.id===vStory?'background:url(' +vAsset('d',vState.gown)+') center 12% / cover':bg(volume.id==="adrian"?8:volume.id==="ashford"?7:1))+'"></div>')+'</aside><article class="story">'+html+'</article></div>'
 scrollTo(0,0)
}
function ledger(){
 if(typeof pearlShop!=='undefined')return pearlShop.history()
 box('The Emporium','Mes perles','<p>Dotation de départ · '+startingPearls()+'</p><p>Blackwood · '+(save.blackwoodEndings?.length||0)+' × 150</p><p>Nouvelles · '+Object.values(save.collections||{}).reduce((n,a)=>n+a.length,0)+' × 120</p><p>Bal des orchidées · '+dance.stats(save).hearts+' × 60</p><p>Dépensé · '+(save.spent||0)+'</p><strong>Solde · '+pearls()+'</strong><p>Chaque fin différente rapporte une seule fois. Les perles de test n’ont aucune valeur monétaire.</p><h3>Mes acquisitions</h3>'+save.owned.map(x=>'<p>'+escapeHtml(x)+'</p>').join(''))
}

function scenePicture(n){
 const file='scenes/'+Math.floor(n.art/16)+'.webp'
 const x=n.art%4*100/3,y=Math.floor(n.art%16/4)*100/3
 return '<div class="chapterArt" role="img" aria-label="'+escapeHtml(n.title)+'" style="background-image:url('+(window.testArt?.[file]||file)+');background-position:'+x+'% '+y+'%"></div>'
}
function snapshotDraw(){
 const r=reading.roll,c=volume.scenes[reading.id].choices[r.i],k=c.skill
 Object.assign(r,{base:save.base?.[k]||0,extra:gained(k),gear:buff(worn,k),p:odds(total(k),c.difficulty)})
}
function drawExplanation(c,r){
 const pass=r.r<=r.p
 const score=r.base==null?'':'<p>Talent '+r.base+' + parcours '+r.extra+' + tenue et objets '+r.gear+' = '+(r.base+r.extra+r.gear)+' · Difficulté '+c.difficulty+'</p>'
 return r.r+' sur 100</p>'+score+'<p>Il fallait tirer '+r.p+' ou moins. '+(pass?'Réussite. ':'Échec. ')+escapeHtml((pass?c.winText:c.miss)||'')+'</p>'+
 '<details><summary>Comment est calculé le seuil ?</summary>50 % à égalité. Chaque point d’écart entre votre score et la difficulté ajoute ou retire 5 points de pourcentage. Le seuil reste entre 5 et 95 %.</details>'+
 (!pass&&vActive()?'<p>Vous pouvez continuer gratuitement. Un nouvel équipement agit sur les prochains tirages, y compris une éventuelle relance.</p>'+btn('Boutique · Améliorer '+traits[c.skill],'equipForDraw()'):'')
}
function equipForDraw(){
 window.readingShop=volume.scenes[reading.id].choices[reading.roll.i].skill+1
 go(4)
}
function readingReturn(){
 const k=window.readingShop-1
 const tips=[...gowns,...jewelsV].filter(x=>x[2]===k&&!vLoad().includes(x)).map(x=>x[0]+' +'+x[3])
 return btn('‹ Reprendre le tirage','openVolume(volume.id)','cta')+'<p>'+traits[k]+' · '+(tips.join(' · ')||'Meilleur équipement déjà porté')+'</p>'
}
function relationship(b,p){
 const r=storyCore.relation(b,p)
 return '<div class="loveBar">♥ '+b.love+' · '+(r.stop?'Adieux':'Confiance '+r.trust+' · Attirance '+r.spark)+'</div>'
}
function conclusion(n){
 if(!reading.romance)return '<p>Partie commencée avant la nouvelle édition. Rejouez pour découvrir le dénouement amoureux.</p>'
 const r=storyCore.relation(volume,reading)
 const hint=r.betrayal?(volume.id==='loge'?'Accuser Hugh a brisé la confiance d’Iris.':'Vous avez livré Gabriel à Vale.') :r.stop?'Vous avez choisi de mettre fin à cette relation.':r.trust<2?'La confiance a manqué. Essayez de dire une vérité difficile avant de vous déclarer.':'Votre complicité est restée amicale. Osez exprimer votre attirance avant le dernier acte.'
 return '<div class="loveEnd"><strong>'+(r.won?'♥ Séduction réussie':'Séduction manquée')+' · '+volume.love+'</strong><p>'+escapeHtml(r.won?n.together:n.apart).replaceAll('\n','<br>')+'</p>'+relationship(volume,reading)+(r.won?'':'<p>'+hint+' Il faut au moins 2 en confiance et 2 en attirance, sans rupture ni trahison. Aucun achat requis.</p>')+'</div>'
}
const bookNames={lot:'Lot n° 17',loge:'La septième loge',roses:'Les Roses de Lady Whitmore',ashford:'Le dernier rappel de Lady Ashford',adrian:'Le portrait de Lord Adrian'}
function adventureShelf(){
 const cards=Object.entries(bookNames).filter(([id])=>save.books?.[id]||save.collections?.[id]?.length).map(([id,title])=>{
  const p=save.books?.[id],ends=save.collections?.[id]||[]
  return btn(title+' · '+(ends.includes(p?.id)?'Terminé':'En cours')+' · '+ends.length+' fin(s)'+(save.conquests?.[id]?' ♥ '+escapeHtml(save.conquests[id]):''),"recall('"+id+"')",'memoryRow')
 })
 if(save.blackwood&&typeof nightJournal==='function')cards.push(btn('Les Nuits de Blackwood · '+(save.blackwood.secrets||[]).length+' secrets','nightJournal()','memoryRow'))
 return cards.join('')||'<p>Ouvrez une aventure pour commencer votre carnet.</p>'
}
function openShelf(){box('Mon carnet','Mes aventures',adventureShelf())}
function archiveRun(id,b){
 const list=(save.memories??={})[id]??=[]
 const p=save.books[id]
 list.unshift({title:b.scenes[p.id].title,items:p.items,notes:knownFacts(b,p),result:p.won==null?'':p.won?'Séduction réussie':'Séduction manquée',seconds:p.seconds||0})
 list.splice(3)
}
function knownFacts(b,p){
 return [...p.trail.map(t=>t.id),p.id].map(k=>b.scenes[k]?.fact).filter(Boolean)
}
const noteList=arr=>arr.map(x=>'<p>✦ '+escapeHtml(x)+'</p>').join('')||'<p>Rien pour l’instant.</p>'
function bookJournal(){showRecall(volume,reading)}
async function recall(id){
 try{
  const p=save.books[id],classic=p&&!p.edition&&['loge','lot'].includes(id)
  const b=window.testStories?.[id]||await (await fetch('stories/'+(classic?'classic/':'')+id+'.json')).json()
  showRecall(b,p||storyCore.start(b))
 }catch{box('Carnet','Lecture indisponible','<p>Vérifiez votre connexion.</p>')}
}
function showRecall(b,p){
 const ends=save.collections?.[b.id]||[],n=b.scenes[p.id],e=escapeHtml
 const route=p.trail.map(t=>({node:b.scenes[t.id],c:b.scenes[t.id].choices[t.i],ok:t.ok}))
 const clues=knownFacts(b,p)
 const prior=save.memories?.[b.id]||[]
 const last=route.at(-1)
 const prologue=b.origin&&p.origin==null&&!p.trail.length&&!p.roll
 const now=prologue?'Prologue · '+b.origin.title:p.roll?'Tirage à accepter · '+n.choices[p.roll.i].label:n.end?'Épilogue · '+n.title:(n.act?'Acte '+n.act+' · ':'')+n.title
 box('Carnet · '+Math.floor((p.seconds||0)/60)+' min '+(p.seconds||0)%60+' s',e(b.title),
 btn(prologue?'Lire le prologue':n.end?'Revoir la fin':'Reprendre la lecture',"openVolume('"+b.id+"')",'cta')+btn('Toutes mes aventures','openShelf()')+
 '<div class="memo">'+(b.origin?'<details><summary>Mon passé · '+b.origin.name+'</summary>'+originStory(b.origin)+(p.origin!=null?'<p>'+b.origin.options[p.origin][1]+'</p>':'')+'</details>':'')+'<h3>'+e(now)+'</h3>'+(b.goal?'<p>'+b.goal+'</p>':'')+
 (last?'<p>Dernière décision · '+e(last.c.label)+(last.ok?'':' · Échec')+'</p>':'')+
 (prologue?'':'<p>'+e(n.text.split('\n')[0].replaceAll('{name}',save.name))+'</p>')+
 (b.love?relationship(b,p)+(p.won==null?'':'<p>'+(p.won?'Séduction réussie':'Séduction manquée')+'</p>'):'')+
 '<h3>Ce que je sais</h3>'+noteList([...clues,...p.items])+
 '<details><summary>Mes décisions · '+route.length+'</summary>'+route.reverse().map(({node,c,ok})=>'<p><b>'+e(node.title)+'</b><br>'+e(c.label)+(c.skill!=null?(ok?' · Réussite':' · Échec'):'')+'<br>'+e((ok?c.beat||c.winText:c.miss)||'')+'</p>').join('')+'</details>'+
 '<h3>Fins découvertes</h3>'+noteList(Object.entries(b.scenes).filter(([k,v])=>v.end).map(([k,v])=>ends.includes(k)?v.title:'◇ À découvrir'))+
 (prior.length?'<h3>Dernières lectures · 3 maximum</h3>'+prior.map(m=>'<details><summary>'+e(m.title)+' · '+e(m.result)+'</summary>'+noteList([...m.notes,...m.items])+'</details>').join(''):'')+'</div>')
}
// Only count foreground reading. Pause after two minutes without interaction.
if(typeof window.addEventListener==='function'&&typeof setInterval==='function'){
 let active=Date.now()
 for(const type of ['pointerdown','keydown','scroll','visibilitychange'])document.addEventListener(type,()=>active=Date.now(),{passive:true})
 setInterval(()=>{
  if(!reading||document.hidden||dlg.open||Date.now()-active>120000||volume.scenes[reading.id].end||!main.querySelector('[data-reading]'))return
  reading.seconds=(reading.seconds||0)+1
 },1000)
}
function originStory(o){return o.body.split('\n').map(line=>'<p>'+escapeHtml(line)+'</p>').join('')}
function pickOrigin(i){
 if(reading.origin!=null||!volume.origin.options[i])return
 reading.origin=i
 ;(save.origins??={})[volume.id]=i
 saveBook()
}
