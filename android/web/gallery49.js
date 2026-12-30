// Keep historical shade IDs as aliases of the original paintings.
const Gallery49=(()=>{
 const t=lang48,base=id=>id<24||id>=408?id:24+(id-24)%64;
 const number=id=>base(id)+1-(id>=408?320:0);
 // Gender, hair texture / cut, hair colour, complexion. Curated for each painting.
 const tags=[
 'fcr1 mlk2 fck4 mcg2 msk4 fuk1 mcb1 fug1 fub3 msk2 fcb1 mcd2',
 'fck3 mlk2 fud1 mcg4 flk3 mcr1 fcd2 mcd1 fuk2 mck4 fcg3 mcd2',
 'fak4 fcr1 fuk1 flk3 fub1 ftk4 fcd2 fab4 ftk3 fcd1 fuk1 fcg2 flk3 fcb1 fak4 fcd2',
 'mak4 mcr1 mlk2 mlk3 mub1 mtk4 mcd2 mab4 mtk3 mcd1 msk1 mcg2 mlk3 mcb1 mak4 mcr2',
 'fug2 fak4 fcr1 ftk3 ftk4 flb1 fck4 fcd2 fuk1 fag4 fuk2 fcr1 flk3 flk3 fug1 fcr3',
 'mug2 mxn4 mcr1 mtk3 mtk4 mlb1 mxn4 mcd2 msk1 mxn4 msk2 mcr1 mlk3 mck3 mxn1 mcr3'
 ].join(' ').split(' ');
 const labels=()=>[
 {f:t('Féminin','Feminine'),m:t('Masculin','Masculine')},
 {s:t('Courts','Short'),l:t('Longs','Long'),c:t('Boucles','Curls'),a:t('Crépus','Coils'),t:t('Tresses et locks','Braids and locs'),u:t('Attachés','Tied back'),x:t('Crâne rasé','Shaved')},
 {k:t('Noirs','Black'),d:t('Bruns et châtains','Brown'),b:t('Blonds','Blonde'),r:t('Roux','Red'),g:t('Gris et blancs','Silver and white'),n:t('Sans cheveux','Bald')},
 {1:t('Claire','Fair'),2:t('Dorée','Golden'),3:t('Mate','Tan'),4:t('Foncée','Deep')}];
 const order=[24,40,58,74,25,41,12,23,26,42,60,76];
 const additions=[];
 for(let tone=1;tone<=4;tone++)for(const gender of 'fm')for(const cut of 'slcatu')for(const colour of 'kdbrg')
  additions.push(gender+cut+colour+tone);
 for(let tone=1;tone<=4;tone++)additions.push('mxn'+tone);
 additions.forEach((tag,i)=>tags[408+i]=tag);
 function paint(id){
  const current=base(id), fresh=current>=408, bald=current>=648;
  const n=current-(fresh?408:24), cols=fresh&&!bald?5:4, rows=bald?1:fresh?6:4;
  const sheet=Math.floor(n/(fresh?30:16)), x=n%cols, y=Math.floor(n/cols)%rows;
  return '<span role="img" aria-label="Portrait '+number(current)+'" class="paint49" style="background-image:url(portraits'+(fresh?50:49)+'/'+sheet+'.webp);background-size:'+cols*100+'% '+rows*100+'%;background-position:'+x*100/(cols-1)+'% '+(rows===1?0:y*100/(rows-1))+'%"></span>'
 }
 for(let i=0;i<30;i++){
  for(let j=0;j<8;j++)order.push(408+30*j+(i+j*7)%30);
  for(let j=3*i;j<Math.min(88,3*i+3);j++)if(!order.includes(j))order.push(j);
  if(i<4)order.push(648+i)
 }
 function normalize(f,changed){
  if(f[0]==='f'){
   if(f[1]==='x')f[1]='';
   if(f[2]==='n')f[2]=''
  }
  if(changed===1&&f[1]&&f[2]&&(f[1]==='x')!==(f[2]==='n'))f[2]='';
  if(changed===2&&f[1]&&f[2]&&(f[1]==='x')!==(f[2]==='n'))f[1]='';
  return f
 }
 function list(d){
  return order.filter(id=>[0,1,2,3].every(i=>!d.filters49?.[i]||tags[id][i]===d.filters49[i]))
 }
 function gallery(d){
  const f=normalize(d.filters49||[]), rows=labels(), names=[null,t('Coiffure','Hairstyle'),t('Cheveux','Hair colour'),t('Carnation','Skin tone')];
  const ids=list(d), pages=Math.ceil(ids.length/12), page=Math.min(d.page49||0,Math.max(0,pages-1)), selected=base(d.face);
  const control=i=>'<label>'+names[i]+'<select data-filter49="'+i+'"><option value="">'+t('Tout','All')+'</option>'+Object.entries(rows[i]).filter(([k])=>f[0]!=='f'||!['x','n'].includes(k)).map(([k,v])=>'<option value="'+k+'" '+(f[i]===k?'selected':'')+'>'+v+'</option>').join('')+'</select></label>';
  const preview=!tags[selected]?'':'<div class="preview49" aria-live="polite">'+art('face'+d.face)+'<b>Portrait '+number(selected)+'</b><small>'+Array.from(tags[selected],(k,n)=>rows[n][k]).join(' · ')+'</small></div>';
  return '<section class="atelier49" translate="no"><div class="gender29">'+Object.entries({all:t('Tous','All'),...rows[0]}).map(([v,label])=>btn('type49:'+v,label,'',false,'aria-pressed="'+((f[0]||'all')===v)+'"')).join('')+'</div>'+
  '<div class="filters49">'+[1,2,3].map(control).join('')+'</div><div class="split"><small>'+ids.length+' portrait'+(ids.length===1?'':'s')+'</small>'+btn('reset49',t('Réinitialiser','Reset'),'link')+'</div>'+
  (ids.length?'<div class="faces">'+ids.slice(page*12,page*12+12).map(i=>btn('face:'+i,art('face'+i),selected===i?'chosen':'',false,'aria-pressed="'+(selected===i)+'" aria-label="Portrait '+number(i)+' · '+Array.from(tags[i],(k,n)=>rows[n][k]).join(', ')+'"')).join('')+'</div>':'<p>'+t('Aucun portrait. Retirez un filtre pour élargir le choix.','No portraits. Remove a filter to see more.')+'</p>')+
  (pages>1?'<div class="split pager49">'+btn('page49:-1',t('Précédent','Previous'),'link',!page)+'<span>'+(page+1)+' / '+pages+'</span>'+btn('page49:1',t('Suivant','Next'),'link',page+1===pages)+'</div>':'')+preview+'</section>'
 }
 document.addEventListener('change',e=>{
  const i=e.target.dataset?.filter49;
  if(i&&data.page==='faces'&&!data.p)act('filter49:'+i+':'+e.target.value)
 });
 return {base,normalize,paint,gallery,list,portraitCut:id=>tags[base(id)]?.[0]||'f'}
})();
