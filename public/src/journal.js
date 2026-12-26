function journal(){
 const info=dance.stats(save)
 const names={lot:'Lot n° 17',loge:'La septième loge',roses:'Les Roses de Lady Whitmore',ashford:'Le dernier rappel de Lady Ashford',adrian:'Le portrait de Lord Adrian'}
 const books=Object.entries(names).filter(([id])=>save.collections?.[id]?.length).map(([id,title])=>'<p>'+title+' · '+save.collections[id].length+' / '+(['lot','loge'].includes(id)?5:3)+'</p>').join('')
 const pages=(save.blackwoodEndings?.length?'<p>Les Nuits de Blackwood · '+save.blackwoodEndings.length+' / 4</p>':'')+books
 const trophies=(save.seals||[]).map(i=>'<details><summary>'+guestArt(i)+' ♥ '+dance.guests[i][0]+'</summary><p>'+dance.guests[i][5]+'</p></details>').join('')
 box('Carnet privé · '+titleOf(save.personal)+' '+save.name,info.rank,
 '<div class="album"><strong>'+info.fame+' de réputation · '+pearls()+' perles</strong><progress value="'+info.fame+'" max="'+(info.next||info.fame)+'"></progress><p>'+(info.next?'Encore '+(info.next-info.fame)+' points avant le prochain rang.':'Dernier rang atteint.')+'</p><h3>Cœurs du bal · '+info.hearts+' / 4</h3>'+(trophies||'<p>Une première danse vous attend à l’orangerie.</p>')+
 ballLink()+'<h3>Dénouements · '+info.endings+'</h3>'+(pages||'<p>Terminez une aventure pour inscrire une première fin.</p>')+'<p>Chaque fin différente vaut 10 points. Chaque nouveau cœur du bal en vaut 15. Les achats et les cœurs entre joueurs ne donnent aucun point.</p></div>'+
 btn('Mes talents','openSheet()')+btn('Mes favoris secrets · '+(save.favorites||[]).length,'favoritesOnly=true;room=0;go(2)'))
}
let favoritesOnly=false
function favoriteGuest(i){
 const g=guests[i]
 if(!g)return
 const ids=save.favorites||[]
 save.favorites=ids.includes(g.uid)?ids.filter(uid=>uid!==g.uid):[...ids,g.uid]
 persist();paintGuests()
}
function paintGuests(){
 const host=document.getElementById('visitors')
 if(!host)return
 const ids=save.favorites||[]
 const cards=guests.map((g,i)=>{
  const star=ids.includes(g.uid)
  if(favoritesOnly&&!star)return ''
  return '<div class="visitor"><button class="guest" onclick="visitGuest('+i+')"><div class="mini"><canvas data-guest="'+i+'"></canvas></div><b>'+safeGuest(g)+'</b><span>'+contactTitle(g)+'</span></button><button class="saveGuest" aria-pressed="'+star+'" aria-label="Favori secret · '+safeGuest(g)+'" onclick="favoriteGuest('+i+')">'+(star?'★':'☆')+'</button></div>'
 }).join('')
 host.innerHTML=cards||'<p>'+(favoritesOnly?'Aucun favori parmi les membres affichés. Sélectionnez une étoile dans le salon.':'Vous êtes la première personne ici. Le registre se remplira à mesure que d’autres joueurs rejoindront le salon.')+'</p>'
 host.querySelectorAll('canvas').forEach(el=>renderLook(el,[0,0,0,0],guests[+el.dataset.guest].personal))
 const toggle=document.getElementById('toggleGuests')
 toggle.textContent=favoritesOnly?'Afficher tout le salon':'☆ Favoris secrets'
 toggle.setAttribute('aria-pressed',favoritesOnly)
}
