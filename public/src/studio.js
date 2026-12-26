const studioState={dress:0,camera:0,past:[],saved:null,compare:false,paint:0,tab:0}
function openStudio(demo=false){
 const state=studioState,lord=isLord(initials.personal),styles=paletteFor(initials.personal)
 const labels=['Visage','Teint','Coiffure','Maquillage','Coloration','Yeux','Détails','Silhouette']
 if(lord)labels[3]='Finition'
 const order=[0,7,1,5,6,2,4,3]
 const root=document.createElement('div')
 root.className='portraitRoom'
 root.innerHTML=`
 <div class="pMirror">
  <canvas aria-label="Portrait de votre personnage" role="img"></canvas>
  <div class="pBrand">✦ &nbsp; SILK SOCIETY &nbsp; ✦</div>
  <div class="pViews">${['Portrait','Détail','En pied','Coupe'].map((l,i)=>`<button data-cam="${i}">${l}</button>`).join('')}</div>
 </div>
 <div class="pPanel">
  <div class="pTitle"><div><div class="eyebrow">${demo?'ESSAI LIBRE':'CRÉATION &nbsp; 03 / 05'}</div><h1>Votre portrait</h1></div>
  <button id="shuffle" title="Portrait aléatoire" aria-label="Portrait aléatoire"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="4"/><path stroke-linecap="round" stroke-width="3" d="M8 8h.1M16 8h.1M12 12h.1M8 16h.1M16 16h.1"/></svg></button></div>
  <label class="pName" for="first">${titleOf(initials.personal)}<input id="first" maxlength="24" autocomplete="off" aria-label="Prénom de votre personnage"></label>
  <div class="pTabs">${order.map(i=>`<button data-part="${i}">${labels[i]}</button>`).join('')}</div>
  <div class="pCaption" aria-live="polite"></div><div class="pOptions"></div>
  <div class="pDresses" hidden><small>Essayage libre · sans achat</small><div>${(lord?lordSuits:['Velours rubis','Soie ivoire','Nuit noire']).map((l,i)=>`<button data-robe="${i}">${l}</button>`).join('')}</div></div>
  <div class="pTools"><button id="undo">↶ Annuler</button><button id="pin">Mémoriser</button><button id="compareLook">Comparer</button></div>
  <button class="sub" onclick="${demo?'chooseTitle(true)':'chooseLove()'}">${demo?'Essayer Lady ou Lord':'‹ Préférences et titre'}</button>
  <div id="notice" role="status"></div>
  ${demo?'<a class="cta" id="demoShop">Essayer la boutique ›</a><a class="previewLink" href="./">Retour au jeu</a><small>Essai sans sauvegarde. Votre personnage reste intact.</small>':'<button class="cta" id="nextPortrait">Choisir mes talents ›</button><button class="sub" id="exitStudio">Se déconnecter</button>'}
 </div>`
 gate.replaceChildren(root)
 const find=s=>root.querySelector(s),all=s=>root.querySelectorAll(s)
 const field=find('#first')
 field.value=initials.name
 field.oninput=()=>initials.name=field.value
 if(!demo){
  find('#nextPortrait').onclick=nextStep
  find('#exitStudio').onclick=logout
 }
 const info=text=>{find('#notice').textContent=text}
 function change(values){
  if(values.some((v,i)=>v!==initials.personal[i])){
   state.past.push([...initials.personal]);if(state.past.length>30)state.past.shift()
   initials.personal=lord?[...values.slice(0,8),1]:values
  }
  state.compare=false;info('');refresh()
 }
 find('#undo').onclick=()=>{initials.personal=state.past.pop();state.compare=false;refresh();info('')}
 find('#compareLook').onclick=()=>{
  state.compare=!state.compare;refresh()
  info(state.compare?'Aperçu mémorisé. Vos choix restent inchangés.':'')
 }
 find('#shuffle').onclick=()=>change(styles.map(values=>Math.floor(Math.random()*values.length)))
 all('[data-cam]').forEach(b=>b.onclick=()=>{state.camera=+b.dataset.cam;paint()})
 all('[data-robe]').forEach(b=>b.onclick=()=>{
  state.dress=+b.dataset.robe
  if(state.camera<2)state.camera=3
  refresh()
 })
 all('[data-part]').forEach(b=>b.onclick=()=>{
  featureIndex=+b.dataset.part
  state.camera=featureIndex===7?3:[3,5,6].includes(featureIndex)?1:0
  state.compare=false;info('');refresh()
 })
 const mirror=find('.pMirror'),canvas=find('canvas')
 async function paint(){
  const stamp=++state.paint
  const p=[...(state.compare?state.saved:initials.personal)]
  all('[data-cam]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.cam===state.camera))
  canvas.setAttribute('aria-label',p.slice(0,8).map((v,i)=>styles[i][v]).join(', '))
  try{
   const src=await compose([state.dress,0,0,0],p,state.camera<2)
   if(stamp!==state.paint||!canvas.isConnected)return
   const ratio=mirror.clientWidth/mirror.clientHeight
   const height=[298,155,1480,815][state.camera],width=height*ratio
   canvas.height=Math.round(mirror.clientHeight*Math.min(2,devicePixelRatio))
   canvas.width=Math.round(canvas.height*ratio)
   const context=canvas.getContext('2d')
   const factor=canvas.height/height
   const y=[-15,47,-22,-12][state.camera]
   context.drawImage(src,(width/2-213)*factor,-y*factor,418*factor,src.height/2*factor)
   if(state.camera>=2){
    const edge=context.createLinearGradient((width/2-213)*factor,0,(width/2+205)*factor,0)
    for(const [x,c] of [[0,'transparent'],[.075,'black'],[.925,'black'],[1,'transparent']])edge.addColorStop(x,c)
    context.globalCompositeOperation='destination-in'
    context.fillStyle=edge
    context.fillRect(0,0,canvas.width,canvas.height)
   }
  }catch{info('Le portrait n’a pas pu être chargé. Rechargez la page.')}
 }
 function refresh(){
  if(demo)find('#demoShop').href='boutique.html#'+(state.compare?state.saved:initials.personal).join(',')
  const selected=initials.personal[featureIndex]
  const area=find('.pOptions'),f=featureIndex
  find('.pDresses').hidden=f!==7
  all('[data-robe]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.robe===state.dress))
  find('#undo').disabled=!state.past.length
  find('#compareLook').disabled=!state.saved
  find('#compareLook').textContent=state.compare?'Revenir':'Comparer'
  find('#pin').textContent=state.compare?'Adopter':'Mémoriser'
  find('#pin').onclick=state.compare?()=>change(state.saved.slice()):()=>{state.saved=initials.personal.slice();refresh();info('Portrait mémorisé pour cet essai.')}
  all('[data-part]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.part===f))
  find('.pCaption').textContent=(f===4?'Couleur des cheveux':labels[f])+'  ·  '+styles[f][selected]
  const palette={1:tones,3:lord?null:pigments,4:dyeSwatches,5:['#352521','#996127','#3d8163','#4f7c9f','#9694a4']}[f]
  const tiles=styles[f].map((s,i)=>{
   const b=document.createElement('button')
   b.setAttribute('aria-pressed',i===selected)
   b.setAttribute('aria-label',s)
   b.title=s
   b.onclick=()=>{const p=initials.personal.slice();p[f]=i;change(p)}
   if(palette){
    b.innerHTML='<i style="--pigment:'+palette[i]+'"></i>'
   }else{
    b.innerHTML='<canvas width="132" height="132"></canvas>'
   }
   if(styles[f].length<=4||f===0||f===7)b.append(s)
   return b
  })
  area.replaceChildren(...tiles)
  area.style.setProperty('--count',tiles.length)
  paint()
  if(!palette){
   const values=initials.personal.slice()
   ;(async()=>{
    const base=f===7?await compose([state.dress,0,0,0],values.map((v,i)=>i===7?0:v)):null
    for(const [i,tile] of tiles.entries()){
     await new Promise(requestAnimationFrame)
     if(!tile.isConnected)return
     values[f]=i
     let src
     if(base){
      const sample=surface(418,610)
      sample.drawImage(base,0,0,418,1254)
      tailor(sample,lord?2:state.dress,i)
      src=sample.canvas
     }else src=await compose([state.dress,0,0,0],values,true)
     const crop=f===7?[22,402,802]:f===2?[192,0,460]:f===6?[331,187,190]:[278,106,288]
     tile.firstChild.getContext('2d').drawImage(src,...crop,crop[2],0,0,132,132)
    }
   })().catch(()=>info('Aperçu incomplet. Rechargez la page.'))
  }
 }
 refresh()
 const observer=new ResizeObserver(()=>{if(!root.isConnected)observer.disconnect();else paint()})
 observer.observe(mirror)
}
