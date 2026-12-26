function storeNight(){save.blackwood=night;persist()}
function enterNight(){
 dlg.close();returnToNovel=false;window.fromTarot=false;page=0;main.className='nightPage'
 if(!night){night=freshNight();save.blackwood=night}
 showNight()
}
function pickNight(i){
 if(night.roll||night.end!=null)return
 const x=novel().choices[i]
 if(!x||!available(x))return
 if(x.k!=null)night.roll={i,label:x.label,k:x.k,d:x.d,score:total(x.k),p:odds(total(x.k),x.d),r:0}
 else finishChoice(x)
 storeNight();showNight()
}
function nightDraw(retry=false){
 let t=night.roll
 if(!t||(!retry&&t.r))return
 if(retry==='moon'){
  if(!vMoon(night)||t.r<=t.p)return
  night.moonUsed=true
 }else if(retry){if(!night.luck||t.r<=t.p)return;night.luck--}
 if(retry){t.score=total(t.k);t.p=odds(t.score,t.d)}
 t.r=1+Math.floor(Math.random()*100);storeNight();showNight()
}
function settle(){
 const t=night.roll;if(!t?.r)return
 const x=novel().choices[t.i]
 finishChoice(t.r<=t.p?x.win:x.lose,t);storeNight();showNight()
}
function nightRoll(){
 const t=night.roll,j=resultOf(t.r,t.p),x=novel().choices[t.i]
 return '<div class="draw"><div class="tag">'+traits[t.k]+' · '+t.p+' % de réussite</div><h2>'+(t.r?arcana[j]:'Tarot du destin')+'</h2>'+
 (t.r?'<div class="flip">'+cardImg(j)+'</div><strong class="verdict">'+outcomes[j]+' · '+t.r+' / 100</strong><p>Il fallait tirer '+t.p+' ou moins. Talent '+t.score+' · Difficulté '+t.d+'.</p>'+(j>=2&&vActive()?btn('Boutique · Améliorer '+traits[t.k],'returnToNovel=true;go(4)'):'')+'<p>'+(t.r<=t.p?x.win:x.lose).text+'</p>'+(j===0?'Confiance +1':j===3?'Scandale +1':'')+btn('Accepter et continuer','settle()','cta')+(j>=2&&vMoon(night)?btn('Relancer · '+rerollName,"nightDraw('moon')",'link'):'')+(j>=2&&night.luck?btn('Relancer · '+night.luck+' faveur(s) restante(s)','nightDraw(true)','link'):''):
 '<button class="back" onclick="nightDraw()" aria-label="Tirer"><span>✧</span><strong>SS</strong><span>✧</span></button><h3>'+t.label+'</h3><div class="math">'+(save.base?.[t.k]||0)+' (création) + '+gained(t.k)+' (récits) + '+buff(worn,t.k)+' (tenue)<br>Total '+t.score+' · Difficulté '+t.d+' · Réussite de 1 à '+t.p+'</div>'+btn('Retourner la carte','nightDraw()','cta')+btn('Changer d’approche','night.roll=null;storeNight();showNight()','link'))+'</div>'
}
function paragraphs(t){return t.split('\n').map(s=>'<p>'+s+'</p>').join('')}
function choiceButton(x,i){
 const detail=x.k!=null?'✦ '+traits[x.k]+' '+total(x.k)+' · Difficulté '+x.d+' · '+odds(total(x.k),x.d)+' %':x.req?(available(x)?'✓ ':'Verrouillé · ')+(conditions[x.req]?.[0]||objects[x.req]):'Choix libre'
 return '<button class="risk" '+(available(x)?'':'disabled')+' onclick="pickNight('+i+')"><span>'+x.label+'<small>'+detail+'</small></span>›</button>'
}
function nightJournal(){
 box('Les Nuits de Blackwood','Mon secrétaire','<div class="notebook"><strong>Objets de l’aventure</strong><p>'+night.bag.map(x=>objects[x]).join(' · ')+'</p><strong>Équipement porté</strong><p>'+(vActive()?vLoad().map(item=>item[0]):worn.map((i,g)=>options[g][i])).join(' · ')+'</p><strong>Secrets · '+night.secrets.length+'/5</strong>'+night.secrets.map(k=>'<p>'+facts[k]+'</p>').join('')+'<strong>Fins trouvées · '+(save.blackwoodEndings||[]).length+'/4</strong><p>'+endingNames.map((x,i)=>(save.blackwoodEndings||[]).includes(i)?x:'◇').join(' · ')+'</p><strong>Mes décisions</strong>'+night.log.slice().reverse().map(v=>'<details><summary>'+v.title+'</summary>'+v.action+paragraphs(v.text)+'</details>').join('')+'</div>',btn('Retour au roman','dlg.close()','cta')+btn('Recommencer','resetNight()','pill'))
}
function resetNight(){box('Nouvelle partie','Revenir au début ?','<p>La partie en cours sera remplacée. Les fins découvertes, la progression permanente et votre garde-robe seront conservées.</p>',btn('Recommencer le roman','night=null;enterNight()','cta')+btn('Annuler','dlg.close()','pill'))}
function nightInfo(){
 box('Mode de jeu','La règle du destin','<p>Chaque action risquée indique sa chance de réussir. Le calcul part de 50 % et ajoute 5 points par point de compétence au-dessus de la difficulté, ou les retire en dessous. Limites de 5 à 95 %.</p><div class="arcRow">'+arcana.map((_,i)=>cardImg(i)).join('')+'</div><p>1 à 5 · Soleil, réussite et confiance.<br>6 au seuil · Rose, réussite.<br>Au-delà du seuil jusqu’à 95 · Lune, échec.<br>96 à 100 · Dague, échec et scandale.</p><p>Deux faveurs par partie. Relancer remplace le résultat précédent. Les heures sont narratives. Le désir modifie les dialogues, la confiance aide à obtenir un témoignage et le scandale influence la Gazette.</p>',btn('Retour','dlg.close()','cta'))
}
function showNight(){
 const done=night.end!=null
 const node=done?{ch:5,time:'Épilogue',art:night.end===0?'night1':'night3',title:endingNames[night.end],text:finale()}:novel()
 const body=night.roll?nightRoll():'<div class="tag">'+(done?'Fin '+(night.end+1)+' sur 4':'Chapitre '+(node.ch+1)+' sur 6 · '+node.time)+'</div><h1>'+node.title+'</h1>'+
 (night.last?'<div class="echo">'+paragraphs(night.last)+'</div>':'')+(night.news||[]).map(t=>'<div class="news">'+t+'</div>').join('')+paragraphs(node.text)+
 (done?'<div class="points">'+(night.fresh?'Nouvelle fin · +10 de réputation · +150 perles'+(night.reward?' · +1 en '+traits[save.nightSkill]:''):night.reward?'Premier dénouement · +1 en '+traits[save.nightSkill]:'Fin enregistrée')+' · '+save.blackwoodEndings.length+'/4 fins</div><div class="actions">'+btn('Rejouer','resetNight()','cta')+btn('Mes fins','nightJournal()','pill')+'</div>':node.choices.map(choiceButton).join(''))
 main.innerHTML='<div class="tarTop">'+(vDemo?btn('‹ Boudoir','go(1)',''):btn('‹ Bibliothèque','go(0)',''))+btn('Règles','nightInfo()','')+btn('Journal · '+night.secrets.length+'/5','nightJournal()','')+'</div><div class="spreadTar"><aside class="setting"><div class="nightImage" style="background-image:linear-gradient(transparent 55%,#1b111e),url('+node.art+'.webp)"><small>Les Nuits de Blackwood</small><h2>'+chapterNames[node.ch]+'</h2></div><div class="meters"><span>Confiance '+night.trust+'</span><span>Désir '+night.spark+'</span><span>Scandale '+night.heat+'</span><span>Faveurs '+night.luck+'</span></div></aside><article class="story" aria-live="polite">'+body+(!night.roll&&!done?'<div class="tarTop">'+btn(save.base?'Ma fiche RPG':'Distribuer mes 8 points','openSheet(-3)','')+btn('Préparer ma tenue','returnToNovel=true;portrait=zoom=compare=false;go(1)','')+'</div>':'')+'<div class="hint">'+(vDemo?'Essai dans cet onglet':window.silkCloud?'Sauvegarde en ligne · Mon compte':storageError?'Sauvegarde indisponible · Partie temporaire':'Sauvegarde automatique sur cet appareil')+'</div></article></div>';scrollTo(0,0)
}
var returnToNovel=false
if(!window.silkCloud || window.silkCloud.ready){
avatar();go(location.hash==='#boudoir'?1:0)
if(visibleBook(6)&&location.hash==='#blackwood')enterNight()
else if(visibleBook(6)&&location.hash==='#tarot')tarotStart()

}
