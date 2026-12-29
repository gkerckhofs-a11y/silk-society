'use strict';
// Le Livre des absents. Les effets sont sérialisables, y compris pendant un tirage.
function draculaScene(r,p){
 const i=Number(r.scene.slice(1)),f=r.flags,t=r.thirst??20;
 const go=(text,a=0,c=0,soif=0,l=0,extra={})=>({next:i===4&&(f.GOLD||f.FIRST)?'D04b':'D'+String(i+1).padStart(2,'0'),text,a,c,soif,locks:l?[l]:[],...extra});
 const q=(id,label,ok,more={})=>({id,label,ok,...more});
 const test=(id,label,stat,dc,ok,fail)=>q(id,label,ok,{stat,dc,fail,confidence:stat==='emp',imageTest:stat==='int'});
 const sc=(title,body,...choices)=>({title,body,art:i===0?'D01':i===1?'D00':'D0'+i,choices:choices.filter(Boolean)});
 const clue=(flag,text)=>({flags:[flag],clues:[text]});
 if(r.scene==='D04b')return {...sc('La boîte à musique',`Sur le palier, votre regard accroche une petite boîte à musique. ${f.GOLD?'La clé d’or ouvre la boîte comme elle a ouvert la crypte.':'Sur le couvercle, un visage au sourcil fendu. Vous appuyez sur la fossette du menton. Un petit tiroir s’ouvre.'}

Deux figurines tournent ensemble. Vous reconnaissez le comte à son sourcil fendu. La cavalière a la même fossette au menton. Entre ses bras, un rouleau de papier. Vous le dépliez.

« Mon frère, rappelle-toi ce que tu réclamais à la fin de chaque valse. »

Dracula se penche à son tour sur la boîte. « C’est son écriture. Mais son visage… Puis-je le regarder encore un peu ? »`,
 q('A','Remonter le mécanisme pour lui.',go('Il répète le même mot à chaque tour. « Encore. » À la sixième répétition, il se met à chanter. Sur le socle, une dédicace : « À mon frère, Monsieur Encore. »',6,6,-6,0,{next:'D05',...clue('WORD','La sœur de Dracula l’appelait Monsieur Encore.')})),
 q('B','Détacher la cavalière et la glisser dans sa main.',go('« Comme elle est légère. » Il la range près de son cœur. Vous sentez contre vous le ressort frémir sous son gilet.',10,5,8,0,{next:'D05',flags:['DOLL']}))),art:'D03'};
 switch(i){
 case 0:return sc('Le voyage sans billet',`À Londres, la bibliothèque de votre Maison possède six fenêtres. Ce soir, il y en a sept. Derrière la dernière, il neige sur les Carpates.

Un volume relié de cuir rouge bat contre la vitre. Vous ouvrez le battant. Le livre tombe dans vos mains. Sur la page de garde, une main a écrit votre prénom. Vous tournez la page. Sous vos pieds, le tapis de la bibliothèque se met à crisser. Vous baissez les yeux. De la neige jusqu’aux chevilles.

Un homme attend dans l’embrasure d’une porte noire. Une mèche d’argent se détache de ses cheveux sombres. Le vent rabat contre ses épaules le velours de son manteau. Dans le froid, chacune de vos respirations fait un petit nuage blanc. Vous attendez en vain de voir le sien.

— Dracula, dit-il en s’inclinant. Vous avez reçu mon livre. Si vous êtes encore ici à l’aube, le château vous prendra un souvenir.

Son regard s’attarde sur votre bouche.

— Avant que vous entriez, j’aimerais savoir ce que vous espérez trouver ici.

Sur le seuil, les traces de bottes vont toutes dans le même sens.`,
 q('A','« Le chemin du retour. Ensuite, nous verrons. »',go('Il sourit. Une petite clé de cuivre passe de sa paume à la vôtre. « La porte reste à vous. »',8,12,-5,1,clue('KEY','La clé de cuivre ouvre le passage vers Londres.'))),
 q('B','« L’homme qui a écrit mon prénom. »',go('Il répète votre prénom très bas. Vous le voyez à trois pas de vous, et c’est au creux de votre oreille que vous sentez vibrer sa voix. « J’aurais aimé en être capable. »',15,5,12,1)),
 q('C','Lui tendre le livre sans franchir le seuil.',go('Il recule brusquement. Le fermoir a laissé une brûlure sur son gant. Il vous invite à examiner la reliure au chaud.',0,6,0,0,clue('BURN','Le fermoir brûle le comte.'))));
 case 1:return sc('Une place à table',`Vous passez le seuil, le livre sous le bras. Derrière vous, la fenêtre de Londres se réduit à un rectangle de lumière. Dans la salle voisine, le couvert est mis pour deux. Le comte verse du vin dans votre verre et de l’eau dans le sien. Un filet rouge descend de votre pouce. Le bord d’une page vous a entaillé la peau.

La conversation s’arrête. Sa main se crispe sur la carafe.

— Un instant. Je ne voudrais pas gâcher la première conversation intéressante de ces trente dernières années.`,
 q('A','Envelopper votre main et lui demander ce qu’il lisait hier.',go('« La même lettre. Tous les soirs. » Il tire de sa poche une feuille blanche et la déplie devant vous. « Tout ce qu’il m’en reste, c’est le souvenir d’avoir ri. »',8,14,-12,0,clue('LETTER','Une lettre a perdu toutes ses phrases.'))),
 q('B','Lui demander de nouer votre mouchoir.',go('Il noue le mouchoir avec un soin infini. Vous sentez à votre poignet la fraîcheur de ses doigts. Il s’incline comme pour un baisemain, s’arrête à un souffle du tissu. « Je crois que nous avons besoin d’air. » Il se lève pour ouvrir une fenêtre.',20,4,25)),
 test('C','Observer son reflet dans le verre.', 'int',7,go('Le verre ne reflète que votre visage et, derrière vous, un mot suspendu dans le vide. « Encore. »',5,9,3,0,clue('WORD','Le mot « Encore » survit dans les reflets.')),go('Le verre se renverse. Le comte détourne la tête pour ne pas regarder votre main.',0,0,10)));
 case 2:return sc('La bibliothèque des absents',`Le comte vous conduit dans sa bibliothèque. Sur son indication, vous posez le volume sur un lutrin. Un rayon entier porte des dates à la place des titres. Dans le livre rouge, des centaines de prénoms ont été rayés. Sous le vôtre, la date de demain est déjà inscrite.

— À chaque aube, dit Dracula, le château garde un souvenir de mon invité. Au bout de quelques jours, on oublie pourquoi on voulait partir.

Il vous regarde enfin.

— J’ai envoyé ce livre à Londres pour que quelqu’un me débarrasse de lui. Il a choisi qui l’apporterait.`,
 test('A','Étudier les sillons sous la dernière rature.','int',7,go('Sous la cire, vous déchiffrez une consigne. « Rendez au premier invité le dernier mot qu’il prononça. » Dracula approche sa lampe de la vôtre.',10,10,0,0,clue('RULE','Le premier invité doit retrouver son dernier mot.')),go('Vous percez la feuille. Une portée musicale apparaît au verso. Le comte reconnaît les premières notes.',4,3,5)),
 q('B','« Quel souvenir craignez-vous de perdre ? »',go('« Celui de ma voix, avant que je n’apprenne à donner des ordres. » Il vous confie qu’il chantait autrefois dans la chapelle.',10,16,-4,0,clue('SONG','Le comte chantait autrefois à la chapelle.'))),
 q('C','Appuyer le papier de Chine contre la page.',go('Le frottage révèle un profil familier et une date vieille de quatre siècles. Le premier invité avait le visage de votre hôte.',8,10,0,0,{...clue('FIRST','Dracula fut le premier invité du livre.'),consume:'paper'}),{locked:r.bag.includes('paper')?false:'Papier de Chine · Curiosités'}));
 case 3:return sc('Une mesure de trop',`Le comte s’éclipse. Bientôt, quelques notes de piano vous parviennent du salon voisin. Vous l’y rejoignez, le livre sous le bras. Il joue une valse boiteuse. Chaque fois que la mélodie devrait se résoudre, il reprend les mêmes trois mesures.

— J’ai oublié la fin. Voilà qui rend les bals interminables.

Vous riez. Il rate une note. Pour la première fois depuis votre arrivée, il paraît parfaitement heureux.`,
 q('A','« Encore. » Puis lui tendre la main pour une danse.',go('À votre premier mot, une touche s’enfonce toute seule. Sa main trouve votre taille. À mesure que vous tournez, la distance entre vous s’amenuise. Sa joue froide effleure votre tempe. Cette fois, la valse va jusqu’au bout. Vous dansez encore dans le silence.',18,9,10,2,clue('WORD','« Encore » achève la valse.'))),
 test('B','Improviser une fin à quatre mains.','cha',6,go('Vos épaules se touchent. Il reprend votre mélodie et murmure « Encore ». Une clé d’or tombe du piano.',18,12,8,2,{...clue('WORD','Le comte prononce « Encore » à la fin de la valse.'),flags:['WORD','GOLD']}),go('Deux accords se heurtent. Il rit, vous aussi. Pour ce soir, il en a assez du piano.',7,6,-3)),
 q('C','Chercher une date sur la partition.',go('C’est la date inscrite sur le dos du plus ancien volume de la bibliothèque. Quand vous relevez les yeux, le comte a déjà rabattu le couvercle du piano.',0,4,-8,0,clue('FIRST','La valse du comte date de la première visite.'))));
 case 4:return sc('Sous les marches',`Le comte écarte le tapis devant le piano. Sous le tapis, une trappe. Vous descendez derrière lui un escalier de pierre jusqu’à une porte de fer. ${f.GOLD?'Il passe un ruban noir dans l’anneau de la clé tombée du piano et le noue à son poignet.':'Une clé d’or pend à son poignet, au bout d’un ruban noir.'} Il tourne la clé. La porte de la crypte s’entrouvre. Vous vous glissez à sa suite sur le palier.

— Derrière cette porte, tout ce dont j’ai honte. Si vous voulez la vérité, demandez-moi de rester. Si vous voulez des preuves, demandez-moi de sortir.`,
 q('A','« Restez. Et montrez-moi ce que je risque. »',go('« Chaque fois que le livre prend un souvenir, j’ai moins faim. » Il vous donne la clé. « C’est pour cela que je l’ai laissé faire. »',10,20,-8,3,clue('DEBT','Le livre nourrit le comte avec les souvenirs volés.'))),
 q('B','Lui demander de sortir et inspecter la porte.',go('Il dépose la clé sur la marche et attend de l’autre côté du battant. Une gravure montre un jeune homme qui ouvre le livre. Même fossette au menton, même sourcil fendu. Le comte fut son premier prisonnier. Vous le rappelez.',0,-5,0,0,clue('FIRST','Dracula est le premier invité.'))),
 test('C','Rompre le ruban et lui proposer un pacte de vérité.','aud',7,go('Il laisse faire. « Je vous dirai quand j’ai faim. Dites-moi quand vous avez peur. » Pour sceller ce pacte, il embrasse vos doigts.',14,16,15,3,clue('PACT','Il a promis de vous avertir quand la soif deviendrait dangereuse.')),go('« On m’a déjà lié par un pacte. » Il se dégage sans vous quitter des yeux.',5,-5,10)));
 case 5:return sc('Le dernier mot',`Au fond de la crypte, vous posez le livre ouvert sur l’autel d’une chapelle. À la lueur de la lampe, une gravure représente Dracula à vingt-cinq ans, le livre sur les genoux. Une femme lui joue la valse. Au-dessous, une légende.

« À mon premier invité. Il voulait entendre une fois de plus la musique de sa sœur. Je lui ai donné l’éternité. »

${f.WORD?'Un mot vous revient. Encore.':f.SONG?'Un refrain remonte des dalles.':'La dernière mesure s’interrompt à nouveau.'}

${f.DOLL?'Dans sa poche, le mécanisme s’arrête. ':''}Une plume attend sur l’autel. « Quel fut son dernier mot d’homme libre ? »`,
 q('A','Écrire « Adieu ».',go('L’encre disparaît. « J’aurais dû lui dire cela », souffle le comte. Une cloche sonne sous vos pieds.',0,5,12)),
 q('B','Écrire « Encore ».',go('La chapelle résonne d’un éclat de rire. Une lettre glisse de la poche de Dracula. Sur la feuille blanche, des mots reparaissent. « Tu chantes toujours aussi faux. » Il rit avec elle, les yeux pleins de larmes.',8,14,5,4,{win:true,...clue('FREE','Les souvenirs sont rendus. La faim demeure.')})),
 q('C','Écrire « Toujours ».',go('Le livre claque comme une mâchoire. Pour la première fois, le mot « enfance » ne vous évoque rien. Puis les images reviennent. Il vous reste jusqu’à l’aube. Le comte arrache la plume.',5,-6,20)));
 case 6:return sc('Ce que la faim réclame',`${f.FREE?'Les prénoms s’effacent un à un. Le vôtre aussi. Le comte presse la lettre contre son cœur. « Je me souviens de tout. » Vous refermez le livre et le reprenez sous le bras.':'Le fermoir claque. Du revers de sa manche, Dracula repousse le livre à l’autre bout de l’autel.'}

Il s’arrête à une longueur de bras. ${f.PACT?'« Je vous ai promis de vous prévenir. » ':''}Son regard descend vers votre bouche. « J’ai faim. »

— Dites-moi si vous voulez que je m’approche.`,
 q('A','L’inviter à vous embrasser, une seule fois.',go('Il prend appui d’une main sur l’autel. Ses lèvres sont d’abord aussi froides que sa joue. Vous sentez, avec une précision troublante, l’instant où elles prennent la chaleur des vôtres. Un seul baiser. Quand il se redresse, le marbre est fendu sous sa main.',24,8,32,5)),
 test('B','« Oui. Mais au premier signe de soif, on s’arrête. »','emp',6,go('Vous sentez son souffle changer. Ensemble, vous faites un pas en arrière. Son regard reste sur vos lèvres.',18,14,-10,5),go('Son souffle s’accélère trop vite. Il s’écarte de lui-même. « Pardonnez-moi. »',8,6,18)),
 q('C','Protéger la coupure avec un mouchoir propre.',go('Vous nouez le tissu autour de votre pouce. Le tremblement de ses mains s’apaise.',2,10,-22)));
 case 7:return sc('Dix minutes avant le jour',`Il vous guide par un escalier en colimaçon jusqu’au balcon de la bibliothèque. La neige a cessé. À l’est, une ligne grise sépare les sapins du ciel.

${f.FREE?'« Ma sœur est morte depuis quatre cents ans. Ce matin, pour la première fois, elle me manque. »':'« À l’aube, vous oublierez quelque chose de moi. Je ne supporterais pas de vous voir chercher mon nom. »'}

Il vous tend son manteau. « Dites-moi quelque chose de vrai. Même si cela doit me déplaire. »`,
 q('A','« J’ai peur de ce que je désire ici. »',go('Il enveloppe vos épaules de velours. « Alors nous sommes deux. » Sa joue froide se pose contre la vôtre.',12,16,-10,6)),
 q('B','« Je ne vous quitterai jamais. »',go('« Jamais est un mot dont je connais le prix. » Il serre votre main un peu trop fort.',15,-8,18)),
 q('C','Lui montrer la clé de cuivre. « Si je suis ici, c’est par choix. »',go('Il referme vos doigts sur la clé. « Gardez-la toujours. Même si vous revenez demain. »',15,18,-20,6),{locked:f.KEY?false:'Clé du seuil'}));
 case 8:{
 const love=r.a>=70&&r.c>=60&&[3,5,6].every(n=>r.locks.includes(n))&&t<75;
 const eternity=love&&r.locks.length===6&&f.FREE&&t<=45;
 const end=(n,endTitle,text,epilogue,privateText)=>({end:n,endTitle,text,epilogue,privateText});
 const leave=end(1,'La septième fenêtre','Vous repassez la fenêtre. Il retient le battant jusqu’à ce que vos pieds touchent le tapis.','À Londres, la pendule avance d’une minute. Une poignée de neige fond au creux de votre main.');
 const bite=end(2,'La morsure fatale','Vous faites un pas de danse. Il essaie de vous lâcher. Trop tard. Une douleur aiguë au creux du cou. Dans la vitre, vous voyez votre reflet pâlir, puis disparaître.',f.FREE?'Le livre vous échappe. Ses pages blanches volent au vent. Au matin, un domestique trouve la bibliothèque vide.':'Sur l’autel, une ligne d’encre barre votre prénom. Au matin, un domestique trouve la bibliothèque vide.');
 const night=end(3,'Le temps d’une nuit','« Une danse. Jusqu’au premier rayon », murmure-t-il. Vous fermez les rideaux ensemble.','Vous rentrez à Londres avec une mèche argentée dans les cheveux. Dès que vos doigts se posent sur les touches du piano, vous retrouvez la fin de la valse.',`Dans la pénombre, il vous fait tourner une dernière fois. Le piano se tait. Votre main est restée sur sa poitrine, là où le cœur devrait battre.

— Et si nous continuions ? demande-t-il.

Vous l’attirez contre vous par les deux pans de son habit. Il incline la tête. Vous dénouez sa cravate de soie et posez les lèvres à l’endroit où le rubis a laissé son empreinte.

La neige glisse du toit avec un bruit de jupons froissés. Dans le noir, vous sentez le comte rire contre votre bouche. Vous n’auriez jamais imaginé, à Londres, ce que vous ferait ce rire.`);
 const bond=end(4,'Les dimanches du comte','« Revenez dimanche. Entre chien et loup. Je vais apprendre à faire du thé. » Il a l’air terrifié par la perspective.','Vous franchissez le seuil avant l’aube. Le dimanche suivant, le thé est exécrable. Vous en reprenez trois fois.',`« Vous reviendrez ? » Il a gardé la main sur le loquet. Vous lui demandez s’il aimerait vous embrasser avant que vous partiez.

— Depuis votre premier pas dans la neige. Dites mon nom, voulez-vous ?

« Dracula. » À la dernière syllabe, ses lèvres trouvent les vôtres. Ses mains glissent lentement dans votre dos et, sous le lin de sa chemise, vous sentez enfin son cœur battre.

Une seconde passe. Puis deux. À la troisième, un second battement. « C’est bien lent », murmurez-vous.

— Vous auriez dû me connaître avant.`);
 const star=end(5,'Un matin sans fin','Vous ouvrez le livre à la dernière page. Il vous tend sa plume. Vous écrivez « Chaque matin, je te demanderai si tu veux rester. » Il ajoute au-dessous « Moi aussi. »','Cent ans plus tard, il vous pose encore la question au réveil. Ce matin, vous prenez la plume. « Encore. »',`Par la septième fenêtre entrent le jour et l’air glacé du matin. Le comte dénoue son col. Sur le lin froissé de sa chemise, le soleil dessine un carré d’or qui remonte lentement vers sa gorge.

— Tu veux rester ?

— Oui. Et toi ?

Il vous tend la main. « Viens. »

La chemise glisse de son épaule et vous découvrez une longue cicatrice, pâle comme la mèche d’argent dans ses cheveux. Il incline la tête pour offrir sa peau à vos lèvres.

Le soleil atteint enfin son visage. Ses bras se resserrent autour de vous. Dans la lumière, tout près de votre bouche, il souffle un petit nuage de buée.`);
 return sc('Le choix de l’aube',`${f.KEY?'Vous tournez la petite clé de cuivre dans la serrure.':'Le comte lève le loquet.'} La septième fenêtre s’ouvre sur Londres. Dracula en libère le passage.

${t>=75?'Ses yeux ont viré au rouge. « Si vous vous approchez maintenant, je ne pourrai plus vous protéger. »':'« Je ne veux plus rien obtenir de vous par magie. Qu’aimeriez-vous que je vous offre ? »'}`,
 q('A','Rentrer à Londres.',leave),
 q('B','S’approcher pour une dernière danse.',t>=75?bite:r.a>=45?night:leave),
 q('C','« Un autre rendez-vous, si vous le voulez aussi. »',love?bond:{...leave,text:'« C’est déjà trop me demander. » Il se range pour vous laisser passer. '+leave.text}),
 q('D','Lui proposer de réécrire ensemble la dernière page.',eternity?star:love?{...bond,text:'« J’ai peur de ce que je pourrais écrire. Commençons par une date. » '+bond.text}:{...leave,text:'« Laissons-la blanche. » Il ne vous regarde pas refermer le livre. '+leave.text},{locked:f.FREE?false:'Le pacte lie toujours le livre'}))
 }
 }
}
