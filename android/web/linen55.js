// Q08 is an optional, purely visual inspection. Radio buttons neither validate
// an answer nor consume a turn. Descriptions expose the same clue without sight.
function linen55(r){
 if(r.scene!=='Q08')return '';
 const t=lang48;
 const positions=[
  [t('Plan seul','Map only'),t('La rigole passe entre le lavoir et la vanne. Le plan s’arrête aux marches.','The channel runs between the washhouse and the sluice gate. The map ends at the steps.')],
  [t('Fleur sur la vanne','Flower over gate'),t('La feuille tombe à côté du lavoir. Les dernières fleurs flottent en pleine mer.','The leaf misses the washhouse. The last flowers are out at sea.')],
  [t('Feuille sur le lavoir','Leaf over washhouse'),t('La tige épouse la rigole. Douze fleurs prolongent le tracé au-delà des marches.','The stem follows the channel. Twelve flowers continue beyond the steps.')]
 ];
 const flowers=[[147,52],[171,44],[194,50],[213,64],[233,68],[257,67],[281,73],[300,86],[309,105],[295,122],[268,129],[244,138]];
 const petals=[0,72,144,216,288].map(a=>'<ellipse cy="-4" rx="3" ry="5" transform="rotate('+a+')" />').join('');
 const garland=flowers.map(([x,y],i)=>'<g transform="translate('+x+' '+y+') scale('+(i===0?1.27:1)+')" stroke="#85603c" stroke-width=".75" fill="'+(i===11?'#2872ac':'#fffdf1')+'">'+petals+'<circle r="2.4" fill="#e69f41"/></g>').join('');
 const hills=[0,1,2,3,4,5].map(i=>'<path transform="translate(0 '+(-i*7)+')" d="M0 71 Q48 86 82 54 T203 34 T360 5"/>').join('');
 const waves=[0,1,2].map(i=>'<path transform="translate(0 '+(i*10)+')" d="M0 172 q10 -4 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0"/>').join('');
 return '<details class="linen55" translate="no"><summary>'+t('Superposer la broderie au plan','Lay the embroidery over the map')+'</summary>'+
 '<fieldset><legend>'+t('Essayez les deux positions avant de faire votre choix.','Try both positions before making your choice.')+'</legend>'+
 positions.map(([label],i)=>'<input type="radio" name="linen55" id="linen55-'+i+'"'+(i?'':' checked')+'><label for="linen55-'+i+'">'+label+'</label>').join('')+
 '<svg viewBox="0 0 360 204" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">'+
 '<rect width="360" height="204" fill="#eedcb4"/><g fill="none" stroke="#996936" opacity=".28">'+hills+'</g>'+
 '<path d="M0 157 Q66 170 128 155 T247 154 T360 152 V204 H0Z" fill="#769f9d" stroke="#4e736c"/><g fill="none" stroke="#e0e6c6" opacity=".57">'+waves+'</g>'+
 '<path d="M50 120 C75 116 79 82 112 86 L132 70" fill="none" stroke="#5d989b" stroke-width="6"/>'+
 '<rect x="39" y="112" width="22" height="16" rx="5" fill="#5d989b" stroke="#695639" stroke-width="2"/>'+
 '<path d="M105 78 L119 94 M102 81 L116 97 M120 72 l11 11 m-7 -15 l11 11 m-7 -15 l11 11" stroke="#775636" stroke-width="3"/>'+
 '<g fill="#4a321f" font-family="Georgia,serif" font-size="16"><text x="12" y="101">'+t('Lavoir','Washhouse')+'</text><text x="99" y="116">'+t('Vanne','Gate')+'</text></g>'+
 '<g class="needle55"><path d="M40 118 Q50 103 66 123 Q50 139 40 118Z" fill="none" stroke="#42604e" stroke-width="2.5"/>'+
 '<path d="M50 120 C75 116 79 82 112 86 L147 52 C190 22 195 71 244 68 S339 107 291 123 L244 138" stroke="#2e513d" stroke-width="2.7" fill="none" stroke-dasharray="4 2"/>'+garland+'</g>'+
 '<rect x="5" y="5" width="350" height="194" fill="none" stroke="#63451d" opacity=".55"/></svg>'+
 '<div aria-live="polite">'+positions.map(([,info])=>'<span>'+info+'</span>').join('')+'</div></fieldset></details>'
}
