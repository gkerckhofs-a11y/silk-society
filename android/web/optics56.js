// The sky plate is a clue. Trying either face never changes the run or rolls a card.
function optics56(r){
 if(r.scene!=='Z07')return '';
 const t=lang48;
 const positions=[
  [t('Éteindre','Lamp off'),t('La jetée est à l’ouest. Sur la plaque, une orange marque son emplacement.','The pier is in the west. An orange marks its position on the plate.')],
  [t('Gravure vers vous','Etching towards you'),t('L’étoile seule et l’orange apparaissent à l’est. La jetée est à l’opposé.','The lone star and the orange are in the east, opposite the pier.')],
  [t('Gravure vers la lampe','Etching towards lamp'),t('L’orange rejoint la jetée, sous l’étoile isolée. Cinq étoiles au milieu, trois à l’est.','The orange lines up with the pier beneath the lone star. Five stars in the middle, three to the east.')]
 ];
 const star=(x,y,n=1)=>'<g transform="translate('+x+' '+y+') scale('+n+')"><circle r="14" fill="url(#glow56)"/><path d="M0 -9 1.6 -2 6 -4 3 0 7 3 1.5 2 0 9 -1.5 2 -7 3 -3 0 -6 -4 -1.6 -2Z" fill="#fff5bf"/></g>';
 const sky=star(73,75,1.55)+star(157,61,.96)+star(182,46)+star(202,61,.96)+star(190,85,.93)+star(171,85,.93)+star(270,79)+star(292,53,1.1)+star(308,81);
 const dome=x=>'<g transform="translate('+x+' 0)"><path d="M-39 177A39 39 0 0 1 39 177Z" fill="url(#sea56)" stroke="#d7b678" stroke-width="2"/><path d="M-35 161h70 M-28 151h56 M0 138v39 M0 138Q-23 142 -22 177 M0 138Q23 142 22 177 M-40 178h80" fill="none" stroke="#b09a6d" stroke-width="1.3"/><circle cy="135" r="3" fill="#f3cf96"/></g>';
 const marks=Array.from({length:35},(_,i)=>'<path d="M'+(10+i*10)+' 8v'+(i%5===2?8:4)+'"/>').join('');
 const coasts=t(['Ouest','Centre','Est'],['West','Centre','East']);
 return '<details class="linen55 optics56" translate="no" open><summary>'+t('Le projecteur de Zahra','Zahra’s projector')+'</summary>'+
 '<fieldset><legend>'+t('Retournez la plaque. La petite orange doit tomber sur la jetée. Vous pouvez faire plusieurs essais.','Turn the plate over. The little orange should land on the pier. Try as often as you like.')+'</legend>'+
 positions.map(([label],i)=>'<input type="radio" name="lens56" id="lens56-'+i+'"'+(i===1?' checked':'')+'><label for="lens56-'+i+'">'+label+'</label>').join('')+
 '<svg viewBox="0 0 360 218" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">'+
 '<defs><linearGradient id="ocean56" x2="0" y2="1"><stop stop-color="#06102a"/><stop offset=".50" stop-color="#184159"/><stop offset=".63" stop-color="#115064"/><stop offset="1" stop-color="#01162c"/></linearGradient>'+
 '<linearGradient id="sea56" x2="0" y2="1"><stop stop-color="#298c8f"/><stop offset="1" stop-color="#0a2737"/></linearGradient>'+
 '<radialGradient id="glow56"><stop stop-color="#fff5a6" stop-opacity=".85"/><stop offset="1" stop-color="#ffdf81" stop-opacity="0"/></radialGradient></defs>'+
 '<rect width="360" height="218" fill="url(#ocean56)"/>'+
 '<g fill="none" stroke="#8ac4c3" opacity=".28"><path d="M-5 80 Q180 -34 365 80 M-5 98 Q180 10 365 98 M-5 113 Q180 63 365 113 M180 0V212 M30 0L135 212 M330 0L225 212 M50 0L0 212 M310 0L360 212"/></g>'+
 '<path d="M0 115 Q20 110 40 115 T80 115 T120 115 T160 115 T200 115 T240 115 T280 115 T320 115 T360 115" stroke="#7ee0d1" stroke-width="2" fill="none"/>'+
 '<path d="M0 109H54 M15 109v12 M36 109v13 M53 109v12" fill="none" stroke="#e1bb7d" stroke-width="3"/>'+
 '<g fill="none" stroke="#e8c07e" opacity=".8">'+marks+'<rect x="5" y="5" width="350" height="208" rx="6"/></g>'+
 '<g class="image56">'+sky+'<circle cx="47" cy="101" r="6.5" fill="#ff9c32" stroke="#ffdfa1"/><path d="M47 95Q51 86 58 92Q54 97 47 95" fill="#a4d683"/>'+
 '<path d="M73 94v35 M180 96v33 M290 94v35" fill="none" stroke="#efd6a4" stroke-dasharray="2 4"/></g>'+
 [73,180,290].map((x,i)=>dome(x)+'<text x="'+x+'" y="201" text-anchor="middle" fill="#ffe9bd" font-size="17" font-family="Georgia,serif">'+coasts[i]+'</text>').join('')+
 '</svg><div aria-live="polite">'+positions.map(([,info])=>'<span>'+info+'</span>').join('')+'</div></fieldset></details>'
}
