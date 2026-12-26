const shades=['Noir','Châtain','Cuivre','Blond','Argent','Acajou']
const dyeSwatches=['#241d26','#69402b','#b45526','#e1b061','#c8c4cc','#74283d']
const nativeDye=[0,2,3,3,3,3]
// Hair silhouettes follow the hairline, excluding the face and earrings.
const cuts=[
'M146 137 Q133 99 154 71 Q159 24 204 23 Q267 17 279 97 L282 140 L264 156 L254 127 L240 90 Q218 55 182 93 L174 140Z',
'M152 128 Q139 80 165 61 Q174 21 219 23 Q273 25 278 119 L258 133 C246 52 182 50 175 144Z',
'M151 140 Q136 73 177 58 Q215 8 268 68 Q284 80 291 130 Q305 169 270 186 L251 188 L253 173 L271 176 L269 150 L258 153 L251 132 L255 122 L242 94 Q209 71 206 70 Q168 74 176 126 L165 146Z M161 133 Q159 180 170 188 T172 225 L178 224 Q158 176 169 134Z M250 174 L264 193 L255 202 L264 221 L258 226 L250 204Z',
'M168 125 C156 26 272 24 268 120 L257 126 C241 52 185 54 175 130Z M263 162 Q285 188 251 192 L251 174 L266 177Z',
'M123 114 Q109 72 159 34 Q200 -8 255 16 Q315 38 310 105 Q306 156 271 176 L251 187 L254 171 L267 174 L269 149 L267 125 L256 128 C246 55 185 52 175 134 L168 134 L172 154 L173 182 Q132 161 123 114Z',
'M145 120 Q171 39 218 44 Q269 42 284 127 Q299 166 271 177 L251 182 L252 171 L267 173 L269 141 L265 121 L257 131 L245 101 L184 106 L176 139 L184 174 L192 181 L191 186 Q132 191 145 120Z'
]
function dye(ctx,h,t){
 if(t===nativeDye[h])return
 const stencil=surface(418,240)
 stencil.filter='blur(4px)';stencil.fill(new Path2D(cuts[h]))
 const a=stencil.getImageData(0,0,836,480).data
 const frame=ctx.getImageData(0,0,836,480),pix=frame.data
 const rgb=[[38,30,39],[102,61,40],[181,76,30],[231,179,105],[203,196,202],[133,37,59]][t]
 for(let i=0;i<a.length;i+=4){
  if(!a[i+3])continue
  let lum=(pix[i]*.35+pix[i+1]*.5+pix[i+2]*.15)/255
  let light=Math.pow(lum,[.51,.72,1,1,1,1][h])*[1.38,1.3,1.23,1.28,1.14,1.22][h]
  let w=a[i+3]/255
  if(h===4||h===5)w*=Math.min(1,Math.max(0,(pix[i+1]-pix[i+2]+4)/14))
  for(let k=0;k<3;k++){
   let c=rgb[k]*light+Math.max(0,light-.74)**2*332+lum*11
   pix[i+k]+=(c-pix[i+k])*w
  }
 }
 ctx.putImageData(frame,0,0)
}
