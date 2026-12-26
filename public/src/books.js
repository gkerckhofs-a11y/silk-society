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
  volume=book
  save.books??={}
  if(!save.books[id]||replay){save.books[id]=storyCore.start(book);if(replay)persist()}
  reading=save.books[id]
  renderBook()
 }catch{box('The Library','Lecture indisponible','<p>Vérifiez votre connexion et réessayez.</p>')}
}
function newEdition(){
 box('Édition longue',volume.title,'<p>Recommencer au premier chapitre remplacera la lecture en cours. Vos fins, vos achats et vos récompenses seront conservés.</p>',btn('Commencer la version longue','openVolume(volume.id,true)','cta')+btn('Continuer ma lecture','dlg.close()'))
}
function actBook(i){
 storyCore.choose(volume,reading,i,storyOutfit(),(k,d)=>odds(total(k),d),()=>1+Math.floor(Math.random()*100),vActive()?vState.slots:[])
 saveBook()
}
function vRetryBook(){
 if(!reading.roll||reading.roll.r<=reading.roll.p||!vMoon(reading))return
 reading.moonUsed=true
 reading.roll.r=1+Math.floor(Math.random()*100)
 saveBook()
}
function acceptBook(){storyCore.settleRoll(volume,reading);saveBook()}
function saveBook(){
 if(volume.scenes[reading.id].end){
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
 if(roll){
   const c=n.choices[roll.i],j=resultOf(roll.r,roll.p)
   html+='<div class="draw"><p>'+copy(c.label)+'</p>'+cardImg(j)+'<h2>'+arcana[j]+'</h2><p>'+traits[c.skill]+' · '+outcomes[j]+' · '+roll.r+' / '+roll.p+'</p>'+(roll.r>roll.p&&vMoon(reading)?btn('Relancer · '+rerollName,'vRetryBook()'):'')+btn('Accepter le tirage','acceptBook()','cta')+'</div>'
 }else{
   if(previous&&last.ok&&previous.give)html+='<div class="news">Souvenir · '+escapeHtml(previous.give)+'</div>'
   if(previous&&!last.ok&&previous.miss)html+='<p><i>'+copy(previous.miss)+'</i></p>'
   html+=copy(storyCore.prose(n,reading)).split('\n').map(s=>'<p>'+s+'</p>').join('')
   html+=n.end?'<div class="points">'+trophy+'</div>'+btn('Relire cette nouvelle','openVolume(volume.id,true)','cta'):n.choices.map((c,i)=>{
    if(!storyCore.visible(c,reading))return ''
    const info=[c.need,c.relic!=null&&jewelsV[c.relic][0],c.wear&&options[c.wear[0]][c.wear[1]],c.skill!=null&&traits[c.skill]+' · '+odds(total(c.skill),c.difficulty)+' %'].filter(Boolean).join(' · ')
    const ok=storyCore.allowed(c,reading,storyOutfit(),vActive()?vState.slots:[])
    return '<button class="risk" '+(ok?'':'disabled')+' onclick="actBook('+i+')"><span>'+copy(c.label)+'<small>'+(ok?'':'Verrouillé · ')+(escapeHtml(info)||'Choix libre')+'</small></span>›</button>'
   }).join('')
 }
 main.className='nightPage'
 main.innerHTML='<div class="tarTop">'+back+btn('Carnet · '+count+' / '+(volume.id===vStory?5:3),'bookJournal()','pill')+'</div><div class="spreadTar"><aside class="setting"><div class="nightImage" style="'+(volume.id===vStory?'background:url(' +vAsset('d',vState.gown)+') center 12% / cover':bg(volume.id==="adrian"?8:volume.id==="ashford"?7:1))+'"></div></aside><article class="story">'+html+'</article></div>'
 scrollTo(0,0)
}
function bookJournal(){
 const ends=save.collections?.[volume.id]||[]
 box('Souvenirs',volume.title,'<p>'+escapeHtml(reading.items.join(' · ')||'Aucun souvenir')+'</p><h3>Fins</h3>'+Object.entries(volume.scenes).filter(([,n])=>n.end).map(([id,n])=>'<p>'+(ends.includes(id)?escapeHtml(n.title):'◇ À découvrir')+'</p>').join('')+'<h3>Décisions</h3>'+reading.trail.map(t=>'<p>'+escapeHtml(volume.scenes[t.id].choices[t.i].label)+'</p>').join(''))
}
function ledger(){
 if(typeof pearlShop!=='undefined')return pearlShop.history()
 box('The Emporium','Mes perles','<p>Dotation de départ · '+startingPearls()+'</p><p>Blackwood · '+(save.blackwoodEndings?.length||0)+' × 150</p><p>Nouvelles · '+Object.values(save.collections||{}).reduce((n,a)=>n+a.length,0)+' × 120</p><p>Bal des orchidées · '+dance.stats(save).hearts+' × 60</p><p>Dépensé · '+(save.spent||0)+'</p><strong>Solde · '+pearls()+'</strong><p>Chaque fin différente rapporte une seule fois. Les perles de test n’ont aucune valeur monétaire.</p><h3>Mes acquisitions</h3>'+save.owned.map(x=>'<p>'+escapeHtml(x)+'</p>').join(''))
}
