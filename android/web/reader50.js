// Display-only enlargement. Keep the original visible until a full frame is ready.
const reader50=(()=>{
 let last;
 function enlarge(img,scale){
  const w=img.naturalWidth,h=img.naturalHeight,W=w*scale,H=h*scale;
  const canvas=document.createElement('canvas');
  canvas.width=W;canvas.height=H;
  const ctx=canvas.getContext('2d',{alpha:false});
  ctx.drawImage(img,0,0);
  const src=ctx.getImageData(0,0,w,h).data, out=ctx.createImageData(W,H);
  // Enhance mid-contrast luminance only, avoiding compression noise and bright halos.
  const tone=new Float32Array(w*h), sharpened=new Float32Array(w*h*3);
  for(let i=0;i<tone.length;i++)tone[i]=.2126*src[4*i]+.7152*src[4*i+1]+.0722*src[4*i+2];
  for(let i=0;i<tone.length;i++){
   let boost=0;
   if(i>=w&&i<w*(h-1)&&i%w&&i%w!==w-1){
    const high=tone[i]-(tone[i-1]+tone[i+1]+tone[i-w]+tone[i+w])*.25;
    boost=Math.sign(high)*Math.min(8,Math.max(0,Math.abs(high)-2)*.38)
   }
   for(let c=0;c<3;c++)sharpened[3*i+c]=src[4*i+c]+boost
  }
  // Separable Catmull-Rom interpolation at pixel centres with replicated edges.
  function pass(input,output,n,lines,stride,from,to,rgba){
   for(let j=0;j<n*scale;j++){
    const u=(j+.5)/scale-.5,k=Math.floor(u),t=u-k;
    const a=-.5*t*(1-t)*(1-t),b=1+t*t*(1.5*t-2.5),d=-.5*t*t*(1-t),c=1-a-b-d;
    const at=i=>Math.max(0,Math.min(n-1,i))*stride;
    const l=at(k-1),m=at(k),r=at(k+1),s=at(k+2);
    for(let i=0;i<lines;i++){
     const x=i*from,y=i*to+j*(rgba?4*W:3);
     for(let q=0;q<3;q++)output[y+q]=a*input[x+l+q]+b*input[x+m+q]+c*input[x+r+q]+d*input[x+s+q];
     if(rgba)output[y+3]=255
    }
   }
  }
  const tmp=new Float32Array(W*h*3);
  pass(sharpened,tmp,w,h,3,w*3,W*3,false);
  pass(tmp,out.data,h,W,3*W,3,4,true);
  ctx.putImageData(out,0,0);
  canvas.className='cover enhanced50';canvas.setAttribute('aria-hidden','true');
  return canvas
 }
 return async img=>{
  if(!img)return;
  try{
   await img.decode();
   if(!img.isConnected)return;
   const w=img.naturalWidth,h=img.naturalHeight;
   img.parentElement.style.setProperty('--ratio50',String(w/h));
   if(!w||!h||Math.max(w,h)>800)return;
   const src=img.currentSrc,scale=Math.min(3,Math.floor(1536/Math.max(w,h)));
   if(scale<2)return;
   if(last?.src!==src){
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    if(!img.isConnected||img.currentSrc!==src)return;
    last={src,canvas:enlarge(img,scale)}
   }
   img.after(last.canvas);
   img.classList.add('original50')
  }catch{ /* Native rendering remains available for restricted sources. */ }
 }
})();
