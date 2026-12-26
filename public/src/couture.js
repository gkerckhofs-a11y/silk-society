// Fabric colourways share the same cut and attachment coordinates as the original.
const cutOf=i=>i>=3?0:i
const metalOf=i=>i>=3?i-2:i
function silkVariant(ctx,look,lord,preview){
 if(look<3)return
 const top=lord?187:220
 const h=Math.min(lord?530:1200,ctx.canvas.height/2)-top
 if(h<=0)return
 const pixels=ctx.getImageData(0,top*2,836,h*2),data=pixels.data
 const tint=look===3?[.12,.96,.79]:[.42,.51,1.35]
 // Isolate burgundy fibres. Do not recolour highlights, goldwork, hands or scenery.
 for(let k=0;k<data.length;k+=4){
  const x=k/8%418,y=top+Math.floor(k/3344)/2
  const r=data[k],g=data[k+1],b=data[k+2]
  if(lord?Math.abs(x-210)>Math.min(69,23+(y-180)*.21):y<306&&Math.abs(x-217)<62)continue
  if(r<10||b<=g||b>=r||g>r*.57)continue
  const amount=Math.min(1,(b-g)/6,(r-b)/7)
  const span=r-g
  for(let m=0;m<3;m++)data[k+m]+=amount*(g+tint[m]*span-data[k+m])
 }
 ctx.putImageData(pixels,0,top*2)
}
function jewels(ctx,slot,id,lord,d){
 if(id<3)return
 // Gem inlays on the original brooch or necklace. Only tint the stones.
 const x=slot===2?221:211
 const y=slot===2?(id===3?359:250):60
 const w=slot===2&&id===3?13:61
 const start=Math.max(0,y-48),end=Math.min(ctx.canvas.height/2,y+48)
 if(end<=start)return
 const pixels=ctx.getImageData((x-w)*2,start*2,4*w,(end-start)*2),a=pixels.data
 for(let k=0;k<a.length;k+=4){
  const r=a[k],g=a[k+1],b=a[k+2]
  if(slot===2){
   if(id===3&&b>r*1.12&&b>g*1.15){a[k]=b*.83;a[k+1]=g*.75;a[k+2]=b*1.18}
   if(id===4&&r>g*2.7&&r>b*1.9&&r>35){a[k]=g;a[k+1]=r*.82;a[k+2]=r*.68}
  }
 }
 ctx.putImageData(pixels,(x-w)*2,start*2)
}
function headPiece(ctx,crown,h,id){
 const y=[0,0,10,23,-3,19][h],scale=[1,1,1.05,.9,1.18,1][h]
 ctx.save()
 ctx.translate(211,y);ctx.scale(scale,1);ctx.translate(-211,0)
 if(id>=3)ctx.filter=id===3?'grayscale(1) brightness(1.13)':'hue-rotate(302deg) saturate(1.25)'
 ornament(ctx,crown,false)
 ctx.restore()
}
function handPiece(ctx,other,id){
 if(id===1){ctx.drawImage(other,0,0);return}
 // Tint lace below the grip without changing the hand.
 ctx.drawImage(other,0,0)
 if(ctx.canvas.height<1800)return
 const lace=ctx.getImageData(80,1364,300,436),a=lace.data
 const edge=new Path2D('M108 682L187 745L183 762L187 775L181 788L181 808L167 824L158 846L142 852L135 864L122 868L108 885L86 891L66 898L43 886Z')
 ctx.save()
 ctx.resetTransform()
 for(let k=0;k<a.length;k+=4){
  const r=a[k],g=a[k+1],b=a[k+2]
  if(r<g+4||r>180||!ctx.isPointInPath(edge,40+(k/4%300)/2,682+Math.floor(k/1200)/2))continue
  const strength=Math.min(1,(180-r)/55,(r-g)/12)
  a[k]+=(g-r)*.42*strength
  a[k+1]+=(b-g)*.24*strength
  a[k+2]+=(r*1.14-b)*strength
 }
 ctx.restore()
 ctx.putImageData(lace,80,1364)
}
