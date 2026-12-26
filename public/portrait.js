const features=['Visage','Teint','Coiffure','Maquillage','Couleur','Yeux','Détails','Silhouette']
const styles=[['Victoria','Iris','Adèle','Diane','Alma','Inès'],['Porcelaine','Sable','Ambre','Ébène','Miel','Acajou'],['Boucles','Tresses','Ondulations','Chignon','Afro','Carré'],['Naturel','Rose','Carmin','Prune'],shades,['Origine','Noisette','Jade','Océan','Gris perle'],['Sans ajout','Éphélides','Grain de beauté','Constellation'],['Classique','Élancée','Athlétique','Sablier','Pulpeuse']]
const tones=['#f1c6a9','#d59972','#ab6441','#63362a','#c58055','#88472e'], pigments=['#bc836f','#ce7188','#ae1d38','#682646']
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
return '<div class="rails">'+tabsFit.map((t,g)=>btn(t,'group='+g+';compare=false;fit()',group===g?'focus':'')).join('')+'</div><div class="variants">'+options[group].map((t,i)=>'<button class="option" aria-pressed="'+(o[group]===i)+'" onclick="choose(group,'+i+')">'+swatch(group,i)+t+'<span>'+(o[group]===i?'✓ ':'')+(charge(group,i)?money(charge(group,i)):(i||!group?'Acquis':'Retirer'))+'</span><span>'+bonusLabel(group,i)+'</span></button>').join('')+'</div>'+changes(o)+'<div class="edits">'+(changed?(compare?'<small>Tenue portée</small>':btn('Voir ma tenue portée','compare=!compare;fit()',''))+btn('Réinitialiser','compare=false;trial=[...worn];fit()',''):'<small>Tenue portée</small>')+'</div>'+(compare?btn('Revenir à l’essayage','compare=false;fit()','cta'):changed?btn(bill()?'Acquérir · '+money(bill()):'Porter cette tenue','confirmLook()','cta'):btn('Explorer la boutique','go(4)','cta'))+'<p class="hint">'+(bill()&&!compare?'Essayage libre · Aucun débit réel':'Tenue portée')+'</p>'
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
 [1.32,1.56,1.76,12,16,19],[1.14,1.23,1.29,6,9,10],[1,1,1,0,0,0],[.59,.55,.61,2,2,4],[1.06,1.10,1.13,4,7,6],[.81,.77,.78,0,0,2]
]
const areas=[
 'M95 335L144 343L134 410L86 396Z M310 345L339 343L350 399L313 418Z',
 '',
 'M105 383L146 381L150 567L113 594L85 552Z M307 383L347 399L372 569L328 594L313 540Z M156 295L309 310L296 439L316 612L305 730L300 890L171 890L176 719L159 634L173 448Z'
]
function signatureDetails(ctx,[face,,hair,,,eye,skin]){
 ctx.save()
 // Iris centres follow the eye line of each illustrated face.
 const pair=face>=3?[[[194,116.3],[232,111.7]],[[194.5,116.2],[232.5,112.6]],[[195.5,115.5],[234.5,112.2]]][face-3]:face===2?[[196.5,120.4],[234.7,117.3]]:face===1?[[196,118],[232,115.5]]:[[194,120.3],[233.5,116.6]]
 if(eye)for(const [x,y] of pair){
  ctx.save();ctx.translate(x,y);ctx.rotate(-.08)
  ctx.beginPath();ctx.ellipse(0,0,3.35,face===1?1.87:2.13,0,0,Math.PI*2);ctx.clip()
  const color=['','#d88d3f','#43a680','#508ac7','#b2b6cc'][eye]
  const iris=ctx.createRadialGradient(0,-.3,.85,0,-.3,3.5)
  iris.addColorStop(0,'#090611');iris.addColorStop(.24,'#1b1116');iris.addColorStop(.55,color);iris.addColorStop(1,'#211622')
  ctx.globalAlpha=.56;ctx.fillStyle=iris;ctx.fillRect(-4,-3,8,6)
  ctx.globalAlpha=.87;ctx.fillStyle='#fffbef';ctx.beginPath();ctx.arc(-.85,-.65,.53,0,Math.PI*2);ctx.fill()
  ctx.restore()
 }
 ctx.globalCompositeOperation='multiply'
 ctx.fillStyle='#57261f'
 function spot(x,y,r,alpha){ctx.globalAlpha=alpha;ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill()}
 if(skin===1||skin===3){
  for(let i=0;i<75;i++){
   const x=184+(i*37%61),y=130+5*Math.sin(i*37)+3*Math.cos(i*13)+(x<202?3:0)
   spot(x,y,.23+.38*((i*17)%19)/19,.18+.27*(i%7)/7)
  }
 }
 if(skin===2||skin===3){spot(236,146,1.35,.24);spot(236,146,.92,.78)}
 ctx.restore()
}
function complexion(ctx,d,tone,hair){
 if(tone===2)return
 const height=Math.min(900,ctx.canvas.height/2),mask=surface(418,height),s=shifts[tone]
 mask.filter='blur(3px)'
 const face='M172 125Q171 82 210 71Q238 68 252 103L270 121L267 153L252 167L250 193Q250 224 278 234L193 244L163 233Q201 220 192 179L169 157Z'
 const chest=d===2?'M108 280Q108 231 156 233L209 213L293 240Q339 234 339 285L251 311Z':'M155 233L214 214L297 241L308 297L176 295Z'
 let hands='M93 577L129 574L147 665L132 687L81 670L71 610Z M329 579L364 576L379 661L325 684Z'
 mask.fill(new Path2D([face,chest,hands,areas[d]].join(' ')),'nonzero')
 let shot=ctx.getImageData(0,0,836,height*2),px=shot.data,a=mask.getImageData(0,0,836,height*2).data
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
 mouths.push('M198 154Q211 141 234 150Q217 161 198 154','M198 151Q214 135 235 149Q216 164 198 151','M201 155Q215 136 233 153Q215 162 201 155')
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
// Horizontal ease in logical pixels at shoulder, bust, waist, hip and skirt.
// Deform the finished layers together so jewellery, gloves and lace stay registered.
const fittings=[
 null,[-13,-14,-10,-15,-9],[16,10,3,-4,-1],[0,5,-4,20,10],[9,20,23,24,13]
]
function tailor(ctx,d,shape){
 const fit=fittings[shape]
 if(!fit)return
 const [shoulder,bust,waist,hip,skirt]=fit
 const empire=d!==2
 const stops=[[192,0],[244,shoulder],[305,bust],[empire?355:408,waist],
  [empire?495:529,hip*(empire?.82:1)],[660,skirt],[820,skirt*.65],[1030,0]]
 const w=ctx.canvas.width,h=Math.min(ctx.canvas.height,2060)
 const source=ctx.getImageData(0,0,w,h),dest=ctx.createImageData(w,h)
 const src=source.data,out=dest.data
 let seg=1
 for(let row=0;row<h;row++){
  const y=row/2
  while(stops[seg][0]<y)seg++
  const [a,u]=stops[seg-1],[b,v]=stops[seg]
  const t=Math.max(0,(y-a)/(b-a)),ease=u+(v-u)*t*t*(3-2*t)
  // Narrow empire seam, fitted lace bodice and wider bell sleeves.
  const radius=(d===2?78:84)+Math.max(0,Math.min(1,(y-410)/150))*(d===2?22:14)
  const center=219,outer=d===1?173:159
  for(let col=0;col<w;col++){
   const dx=col/2-center,x=Math.abs(dx)
   const fall=Math.min(1,Math.max(0,(x-outer)/(dx<0?center-outer:418-center-outer-1)))
   const shift=ease*Math.sign(dx)*Math.min(1,x/(radius+ease))*(1-fall)
   const pos=Math.max(0,Math.min(w-1,col-2*shift))
   const left=Math.floor(pos),fraction=pos-left,i=(row*w+left)*4,j=(row*w+col)*4
   for(let c=0;c<4;c++)out[j+c]=fraction?src[i+c]*(1-fraction)+src[i+c+4]*fraction:src[i+c]
  }
 }
 ctx.putImageData(dest,0,0)
}
async function compose(o,p,preview=false){
 if(isLord(p))return lordLook(o,p,preview)
 const [f,t,h,m]=p,[look,coif,neck,hand]=o,d=cutOf(look)
 const [dress,face,hair,jewel,other,crown]=await Promise.all(['dress'+d,(f>=3?'face':'model')+f,h?'model'+(h+2):null,neck?'look-'+d+2+metalOf(neck):null,hand?'look-'+d+3+metalOf(hand):null,coif?'look-'+d+1+metalOf(coif):null].map(v=>v?loadPiece(v):null))
 let ctx=surface(418,preview?310:1254)
 ctx.drawImage(dress,0,0)
 if(jewel)ctx.drawImage(jewel,0,0)
 if(metalOf(hand)===1)handPiece(ctx,other,hand)
 silkVariant(ctx,look,false,preview)
 if(neck>2)jewels(ctx,2,neck,false,d)
 const head=h===4&&p.length>5?'M80 0H346V168L300 199H128L80 168Z':h>=3?'M104 0H319L318 162L283 201L134 202L106 145Z':h===2?'M125 10H279L305 142L299 199L260 196L253 222L245 203L178 203L176 229L157 222L140 167Z':'M125 14H277L283 133L275 185L255 194L217 199L180 191L144 185L134 149Z'
 masked(ctx,hair||face,head,4)
 if(h&&f)masked(ctx,face,h===5?'M185 109L241 107L246 126L239 168L225 182L195 177L186 136Z':'M185 103Q210 70 240 103L246 126L239 168L225 182L195 177L186 136Z',2.4)
 complexion(ctx,d,t,h)
 dye(ctx,h,p[4])
 cosmetics(ctx,f,m)
 if(p.length>5)signatureDetails(ctx,p)
 if(crown)headPiece(ctx,crown,h,coif)
 if(metalOf(hand)===2){
  ctx.save()
  ctx.translate(0,[0,-2,0,-5,-5,-5][f])
  if(hand===4)ctx.filter='sepia(1) saturate(3) brightness(1.9)'
  ornament(ctx,other,true);ctx.restore()
 }
 tailor(ctx,d,p[7])
 return ctx.canvas
}
async function renderLook(canvas,o,p){
 try{
 const result=await compose(o,p)
 canvas.width=result.width;canvas.height=result.height;canvas.getContext('2d').drawImage(result,0,0)
 }catch(e){canvas.replaceWith('Aperçu indisponible. Réessayez.');console.error(e);return false}
 return true
}
let version=0
async function avatar(){
 let id=++version
 if(typeof vActive==='function'&&vActive()){
  const icon=$('.avatar')
  if(icon){icon.style.objectPosition='top';icon.style.objectFit='cover';icon.src='victoria-art/d'+vState.gown+'.webp'}
  return
 }
 const src=await compose([...worn],personal,true)
 const thumb=surface(90,90)
 thumb.drawImage(src,201,4,450,450,0,0,90,90)
 if(id===version&&$('.avatar'))$('.avatar').src=thumb.canvas.toDataURL()
}

const lordSuits=['Frac grenat','Brocade ivoire','Habit de minuit']
const lordPalette=[['Julian','Augustin','Gabriel','Ren'],tones.map((_,i)=>styles[1][i]),['Ondulations','Relevé','Boucles','Raie de côté'],['Naturel','Rosé','Hâlé'],shades,styles[5],styles[6],['Classique','Élancée','Athlétique','Ajustée','Corpulente']]
const paletteFor=p=>isLord(p)?lordPalette:styles
async function lordLook([d,pin,neck,chain],p,preview){
 const [f,t,h,m,color,eye,detail,shape]=p
 const [coat,face,hair]=await Promise.all(['suit'+cutOf(d),'lord-face'+f,'lord-face'+h].map(loadPiece))
 const ctx=surface(418,preview?310:1254)
 ctx.drawImage(coat,0,0)
 silkVariant(ctx,d,true,preview)
 const layer=surface(418,205)
 layer.drawImage(face,72,31,276,276)
 if(h!==f){
  const cut=surface(418,205)
  cut.filter='blur(4px)';cut.fill(new Path2D('M140 26H280V112L252 108L245 83Q211 60 174 85L166 107H140Z'))
  cut.filter='none';cut.globalCompositeOperation='source-in';cut.drawImage(hair,72,31,276,276)
  layer.drawImage(cut.canvas,0,0,418,205)
 }
 const pixels=layer.getImageData(0,0,836,410),a=pixels.data
 const dyeColor=dyeSwatches[color].slice(1).match(/../g).map(s=>parseInt(s,16))
 for(let i=0;i<a.length;i+=4){
  const x=i/4%836/2,y=Math.floor(i/3344)/2
  if(x<140||x>280||y<28||y>190)continue
  const hairZone=(y<69||y<100&&Math.abs(x-210)>38)&&Math.hypot((x-210)/63,(y-94)/65)<1
  if(hairZone&&color){
   for(let j=0;j<3;j++)a[i+j]=a[i+j]*.81+dyeColor[j]*.35
  }else if(!hairZone&&t!==2&&a[i]>a[i+2]+13){
   for(let j=0;j<3;j++)a[i+j]=a[i+j]*shifts[t][j]+shifts[t][j+3]
  }
 }
 layer.putImageData(pixels,0,0)
 const mask=surface(418,205)
 mask.filter='blur(4px)';mask.fill(new Path2D('M145 110Q138 40 210 31Q279 34 275 111L261 142L246 167L226 185H194L173 165L158 140L145 110Z'))
 mask.filter='none';mask.globalCompositeOperation='source-in';mask.drawImage(layer.canvas,0,0,418,205)
 ctx.drawImage(mask.canvas,0,0,418,205)
 if(m){blush(ctx,182,124,16,8,m===1?'#b74952':'#743a1b',.28);blush(ctx,238,124,16,8,m===1?'#b74952':'#743a1b',.28)}
 ctx.save();ctx.translate(-4,[ -10,-11,-15,-10][f]);ctx.translate(214,118);ctx.rotate(.08);ctx.translate(-214,-118)
 signatureDetails(ctx,[0,0,0,0,0,eye,detail]);ctx.restore()
 function gem(x,y,r,c){
  ctx.save();ctx.translate(x,y)
  ctx.shadowColor='#210d0e';ctx.shadowBlur=6
  const g=ctx.createRadialGradient(-r*.3,-r*.4,0,0,0,r)
  g.addColorStop(0,'#fff6d4');g.addColorStop(.4,c);g.addColorStop(1,'#21152b')
  ctx.fillStyle=g;ctx.strokeStyle='#d5a663';ctx.lineWidth=1.5
  ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.stroke();ctx.restore()
 }
 if(pin){
  if(pin>=3)for(let k=0;k<8;k++)gem(294+9*Math.sin(k*Math.PI/4),271+9*Math.cos(k*Math.PI/4),3,'#f8eaca')
  gem(294,271,pin===1?6:9,['','#ebd69b','#39856a','#b456e2','#4477d7'][pin])
 }
 if(neck){
  if(neck>=3)for(let k=-1;k<=1;k+=2)gem(211+11*k,219,4,'#ffecb3')
  gem(211,219,8,['','#3764b1','#ba2240','#9158bc','#2ca269'][neck])
 }
 if(chain){
  ctx.save();ctx.strokeStyle=chain%2?'#dac9bf':'#ecbe70';ctx.lineWidth=2;ctx.setLineDash([2,1])
  ctx.beginPath();ctx.moveTo(222,350);ctx.quadraticCurveTo(249,433,288,373);ctx.stroke()
  if(chain>=3){ctx.beginPath();ctx.moveTo(222,350);ctx.quadraticCurveTo(263,465,288,373);ctx.stroke();gem(263,399,11,chain===3?'#3b5978':'#7b2454')}
  ctx.restore()
  gem(288,373,5,'#c99752')
 }
 tailor(ctx,2,shape)
 return ctx.canvas
}
