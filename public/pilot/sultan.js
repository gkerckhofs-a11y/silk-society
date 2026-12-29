'use strict';
// Les lanternes du Bosphore. La fête et la romance peuvent réussir indépendamment.
function sultanScene(r,p){
 const i=Number(r.scene.slice(1)),f=r.flags,has=k=>r.locks.includes(k);
 const id=n=>'K'+String(n).padStart(2,'0');
 const sc=(timeLabel,title,body,...choices)=>({timeLabel,title,body,art:id(i),choices:choices.filter(Boolean)});
 const go=(text,a=0,c=0,k=0,key='',clue='')=>({next:id(i+1),text,a,c,locks:k?[k]:[],flags:key?[key]:[],clues:clue?[clue]:[]});
 const q=(id,label,ok,more={})=>({id,label,ok,...more});
 const test=(id,label,stat,dc,ok,fail,more={})=>q(id,label,ok,{stat,dc,fail,confidence:stat==='emp',imageTest:stat==='int',higher:stat==='aud',...more});
 const need=(v,why)=>({locked:v?false:why});
 const custom='Le premier bateau a la préséance. À son passage, les autres s’écartent et saluent de leurs lumières.';
 const hour='« Avez-vous l’heure ? » Répondre non donne à Nadir un quart d’heure de liberté.';
 const fruit='Une moitié pour qui est libre ce matin. L’autre pour qui reviendra demain. Deux places en haut de l’escalier des cuisines.';
 const ferry='Le dernier bac de la soirée est bloqué par le défilé. Son équipage attend sur la rive opposée.';
 const signs='En face, sur la rive du palais, une lampe bleue au bout du ponton et une autre au sommet du mur. On entre quand elles sont l’une au-dessus de l’autre.';
 const signal='Pour que les caïques écartent leurs rames, le premier bateau doit montrer deux éclats blancs puis une lumière fixe.';
 const returnTrip='Nadir déteste qu’on lui laisse gagner le premier coup. Le matin, il veut battre quelqu’un aux ricochets. Apporter un galet plat.';
 switch(i){
 case 0:return sc('Le Bosphore · La terrasse du palais','Un pont qui flotte',`Le sultan vient de mettre un noyau de cerise dans votre main.

— Faites comme si je vous avais remis une pierre précieuse. Nous avons douze spectateurs.

Derrière les vitres, douze paires d’yeux examinent votre paume. Le sultan Nadir, trente-six ans, a le plus grand mal à garder son sérieux. Vous aviez pourtant répété votre révérence sur toute la traversée. Vous n’aviez pas prévu qu’en refermant vos doigts sur son présent, il y laisserait les siens.

Ce soir, pour la fête des deux rives, cent caïques porteront vos lanternes. Depuis la terrasse, on croira voir un pont d’or posé sur le Bosphore.

Pour votre première audience, il vous faut annoncer à Nadir que ce joli pont va barrer la route du dernier bac. Sans ce bateau, les gens du port passeront la nuit sur la mauvaise rive.`,
 q('A','Glisser le noyau dans votre poche après une profonde révérence.',go('Les courtisans prennent bonne note de votre gratitude. « Vous pourriez au moins avoir l’air de trouver le diamant un peu petit. »',1,4)),
 test('B','Examiner la pierre à contre-jour et en négocier la taille.','rus',6,go('« La prochaine sera une prune. » Il dissimule un rire dans le pli de sa manche. Le premier des douze nez vient de s’écraser sur la vitre.',11,6,1),go('Le noyau vous échappe et tombe dans la coupe de l’ambassadeur. « Il a déjà assez de bijoux », soupire Nadir.',2,1)),
 q('C','« Combien de temps dois-je attendre avant de vous demander l’écrin ? »',go('Il saisit votre poignet comme pour contrôler votre pouls. « Remarquable. Personne n’a jamais poussé la plaisanterie plus loin que moi. » Le douzième spectateur s’est levé.',9,7,1)),
 q('D','Faire mine de croquer la pierre devant les douze témoins.',go('Le maître des cérémonies frappe au carreau. Nadir vous retire le noyau. « Je tiens à ce que vous ayez encore toutes vos dents demain. »',6,1)));
 case 1:return sc('La salle d’audience','La première place',`Le maître des cérémonies a fait disposer cent petits bateaux de bois sur le tapis. Nadir attend que le dernier dignitaire ait pris place avant de déjeuner du reste de ses cerises.

— Pour la première embarcation, dit le maître, nous avions prévu la barque de Votre Majesté. Il reste à régler le cas du dernier bac.

Le petit bateau du passeur est à vos pieds, en dehors du tapis. La Cour semble s’accorder sur le fait qu’il fait tache. Nadir pose sa coupe.

— Eh bien ? Vous qui avez dessiné le pont, où mettez-vous le bac ?`,
 q('A','« Au bout de la file. Il attendra. »',go('Le maître des cérémonies range la petite coque dans sa poche. Nadir suit son manège d’un œil songeur.',0,-3)),
 q('B','« Et si Votre Majesté s’en chargeait elle-même ? »',go('Un toussotement fait le tour de la salle. Nadir vous adresse une révérence infime. « Il faudra que j’apprenne à ramer. »',8,1)),
 test('C','Faire expliquer la règle par le plus jeune page.','aud',6,go('Le page écarte les caïques avec ses deux mains pour laisser passer le premier bateau. « C’est lui qu’il nous fallait au conseil », déclare Nadir.',6,10,0,'FIRST',custom),go('Le page se jette à genoux et renverse la flotte. Vous vous retrouvez par terre avec lui à repêcher les figurines.',2,2)),
 q('D','« Avant de répondre, que doit-on au bateau qui ouvre le cortège ? »',go('« Le passage, naturellement. » Le maître écarte les deux rangées de part et d’autre de la nef du sultan. Nadir se penche pour remettre le petit bac à sa place sur le tapis.',4,10,0,'FIRST',custom)));
 case 2:return sc('Le jardin des fontaines','Une question très simple',`Nadir congédie la Cour jusqu’au premier feu. Vous le retrouvez penché au-dessus d’un bassin. Son reflet sourit au vôtre.

— Les trois dernières fois que j’ai demandé l’heure, on a fait venir un horloger, retardé le dîner et renvoyé un homme qui avait le malheur d’être en avance.

Il attend que le dernier courtisan ait disparu dans la galerie.

— Avez-vous l’heure ?`,
 q('A','Chercher des yeux le cadran du jardin.',go('« Vous voyez, vous aussi. » Il vous conduit devant le cadran solaire. Un paon s’est installé sur l’aiguille.',2,4)),
 q('B','« Non. » Attendre au bord du bassin, tout près de lui.',go('« Nous disposons donc d’un quart d’heure. » Il s’assied. « La prochaine fois que vous souhaiterez me voir sans escorte, demandez-moi l’heure. J’ai appris la bonne réponse. »',12,6,2,'HOUR',hour)),
 q('C','« Le temps de vous apprendre à ramer, tout au plus. »',go('Une vague miniature atteint vos souliers. « Le premier cours est à vos frais. » Il retire sa main du bassin.',8,2,has(1)?0:1)),
 test('D','Lire sur son visage la réponse qu’il attend.','emp',6,go('« Non », dites-vous au même instant que lui. Il ferme les yeux. « Un quart d’heure sans horloger. Qu’allez-vous faire de moi ? »',11,9,2,'HOUR',hour),go('Vous hésitez une seconde de trop. Un jardinier vous donne l’heure avec une précision désolante.',2,2)));
 case 3:return sc('La terrasse des figuiers','Le petit déjeuner',`À l’extrémité du jardin, deux marches de pierre donnent sur les cuisines. Nadir prend une figue dans une corbeille et l’ouvre avec les pouces. Une goutte de jus lui coule au poignet.

— La cuisinière me laisse ici une figue chaque matin. Il y a toujours deux assiettes. Elle pense beaucoup de bien de mon pouvoir de séduction.

Il vous tend une moitié du fruit. Il a fait deux parts très inégales et il vous offre la plus petite.`,
 q('A','« Et que faut-il faire pour obtenir la plus grosse part ? »',go('« Revenir demain. La petite est pour qui a un instant de libre. La grosse, pour qui prend la peine de revenir. » Il échange vos parts. « J’aime courir des risques. »',10,7,0,'FIG',fruit)),
 q('B','Accepter la figue et lui tendre votre mouchoir.',go('Il essuie le jus sur son poignet. « Votre chiffre est brodé dans le coin. J’aurai beaucoup de mal à me tromper en vous le rendant. »',5,5)),
 q('C','« Votre cuisinière devrait plutôt vous laisser deux fruits. »',go('« C’est ce qu’elle faisait autrefois. Je me contentais de les manger tous les deux. »',3,2)),
 test('D','Échanger les deux moitiés sous son nez.','rus',6,go('Il se laisse voler, puis vous apprend le prix de la grosse moitié. « Demain matin, ici. J’ai bon appétit et une excellente mémoire. »',12,5,0,'FIG',fruit),go('Vos doigts se rencontrent. La figue tombe sur la marche. Nadir la regarde. « Un beau gâchis pour un si petit larcin. »',4,0)));
 case 4:return sc('Le ponton de marbre','La place vide',`Les premiers caïques quittent le ponton. Des mains retournent vos lanternes pour lire le numéro peint sous le socle. En face, sur l’autre rive, le dernier bac reste à quai.

Nadir a compté les silhouettes massées sous l’auvent.

— Les musiciens, les brodeuses, les garçons qui ont tendu les toiles… Comment les gens qui ont fait notre fête vont-ils rentrer ?

Le maître des cérémonies propose quatre places dans la barque du sultan. Un dernier caïque vous attend, la poupe contre les marches.`,
 q('A','Offrir les quatre places aux plus âgés.',go('« Et les cinquante autres ? » Nadir retrousse ses manches en attendant la réponse.',1,2)),
 q('B','Demander une audience pour le lendemain.',go('Le maître des cérémonies sort son agenda. Nadir le referme du plat de la main. « Pour ce soir, si cela ne vous dérange pas. »',0,-4)),
 q('C','« C’est mon pont qui leur barre la route. Je vais voir la capitaine. Vous venez ? »',go('« Je n’attendais qu’une invitation. » Il demande une cape, réserve le caïque et laisse au maître des cérémonies le soin de s’inventer une explication.',5,13,3,'GUEST',ferry)),
 test('D','Obtenir du maître des cérémonies une inspection immédiate de l’autre rive.','aud',6,go('« Une inspection à deux », précise Nadir. Le maître plie son agenda avec une lenteur admirable.',7,11,3,'GUEST',ferry),go('Le maître veut former une commission. Nadir vous pousse discrètement vers le dernier caïque avant qu’on en nomme les membres.',2,2)));
 case 5:return sc('Entre les deux rives','Le passager du milieu',`Le batelier a laissé la barre à Nadir et garde un œil attentif sur chacune de ses erreurs. À mi-chemin, il lui reprend la barre sans un mot.

Nadir se laisse tomber près de vous. Son épaule contre la vôtre, il regarde les fenêtres du palais devenir des dés à coudre.

— Quand nous débarquerons, faites-moi le plaisir de m’appeler Nadir. Ma mère est la dernière personne qui m’ait demandé de me pousser pour lui laisser voir le paysage.`,
 q('A','« Nadir, poussez-vous un peu. » Puis vous déplacer du même côté que lui.',go('Il recommence le manège jusqu’au bout du banc. « À présent, il va falloir choisir entre me prendre sur vos genoux et perdre votre vue sur le port. » Le batelier étouffe un rire.',10,10,4,'NAME')),
 q('B','« Volontiers, Votre Majesté. »',go('Il vous accorde d’un geste la jouissance de la moitié de son banc et de toute la vue disponible.',4,1)),
 test('C','Prononcer son prénom avec trente-six ans de familiarité.','cha',6,go('« Comme c’est étrange. Encore une fois, je vous prie. » La seconde fois, il vous répond par votre prénom. Vous le reconnaissez à peine.',12,9,4,'NAME'),go('Vous prenez le ton d’un valet de pied annonçant un invité. « Il manque le roulement de tambour », dit-il.',3,1)),
 q('D','« À terre, j’aimerais que vous me présentiez comme une vieille connaissance. »',go('« Nous nous sommes connus dans un naufrage. Il y a douze minutes, quand j’ai pris la barre. » Il vous tend la main pour l’arrivée.',7,5,has(2)?0:2)));
 case 6:return sc('Le marché du port','Une discipline de cour',`Sous les auvents, on grille les derniers poissons du soir. Une marchande aux bras couverts de farine salue ${f.NAME?'Nadir par son prénom, tout comme vous.':'votre compagnon d’un grand « Bonsoir, Nadir ! »'} Elle le connaît depuis qu’il tient debout.

— Attention à vous. Cet homme est imbattable au lancer d’arêtes.

Sur le comptoir, une tasse ébréchée attend le premier projectile. Nadir prend son élan.

— Un gage à qui perd. Vous choisissez lequel.`,
 q('A','« Une place dans votre barque au retour. »',go('L’arête tombe dans la tasse. « Vous l’aviez déjà. Maintenant, c’est vous qui me devez une place dans la vôtre. »',5,3)),
 test('B','« Une revanche, demain matin, sur un terrain que je choisirai. »','aud',6,go('Votre arête atterrit la première. Nadir examine la tasse à hauteur des yeux. « Demain, je demande une autre tasse. Et exactement la même compagnie. »',13,6,5,'REMATCH'),go('Votre arête finit dans le tablier de la marchande. « Je serai l’arbitre demain », décrète-t-elle.',4,1)),
 q('C','Céder la victoire au sultan avant le premier lancer.',go('La marchande emporte la tasse. « On lui fait déjà ce coup-là au palais. » Nadir fait mine de n’avoir rien entendu.',0,-4)),
 q('D','« La permission de vous embrasser. Libre à vous de dire non, même si je gagne. »',go('L’arête de Nadir tombe dans la tasse. La vôtre aussi. « Égalité », dit la marchande. Nadir rapproche son visage du vôtre. « Nous aurons besoin d’un endroit plus tranquille pour nous départager. »',14,5,5,'TIE')));
 case 7:return sc('Le quai des passeurs','Les deux bleues',`La capitaine Sema a roulé ses cheveux gris dans un fichu. À côté du bac, elle apprend à une petite troupe de violonistes à ranger leurs étuis sans condamner l’accès à la barre.

— Mon premier souci, dit-elle en vous voyant arriver, c’est que vos cent lumières d’or m’empêchent de voir les deux seules qui m’intéressent.

Sur la rive du palais, une buée monte de l’eau. Les lanternes commencent à se dédoubler dans l’eau.`,
 q('A','Proposer d’éteindre toutes les lumières, sans exception.',go('« Splendide. Nous trouverons le quai au bruit que fera la coque en le heurtant. » Nadir se cache derrière votre épaule.',1,-1)),
 q('B','« De votre place à la barre, que faudrait-il que je voie ? »',go('Sema vous fait monter à bord. « La bleue du ponton juste au-dessous de la bleue du mur. Si elles sont décalées, c’est que vous foncez dans le jardin de monsieur. » Nadir tient beaucoup à ses figuiers.',4,10,0,'LIGHTS',signs)),
 q('C','Lui demander ce que le premier bateau de la fête a de si particulier.',go('« Quel que soit son pavillon, on lui cède le passage. Il faudrait qu’on m’accorde cet honneur une fois dans ma vie. » Elle le dit en riant. Nadir a cessé de rire.',3,7,has(3)?0:3,'FIRST',custom)),
 test('D','Distinguer les deux lumières dans les fenêtres du palais.','int',6,go('Vous trouvez les deux bleues. Sema vous place à la barre pour vérifier leur alignement. « Si votre ami veut revenir à bord, il pourra s’occuper des étuis. »',6,9,0,'LIGHTS',signs),go('Une des lampes disparaît derrière un volet. « La salle de bains de ma tante », murmure Nadir. Il vous rend la longue-vue.',3,1)));
 case 8:return sc('Le débarcadère','Un feu couleur de lait',`Sur le ponton, une lanterne d’opaline éclaire une couronne de vieilles amarres. Vous la reconnaissez. Elle pendait à l’avant du caïque de Nadir. Le batelier l’a déposée là en allant souper.

Une petite languette de laiton permet de lever et d’abaisser un volet devant la flamme. Sema demande à quoi cela sert.

— À faire saluer le premier bateau, répond Nadir. Ce soir on m’avait réservé cet honneur.

Il prononce la dernière phrase au passé.`,
 q('A','Porter la lampe à la poupe du caïque et attendre le batelier.',go('Nadir décroche de nouveau la lampe. « Si je rentre seul ce soir, j’aurai beaucoup de mal à apprécier la fête. »',1,1)),
 test('B','Retrouver de mémoire le geste du maître des cérémonies.','mys',6,go('Deux éclats puis la lumière fixe. Nadir demande à Sema la faveur de porter son feu à bord.',7,9,0,'LAMP',signal),go('Trois éclats. Un marchand de moules vient prendre votre commande.',3,0)),
 q('C','« Capitaine, accepteriez-vous d’ouvrir la fête à bord du dernier bac ? »',go('« Avec mes passagers ? » Nadir acquiesce. Il vous montre le salut de la lanterne. Deux éclats blancs puis le feu fixe. Sema vous confie le volet.',6,10,0,'LAMP',signal)),
 q('D','Demander à Nadir de ramener les musiciens dans son caïque.',go('« Il nous manquerait encore la place du violoncelle. Et de tous les autres. » Sema réclame tout de même la lanterne pour mieux voir le quai.',0,2)));
 case 9:return sc('À bord du bac','Le troisième feu',`Sema embarque les derniers passagers. Les musiciens rangent leurs archets. Nadir tient la lanterne sous un pan de sa cape, le temps que vos yeux se fassent à la nuit.

Il y a désormais trois points bleus sur l’autre rive. Le plus bas s’allonge et se casse au passage d’une barque. Celui du milieu danse à peine. Le plus haut reste immobile.

— Quand je vous le demanderai, dit Sema, vous me direz si je suis en face de mon ponton. Sur quoi allez-vous vous régler ?`,
 q('A','Sur les deux bleues les plus proches de l’eau.',go('Une vague efface le point le plus bas. « J’ai connu des pilotes qui auraient persisté », dit Sema. Elle dépêche son second à votre poste.',0,1)),
 q('B','« Tenez le cap sur les lumières d’or. »',go('« Elles sont toutes sur des bateaux qui bougent. » Sema vous prête son fichu pour essuyer les embruns sur votre visage.',2,0)),
 test('C','Retrouver la ligne du quai dans la brume.','int',7,go('Vous éliminez le reflet. « Les deux du haut, l’une au-dessus de l’autre. » Sema vous confie le guet.',5,10,0,'AXIS',signs),go('La brume recouvre le parapet. Un violoniste vous remplace au guet. Il possède des lunettes d’une puissance prodigieuse.',0,1)),
 q('D','Sur les deux bleues du haut, à la verticale. La troisième est un reflet.',go('Sema vous fait signe de rester à votre poste. Nadir se place derrière vous, le menton presque à votre épaule. « Et maintenant, est-ce que je vous cache la vue ? »',7,9,0,'AXIS'),need(f.LIGHTS,'Les deux repères de Sema')),
 p.owned.includes('pocketcompass')&&q('E','Incliner le couvercle de la boussole de Noor pour cacher le reflet.',go('Vous masquez le point qui se brise sur les vagues. Les deux autres s’alignent. « Et cette aiguille de travers ? » demande Nadir. « C’est une longue histoire. »',7,9,0,'AXIS',signs),{hint:'Boussole de Noor · conservée'}));
 case 10:{
 const pass=go('Deux éclats, puis le blanc laiteux de l’opaline. Les bateliers répondent les uns après les autres. Cent lanternes s’inclinent de chaque côté du bac. Le premier violon vient de sortir son archet.',5,10,0,'SALUTE');
 return sc('La passe','La première embarcation',`Le premier rang de caïques émerge de la brume. ${f.AXIS?'Vous avez les deux bleues exactement l’une au-dessus de l’autre.':'Le guetteur de Sema annonce que les deux bleues sont en place.'} Un rameur lève son aviron en travers du passage.

Nadir s’apprête à monter sur un banc pour se faire reconnaître. Sema le retient par le bas de sa cape.

— Ce n’est pas à vous de donner les ordres sur ce bateau.

Sans discuter, il vous passe la lampe. La capitaine donne le signal.`,
 q('A','Deux éclats blancs. Laisser ensuite le volet grand ouvert.',pass,need(f.LAMP,'Le salut de la lanterne')),
 q('B','Hisser Nadir sur le banc pour qu’on le reconnaisse.',go('Les rameurs remisent les avirons et s’inclinent. Les caïques à la dérive se heurtent. Sema fait demi-tour et gagne le vieux quai par le large.',0,-8,0,'SHOW')),
 q('C','Demander à Sema de faire le tour par le vieux quai.',go('« On en a vu de pires. » Sema reprend la barre. Le détour coûte une heure, mais tout le monde débarque du bon côté du Bosphore.',1,4)),
 test('D','Faire annoncer le premier bateau par un salut des violons.','cha',6,{...pass,text:'Les violons attaquent le salut du sultan. Tous les avirons se lèvent ensemble. Sema vous aplatit le chapeau d’une claque amicale au passage du premier caïque.'},go('Les premiers rangs prennent la musique pour le début du spectacle. Sema fait route vers le vieux quai en fredonnant entre ses dents.',3,1),f.FIRST?{bonus:1,reason:'Préséance'}:{}));
 }
 case 11:{
 const triumph={...go('« Capitaine Sema, dit Nadir, vous ouvrirez la fête l’an prochain. Et l’année suivante, si le pont existe encore. » Elle négocie une heure plus commode, et l’obtient. Le maître des cérémonies grave un petit B sous le premier bateau.',7,11,0,'FERRY'),win:true};
 return sc('Retour au palais','Le bateau sur le tapis',`${f.SALUTE?'Les musiciens du bac entrent en jouant. Tout le palais les acclame.':'La dernière lanterne est éteinte quand vous arrivez. Les passagers ont regagné leurs maisons à pied depuis le vieux quai.'}

Sema, le maître des cérémonies et vous attendez devant les cent petits bateaux. Nadir a remis sa veste brodée. Son visage a repris cet air de majesté dont il jouait si bien tout à l’heure.

— Je vous ai posé une question avant le départ. Où mettez-vous le bac ?`,
 q('A','« À la place que Sa Majesté aura la bonté de lui donner. »',go('« Madame la capitaine, voilà qui nous met à la merci de mes bontés. » Sema préfère encore réunir les bateliers demain et discuter seule avec eux.',0,-3)),
 q('B','Poser le petit bac en tête. « Là. Avec l’accord de sa capitaine. »',f.SALUTE&&f.AXIS?triumph:go(f.SALUTE?'Sema veut d’abord un guetteur pour les deux feux bleus. « Si mon second est à l’avant, il me manque un bras à l’arrière. » Le conseil ajourne sa décision.':'« Prouvez-moi d’abord qu’on peut lui ouvrir la voie », dit le maître des cérémonies. Sema vous donne rendez-vous au prochain exercice.',4,4)),
 q('C','Proposer de laisser un intervalle entre les bateaux l’an prochain.',go('Le maître des cérémonies sort son mètre. Sema demande s’il a prévu de mesurer le courant aussi. La séance est levée.',1,3)),
 test('D','Donner la parole aux bateliers devant la Cour.','aud',7,f.SALUTE&&f.AXIS?triumph:go('Les bateliers approuvent Sema, mais demandent un autre essai avant de s’engager pour l’an prochain.',5,7),go('Le maître des cérémonies décide que chaque batelier sera entendu individuellement. Sema pousse un long soupir.',1,1)));
 }
 case 12:return sc('Les appartements de Nadir','La règle du jeu',`Nadir a ôté ses souliers. Vous le trouvez assis sur le rebord d’une fenêtre ouverte sur le détroit. Il fait sauter dans sa paume un galet presque plat.${has(5)?' Sa veste brodée bâille sur une chemise défaite au col. « Vous pouvez regarder, dit-il. Cela fait bien deux heures que je ne m’en prive pas. »':''}

— À onze ans, j’ai battu mon frère aux ricochets. Sept rebonds. Le soir, je l’ai vu en faire treize. Mon précepteur lui avait demandé de me laisser gagner.

Il lance la pierre. Vous comptez quatre cercles dans l’eau noire.

— Depuis, dès que je plais à quelqu’un, je me demande toujours qui le lui a demandé.`,
 q('A','« Personne n’oserait me donner un ordre pareil. »',go('« C’est à peu près ce que m’a dit mon frère. » Il vous offre une place sur le rebord.',2,3)),
 test('B','Lui confier la dernière fois que vous avez eu ce doute.','emp',6,go('Vous mettez longtemps à finir votre phrase. Il vous écoute sans vous aider, le genou contre le vôtre. « Demain matin, on joue tous les deux. Vous apporterez votre pierre. »',9,13,6,'STONE',returnTrip),go('Vous commencez par une plaisanterie. Il vous épargne le reste en riant trop tôt.',1,1)),
 q('C','« J’aime votre manière de perdre. Elle me donne envie de recommencer. »',go('« Nous allons avoir de très longues journées. » Il vous tend un galet. Ses doigts s’attardent entre les vôtres.',11,3,has(5)?0:5)),
 q('D','« Je n’ai pas encore décidé si vous me plaisiez assez pour me lever tôt. À quelle heure jouez-vous ? »',go('Il regarde enfin ailleurs que sur l’eau. « À la première figue. Et je deviens odieux si on me laisse gagner. » Il cherche pour vous le plus plat de ses galets.',10,13,6,'STONE',returnTrip)));
 case 13:return sc('Sous les glycines','Sans témoins',`Un parfum de terre mouillée monte du jardin. Nadir s’arrête devant les grandes fenêtres de la terrasse. Les douze fauteuils du salon sont vides.

${f.TIE?'« La marchande n’aime pas les égalités, vous savez. »':f.REMATCH?'« Il faudra retourner au marché. Je vous dois une revanche. »':'« Nous voilà enfin à l’abri des curieux. »'}

Il s’incline tout près de votre joue.

— Puis-je vous embrasser ?`,
 q('A','« Oui. » Le retenir par le revers de sa veste.',go('Vous sentez la broderie d’or imprimer sa trame sur vos doigts. Il vous embrasse doucement, attend, puis découvre avec bonheur que vous avez, vous aussi, l’intention de recommencer.',13,5,has(5)?0:5,'KISS')),
 q('B','« Je préfère que nous en restions là. »',go('« Merci de me l’avoir dit. » Il vous laisse la place de passer et vous raccompagne par l’allée des fontaines.',0,5,0,'STOP')),
 q('C','« Oui, Nadir. Mais d’abord, avez-vous l’heure ? »',go('« Non. » Son premier baiser a le goût des cerises. Au bout d’un moment, un horloger aurait été parfaitement incapable de vous dire combien de quarts d’heure vous avez volés.',14,8,has(5)?0:5,'TIME'),need(f.HOUR,'La question du jardin')),
 q('D','« Pour commencer, racontez-moi ce que vous avez dit à la marchande. »',go('« Que je ne pensais pas avoir la moindre chance. Elle m’a répondu que c’était aussi son avis. » Vous lui prenez le bras.',6,7)));
 case 14:{
 const close=!f.STOP&&!f.SHOW&&has(5)&&r.a>=48&&r.c>=30;
 const love=close&&has(3)&&has(6)&&r.a>=65&&r.c>=63;
 const rare=love&&r.won&&[1,2,4].every(has)&&f.FIG&&f.TIME&&f.NAME&&r.a>=80&&r.c>=79;
 const finish=(end,endTitle,text,epilogue,privateText)=>({end,endTitle,text,epilogue,...(privateText?{privateText}:{})});
 const part=finish(1,'Les douze fenêtres','Nadir salue votre départ avec toute la gravité que la Cour exige de lui. Vous lui rendez la révérence que vous aviez tant répétée.','De la rive opposée, vous reconnaissez le salon aux douze fauteuils. Pour la première fois, vous vous demandez ce que l’on voit de vous à cette distance.');
 const friend=finish(2,'Une tasse ébréchée','« Je vous préviens, j’ai pris des leçons. » Il vous donne rendez-vous jeudi, à la fermeture du marché.','La marchande doit acheter une seconde tasse. Depuis que vous jouez par équipes, il arrive à Nadir de se disputer avec une demi-douzaine de poissonniers avant le souper. Il en est enchanté.');
 const night=finish(3,'Le premier bateau du jour','Il fait signe au batelier de partir. « Le suivant passe dans une heure. J’aimerais beaucoup vous le faire manquer aussi. »','Vous prenez le troisième bateau. Sous le socle de toutes vos futures lanternes, à côté du numéro, vous graverez un petit trois.','Les rideaux se gonflent au-dessus du tapis. Nadir vous regarde défaire le premier bouton de sa veste. « Il y en a vingt-sept. » Vous lui demandez s’il y tient beaucoup.\n\nSon rire se perd dans votre cou. Vous sentez sur votre peau la caresse rêche de sa barbe. Lorsqu’une rame frappe l’eau sous la fenêtre, c’est lui qui vous retient. Vous lui laissez le soin de s’occuper des vingt-six autres.');
 const bond=finish(4,'La maison du ponton','« Gardez ma lanterne. Quand je verrai votre fenêtre allumée, je saurai que je peux venir frapper. » Il vous tend la poignée de laiton.','Un soir, vous rentrez tard. Nadir vous attend sur les marches, la veste pliée sur la pierre pour vous faire une place. Il a fait deux ricochets de plus que vous et a traversé tout le détroit pour vous le dire.','Avant de vous laisser partir, il vous ramène dans ses appartements. Vous posez la lampe derrière le rideau et regardez sur le tissu l’ombre de son profil. Votre index en suit le contour. De l’autre côté du voile, sa bouche vient à la rencontre de votre doigt. Vous sentez la chaleur de son souffle au travers de la soie.\n\n« C’est moi qui devrais vous faire la cour », souffle-t-il. Vous lui proposez d’essayer. Il s’y prend si bien que le soleil est déjà haut quand vous redescendez au ponton.');
 const best=finish(5,'La plus grosse moitié','Il ouvre la main. Un galet plat, une figue intacte et la petite clef de sa lanterne. « Cette fois, je vous donne aussi l’écrin. » Il dépose la lampe entre vos bras et ouvre le fruit avec les pouces.','Vous gagnez neuf matins de suite. Le dixième, il vous bat. Vous le trouvez insupportable jusqu’à midi.\n\nSur la marche des cuisines, la cuisinière a déposé une seule assiette. Vous y trouvez une figue ouverte en deux parts exactement égales. Vous remontez l’escalier en vous disputant la plus grosse.','« Attendez. » Nadir vous entraîne dans ses appartements et ferme la porte du pied. Une mince trace de jus court de votre poignet au creux de la main. Il y pose les lèvres.\n\nD’une épaule à l’autre, vous faites glisser la veste brodée. Sans quitter vos yeux, il en défait le dernier fermoir dans son dos. Le lin blanc se soulève au rythme de sa respiration. Vous y posez la joue. « Il me reste un vœu », dit-il. Vous remontez lentement jusqu’à sa bouche. « C’était celui-là. »\n\nLa lanterne est encore allumée. À travers le verre d’opaline, le premier rayon du matin fait une tache blonde sur sa joue. Vous lui dites tout bas que vous avez l’heure. Il vous embrasse jusqu’à ce que vous l’ayez oubliée.');
 const soft=r.c>=30?friend:part;
 return sc('Le ponton · À l’aube','La seconde moitié',`Sur le ponton lavé à grande eau, Nadir tient la lanterne du caïque. ${r.won?'Sema passe devant vous. Debout à la proue de son bac, elle salue la lampe d’un mouvement de menton.':'Au loin, Sema réunit les rameurs pour une nouvelle tentative.'}

${f.STOP?'« Le marché reste ouvert aux amis », dit Nadir.':f.SHOW?'« Je n’aime guère que l’on me hisse sur un banc. Presque autant que de monter sur un trône. »':'« Les cuisines viennent d’ouvrir. » Il tient quelque chose dans son autre main, derrière son dos.'}

Le batelier vous demande si vous repartez.`,
 q('A','« Revenez me voir ce soir. Je vous laisserai une lumière à ma fenêtre. »',love?bond:soft),
 q('B','« J’ai mon galet. Et vous, Nadir, vous me devez la plus grosse moitié. »',rare?best:love?bond:soft,need(f.FIG&&f.STONE,'La promesse du figuier et le défi des ricochets')),
 q('C','Reprendre le caïque après une dernière révérence.',part),
 q('D','« Je prendrai le bateau suivant. Si vous voulez encore de moi une heure. »',close?night:soft),
 q('E','« Une revanche au marché, entre amis ? »',friend));
 }
 default:throw Error('Rencontre inconnue aux Deux Rives.');
 }
}
