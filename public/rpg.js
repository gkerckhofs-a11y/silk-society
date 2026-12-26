const traits=['Audace','Observation','Empathie','Charme']
const talents=['Prendre des risques','Déceler les indices','Gagner la confiance','Séduire et convaincre']
const gear=[[[0,1],[2,1],[0,2]], [null,[2,1],[3,2]], [null,[1,1],[3,2]], [null,[1,1],[0,1]]]
gear[0].push([1,2],[3,2])
gear[1].push([1,1],[0,2])
gear[2].push([0,1],[2,2])
gear[3].push([3,1],[2,1])
const bonusLabel=(g,i)=>gear[g][i]?('+'+gear[g][i][1]+' '+traits[gear[g][i][0]]):'Aucun bonus'
const storyOutfit=()=>typeof vActive==="function"&&vActive()?[vState.gown===3?2:0,0,0,0]:worn
const buff=(o,k)=>typeof vActive==="function"&&vActive()?vBuff(k):o.reduce((sum,id,g)=>sum+(gear[g][id]?.[0]===k?gear[g][id][1]:0),0)
const historyStats=save.lessons||([0,1,2].includes(save.choice)?{6:[2,1,3][save.choice]}:{})
const gained=k=>Object.values(save.bookSkills||{}).filter(x=>x===k).length+Number(save.nightSkill===k)+Number(save.tarotTrait===k)+Object.values(historyStats).filter(x=>x===k).length
const level=()=>17+Math.floor((Object.keys(save.bookSkills||{}).length+Object.keys(historyStats).length+Number(save.tarotTrait!=null)+Number(save.nightSkill!=null))/3)
const total=(k,o=worn)=> (save.base?.[k]||0)+gained(k)+buff(o,k)
let build,backBook
function openSheet(n=-1){
 if(window.silkCloud){
  const rows=traits.map((t,k)=>'<div class="stat"><strong>'+t+' · '+total(k)+'</strong><div class="split">'+save.base[k]+' création + '+gained(k)+' récits + '+buff(worn,k)+' équipement</div></div>').join('')
  return box(titleOf(save.personal)+' '+save.name+' · Niveau '+level(),'Personnalité','<div class="rpg">Votre portrait et vos huit points de départ sont définitifs. Vos lectures et vos tenues font évoluer vos talents.'+rows+'</div>')
 }
backBook=n;build=(save.base||[0,0,0,0]).slice();sheet()}
function remain(){return 8-build.reduce((s,n)=>s+n,0)}
function adjust(k,v){if(build[k]+v<0||build[k]+v>4||v>remain())return;build[k]+=v;sheet()}
function sheet(){
 let count=Object.keys(historyStats).length+Number(save.tarotTrait!=null)+Number(save.nightSkill!=null)
 let rows=traits.map((t,k)=>{
 let ctrl=[-1,1].map(v=>'<button aria-label="'+(v===1?'Augmenter ':'Diminuer ')+t+'" onclick="adjust('+k+','+v+')" '+((v<0?!build[k]:!remain()||build[k]===4)?'disabled':'')+'>'+(v<0?'−':'+')+'</button>')
 return '<div class="stat"><div><strong>'+t+' · '+(build[k]+gained(k)+buff(worn,k))+'</strong><div>'+talents[k]+'</div></div><div class="step">'+ctrl[0]+build[k]+ctrl[1]+'</div><div class="split">'+build[k]+' création  +  '+gained(k)+' récits  +  '+buff(worn,k)+' équipement</div></div>'
 }).join('')
 let info=(save.nightSkill!=null?"<div>Les Nuits · +1 "+traits[save.nightSkill]+"</div>":"")+(save.tarotTrait!=null?'<div>La lettre volée · +1 '+traits[save.tarotTrait]+'</div>':'')+Object.entries(historyStats).map(([id,k])=>'<div>'+titles[id]+' · +1 '+traits[k]+'</div>').join('')
 box('Lady ' + (save.name||'Victoria') + ' · Niveau '+level(),'Personnalité','<div class="rpg"><div class="points" aria-live="polite">'+remain()+' / 8 points à distribuer</div>Répartissez vos points de création avec + et −. Maximum 4 par trait. À 3 au total, des choix spéciaux deviennent accessibles.'+rows+
 '<div class="spread">'+btn('Équilibrer','build=[2,2,2,2];sheet()','')+btn('Tout redistribuer','build=[0,0,0,0];sheet()','')+'</div><button class="cta" '+(remain()?'disabled':'')+' onclick="saveBuild()">Valider la répartition</button>'+
 '<details><summary>Équipement porté</summary>'+worn.map((i,g)=>gear[g][i]?'<div>'+options[g][i]+' · '+bonusLabel(g,i)+'</div>':'').join('')+'</details><details><summary>Journal · '+count+' / 9 étapes</summary>Un gain permanent par extrait. Un niveau tous les trois extraits.'+info+'</details></div>')
}
function saveBuild(){if(window.silkCloud)return;if(remain())return;save.base=build.slice();persist();dlg.close();if(page===1)fit();if(backBook===-3)enterNight();if(backBook===-2)tarotStart();if(backBook>=0)scene(backBook)}
function changes(o){
 return '<div class="effects">'+traits.map((t,k)=>{
 let diff=total(k,o)-total(k)
 return '<span>'+t+' <b>'+total(k,o)+'</b>'+(diff?'<em class="'+(diff<0?'loss':'')+'">'+(diff>0?'+':'')+diff+'</em>':'')+'</span>'
 }).join('')+'</div>'
}
// Each entry holds three open approaches and one test of a specific trait.
const moments=[
[[0,'Exiger une explication.','Il ouvre la main. « J’ai retrouvé ceci après sa chute. Vérifiez le métal. »'],[2,'Lui demander ce qu’il a perdu ce soir-là.','Il vous confie le journal de son épouse. La dernière page manque.'],[3,'L’entraîner à l’écart en lui proposant une danse.','Au premier tour de valse, il désigne le régisseur. « Cet homme nous surveille. »'],[1,'Examiner la goupille à la loupe.','Des stries régulières traversent le métal. La goupille a été sciée avant le bal.']],
[[1,'Chercher un reflet dans la verrière.','Un gant blanc disparaît entre les orangers.'],[3,'Glisser la rose dans ses cheveux.','Elle en détache un pétale. Un mot y est inscrit à l’encre bleue.'],[0,'Interpeller la silhouette.','Le jardinier sort avec une lettre qu’il était chargé de brûler.'],[2,'Reconnaître son signal de détresse.','Vous lui serrez la main trois fois. Elle vous indique la porte du fond. Sa sœur y attend votre aide.']],
[[1,'Reconstituer la constellation.','Une fois reliées, les étoiles dessinent le plan du palais.'],[2,'Demander pourquoi il hésite.','Il vous avoue craindre pour la vie de son frère.'],[0,'Emporter la carte sous les yeux du ministre.','Le prince vous suit jusque dans la cour, deux chevaux déjà sellés.'],[3,'Obtenir une audience sous la coupole.','Alexandre vous accorde la seule clé de son observatoire et le premier regard dans sa lunette. Une flotte approche.']],
[[2,'Lui laisser le temps de parler.','« Ma mort a été annoncée pour me protéger. » Elle vous rend votre bague.'],[1,'Comparer sa cicatrice à votre souvenir.','La petite marque au menton est bien là. Mais elle écrit désormais de la main gauche.'],[3,'Reprendre votre ancienne danse.','Au troisième pas, elle glisse une clé dans votre gant.'],[0,'Échanger vos masques devant toute la cour.','Un homme saisit votre bras en vous prenant pour elle. Enfin, vous connaissez le visage de son poursuivant.']],
[[3,'Lui proposer de rattraper le temps perdu.','Elias sourit et dépose un baiser sur votre main. Le carillon se déclenche.'],[2,'Écouter sa confession.','Il a arrêté toutes les horloges du château pour donner un alibi à sa sœur.'],[0,'Arrêter le bal.','Dans le silence, une seconde mécanique se fait entendre sous le parquet.'],[1,'Déceler le double fond du cadran.','Vous trouvez le reçu du prêteur sur gages. La montre a changé de propriétaire hier soir.']],
[[0,'Vous présenter devant la reine.','Elle vous demande de signer en sa présence. Le faussaire est dans la salle.'],[1,'Comparer les cachets de cire.','Un pétale manque sur la rose du faux sceau.'],[2,'Rassurer le messager.','Il finit par nommer la dame qui lui a remis le pli.'],[3,'Convaincre la reine de vous prêter son secrétaire.','Avec son aide, vous remontez jusqu’au registre privé des missives royales. Une page porte deux signatures identiques.']],
[[2,'Prendre sa main et ouvrir ensemble.','Sa main serre la vôtre. Deux pistes de neige fondue mènent à la chambre condamnée.'],[1,'Comparer l’écriture à celle du duc.','Au revers, le nom de Juliette se lit à l’endroit. Le billet a été décalqué.'],[3,'« Vous me devez toujours le récit de votre rêve. »','Edward sourit. « Dans mon rêve, vous m’embrassiez avant de poser vos questions. » Une femme rit derrière la porte. « Il me racontait le même. »'],[0,'Ouvrir brusquement la porte et offrir votre bras à l’inconnue.','Déconcertée, elle accepte. Edward blêmit. « Juliette ? » Elle vous souffle de regarder le portrait au-dessus du lit. Une seconde femme lui ressemble trait pour trait.']]
]
function scene(n){if(n===6)return enterNight();
 const body=n===6?'Edward pose la lettre sur le lit. Quatre mots à l’encre rouge.</p><p><i>Demandez-lui qui est Juliette.</i></p><p>« Il y a six mois, ' + (save.name||'Victoria') + ', j’ai assisté à ses funérailles. » La poignée tourne lentement.':intro[n]
 const choices=moments[n].map(([k,label],j)=>{
 const gated=j===3,locked=gated&&total(k)<3
 return '<button class="pill approach" '+(locked?'disabled':'')+' onclick="resolveScene('+n+','+j+')"><span>'+label+'</span><b>'+(gated?(locked?'Verrouillé · ':'✦ ')+traits[k]+' '+total(k)+' / 3':traits[k])+'</b></button>'
 }).join('')
 box(cats[genres[n]]+' · Extrait',titles[n],'<p>'+body+'</p>'+(n===6?btn('✦ Jouer la scène du tarot','tarotStart()','cta')+'<br>':'')+btn(save.base?'Ma fiche · Niveau '+level():'Distribuer mes 8 points','openSheet('+n+')','link')+choices+'<div class="hint">'+(historyStats[n]==null?'Premier choix · +1 au trait utilisé':'Relecture · Gain déjà obtenu')+'</div>')
}
function resolveScene(n,j){
 const [k,,line]=moments[n][j]
 if(j===3&&total(k)<3)return
 const fresh=historyStats[n]==null
 if(fresh){historyStats[n]=k;save.lessons=historyStats;persist()}
 const note=fresh?traits[k]+' +1 · Total '+total(k)+(Object.keys(historyStats).length%3===0?' · Niveau '+level()+' atteint !':''):'Relecture · Gain déjà obtenu'
 const next=titles.findIndex((_,i)=>i<7&&visibleBook(i)&&historyStats[i]==null&&(i!==6||save.nightSkill==null))
 box('Fin de l’extrait',titles[n],'<p>'+line+'</p><div class="points">'+note+'</div>',btn('Voir ma progression','openSheet('+n+')')+btn('Essayer un autre choix','scene('+n+')')+(next>=0?btn('Autre extrait · '+titles[next],'scene('+next+')'):'')+btn('Fermer le livre','dlg.close()'))
}
