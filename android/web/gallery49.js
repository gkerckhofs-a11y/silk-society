// IDs 0–23 are permanent. Subsequent blocks of 64 share art and differ by iris shade.
const Gallery49=(()=>{
 const t=lang48,base=id=>id<24?id:24+(id-24)%64,shade=id=>id<24?0:Math.floor((id-24)/64);
 // Iris centres in the 1254 px source sheets, left to right, row by row.
 const centres=[
 [140,115,199,116,451,111,509,109,773,114,827,112,1073,106,1132,105,145,419,203,420,461,421,517,421,771,415,831,415,1069,420,1132,419,143,734,202,731,456,736,519,734,765,740,824,739,1085,725,1149,722,153,1036,209,1037,458,1049,519,1047,765,1037,828,1037,1087,1041,1148,1039],
 [134,123,199,123,444,118,506,117,754,119,818,117,1071,116,1136,115,129,424,195,423,442,425,508,424,753,432,818,429,1069,425,1135,424,130,735,197,733,441,741,507,737,757,741,820,741,1067,740,1132,735,141,1049,207,1050,445,1054,507,1051,753,1051,824,1050,1074,1059,1138,1059],
 [132,121,186,119,445,115,505,115,758,114,816,112,1073,111,1130,111,139,412,197,411,445,415,502,413,763,417,820,415,1071,416,1130,413,144,742,202,740,445,734,500,728,768,738,826,737,1078,738,1137,736,139,1030,198,1026,450,1039,511,1038,768,1045,824,1044,1078,1044,1138,1041],
 [131,113,192,113,438,106,504,105,756,112,818,110,1076,107,1140,106,132,416,196,416,443,419,506,418,754,420,818,420,1075,418,1138,417,130,742,194,740,444,728,508,729,757,740,821,739,1071,743,1134,739,136,1044,201,1044,450,1047,514,1046,756,1048,818,1046,1073,1044,1138,1042]
 ];
 const eyes=['','#864e2b','#bf8739','#699657','#5199c8','#a7b3bd'];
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
 const eyeLabels=()=>[t('Original','Original'),t('Brun','Brown'),t('Ambre','Amber'),t('Vert','Green'),t('Bleu','Blue'),t('Gris','Grey')];
 function paint(id){
  const n=base(id)-24, sheet=n>>4, x=n%4, y=(n>>2)%4, tone=eyes[shade(id)];
  const iris=j=>{
   const k=n%16*4+j;
   return '<i style="left:'+(centres[sheet][k]/3.135-x*100)+'%;top:'+(centres[sheet][k+1]/3.135-y*100)+'%;--iris:'+tone+'"></i>'
  };
  return '<span role="img" aria-label="Portrait '+(n+25)+'" class="paint49" style="background-image:url(portraits49/'+sheet+'.webp);background-position:'+x*100/3+'% '+y*100/3+'%">'+(tone?iris(0)+iris(2):'')+'</span>'
 }
 const order=[24,40,58,74,25,41,12,23,26,42,60,76];
 for(let i=0;i<16;i++)for(const first of [56,72,24,40,0])if(!order.includes(first+i))order.push(first+i);
 for(let i=16;i<24;i++)if(!order.includes(i))order.push(i);
 function list(d){
  return order.filter(id=>[0,1,2,3].every(i=>!d.filters49?.[i]||tags[id][i]===d.filters49[i]))
 }
 function gallery(d){
  const f=d.filters49||[], rows=labels(), names=[null,t('Coiffure','Hairstyle'),t('Cheveux','Hair colour'),t('Carnation','Skin tone')];
  const ids=list(d), pages=Math.ceil(ids.length/12), page=Math.min(d.page49||0,Math.max(0,pages-1)), selected=base(d.face);
  const control=i=>'<label>'+names[i]+'<select data-filter49="'+i+'"><option value="">'+t('Tout','All')+'</option>'+Object.entries(rows[i]).map(([k,v])=>'<option value="'+k+'" '+(f[i]===k?'selected':'')+'>'+v+'</option>').join('')+'</select></label>';
  const preview=selected<0?'':('<div class="preview49" aria-live="polite">'+art('face'+d.face)+'<b>Portrait '+(selected+1)+'</b>'+
   (selected<24?'<small>'+t('Collection originale · teinte fixe','Original collection · fixed shade')+'</small>':
   '<div>'+t('Couleur des yeux','Eye colour')+'</div><div class="eyes49">'+eyeLabels().map((label,i)=>btn('iris49:'+i,label,'',false,'aria-pressed="'+(shade(d.face)===i)+'" style="--eye:'+(eyes[i]||'transparent')+'"')).join('')+'</div>')+'</div>');
  return '<section class="atelier49" translate="no"><div class="gender29">'+Object.entries({all:t('Tous','All'),...rows[0]}).map(([v,label])=>btn('type49:'+v,label,'',false,'aria-pressed="'+((f[0]||'all')===v)+'"')).join('')+'</div>'+
  '<div class="filters49">'+[1,2,3].map(control).join('')+'</div><div class="split"><small>'+ids.length+' portrait'+(ids.length===1?'':'s')+'</small>'+btn('reset49',t('Réinitialiser','Reset'),'link')+'</div>'+
  (ids.length?'<div class="faces">'+ids.slice(page*12,page*12+12).map(i=>btn('face:'+i,art('face'+i),selected===i?'chosen':'',false,'aria-pressed="'+(selected===i)+'" aria-label="Portrait '+(i+1)+' · '+Array.from(tags[i],(k,n)=>rows[n][k]).join(', ')+'"')).join('')+'</div>':'<p>'+t('Aucun portrait. Retirez un filtre pour élargir le choix.','No portraits. Remove a filter to see more.')+'</p>')+
  (pages>1?'<div class="split pager49">'+btn('page49:-1',t('Précédent','Previous'),'link',!page)+'<span>'+(page+1)+' / '+pages+'</span>'+btn('page49:1',t('Suivant','Next'),'link',page+1===pages)+'</div>':'')+preview+'</section>'
 }
 document.addEventListener('change',e=>{
  const i=e.target.dataset?.filter49;
  if(i&&data.page==='faces'&&!data.p)act('filter49:'+i+':'+e.target.value)
 });
 return {base,shade,paint,gallery,list,portraitCut:id=>tags[base(id)]?.[0]||'f'}
})();
