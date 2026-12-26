
const $=s=>document.querySelector(s),dlg=$('dialog'),main=$('main'),nav=$('nav'),icons=['M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21','M12 17C3 17 3 2 12 2S21 17 12 17M12 17V22M8 22H16M10 7L12 5','M2 9L12 3L22 9ZM5 11V18M10 11V18M14 11V18M19 11V18M3 21H21','M2 5H22V19H2ZM2 6L12 14L22 6','M4 7H20L22 21H2ZM8 10V6A4 4 0 0 1 16 6V10','M6 3H18V22L12 17L6 22Z','M3 6H21M3 17H21M8 3V9M16 14V20','M20 15A9 9 0 0 1 9 3A9 9 0 1 0 20 15Z']
const icon=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[i]+'"/></svg>',tabs=['Library','Boudoir','Society','Correspondence','Emporium'],cats=['Tout','After Midnight','First Encounters','Courtship','Secrets','Temptations','Royal Affairs'],titles=['Le Secret de Blackwood','Les Roses de Lady Whitmore','Le Prince des étoiles','Le Bal des masques','Le Bal des horloges','Les Lettres de Bath','Les Nuits de Blackwood'],genres=[2,3,6,5,4,2,1],price=['Offert','Offert','Extrait','Extrait','Extrait','Offert','Offert'],intro=['La duchesse est tombée du belvédère. Dans la poche du duc, vous trouvez la goupille qui retenait la balustrade.','Lady Whitmore vous offre chaque matin une rose. Aujourd’hui, sa main retient la vôtre. Dans la serre, quelqu’un vous observe.','Alexandre vient de rayer une étoile de sa carte. Sous l’encre, vous distinguez vos initiales.','Au troisième coup de minuit, votre cavalière retire son masque. Voilà trois ans que vous la croyez morte.','Elias vous tend une montre qui retarde de sept minutes. Exactement la durée de votre dernier baiser.','Une lettre porte votre signature. Vous ne l’avez jamais écrite. Au dos, une invitation à comparaître devant la reine.','Une voix derrière la cloison. Un secret de famille. Et le rêve qu’Edward vous a promis de raconter.']
let cat=0,mode=0,page=0,save=loadProfile()

