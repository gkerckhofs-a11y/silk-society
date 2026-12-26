const arcana=['Le Soleil','La Rose','La Lune','La Dague']
const outcomes=['Réussite critique','Réussite','Échec','Échec critique']
const actions=[
 [3,2,'Attirer le duc près de vous','« Vous préférez vraiment parler de courrier ? »',[
 'Il vous rejoint, un sourire au coin des lèvres. « J’aurais dû vous donner cette lettre hier. » De sa poche, il sort sa jumelle. Sur les deux enveloppes, la même faute dans votre nom.',
 'Edward vous offre son bras. « Une danse, alors. Mais ensuite, vous me direz pourquoi vous tremblez. » Vous avez le temps de glisser la lettre dans votre manche.',
 'Il sourit sans quitter le papier des yeux. « Vous choisissez fort mal votre moment, ' + (save.name||'Victoria') + '. » Il reprend la lettre, mais sa main tremble davantage que la vôtre.',
 'Vous reculez contre le cordon de la sonnette. La porte s’ouvre sur la comtesse de Bath. « Je vois que les leçons de danse se donnent désormais à huis clos. »']],
 [1,3,'Examiner le sceau à la dérobée','Identifier l’expéditeur avant de rendre la lettre.',[
 'Une fibre bleue dépasse de la cire. Vous la tirez et découvrez un second feuillet, si fin qu’il en est transparent. En filigrane apparaît le plan de la chapelle.',
 'La rose du sceau n’a que quatre pétales. Vous avez vu cette même imperfection sur la bague de Juliette.',
 'Vous inclinez la lettre vers la flamme. Votre ombre trahit votre geste. Edward referme le tiroir avant que vous puissiez lire la signature.',
 'La cire se fend. Une clé tombe sur le parquet et roule sous la porte. Une main gantée la ramasse de l’autre côté.']],
 [0,5,'Accuser Edward de vous avoir tendu un piège','Le contraindre à expliquer le tiroir ouvert.',[
 '« Enfin ! » Edward tire le rideau. Un miroir percé révèle un visage stupéfait. Vous reconnaissez le secrétaire de la comtesse, plume à la main.',
 'Edward baisse la voix. « Ce tiroir était fermé à clé il y a une heure. » Il vous confie la seule clé qu’il possède. Quelqu’un en a fait une copie.',
 '« Vous fouillez mon bureau et c’est moi que vous accusez ? » Il réclame sa lettre. Vous n’en avez retenu qu’un mot, « minuit ».',
 'Edward ouvre les portes du salon pour appeler un témoin. Les conversations cessent. Votre tante, au premier rang, reconnaît aussitôt votre écriture sur le pli.']],
 [2,1,'Lui demander ce qui lui fait si peur','Écouter sa réponse sans lâcher la lettre.',[
 '« J’ai reconnu son parfum. » Il pose sur le bureau le journal de Juliette et l’ouvre à la dernière page. La date est celle d’hier.',
 '« Elle m’appelait Ned. » Son regard s’attarde sur ce diminutif au bas de la page. Pour la première fois, il vous parle de Juliette.',
 'Il se détourne. « Ce n’est pas à moi de raconter son histoire. » Il dépose la lettre dans un coffret et vous demande de patienter.',
 '« De vous perdre. » La voix vient du couloir. Edward pâlit. Un valet s’enfuit avec le coffret pendant que vous cherchez qui vient de parler.']]
]
function odds(score,difficulty){return Math.max(5,Math.min(95,50+(score-difficulty)*5))}
function resultOf(r,p){return r<=5?0:r<=p?1:r<=95?2:3}
function actionOdds(i){const [k,d]=actions[i];return odds(total(k),d)}
function cardImg(i){return '<img class="arc" src="'+(window.testArt?.['arc'+i+'.webp']||'arc'+i+'.webp')+'" alt="'+arcana[i]+'">'}
function guide(i=0){
 const p=trialRoll?.p??actionOdds(0),chance=[5,p-5,95-p,5][i]
 modal('<div class="inner guide"><small>Le tarot du destin</small>'+cardImg(i)+'<h2>'+arcana[i]+'</h2><strong>'+outcomes[i]+' · '+chance+' %</strong><p>'+['Une réussite et un indice supplémentaire.','Votre action réussit.','Un obstacle change la suite de la scène.','Une complication inattendue bouleverse votre plan.'][i]+'</p><div class="arcRow">'+arcana.map((name,j)=>btn(cardImg(j),'guide('+j+')',i===j?'picked':'')).join('')+'</div><p class="math">'+(trialRoll?'Pour ce jet':'Exemple avec le charme')+' · '+p+' % de réussite au total.<br>Chaque point au-dessus ou au-dessous de la difficulté modifie de 5 points la base de 50 %. Les chances restent entre 5 % et 95 %. Le Soleil et la Dague occupent chacun 5 % des tirages.</p>'+btn('Revenir au récit','dlg.close()','cta')+'</div>')
}
var fromTarot=false;function dressForTarot(){fromTarot=true;portrait=zoom=compare=false;go(1)}
let trialRoll=null, favor=true, sceneEnd=null
function tarotStart(){
 fromTarot=false;dlg.close();page=0;trialRoll=null;favor=true;sceneEnd=null
 main.className='tarotPage'
 paintTarot()
}
function paintTarot(){
 const r=trialRoll
 main.innerHTML='<div class="tarTop">'+(vDemo?btn('‹ Boudoir','go(1)',''):btn('‹ &nbsp; Bibliothèque','go(0)',''))+'<small>Les Nuits de Blackwood</small>'+btn('✦ &nbsp; Les cartes','guide()','')+'</div><div class="spreadTar"><aside class="setting"><div class="desk"><div><small>Blackwood &nbsp; · &nbsp; 23 h 47</small><h2>Le bureau du duc</h2></div></div><div class="folio"><div class="tag">Le tarot du destin</div><div class="arcRow">'+arcana.map((n,j)=>btn(cardImg(j)+'<span>'+n+'</span>','guide('+j+')','')).join('')+'</div></div></aside><article class="story" aria-live="polite">'+(sceneEnd?epilogue():r?drawView(r):opening())+'</article></div>'
 scrollTo(0,0)
}
function opening(){
 return '<div class="tag">Chapitre I &nbsp; · &nbsp; Extrait jouable</div><h1>La lettre volée</h1><p>Le papier sent la violette. Vous avez à peine lu les premiers mots, <i>« Mon cher Ned »</i>, que la serrure tourne derrière vous.</p><p>— Lady ' + (save.name||'Victoria') + '. Dois-je comprendre que vous cherchez ma réponse ou que vous comptez l’écrire à ma place ?</p><div class="tarTop"><strong>Que faites-vous ?</strong>'+btn(save.base?'Ma fiche RPG':'Répartir mes 8 points','openSheet(-2)','')+'</div>'+
 actions.map(([k,d,label],i)=>btn('<span>'+label+'<small>'+traits[k]+' '+total(k)+' &nbsp; · &nbsp; Difficulté '+d+'</small></span><b>'+actionOdds(i)+' %</b>','prepare('+i+')','risk')).join('')+
 btn('Avouer votre curiosité <b>Sans jet</b>','freeAct(0)','risk')+
 '<button class="risk" '+(storyOutfit()[2]===1?'':'disabled')+' onclick="freeAct(1)">Ouvrir la doublure du pli <b>'+(storyOutfit()[2]===1?'Broche de saphir':'Broche requise')+'</b></button><div class="tarTop">'+btn('Changer ma tenue','dressForTarot()','')+(window.studyMode?'':btn('Roman complet ›','read()',''))+'</div>'
}
function prepare(i){
 const [k,d,label]=actions[i]
 trialRoll={i,k,d,label,p:actionOdds(i),score:total(k),r:0}
 paintTarot()
}
function drawView(t){
 const {i,k,d,label,p,r,score}=t,j=resultOf(r,p)
 const badge=r?arcana[j]:'Le destin de ' + (save.name||'Victoria') + ''
 const visual=r?'<div class="flip">'+cardImg(j)+'</div>':'<button class="back" aria-label="Retourner la carte" onclick="reveal()"><span>✧</span><strong>SS</strong><span>✧</span></button>'
 return '<div class="draw"><div class="tag">'+traits[k]+' &nbsp; · &nbsp; '+p+' % de réussite</div><h2>'+badge+'</h2>'+visual+
 (r?'<strong class="verdict">'+outcomes[j]+' &nbsp; · &nbsp; Jet '+r+' / 100</strong><p>Il fallait tirer '+t.p+' ou moins.</p><p>'+actions[i][4][j]+'</p>'+btn('Poursuivre le récit','finishRoll()','cta')+
 (j>=2&&vMoon(t)?btn('Relancer · '+rerollName,'vRetryTarot()','link'):'')+(j>=2&&favor?btn('Utiliser ma faveur · Relancer une fois','retryRoll()','link'):'')+
 '<div class="hint">'+(favor?'':'Faveur utilisée · ')+traits[k]+' '+score+' · Difficulté '+d+'</div>':
 '<h3>'+label+'</h3><p class="whisper">'+actions[i][3]+'</p><div class="math">'+(save.base?.[k]||0)+' (création) + '+gained(k)+' (récits) + '+buff(worn,k)+' (tenue)<br>'+traits[k]+' '+score+' · Difficulté '+d+' · Réussite de 1 à '+p+'</div>'+btn('Retourner la carte','reveal()','cta')+btn('Choisir une autre approche','trialRoll=null;paintTarot()','link'))+'</div>'
}
function reveal(){
 if(!trialRoll||trialRoll.r)return
 trialRoll.r=1+Math.floor(Math.random()*100);paintTarot()
}
function vRetryTarot(){
 if(!trialRoll?.r||trialRoll.r<=trialRoll.p||!vMoon(trialRoll))return
 trialRoll.moonUsed=true;trialRoll.r=0;reveal()
}
function retryRoll(){if(!favor||!trialRoll?.r||trialRoll.r<=trialRoll.p)return;favor=false;trialRoll.r=0;reveal()}
function finishRoll(){
 const {r,p,k}=trialRoll
 if(!r)return
 const j=resultOf(r,p)
 conclude(k,['Un témoin dans la chapelle','Un pacte à minuit','Le billet de la gouvernante','La rumeur court déjà'][j],[
 'Vous posez vos preuves devant Edward. Au premier coup de minuit, il vous mène à la chapelle. Près de l’autel, une femme en noir vous salue. « Vous avez fait vite. »',
 'Edward vous donne rendez-vous à minuit dans l’aile ouest. « Si quelqu’un vous demande où nous étions, nous avons dansé. » Il vous tend la main pour rendre le mensonge un peu plus vrai.',
 'Vous regagnez votre chambre. La gouvernante a glissé un billet dans votre livre de chevet. « Si vous voulez savoir qui est Juliette, venez seule à la chapelle. »',
 'Au salon, chacun connaît déjà une version différente de l’incident. Vous décidez d’en inventer une cinquième. Elle seule mentionne la chapelle. À minuit, vous saurez qui répète vos secrets.'
 ][j])
}
function freeAct(i){
 if(i&&storyOutfit()[2]!==1)return
 conclude(i?1:2,i?'La pointe du saphir':'Une franchise désarmante',i?'Avec la pointe de votre broche, vous dégagez un fil de soie. Une miniature tombe de la doublure. Edward la retourne. « Cette femme est morte il y a six mois. Qui a peint ce portrait hier ? »':'« Je voulais savoir qui vous appelle Ned. » Le duc éclate de rire. « Ma tante. Mais elle déteste la violette. » Il vous invite à examiner la lettre avec lui.')
}
function conclude(k,title,body){
 const fresh=save.tarotTrait==null
 if(fresh){save.tarotTrait=k;if(window.studyMode)rewardsUI.visit();persist()}
 sceneEnd={title,body,note:fresh?traits[k]+' +1 permanent · Total '+total(k):'Relecture · Gain conservé en '+traits[save.tarotTrait]}
 paintTarot()
}
function epilogue(){return '<div class="tag">Fin de la scène</div><h1>'+sceneEnd.title+'</h1><p>'+sceneEnd.body+'</p><div class="points">'+sceneEnd.note+'</div><p class="math">La première fin accorde un point au trait utilisé. Vous pouvez rejouer librement avec une nouvelle faveur gratuite par partie.</p><div class="actions">'+btn('Rejouer la scène','tarotStart()','cta')+(window.studyMode?'':btn('Lire le roman','read()','pill'))+'</div>'}
