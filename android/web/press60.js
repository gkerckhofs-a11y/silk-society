// The print is reversed, the theatre is not. Inspecting either side never changes the run.
function press60(r){
 if(r.scene!=='610')return '';
 const t=lang48;
 const views=[
  [t('Voir le cuivre','Copper plate'),t('Sur le cuivre, le valet de pique pointe vers la gauche.','On the copper plate the jack of spades points left.')],
  [t('Tirer une épreuve','Make a print'),t('Sur le papier, le valet de pique pointe vers la droite.','On the paper the jack of spades points right.')]
 ];
 const names=t(['Lune','Lyre','Lion'],['Moon','Lyre','Lion']);
 const crests=[
  '<path d="M7-15C-1-12-5 3 12 8A16 16 0 1 1 7-15Z" fill="#ffdfa1"/>',
  '<path d="M-13-15C-5-7-21 7 0 12C21 7 5-7 13-15M-11-9H11M-8 15H8" stroke-width="3"/><path d="M-6-9V9M0-9V11M6-9V9"/><circle cx="-13" cy="-15" r="2"/><circle cx="13" cy="-15" r="2"/>',
  '<path fill="#f3c874" d="M0-17L6-14 15-15 14-7 18 2 14 2 13 10 8 8 4 14 0 18-4 14-8 8-13 10-14 2-18 2-14-7-15-15-6-14Z"/><path stroke="#482031" stroke-width="2" d="M-10-8L-7-4-7 2-3 8 0 9 3 8 7 2 7-4 10-8M-6-4L-2-2M6-4L2-2M-2 2H2L0 4Z"/>'
 ];
 const box=(label,i)=>'<g transform="translate('+(64+116*i)+' 4)">'+
  '<path d="M-49 90V48A49 44 0 0 1 49 48V90Z" fill="#281226" stroke="url(#trim60)" stroke-width="4"/>'+
  '<path d="M-45 87V48Q-43 9 0 9C-8 37-30 47-36 49L-27 87Z M45 87V48Q43 9 0 9C8 37 30 47 36 49L27 87Z" fill="url(#drape60)"/>'+
  '<path d="M-46 46L-34 51M46 46L34 51M-42 43Q-16 32-7 15M42 43Q16 32 7 15" fill="none" stroke="#f4b770" stroke-width="1.5"/>'+
  '<g transform="translate(0 42)" stroke="#ffda91" stroke-linecap="round" fill="none" stroke-width="1.4">'+crests[i]+'</g>'+
  '<path d="M-54 66Q0 71 54 66L49 91Q0 98-49 91Z" fill="#451939" stroke="url(#trim60)" stroke-width="2.5"/>'+
  '<text x="0" y="87" fill="#fff0c8" font-family="Georgia,serif" text-anchor="middle" font-size="18">'+label+'</text></g>';
 // A single, hand-drawn matrix keeps the two views optically consistent.
 const spade='<path d="M0-12C-2-7-10-5-10 1A5.2 5.2 0 0 0-1 5Q-1 9-5 12H5Q1 9 1 5A5.2 5.2 0 0 0 10 1C10-5 2-7 0-12Z"/>';
 const face='<g class="matrix60" transform="translate(180 189)">'+
 '<rect class="plate60" x="-60" y="-80" width="120" height="160" rx="8" stroke="#edba76" stroke-width="2"/>'+
 '<g stroke="currentColor" fill="none"><rect x="-55" y="-75" width="110" height="150" rx="4"/><path d="M-52-43V70H27M-27-70H52V43" stroke-width=".8"/>'+
 '<path d="M-53-33L-39-45-28-58M53 33L39 45 28 58M-51 49L-32 68M51-49L32-68"/></g>'+
 '<g transform="translate(-36 47)"><path d="M-5-13L0-4 5-13" stroke="currentColor" fill="none" stroke-width="2"/>'+
 '<path class="ruby60" d="M-9 4L-5 0H5L9 4 0 15Z" stroke="currentColor" stroke-width="1"/>'+
 '<path class="hatch60" d="M-8 4H8M1 0L-2 6 1 7-1 13" fill="none" stroke-width="1.25"/></g>'+
 '<g fill="currentColor"><g transform="translate(-41 -59)">'+spade+'</g><g transform="translate(41 59) rotate(180)">'+spade+'</g>'+
 '<path d="M-9-33Q14-54 33-34L34-26Q48-18 37-11Q48-3 37 2L22 7 14-2 18-30Z"/>'+
 '<path d="M-18-36Q-12-59 13-54L32-43Q48-50 47-29Q32-42 29-34L-8-30Z"/>'+
 '<path d="M2-51C-13-51-25-47-26-65Q4-72 7-54L-16-61Z"/>'+
 '<path d="M-16 54Q-20 21 3 12L9 4 22 3Q40 9 43 32L29 52 21 66H-21Z"/>'+
 '<path d="M-15 1L11 7 23-3 29 3 10 21-4 13Z"/></g>'+
 '<g stroke="currentColor" stroke-linejoin="round" fill="none" stroke-width="1.8">'+
 '<path d="M-8-31L-8-22-15-14-9-13-10-9-7-8-9-5-5 1 7-3 8 6M2-27L-7-26M-6-22L0-21M-8-9L-3-9M16-21Q25-27 23-18L17-13 15-9"/>'+
 '<path d="M13-32L13-15 17-11 17-3" stroke-width="3"/><path d="M-12-32Q10-40 30-34" stroke-width="3"/>'+
 '<path class="hand60" d="M-9 24L-19 18-44 18Q-51 19-45 23L-31 25-35 27Q-36 31-32 32Q-35 36-29 37Q-30 43-21 42L-10 39-2 42 2 27Z"/>'+
 '<path d="M-31 25L-23 27-16 26M-32 32L-25 33M-29 37L-23 38M-7 20L-12 44-4 47 3 23Z" stroke-width="1.3"/></g>'+
 '<path d="M-5 26L26 30 31 16 43 23Q44 46 23 48L-9 44Z" fill="currentColor"/>'+
 '<path class="hatch60" fill="none" stroke-width="1.5" d="M-2 28L-5 44M6 30L3 44M14 30L11 46M21 31L18 46M29 30L25 46M-1 4L9 15 23 1M-15 48L-4 63 8 49 18 62M-12-37Q10-45 34-38M-7-42Q10-49 28-43"/></g>';
 const lights=Array.from({length:6},(_,i)=>'<circle cx="0" cy="'+(i*22-55)+'" r="2.5" fill="#edc485"/>').join('');
 const ornament='<path d="M0-60V60 M-10-6 0-18 10-6 0 6Z" fill="none" stroke="#b2885f"/>'+lights;
 return '<details class="linen55 press60" open translate="no"><summary>'+t('La presse d’Arthur','Arthur’s printing press')+'</summary><fieldset>'+
  '<legend>'+t('Comparez la plaque et son empreinte. Les loges restent à leur place.','Compare the plate with its print. The boxes stay in place.')+'</legend>'+
  views.map(([label],i)=>'<input type="radio" name="print60" id="print60-'+i+'"'+(i===0?' checked':'')+'><label for="print60-'+i+'">'+label+'</label>').join('')+
  '<svg viewBox="0 0 360 282" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><defs>'+
  '<linearGradient id="trim60"><stop stop-color="#80532f"/><stop offset=".25" stop-color="#c88a4c"/><stop offset=".45" stop-color="#ffe7a4"/><stop offset=".74" stop-color="#c4894d"/><stop offset="1" stop-color="#7e5636"/></linearGradient>'+
  '<linearGradient id="drape60"><stop stop-color="#721334"/><stop offset=".25" stop-color="#aa3943"/><stop offset=".58" stop-color="#671233"/><stop offset=".88" stop-color="#b63446"/><stop offset="1" stop-color="#630a23"/></linearGradient>'+
  '<linearGradient id="copper60" x2="1" y2=".75"><stop stop-color="#975033"/><stop offset=".28" stop-color="#f6bd8b"/><stop offset=".65" stop-color="#d4875a"/><stop offset="1" stop-color="#f7ad72"/></linearGradient>'+
  '<radialGradient id="stage60"><stop stop-color="#512443"/><stop offset="1" stop-color="#160f1f"/></radialGradient></defs>'+
  '<rect width="360" height="282" fill="url(#stage60)"/><g class="boxes60">'+names.map(box).join('')+'</g>'+
  '<g transform="translate(64 193)">'+ornament+'</g><g transform="translate(296 193)">'+ornament+'</g>'+face+'</svg>'+
  '<div aria-live="polite">'+views.map(([,text])=>'<span>'+text+'</span>').join('')+'</div>'+
  '<span class="where60">'+t('Loges de gauche à droite · Lune, Lyre, Lion.','Boxes from left to right · Moon, Lyre, Lion.')+'</span></fieldset></details>'
}