function bg(i){if(i>6)return 'background-image:url('+(i===7?'face5':'lord-face1')+'.webp);background-position:center;background-size:cover';return i===6?'background-image:url(hero.webp)':'background-image:url(covers.webp);background-size:300% 200%;background-position:'+i%3*50+'% '+(i>2?100:0)+'%'}
function modal(html){dlg.querySelector('section').innerHTML=html;dlg.showModal();dlg.scrollTop=0}
function box(tag,title,body,actions=''){modal('<div class="inner"><small>'+tag+'</small><h2>'+title+'</h2>'+body+actions+'</div>')}
function btn(label,fn,style='pill'){return '<button class="'+style+'" onclick="'+fn+'">'+label+'</button>'}
function fav(i){return '<button aria-label="Marque-page" aria-pressed="'+save.fav.includes(i)+'" class="round '+(save.fav.includes(i)?'active':'')+'" onclick="mark('+i+')">'+icon(5)+'</button>'}
function mark(i){save.fav=save.fav.includes(i)?save.fav.filter(x=>x!==i):[...save.fav,i];persist();go(0,false);if(dlg.open)detail(i)}
function go(n,reset=true){if(window.studyMode)rewardsUI.remember();if(window.stopSalon)window.stopSalon();if(n!==4&&n!==1)window.readingShop=null;if(n===0)window.returnToNovel=false;dlg.close();page=n;if(reset)scrollTo(0,0);nav.innerHTML=tabs.map((t,i)=>btn(icon(i)+'<em style="font-style:normal">The </em>'+t+(i===3&&save.unread?'<i></i>':''),'go('+i+')',n===i?'on':'')).join('')
if(typeof fittingDemo!=='undefined')demoNav()
main.className=n===1?"fitting":"";if(typeof victoriaNav==="function"&&victoriaNav(n))return;if(n===1)return fit();if(n===4)return shop();if(n)return salon(n)
main.innerHTML=(spotlight()||'<div class="hero"><div class="tag">After Midnight · Roman complet</div><h1>Les Nuits de<br>Blackwood</h1><p>'+(save.blackwood?.end!=null?'Épilogue':save.blackwood?'Chapitre '+(novel().ch+1)+' · '+chapterNames[novel().ch]:'Six chapitres · Quatre fins')+'</p><div class="actions">'+btn(icon(0)+(save.blackwood?'Reprendre la lecture':'Commencer le roman'),'read()','cta')+fav(6)+btn('✦ Démo du tarot','tarotStart()','pill')+'</div></div>')+ballLink()+'<div class="row"><h2>The Library</h2>'+btn(icon(6)+' Filtres'+(mode?' (1)':''),'filters()','')+'</div><div class="filters">'+cats.map((c,i)=>btn((i===1?icon(7):'')+c,'filter('+i+')','pill '+(i===cat?'selected':i===1?'moon':''))).join('')+'</div><div id="cards"></div>';cards()}
function filter(i){cat=i;document.querySelectorAll('.filters button').forEach((el,j)=>el.classList.toggle('selected',j===i));cards()}
function filters(){box('The Library','Ma sélection',['Tous les livres','Mes favoris','Livres offerts','En cours'].map((l,i)=>btn((mode===i?'✓  ':'')+l,'mode='+i+';go(0,false)')).join('')+btn('Mes préférences','preferences()'))}
function cards(){let ids=titles.map((_,i)=>i).filter(i=>visibleBook(i)&&(!cat||genres[i]===cat)&&(!mode||[false,save.fav.includes(i),price[i]==='Offert',unfinished(i)][mode]))
$('#cards').innerHTML=(cat===1?'<p>Collection 18+ · Romances sensuelles</p>':'')+(ids.length?'<div class="grid">'+ids.map(i=>btn('<span class="art" style="'+bg(i)+'"><span class="badge">'+(volumes[i]?'Nouvelle · 3 fins':price[i])+'</span></span><small>'+cats[genres[i]]+'</small><h3>'+titles[i]+'</h3>','detail('+i+')','card')).join('')+'</div>':'<p>Aucun livre dans cette sélection.</p>'+btn('Tout afficher','mode=cat=0;go(0,false)'))}
function detail(i){
 if(i>6)return box(cats[genres[i]]+' · Nouvelle offerte',titles[i],'<p>'+intro[i]+'</p><p>Trois fins · 120 perles par nouvelle fin</p>',btn(save.books?.[volumes[i]]?'Reprendre la nouvelle':'Lire la nouvelle',"openVolume('"+volumes[i]+"')",'cta')+fav(i))
 if(i===1)return box('Courtship · Nouvelle offerte',titles[1],'<p>'+intro[1]+'</p><p>Trois fins · 120 perles par nouvelle fin</p>',btn(save.books?.roses?'Reprendre la nouvelle':'Lire la nouvelle',"openVolume('roses')",'cta')+fav(1)+btn('Lire l’extrait','sample(1)'))
modal('<div style="width:125px;margin:27px auto 0;'+bg(i)+'" class="art"></div><div class="inner"><small>'+cats[genres[i]]+(i===6?' · 18+':'')+'</small><h2>'+titles[i]+'</h2><p>'+intro[i]+'</p><div class="actions">'+btn(i===6?(save.blackwood?'Reprendre la lecture':'Commencer le roman'):'Lire un extrait',i===6?'read()':'sample('+i+')','cta')+fav(i)+(i===6?btn('✦ Tarot du destin','tarotStart()','pill'):'')+'</div></div>')}
function sample(i){scene(i)}
function read(){enterNight()}
const people=['Lord Ashcombe','Lady Whitmore','Elias Hart'],items=['Éventail de dentelle','Collier de rubis','Masque vénitien']
function item(ic,t,s,fn){return btn(icon(ic)+'<span><h3>'+t+'</h3><p>'+s+'</p></span><b>›</b>',fn,'item')}

titles.push('Le dernier rappel de Lady Ashford','Le portrait de Lord Adrian')
genres.push(3,1)
price.push('Offert','Offert')
intro.push('Une chanteuse disparaît le soir de sa première. Dans la loge, une main vous retient.','Le tableau d’Adrian trahit votre nuit ensemble. Qui a retouché la toile ?')
const volumes={1:'roses',7:'ashford',8:'adrian'}
function visibleBook(i){
 const audience=isLord(save.personal)?[3,5,7,8]:[0,1,2,4,5,6]
 const target=[1,0,1,0,1,2,1,0,1][i]
 return audience.includes(i)&&(target===2||save.love==null||save.love===2||save.love===target)
}
function unfinished(i){
 if(i===6)return save.blackwood&&save.blackwood.end==null
 const id=volumes[i],s=save.books?.[id]
 return s&&!save.collections?.[id]?.includes(s.id)
}
function spotlight(){
 const id=(isLord(save.personal)?[7,8]:[6,1]).find(visibleBook)
 if(id===6)return ''
 const art=id===8?'lord-face1.webp':id===7?'face5.webp':'model1.webp'
 const key=volumes[id]
 return '<div class="hero" style="background-image:linear-gradient(90deg,#160d1af7,#140d1899 52%,transparent),url('+art+');background-position:center,85% 30%;background-size:cover,auto 145%;background-repeat:no-repeat"><div class="tag">'+cats[genres[id]]+' · Nouvelle offerte</div><h1>'+titles[id]+'</h1><p>Trois fins · Tarot du destin</p><div class="actions">'+btn(save.books?.[key]?'Reprendre la nouvelle':'Lire la nouvelle',"openVolume('"+key+"')",'cta')+fav(id)+'</div></div>'
}
