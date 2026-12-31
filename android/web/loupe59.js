// The three views are private to the reader. Nothing here rolls tarot, changes flags or spends pearls.
function loupe59(r){
 if(r.scene!=='910')return '';
 const t=lang48;
 const views=[
  [t('À gauche','Left'),t('Le fil d’or noué autour du cou brille au-dessus d’une aile lisse.','A gold thread tied around the neck glints above a smooth wing.')],
  [t('Au centre','Middle'),t('Dans le pli de l’aile gauche, le verre garde un creux en forme de croissant.','A crescent-shaped dent lies in the fold of the left wing.')],
  [t('À droite','Right'),t('Du bout des plumes à la naissance de l’aile, la surface est parfaitement lisse.','The surface is smooth all the way from the feather tips to the base of the wing.')]
 ];
 const wing='<path d="M75 132C80 94 109 116 171 62C165 78 165 83 155 94Q165 90 170 86Q159 104 144 114Q154 111 162 106C143 141 88 151 75 132Z" fill="url(#wing59)" stroke="#ffedc5" stroke-width="1.25"/>'+
 '<g fill="none" stroke="#fff4e0" stroke-linecap="round"><path d="M80 130Q89 114 109 113T155 94M90 135C103 119 120 135 144 114M93 116Q141 102 161 78" stroke-width="1.15"/>'+
 '<path d="M89 122Q77 130 90 132M84 135Q112 148 142 122" opacity=".8"/></g>'+
 '<g class="dent59" transform="translate(101 122) rotate(24)"><path d="M2-6C-8-4-7 6 3 6C-2 2-2-2 2-6Z" fill="#163751" stroke="#d4ffff" stroke-width=".75"/><path d="M-5-3Q-9 2-3 6" fill="none" stroke="#89c9e6" stroke-width=".7"/></g>';
 const glints=[[53,38],[166,62],[116,152],[250,31],[268,158]].map(([x,y])=>'<path transform="translate('+x+' '+y+')" d="M0-8 1.3-1 6 0 1.3 1 0 8-1 1-6 0-1-1Z" fill="#fffce1"/>').join('');
 return '<details class="linen55 loupe59" translate="no" open><summary>'+t('La loupe d’Eleanor','Eleanor’s magnifying glass')+'</summary>'+
 '<fieldset><legend>'+t('Examinez chaque cygne avant de répondre.','Inspect each swan before making your choice.')+'</legend>'+
 views.map(([label],i)=>'<input type="radio" name="swan59" id="swan59-'+i+'"'+(i===0?' checked':'')+'><label for="swan59-'+i+'">'+label+'</label>').join('')+
 '<svg viewBox="0 0 360 184" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">'+
 '<defs><linearGradient id="glass59" x1="0" x2="1" y2="1"><stop stop-color="#f8ffff"/><stop offset=".25" stop-color="#70aeb7"/><stop offset=".47" stop-color="#27385b"/><stop offset=".68" stop-color="#57afb9"/><stop offset=".85" stop-color="#204362"/><stop offset="1" stop-color="#a1e4e6"/></linearGradient>'+
 '<linearGradient id="wing59" x1=".2" y1=".1" x2=".8" y2=".92"><stop stop-color="#f0faef"/><stop offset=".38" stop-color="#46759a"/><stop offset=".52" stop-color="#2a4b67"/><stop offset=".72" stop-color="#479496"/><stop offset="1" stop-color="#253452"/></linearGradient>'+
 '<radialGradient id="night59"><stop stop-color="#383355"/><stop offset="1" stop-color="#120f22"/></radialGradient>'+
 '<linearGradient id="metal59" x2="1" y2="1"><stop stop-color="#8d5139"/><stop offset=".36" stop-color="#ffe4a0"/><stop offset=".58" stop-color="#b67739"/><stop offset="1" stop-color="#faeac6"/></linearGradient>'+
 '<clipPath id="scope59"><circle cx="262" cy="86" r="61"/></clipPath></defs>'+
 '<rect width="360" height="184" rx="8" fill="url(#night59)"/><rect x="5" y="5" width="350" height="174" rx="6" fill="none" stroke="#ba8b5a" stroke-opacity=".6"/>'+
 '<ellipse cx="106" cy="154" rx="75" ry="6" fill="#130f21"/><ellipse cx="106" cy="151" rx="52" ry="4" fill="url(#metal59)"/>'+
 '<g stroke="#c3e6ee" fill="url(#glass59)" stroke-width="1.3"><path d="M45 51Q45 33 65 34C99 35 89 71 72 94Q65 106 79 113C112 104 149 122 184 96C178 111 167 119 156 125C139 153 89 157 61 136C33 117 62 91 69 75Q84 47 64 46Q56 54 45 51Z"/>'+
 '<path d="M57 39Q68 35 79 46M50 119C45 90 97 64 71 42M56 126Q82 157 129 141" fill="none" stroke="#fff8d9"/></g><path d="M45 46L29 59Q42 58 51 51Z" fill="url(#metal59)"/><circle cx="55" cy="44" r="2" fill="#14142b"/>'+
 '<g class="thread59"><path d="M56 93Q60 102 73 104L79 105C89 96 87 111 78 106C78 118 68 111 77 105L77 121M78 106L91 114" fill="none" stroke="#ffd060" stroke-width="2.65" stroke-linecap="round"/><path d="M57 92Q61 101 73 103" fill="none" stroke="#fffeda" stroke-width="1"/></g>'+
 wing+'<g stroke="#f4d18c" fill="none" stroke-dasharray="3 4"><circle cx="104" cy="122" r="18"/><path d="M114 107L211 49M114 137L214 126"/></g>'+
 '<path d="M304 129L345 170" stroke="#482115" stroke-width="15" stroke-linecap="round"/><path d="M304 129L345 170" stroke="url(#metal59)" stroke-width="10" stroke-linecap="round"/>'+
 '<circle cx="262" cy="86" r="64" fill="#163855" stroke="url(#metal59)" stroke-width="9"/><g clip-path="url(#scope59)"><g transform="translate(262 86) scale(3.55) translate(-104 -122)">'+wing+'</g></g>'+
 '<circle cx="262" cy="86" r="59" stroke="#d9ffff" fill="none" opacity=".45"/><path d="M213 66Q222 43 245 37" stroke="#fff" stroke-width="5" opacity=".43" fill="none" stroke-linecap="round"/>'+glints+
 '</svg><div aria-live="polite">'+views.map(([,text])=>'<span>'+text+'</span>').join('')+'</div></fieldset></details>'
}
