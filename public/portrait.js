const features=['Visage','Teint','Coiffure','Maquillage','Couleur']
const styles=[['Victoria','Iris','Adèle'],['Porcelaine','Sable','Ambre','Ébène'],['Boucles','Tresses','Ondulations','Chignon','Afro','Carré'],['Naturel','Rose','Carmin','Prune'],shades]
const tones=['#f1c6a9','#d59972','#ab6441','#63362a'], pigments=['#bc836f','#ce7188','#ae1d38','#682646']
let personal=save.personal||[0,2,0,0],draft=personal.slice(),portrait=false,section=0,original=false
if(personal.length===4){personal.push(nativeDye[personal[2]]);draft=personal.slice()}
function switchView(b){portrait=b;zoom=b;compare=original=false;fit()}
function pickFeature(j){section=j;zoom=true;original=false;fit()}
function applyFeature(i){draft[section]=i;original=false;zoom=true;fit()}
function commitPortrait(){if(window.silkCloud)return;personal=draft.slice();save.personal=personal;persist();original=false;avatar();fit()}
function faceButtons(){
 const current=original?personal:draft,modified=personal.some((v,i)=>draft[i]!==v)
 const color=section===1?tones:section===3?pigments:section===4?dyeSwatches:null
 return '<div class="rails">'+[0,1,2,4,3].map(i=>btn(features[i],'pickFeature('+i+')',section===i?'focus':'')).join('')+'</div><div class="variants beauty '+(section===4?'dyes':section===2?'cuts':color?'colors':'')+'">'+styles[section].map((t,i)=>{
 let pic=color?'<div class="tone" style="--tone:'+color[i]+'"></div>':'<div class="swatch model" style="background-image:url(model'+(i&&section===2?i+2:i)+'.webp)"></div>'
 return '<button aria-pressed="'+(current[section]===i)+'" class="option" onclick="applyFeature('+i+')">'+pic+t+'</button>'}).join('')+'</div><div class="edits">'+(modified?btn(original?'Retour aux modifications':'Voir avant','original=!original;fit()','')+btn('Annuler les changements','draft=personal.slice();original=false;fit()',''):'<small>Mon portrait</small>')+'</div>'+(modified?btn('Enregistrer mon portrait','commitPortrait()','cta'):btn('Essayer des tenues','switchView(false)','cta'))+'<p class="hint">'+(modified?'Les modifications du portrait sont gratuites.':'Portrait conservé sur cet appareil')+'</p>'
}
function dressingPanel(o,changed){
return '<div class="rails">'+tabsFit.map((t,g)=>btn(t,'group='+g+';compare=false;fit()',group===g?'focus':'')).join('')+'</div><div class="variants">'+options[group].map((t,i)=>'<button class="option" aria-pressed="'+(o[group]===i)+'" onclick="choose(group,'+i+')">'+swatch(group,i)+t+'<span>'+(o[group]===i?'✓ ':'')+(charge(group,i)?money(charge(group,i)):(i||!group?'Acquis':'Retirer'))+'</span><span>'+bonusLabel(group,i)+'</span></button>').join('')+'</div>'+changes(o)+'<div class="edits">'+(changed?(compare?'<small>Tenue portée</small>':btn('Voir ma tenue portée','compare=!compare;fit()',''))+btn('Réinitialiser','compare=false;trial=[...worn];fit()',''):'<small>Tenue portée</small>')+'</div>'+(compare?btn('Revenir à l’essayage','compare=false;fit()','cta'):changed?btn(bill()?'Simuler l’achat · '+money(bill()):'Porter cette tenue','confirmLook()','cta'):btn('Explorer la boutique','go(4)','cta'))+'<p class="hint">'+(bill()&&!compare?'Essayage libre · Aucun débit réel':'Tenue portée')+'</p>'
}
const models=new Map()
function loadPiece(file){
 if(!models.has(file)) models.set(file,new Promise((ok,fail)=>{let pic=new Image;pic.onload=()=>ok(pic);pic.onerror=fail;pic.src=file+'.webp'}))
 return models.get(file)
}
function surface(w,h,scale=2){
 let el=document.createElement('canvas');el.width=w*scale;el.height=h*scale
 const ctx=el.getContext('2d',{willReadFrequently:true});ctx.scale(scale,scale);return ctx
}
function masked(ctx,src,path,blur=2){
 let mask=surface(418,320)
 mask.filter='blur('+blur*2+'px)';mask.fill(new Path2D(path));mask.filter='none'
 mask.globalCompositeOperation='source-in';mask.drawImage(src,80,0,266,266)
 ctx.drawImage(mask.canvas,0,0,418,320)
}
function blush(ctx,x,y,w,h,color,amount){
 ctx.save();ctx.translate(x,y);ctx.scale(w,h)
 let gr=ctx.createRadialGradient(0,0,0,0,0,1)
 gr.addColorStop(0,color);gr.addColorStop(1,color+'00')
 ctx.globalAlpha=amount;ctx.fillStyle=gr;ctx.fillRect(-1,-1,2,2);ctx.restore()
}
const shifts=[
 [1.32,1.56,1.76,12,16,19],[1.14,1.23,1.29,6,9,10],[1,1,1,0,0,0],[.59,.55,.61,2,2,4]
]
const areas=[
 'M95 335L144 343L134 410L86 396Z M310 345L339 343L350 399L313 418Z',
 '',
 'M105 383L146 381L150 567L113 594L85 552Z M307 383L347 399L372 569L328 594L313 540Z M156 295L309 310L296 439L316 612L305 730L300 890L171 890L176 719L159 634L173 448Z'
]
function complexion(ctx,d,tone,hair){
 if(tone===2)return
 const mask=surface(418,900),s=shifts[tone]
 mask.filter='blur(3px)'
 const face='M172 125Q171 82 210 71Q238 68 252 103L270 121L267 153L252 167L250 193Q250 224 278 234L193 244L163 233Q201 220 192 179L169 157Z'
 const chest=d===2?'M108 280Q108 231 156 233L209 213L293 240Q339 234 339 285L251 311Z':'M155 233L214 214L297 241L308 297L176 295Z'
 let hands='M93 577L129 574L147 665L132 687L81 670L71 610Z M329 579L364 576L379 661L325 684Z'
 mask.fill(new Path2D([face,chest,hands,areas[d]].join(' ')),'nonzero')
 let shot=ctx.getImageData(0,0,836,1800),px=shot.data,a=mask.getImageData(0,0,836,1800).data
 const clamp=v=>Math.min(1,Math.max(0,v))
 for(let i=0;i<px.length;i+=4){
  if(!a[i+3])continue
  let r=px[i],g=px[i+1],b=px[i+2],x=(i/4%836)/2,y=Math.floor(i/3344)/2
  let strength=a[i+3]/255*clamp((r-35)/49)*clamp((g-16)/23)*clamp((g-b+7)/16)*clamp((r-g)/25)
  if(y<190&&hair) strength*=1-clamp(Math.max(186-x,x-244,89-y)/12)*clamp((.55-g/r)*5)
  strength*=1-.76*clamp((g/r-.68)*5)*clamp((y-190)/24)
  if(d===2&&y>650)strength*=clamp((880-y)/180)
  if(!strength)continue
  for(let k=0;k<3;k++){
   let c=px[i+k],value=c*s[k]+s[k+3]
   if(value>218)value=218+37*(1-Math.exp((218-value)/37))
   px[i+k]+=strength*(value-c)
  }
 }
 ctx.putImageData(shot,0,0)
}
function cosmetics(ctx,f,m){
 if(!m)return
 let mouths=['M199 156Q207 146 215 147Q221 145 232 152Q219 165 199 156','M202 156Q209 146 216 147Q221 145 232 154Q218 164 202 156','M201 156Q214 148 219 151Q226 153 236 154Q219 169 201 156']
 ctx.save()
 ctx.globalCompositeOperation='multiply'
 blush(ctx,192,134,14,9,pigments[m],.32)
 blush(ctx,237,131,14,10,pigments[m],.32)
 blush(ctx,194,115,13,6,pigments[m],.43)
 blush(ctx,233,112,13,6,pigments[m],.43)
 ctx.filter='blur(1.7px)';ctx.fillStyle=pigments[m];ctx.globalAlpha=.72
 ctx.fill(new Path2D(mouths[f]))
 ctx.globalCompositeOperation=m===1?'screen':'source-over'
 ctx.globalAlpha=m===1?.30:.23;ctx.fillStyle=['','#f384a5','#ea1132','#731348'][m]
 ctx.fill(new Path2D(mouths[f]));ctx.restore()
}
function ornament(ctx,img,mask){
 const layer=surface(418,180)
 layer.drawImage(img,0,0,418,1254)
 const p=layer.getImageData(0,0,836,360),a=p.data
 for(let k=0;k<a.length;k+=4){
  const x=k/4%836/2,y=Math.floor(k/3344)/2
  if(mask){
   let eye=Math.min(Math.hypot((x-195)/15,(y-120)/5),Math.hypot((x-233)/14,(y-118)/5))
   a[k+3]*=Math.min(1,Math.max(0,(118-a[k])/52))*Math.min(1,Math.max(0,(eye-.72)*4))
  }else a[k+3]*=Math.min(1,Math.max(0,(a[k]-64)/60))
 }
 layer.putImageData(p,0,0);ctx.drawImage(layer.canvas,0,0,418,180)
}
async function compose(o,p){
 const [f,t,h,m]=p,[d,coif,neck,hand]=o
 const [dress,face,hair,jewel,other,crown]=await Promise.all(['dress'+d,'model'+f,h?'model'+(h+2):null,neck?'look-'+d+2+neck:null,hand?'look-'+d+3+hand:null,coif?'look-'+d+1+coif:null].map(v=>v?loadPiece(v):null))
 let ctx=surface(418,1254)
 ctx.drawImage(dress,0,0)
 if(jewel)ctx.drawImage(jewel,0,0)
 if(hand===1)ctx.drawImage(other,0,0)
 const head=h>=3?'M104 0H319L318 162L283 201L134 202L106 145Z':h===2?'M125 10H279L305 142L299 199L260 196L253 222L245 203L178 203L176 229L157 222L140 167Z':'M125 14H277L283 133L275 185L255 194L217 199L180 191L144 185L134 149Z'
 masked(ctx,hair||face,head,4)
 if(h&&f)masked(ctx,face,h===5?'M185 109L241 107L246 126L239 168L225 182L195 177L186 136Z':'M185 103Q210 70 240 103L246 126L239 168L225 182L195 177L186 136Z',2.4)
 complexion(ctx,d,t,h)
 dye(ctx,h,p[4])
 cosmetics(ctx,f,m)
 if(crown){ctx.save();ctx.translate(0,[0,0,10,26,0,20][h]);ornament(ctx,crown,false);ctx.restore()}
 if(hand===2)ornament(ctx,other,true)
 return ctx.canvas
}
async function renderLook(canvas,o,p){
 try{
 const result=await compose(o,p)
 canvas.width=result.width;canvas.height=result.height;canvas.getContext('2d').drawImage(result,0,0)
 }catch(e){canvas.parentElement.innerHTML='<img alt="Tenue" src="dress'+o[0]+'.webp">';console.error(e)}
}
let version=0
async function avatar(){
 let id=++version
 const src=await compose([0,0,0,0],personal)
 const thumb=surface(90,90)
 thumb.drawImage(src,243,30,372,372,0,0,90,90)
 if(id===version)$('.avatar').src=thumb.canvas.toDataURL()
}
