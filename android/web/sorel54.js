// Les Amants des Caraïbes · Gabriel Sorel. The player still paints the scenery.
const episode54={series:'indocile',episode:2,count:6,price:120,
 name:'Le capitaine Gabriel Sorel',short:'Gabriel',gender:'men',place:'La Havane',
 setting:'Le théâtre de la baie',portrait:'I00',shelf:'sagas',gift:'seaglass',
 grade:'Accessible',difficulty:'2/5',title:'Les Fantômes de La Havane',
 hint:'Deux fenêtres brillent sur une toile vieille de vingt ans. Gabriel les a peintes devant vous la semaine dernière.',
 quote:'J’avais oublié la couleur de la porte. Je me souviens très bien du bruit qu’elle faisait quand mon père rentrait.',
 note:'Vous retrouvez Gabriel de votre plein gré. Pour faire voile vers Carthagène, sauvez L’Indocile et terminez l’épilogue. L’amitié vous ouvre aussi la suite.'};
function havane54(r,p){
 const i=Number(r.scene.slice(1)),f=r.flags,has=k=>r.locks.includes(k);
 const prior=r.prior54||prior54(p),ending=prior.ending;
 const id=n=>'I'+String(n).padStart(2,'0');
 const sc=(timeLabel,title,lines,...choices)=>({timeLabel,title,body:lines.filter(Boolean).join('\n\n'),art:i===14&&!r.won?'Irecif':id(i),choices});
 const go=(text,a=0,c=0,k=0,key='',clue='')=>({next:id(i+1),text,a,c,locks:k?[k]:[],flags:key?key.split(' '):[],clues:clue?[clue]:[]});
 const q=(id,label,ok)=>({id,label,ok});
 const test=(id,label,stat,dc,ok,fail)=>({id,label,stat,dc,ok,fail,confidence:stat==='emp',imageTest:stat==='int',higher:stat==='aud'});
 const lights='Pour entrer dans la baie, il faut voir les deux feux blancs du fort l’un au-dessus de l’autre.';
 const warning='Trois éclats bleus, bien séparés. Pour Inès, ce signal signifie « Reste au large ».';
 const blind='La drisse verte descend la nuit peinte. Son épaisse doublure masque la lanterne.';
 const cloth='La voile qui sert de toile vient de la Belle-Claire, le navire du père de Gabriel.';
 const evidence='Tovar assure les cargaisons et rachète pour presque rien ce qui échoue sur le récif.';
 switch(i){
 case 0:return sc('La Havane · Le quai des peintres','Un pirate à vendre',[
 'À La Havane, on vend le capitaine Sorel pour trois pesos. Avec un cadre doré, cinq.',
 '« J’en donne quatre », dites-vous. Le marchand refuse. Une voix derrière votre oreille propose six pesos pour la femme qui a peint l’affiche.',
 'Vous vous retournez. Gabriel a gardé cette façon de sourire qui vous fait rater son portrait depuis le premier jour.',
 'Vous voilà en tournée avec le théâtre de Sainte-Luce. Ninon, votre directrice, vous a envoyée choisir une toile de marine pour la première de ce soir. Gabriel vient d’arriver à cheval. Sa seconde, Inès, ramène L’Indocile par la mer. Vous la retrouverez au port à minuit.',
 [ 'À Sainte-Luce, vous avez sauvé son navire. Vous vous demandez ce qu’il a retenu de vous.',
 'À Sainte-Luce, vous lui aviez souhaité bon vent. Depuis, vous avez refait son nez sur toutes les affiches. Il examine celui-ci avec une certaine appréhension.',
 'Deux œillets rouges dépassent de sa poche. « Mes places de faveur tiennent toujours ? Inès a déjà choisi sa robe. »',
 'Il porte sous le bras un petit paquet de café. « Cette fois, j’ai pensé à vous apporter de quoi remplir les deux tasses. »',
 'Il vous montre le programme de votre tournée. Une petite croix à côté de La Havane. « J’avais dit que je ne manquerais aucun port. »',
 'Il a une touche de vert derrière l’oreille. Il y a huit jours, à Sainte-Luce, vous avez peint votre première toile ensemble. Vous n’êtes pas encore d’accord sur la couleur de la mer.'
 ][ending]
 ],
 q('A','« Sept pesos et je vous arrange le menton. »',go('Il demande un miroir. Le marchand vous propose une réduction à condition de le lui rendre dans cet état.',6,4)),
 q('B','« Pour ce prix-là, vous me devez une séance de pose. »',go('Il enlève son chapeau. « Dites-moi seulement ce que vous voulez que je garde. » Le marchand toussote. Vous aviez oublié sa présence.',9,6,1,'POSE')),
 test('C','Faire monter les enchères sur son sourire.','cha',5,go('Deux marchandes offrent dix pesos. Gabriel se penche. « Elles ne savent pas que celui-là est déjà à vous. »',11,6,1,'POSE'),go('Une marchande propose son perroquet. Gabriel veut savoir s’il chante juste.',4,3)));
 case 1:return sc('Sous les arcades','Le tableau de trop',[
 'Le marchand déroule une toile sur le comptoir. Une petite maison blanche sur une île verte. Deux fenêtres allumées, au ras de la mer. Sous les volets, un bougainvillier a soulevé une dalle.',
 ending===5?'Vous connaissez cette dalle. Sur votre toile à deux, Gabriel vous avait emprunté le plus fin de vos pinceaux pour en relever le coin. Vous lui aviez demandé où se trouvait la maison. « Nulle part. Je viens de l’inventer. »':'Pour la dernière de Sainte-Luce, Gabriel a ajouté une maison à votre décor. Il a insisté pour peindre lui-même cette dalle de travers. « Une maison inventée », vous avait-il assuré.',
 'Vous retournez la toile. La ficelle a laissé une rainure noire dans le bois du châssis. Le marchand appelle sa mère. Elle n’a même pas besoin de regarder.',
 '« Celle-là, je l’ai mise en vente il y a vingt ans. Je m’en souviens, je venais d’enterrer mon mari. »'
 ],
 q('A','Prendre la main de Gabriel sous le comptoir.',go('Il referme ses doigts sur les vôtres. Son pouce remue, une fois, deux fois, comme s’il comptait les fenêtres.',5,9,0,'HAND')),
 q('B','« Vous avez de bien vieilles inventions, capitaine. »',go('Vous attendiez une réplique. Il cherche une chaise.',1,1)),
 test('C','Dater la toile en étudiant ses craquelures.','int',5,go('Le même réseau de fêlures traverse le ciel et la maison. Elle était là dès le premier coup de pinceau.',4,9,0,'AGE','Les deux fenêtres ont été peintes en même temps que le reste du paysage.'),go('Le vernis jauni vous trompe. Gabriel ne bouge toujours pas.',1,3)));
 case 2:return sc('À l’abri du soleil','La troisième marche',[
 '« C’est la chambre où je suis né. »',
 'Gabriel soulève un coin de la toile. « De la cuisine, on montait trois marches. Je m’asseyais sur la troisième pour écouter ma mère chanter. Quand elle oubliait les paroles, elle y mettait les noms des poissons. »',
 'Vous lui demandez où se trouve cette île. « J’avais cinq ans quand on m’en a emmené. J’ai passé trente ans à entrer dans les ports en regardant les maisons. Celle-là, je ne l’ai jamais retrouvée. »',
 f.HAND?'Il vient de s’apercevoir qu’il vous tient encore la main. « Vous en avez besoin pour travailler ? »':'Il laisse retomber la toile. Pour la première fois, vous le voyez sans la moindre défense.'
 ],
 q('A','Lui promettre de retrouver l’île avant ce soir.',go('« J’aurais dû vous rencontrer à six ans. Ça m’aurait épargné des traversées. » Il s’efforce de sourire.',3,1)),
 q('B','Demander combien coûte la toile.',go('La vieille dame approche. « Celle-là se paie en histoires. »',2,5)),
 q('C','« J’aimerais entendre le couplet des poissons. »',go('Il chante tout bas. À la rime entre la lune et le poisson-lune, il se met à rire. La vieille dame fredonne avec lui le dernier vers.',7,10,3,'SONG','La marchande connaît la chanson de la mère de Gabriel.')));
 case 3:return sc('La boutique d’Isabel','Les fantômes du port',[
 'Isabel, la mère du marchand, passe un ongle sous la baguette du cadre. Un morceau de grosse toile dépasse. « La voile de la Belle-Claire. J’en ai tiré six tableaux. »',
 'À quinze ans, Gabriel a attendu son père toute une nuit sur ce quai. La Belle-Claire a touché le récif à l’entrée du port. Une chaloupe est revenue vide. Les familles des douze disparus ont fait peindre les maisons où l’on continuait de les attendre.',
 '« Les fantômes de La Havane, on les appelle. Chaque année, pour eux, on donne une pièce au théâtre de la baie. » C’est la vôtre.',
 f.SONG?'« Sa mère a dessiné l’île de mémoire. J’ai ajouté les couleurs. Elle chantait pour ne pas entendre la cloche du port. »':'« La mère de ce garçon m’a décrit chaque pierre de la maison. À la fin, je pouvais m’y promener les yeux fermés. »',
 'Isabel refuse votre argent. Elle vous propose de vous prêter la toile pour la représentation. Gabriel, lui, aimerait la couper de son cadre.'
 ],
 q('A','Emprunter la toile intacte et faire signer un reçu à Gabriel.',go('Il signe sur votre dos, faute de table libre. Isabel ajoute une consigne. « Une des coutures cache une surprise. Rapportez-moi le cadre et je vous la montrerai. »',6,9,0,'FRAME',cloth)),
 q('B','Demander un croquis et laisser la toile à Isabel.',go('Isabel vous fait cadeau du dessin. « Je passerai au théâtre ce soir avec l’original. » Gabriel enroule le croquis autour de son doigt.',3,5,0,'SKETCH',cloth)),
 test('C','Gagner sa confiance en reconnaissant son point de voilière.','emp',6,go('Vous montrez la couture en arête de poisson. « Vous savez où regarder. » Elle vous confie le cadre et promet de venir vous expliquer ce qu’il contient.',6,10,0,'FRAME SEAM',cloth),go('Elle corrige votre geste. « Regardez bien. Vous essaierez ce soir quand je viendrai avec le tableau. »',2,4,0,'SKETCH')));
 case 4:return sc('Le théâtre de la baie','Les feux du fort',[
 'À flanc de colline, la scène domine la mer. Le vaisseau fantôme de votre décor attend sous les dernières lueurs du jour. À travers les voiles peintes, on entend la vraie mer cogner contre la falaise.',
 'Gabriel s’assied au bord des planches. Loin sur votre droite, deux points blancs viennent de s’allumer, l’un sur le fort, l’autre sur une tour en retrait.',
 '« Du large, quand les deux feux sont exactement l’un au-dessus de l’autre, on file droit entre les récifs. Mon père connaissait cette passe depuis l’enfance. »',
 'Ninon vous désigne un autre point blanc, beaucoup plus près, sur l’entrepôt du riche armateur Tovar. « Notre bienfaiteur a payé les éclairages. Il veut un œil de lumière dans ton bateau. Là, au milieu de la voile. »'
 ],
 q('A','Dessiner les feux du fort et celui de l’entrepôt dans la marge du programme.',go('Gabriel tient le papier contre le vent. Vous marquez aussi la place de la scène, au-dessus de l’entrepôt. Il se penche pour mieux voir et s’attarde près de votre joue.',5,8,0,'PLAN',lights)),
 q('B','Demander à Gabriel si Inès sait entrer de nuit.',go('« Elle pourrait entrer les yeux fermés. Ce qui lui vaudrait d’ailleurs une sérieuse explication avec moi. »',4,4,0,'PILOT',lights)),
 test('C','Estimer la hauteur des feux à l’aide du manche de votre pinceau.','int',5,go('Un trait au charbon pour chaque lumière. Gabriel marque d’une croix votre place au-dessus de l’entrepôt.',5,8,0,'PLAN',lights),go('Il reprend votre pinceau. « Vous mesurez une étoile. Gardez-la, elle nous servira peut-être. »',3,4,0,'STAR',lights)));
 case 5:return sc('Sur l’échelle','La leçon du capitaine',[
 f.POSE?'« Je viens payer ma dette. » Gabriel monte sur votre échelle, le col ouvert. Il a gardé son pantalon.':'Gabriel monte sur l’échelle avec votre boîte de couleurs. Vous lui confiez le large du ciel.',
 'La manche de sa chemise passe et repasse devant vos yeux. La troisième fois, vous la lui retroussez. Il vous tend l’autre bras.',
 'Un machiniste tire sur une corde verte. Une nuit d’encre s’abat entre Gabriel et vous. C’est la toile de fond de l’acte suivant, doublée de gros drap noir. Dans l’obscurité, une bouche chaude cherche votre oreille.',
 '« Je crois qu’il vous reste un peu de bleu sur le nez. »'
 ],
 q('A','Le remercier et sortir de derrière la toile.',go('Vous vous essuyez dans votre manche. Il n’y a pas une trace de bleu. De l’autre côté, Gabriel rit tout seul.',3,4)),
 q('B','« Retirez-le. Avec ce que vous avez sous la main. »',go('Vous sentez la douceur du revers de son poignet. Il tarde à le retirer. Quand la drisse verte remonte la nuit, vous avez chacun une tache au même endroit.',10,6,2,'BLUE',blind)),
 test('C','Lui peindre à l’aveugle une moustache de corsaire.','rus',5,go('Il sort avec une moustache bleu de Prusse absolument parfaite. Ninon vous réclame la même pour son amiral. Vous marquez la corde verte d’un trait bleu.',10,7,2,'BLUE',blind),go('Vous trouvez son menton, son col, votre propre joue. Au retour de la lumière, il réclame un miroir.',4,4)));
 case 6:return sc('Derrière les voiles','Une lanterne de trop',[
 'On apporte le nouvel éclairage de Tovar. C’est une lanterne de marine assez forte pour porter à un mille. Les machinistes l’installent derrière l’ouverture de votre décor, la vitre tournée vers le large.',
 '« Mais le public est de l’autre côté », dites-vous.',
 'Le contremaître vous montre l’ordre de Tovar. À onze heures et demie, il faut ouvrir les volets de la lanterne. La représentation finira à onze heures.',
 'Gabriel soulève la poignée. « Une lampe comme celle-là, Inès la verrait de très loin. » Une seconde après, il regarde l’entrepôt, en contrebas.'
 ],
 q('A','Éteindre aussitôt la mèche.',go('Le contremaître rallume la lampe et empoche la clef. « J’ai ordre de rester là jusqu’à minuit. »',2,2)),
 test('B','Prendre l’empreinte du sceau sur votre pâte à modeler.','rus',6,go('Le cachet de Tovar s’imprime jusque dans les éclats de la cire. Vous relevez aussi l’heure. Gabriel vous fait signe de garder le tout.',4,8,0,'ORDER','Tovar a ordonné d’éclairer le large après la représentation.'),go('Un peu de pâte reste sur le papier. Le contremaître vous éloigne du coude.',1,2)),
 q('C','Vérifier si la nuit peinte passe devant la vitre.',go('Vous laissez filer un pied de corde verte. Le gros drap noir passe entre la lampe et la mer. Gabriel vous aide à glisser le bout de la drisse sous le plancher.',6,8,0,'CORD',blind)));
 case 7:return sc('La place aux orangers','La danse des voleurs',[
 'Un couple traverse la place en dansant. Puis deux, puis dix. La fête a commencé. Dans les coulisses, les hommes de Tovar ont pris la place des machinistes.',
 '« Il faut voir ces lumières depuis la mer », dit Gabriel. « Mon canot est au bout de la rue. Et voilà deux de nos admirateurs. »',
 'Deux hommes en gilet jaune viennent de quitter la porte du théâtre. Ils marchent sur vous. Gabriel ouvre les bras. « La dernière fois que vous m’avez sauvé, j’ai dû apprendre mon texte. Vous avez quelque chose d’un peu plus simple ? »'
 ],
 q('A','Partir chacun de son côté.',go('Vous le retrouvez au troisième oranger, avec un cavalier à vos trousses chacun. « La danse, finalement ? »',1,3)),
 q('B','L’entraîner au milieu des couples en lui laissant croire qu’il mène.',go('Il s’en aperçoit lorsque vous lui faites faire le tour d’une marchande de glaces. « Moi qui me croyais le fléau des mers. » Les deux hommes vous perdent de vue.',9,6,2,'LOST')),
 test('C','Inviter le plus grand des deux hommes et changer de cavalier au refrain.','aud',6,go('Votre cavalier se retrouve à danser avec son camarade. Gabriel vous récupère au vol. Il rit à en perdre le souffle.',10,7,2,'LOST'),go('L’homme vous marche sur le pied. Gabriel vous réclame au nom des intérêts supérieurs de la danse.',3,3)));
 case 8:return sc('Sous les lanternes','Ce que disent les lèvres',[
 f.LOST?'Vos poursuivants cherchent encore du côté du marchand de glaces. Vous pourriez quitter la piste. Aucun de vous deux ne le propose.':'Il faut encore un tour pour que les deux hommes cessent de vous chercher au milieu des couples.',
 'Derrière la nuque de Gabriel, vous apercevez Tovar sous son balcon. Il parle à un homme qui porte la veste des pilotes du port.',
 'Gabriel pose le pouce à la commissure de vos lèvres. Le vieux tour du baiser de théâtre. Du balcon, impossible de voir le jour entre vos deux bouches.',
 ending>=4?'« Je n’avais pas prévu que ce serait si difficile de faire semblant, maintenant. »':ending===2?'« Votre ami a le droit de vous demander ce que vous êtes en train de faire de son cœur ? »':'« Vous voulez savoir ce que je n’ai jamais osé vous demander sur scène ? »'
 ],
 q('A','« Retirez le pouce. Et demandez-moi. »',go('« Est-ce que je peux ? » Vous lui répondez oui. Pendant quelques mesures, vous oubliez le balcon, Tovar et le nom de la danse. À la dernière note, vous tenez toujours son pouce dans votre main.',12,7,5,'KISS')),
 q('B','« Ce soir, j’ai besoin d’un ami. »',go('Il vous fait tourner. « Alors vous en avez un. Et un qui sait compter jusqu’à trois. » Il ne vous marche plus qu’une seule fois sur le pied.',0,11,0,'PALS')),
 q('C','« Gardez-moi cette question pour le retour. »',go('Il baisse la main. « À l’aller, je m’occupe de la barque. Au retour, vous ramez. J’aurai besoin de toute ma concentration. »',6,8,0,'LATER')));
 case 9:return sc('La galerie de Tovar','La part du naufrage',[
 'À la fin de la danse, Tovar applaudit. Il attend que la place se vide pour glisser un papier au pilote. La brise vous l’apporte contre la jupe.',
 'Vous lisez « L’Indocile. Vente des épaves demain à l’aube ». Il y a même une estimation pour votre caisse de décors, celle qui voyage avec Inès.',
 'Le pilote s’enfuit. Tovar vous tend une main chargée de bagues. « Rendez-moi mon brouillon. Une précaution d’assureur. »',
 'Gabriel, à votre oreille. « Cet homme rachète les cargaisons des navires perdus. Donnez-moi une bonne raison de ne pas le jeter à l’eau. »'
 ],
 q('A','« Le fond du port est déjà assez encombré. » Rendre la feuille.',go('Gabriel se mord la lèvre pour ne pas sourire. Tovar déchire la feuille en petits morceaux et siffle ses hommes.',6,4,0,f.ORDER?'SCRAPS PROOF':'SCRAPS',evidence)),
 test('B','Remplacer la feuille par votre programme plié en quatre.','rus',6,go('Tovar empoche la distribution du deuxième acte. Vous glissez son brouillon dans la botte de Gabriel. « À retenir », murmure-t-il.',8,8,0,'PROOF',evidence),go('L’armateur déplie le papier avant de vous laisser partir. Il reprend le sien. Un petit morceau reste pris dans votre ceinture.',2,2,0,f.ORDER?'SCRAPS PROOF':'SCRAPS',evidence)),
 q('C','« J’ai besoin de vous aux rames. » Confier la feuille à la première personne venue.',go('C’est la vendeuse de glaces. Elle lit le nom du navire à haute voix devant ses clients. Tovar recule sous son balcon. « Je garde le papier au frais », vous dit-elle.',6,8,0,'PROOF',evidence)));
 case 10:return sc('Le bassin des pêcheurs','La couleur de l’ordre',[
 'Vous grimpez à bord du canot. Sur la place, les violons attaquent l’ouverture de votre pièce. Pour la première fois de votre vie, vous manquez le lever de votre rideau.',
 '« J’ai envoyé le petit du théâtre prévenir le fort, dit Gabriel. Si le pilote vendu à Tovar le laisse passer, les gardes seront là avant minuit. Je ne parierais pas le bateau dessus. »',
 'Au fond du canot, dans une caisse garnie de paille, trois vitres de lanterne. Une rouge, une blanche, une bleue.',
 '« Avec la bleue, trois éclats bien séparés veulent dire à Inès de rester au large. Un seul, de venir me chercher. »',
 f.PALS?'« Entre amis, on se dit tout. Je n’ai jamais eu aussi peur de devoir rentrer à la nage. »':f.LATER?'« J’en suis à ma sixième façon de vous poser la question. » Il vous tend une rame. « Par pitié, ne me faites pas remarquer que je tourne en rond. »':'Gabriel manque le premier coup d’aviron. « C’est votre faute. Je pensais encore à cette danse. »'
 ],
 q('A','Glisser la vitre bleue dans votre foulard et répéter le signal.',go('De la paume, vous couvrez puis découvrez la lumière trois fois. Gabriel approuve la cadence. Vous gardez la vitre contre vous.',5,9,0,'LENS',warning)),
 q('B','Laisser les vitres dans la caisse pour avoir les mains libres.',go('Vous prenez le second aviron. Le canot file sur l’eau noire. Gabriel reprend tout bas la chanson de sa mère.',5,3,0,'ROW',warning)),
 test('C','Repérer le verre bleu au toucher dans le noir.','int',5,go('Le verre le plus épais porte trois entailles. Gabriel vous aide à le glisser dans votre ceinture.',6,8,0,'LENS',warning),go('À la flamme, votre bleu devient rouge. Vous remettez les trois verres à l’abri.',2,4,0,'ROW',warning)));
 case 11:return sc('À la limite du récif','Deux fois le même port',[
 'Sous l’orage qui monte, la ville s’efface par quartiers. À droite, sur le fort, les deux feux de la passe. À gauche, la lampe blanche de l’entrepôt. Vous laissez le canot dériver le long du récif.',
 'Au dernier salut des comédiens, le contremaître entrouvre un instant les volets de la lanterne pour l’essayer. Depuis cette barque, vous la voyez se poser juste au-dessus du feu de l’entrepôt.',
 'Deux entrées de port parfaitement identiques. Au pied de la seconde, la roche affleure sous votre rame.',
 '« Mon père n’a peut-être jamais manqué la passe », dit Gabriel. « Si on lui en avait montré une autre, à lui aussi ? »',
 f.PLAN?'Vous dépliez le programme. Une goutte tombe sur la croix que vous avez tracée à deux. Il ne pleut pas encore.':'Le bois de l’aviron craque sous ses doigts. Vous le lui retirez doucement.'
 ],
 q('A','« Demi-tour. On enlève la lampe et on le fera payer. »',go('Il acquiesce. Au premier coup de rame, une vague jette la caisse des vitres par-dessus bord. Il en repêche le couvercle.',3,5,0,'REEF LOSTBOX','Les feux du théâtre et de l’entrepôt forment une fausse passe sur le récif.')),
 q('B','« Montrez-moi où vous étiez, cette nuit-là. »',go('Il indique la troisième marche du débarcadère. « Tout le monde me disait de rentrer. Je croyais que si je bougeais, il ne saurait pas où me trouver. » Vous ramenez ensemble la barque au pied du théâtre.',7,12,4,'STEP REEF','Les feux du théâtre et de l’entrepôt forment une fausse passe sur le récif.')),
 test('C','Dessiner les deux passes malgré la houle pour convaincre la garde.','int',6,go('Gabriel guide votre main. À côté du récif, il vous demande d’ajouter le nom du navire de son père. Vous signez ensemble.',5,10,4,'MAP PROOF REEF','Sur votre dessin, le faux alignement aboutit au récif.'),go('Le papier boit l’écume. Vous gardez en tête la place du récif et gagnez la rive.',3,4,0,'REEF','Deux feux trompeurs mènent au récif.')));
 case 12:return sc('Les cintres · Onze heures et demie','La corde verte',[
 'Ninon a fait sortir le public. Le contremaître a verrouillé sa lanterne derrière une grille. Quand vous débouchez sur la scène, le faisceau brille déjà à travers la voile du navire peint.',
 'Un éclair révèle les huniers de L’Indocile au large. Inès vient de virer. Elle suit les mauvais feux.',
 f.CORD?'Sous le plancher, vous retrouvez l’extrémité de la drisse verte. Gabriel retient la lourde toile pour vous laisser le temps de choisir.':'Le vent emmêle les cordes. Gabriel les tend de toutes ses forces. La rouge lève la lune. La verte commande le changement de décor.',
 'Il faut faire disparaître la lumière du théâtre. Un second coup de tonnerre couvre les cris du contremaître.'
 ],
 q('A','Laisser descendre la nuit peinte entre la lampe et la mer.',go('Le gros drap noir tombe en place. La fenêtre s’éteint. En bas, Tovar hurle de relever le rideau. Gabriel attache la corde à la rambarde.',7,8,0,'DARK','La fausse passe n’a plus qu’un seul feu.')),
 q('B','Hisser la lune dorée jusqu’à la lanterne.',go('Le croissant prend le vent et tourne comme une girouette. L’espace d’un instant, vous voyez le récif éclairé comme en plein jour. La lampe brille toujours.',1,1)),
 test('C','Faire décrocher le projecteur en imitant les ordres de Tovar.','aud',6,go('« La garde ! Éteignez tout ! » Le contremaître obéit avant de regarder qui lui parle. Gabriel vous promet un rôle de composition.',8,7,0,'DARK','La lampe de Tovar est éteinte.'),go('« L’habit est plus convaincant que la voix ! » crie le contremaître. Il garde la clef.',2,1)));
 case 13:{
 const victory=(...args)=>({...go(...args),win:true});
 const blast=f.LENS?'Votre vitre bleue est intacte.':f.ROW&&!f.LOSTBOX?'Vous avez remonté la caisse des vitres. Le verre bleu s’est fendu. Il tiendra.':'La caisse a disparu dans le gros temps. Ninon vous tend le verre bleu de sa lanterne de scène.';
 return sc('Sur la scène','Le troisième éclat',[
 'Une bourrasque déchire la voile peinte du vaisseau fantôme. Par la déchirure, vous voyez les fanaux de L’Indocile se rapprocher. Le vent porte les voix des hommes de quart.',
 f.DARK?'La fausse entrée a disparu. Inès a déjà pris son cap. Il faut lui faire donner la barre avant les brisants.':'La lanterne brille encore. Ninon est aux cordes, prête à vous aider. « Laquelle je coupe ? »',
 blast,
 'Gabriel vous tend la lampe de la passerelle. « Inès a les yeux sur nous. À vous, ma peintre. »'
 ],
 q('A','Donner un long éclat bleu et crier le nom d’Inès.',go('Elle vient vous chercher. Le ressac mange votre cri. Le brick gîte brutalement sur bâbord.',0,1,0,'ONE')),
 q('B','Montrer trois fois le bleu, en laissant une seconde de nuit entre les éclats.',f.DARK?
  victory('Un éclat. Deux. Au troisième, les vergues pivotent. La vague éclate sur la roche juste derrière la poupe. Gabriel ne respire à nouveau que lorsqu’Inès vous répond par trois éclats bleus.',9,9,0,'SIGNAL','Inès a reconnu le signal. L’Indocile a évité le récif.'):
  go('Trop près de la lampe blanche, votre bleu se perd dans l’éclat du faux feu. La proue de L’Indocile monte sur la vague. Le bruit qui suit vous coupe le souffle.',2,1)),
 q('C',f.DARK?'Demander à Ninon de garder le feu éteint pendant les trois éclats bleus.':'« La verte, Ninon ! » Faire le signal bleu pendant qu’elle coupe la drisse.',f.CORD||f.BLUE||f.DARK?
  victory(f.DARK?'Ninon monte la garde. Au troisième éclat, le brick change de cap. « Encore un peu, encore… » La voile passe derrière le fort. Vous vous embrassez toutes les deux.':'Ninon fait tomber toute la nuit sur le théâtre. Vous comptez trois éclats bleus. Une seconde passe. Une autre. Puis la voile du brick s’efface derrière la pointe du fort. Inès a viré.',7,10,0,'SIGNAL','Le feu masqué, les trois éclats bleus ont fait virer Inès.'):
  go('Ninon cherche la drisse dans le fouillis de cordes. Lorsqu’elle la trouve, votre troisième éclat se perd déjà dans les embruns. Vous entendez le bois racler la pierre.',1,1)),
 test('D','Gagner le bout du mât de scène pour faire les trois éclats à l’écart du faux feu.','aud',f.LENS?5:7,
  victory('Gabriel cale votre pied dans ses mains. De là-haut, vous envoyez les trois éclats. Inès vous répond. Le brick longe la barre d’écume et retrouve l’eau profonde.',10,8,0,'SIGNAL','Du haut du mât, vous avez sauvé le brick.'),
  go('La toile déchirée se prend dans vos jupes. Gabriel vous rattrape. Le brick, lui, ne peut plus éviter le récif.',1,1)));
 }
 case 14:return sc('Le quai des douanes','Le compte des vivants',[
 r.won?'Une heure après l’orage, L’Indocile entre dans la baie par la passe du fort. Inès, debout sur le pont, lève sa longue-vue à votre santé. « À ma prochaine escale, je vous offre une loge. Et des rideaux bien épais. »':'Les chaloupes ramènent le dernier mousse. Inès fait l’appel deux fois. Tout le monde est là. L’Indocile reste couché sur le récif, la coque ouverte. Les pompes ne suffiront pas.',
 f.PROOF?'Les gardes du fort arrivent avec le petit du théâtre. Les preuves que vous leur remettez leur suffisent pour emmener Tovar. Douze familles attendent de le voir passer.':'Les gardes trouvent la lanterne sous la voile du décor. Le contremaître accepte de parler. Tovar a pris la fuite en laissant au quai sa belle paire de souliers vernis.',
 'Isabel attend près d’un tas de cordages. « Gabriel, il y a vingt ans, une chaloupe est revenue vide. Une autre a été recueillie en mer. J’ai appris ce matin le nom du port où elle est allée. »',
 'Gabriel fait deux pas vers elle, puis revient vous chercher. Il tremble tellement qu’il n’arrive pas à boutonner sa manche.'
 ],
 q('A','Lui tendre votre bras, à lui de choisir le moment de partir.',go('« Deux minutes. » Vous restez à écouter le clapot. Quand il se remet en marche, il a glissé la main au creux de votre bras.',6,9,6,'STAY')),
 q('B','Questionner Isabel sur le quai.',go('« À la lumière, ma belle. Il faut que vous le voyiez. » Gabriel se charge de la lanterne.',2,3)),
 test('C','Faire taire les curieux en leur offrant une révérence de fin de spectacle.','cha',5,go('Ils vous applaudissent. Derrière vos jupes déployées, Gabriel essuie ses yeux. Un instant plus tard il vient saluer avec vous.',8,9,6,'STAY'),go('La foule attend un discours. Inès vous ouvre un passage en criant qu’on sert du café à bord des canots.',3,3)));
 case 15:return sc('La loge de Ninon','Un ourlet pour deux',[
 f.FRAME?'Ninon a sauvé le tableau des deux fenêtres avant la chute du décor. Isabel vous prie de le retourner sur sa table.':'Isabel pose le tableau des deux fenêtres sur la table de la loge, face contre bois.',
 'La marchande vous tend un découseur. « Dans l’ourlet, il y a une poche. Les hommes de la Belle-Claire y laissaient un mot pour leurs femmes. C’est moi qui recousais avant chaque départ. »',
 'Elle pose à côté du cadre un étroit rouleau cacheté. « Ce matin, un garçon m’a apporté ceci de Carthagène. Il dit que les survivants de la seconde chaloupe y ont débarqué. Je voulais d’abord vérifier l’écriture avec vous. »',
 f.SONG?'Gabriel reprend le couplet des poissons. Il a besoin de trois essais pour trouver la première note.':'Gabriel demande à Isabel si elle veut bien lui laisser ouvrir la poche lui-même.',
 'Isabel sort attendre sur le palier. Le bateau du retour part à l’aube. Elle doit rendre sa réponse au garçon avant son départ.'
 ],
 q('A','Couper la couture et lire la première ligne à voix haute.',go('« Ma chère Clara… » Gabriel vous arrête. « Vous pourriez me laisser la suite ? » Vous lui remettez le billet plié.',1,2,0,'READ')),
 q('B','Dégager la première boucle et lui laisser tirer le fil.',go('Vous tenez le vieux morceau de voile pendant qu’il lit. Il finit par se rapprocher pour que vous puissiez voir aussi. « Il signait d’un petit poisson. Vous voyez ? Celui qui mange le point du i. »',8,10,3,'ASK')),
 test('C','Faire apparaître la signature par transparence sans déplier le billet.','int',6,go('Un minuscule poisson frétille sur le papier. Gabriel prend votre main et la pose contre sa joue. « Merci de m’avoir laissé les mots. »',7,11,3,'ASK'),go('La lampe noircit le verre. Vous la reposez et lui laissez lire le billet à sa guise.',2,5)));
 case 16:return sc('Le balcon aux bougainvilliers','Le matin que vous lui devez',[
 'Le rouleau contient une petite peinture, encore souple sous le vernis. Sur le pont d’un bateau, devant les remparts de Carthagène, une mariée tient un bouquet d’oranger. Dans l’angle, le même petit poisson que sur le billet de la Belle-Claire.',
 'Gabriel répond à Isabel par la porte. « Dites au garçon que je reconnais la signature. » Les pas de la vieille dame s’éloignent.',
 f.PALS?'Il vous ouvre le balcon. « Je vais vous demander un service d’ami. J’aimerais que vous me montriez comment on fait naître un ciel. »':f.LATER?'« J’ai fini par trouver ma question sur le chemin du retour. Si je viens ici tous les matins, est-ce qu’un jour je pourrai vous embrasser sans qu’il y ait un public ? »':'« À quoi pensez-vous ? » Il a défait les deux premiers boutons de sa chemise. Il en reste trois. Vous pensez précisément au troisième.',
 'Sur la balustrade, à côté du pinceau de Gabriel, votre feuille de papier est encore blanche. La lune blanchit le papier. Ce sera un lever de soleil de théâtre. Vous avez encore toute la fin de la nuit devant vous.'
 ],
 q('A','Lui offrir le papier et le pinceau. « Le premier ciel est à vous. »',go('Il fait un trait si léger qu’il vous faut vous approcher pour le voir. Il vous montre sa joue. « J’en ai mis là aussi ? »',6,8,6,'GIVE')),
 q('B','Peindre le jour pendant qu’il vous regarde.',go('Vous signez le ciel. « Maintenant je sais pourquoi vous tenez tant à vous lever avant tout le monde. » Il reste jusqu’à la dernière touche.',5,5,0,'STUDIO')),
 q('C',f.PALS?'« À vous la mer. On partagera le ciel. »':f.LATER?'« Oui. Et pour ce matin, je n’ai vendu aucune place. »':'Prendre sa main et guider ensemble le pinceau jusqu’à l’horizon.',go(f.PALS?'À force de vous passer le pinceau, vous réussissez une aube parfaite. Vos quatre mains sont bleues jusqu’aux poignets.':'Il vous embrasse au moment où le pinceau touche le papier. Vous obtenez un magnifique soleil de travers. Gabriel y ajoute deux oiseaux qui volent sur le dos.',10,9,f.PALS?0:5,'SHARE')));
 case 17:{
 const finish=(end,endTitle,text,dawn,privateText,choice='')=>({end,endTitle,text,privateText,caseWon:!!r.won,
  flags:choice?[choice]:[],epilogue:[dawn,
  r.won?'Sur le pont de L’Indocile, Inès accueille votre malle avec les honneurs dus à un amiral. Elle lit le nom du prochain port sur le rouleau. « Carthagène ? Alors il faudrait peut-être regarder la mariée de plus près. »':'À marée basse, Gabriel et Inès retournent au récif. Vous les aidez à sauver ce qui peut l’être. Il vous faudra ramener L’Indocile à bon port pour partir sur les traces du père de Gabriel.',
  r.won?'Sous la lumière du matin, vous reconnaissez enfin le visage de la femme en blanc. Au théâtre de Sainte-Luce, vous l’avez peint sur cent affiches. C’est Ninon, votre directrice.':'',
  r.won?'Vous retournez la peinture. Au dos, en lettres fraîches, une phrase de la même écriture que sur le billet de la Belle-Claire.':'',
  r.won?'« Mon fils, si tu veux me revoir vivant, empêche ce mariage. »':''
 ].filter(Boolean).join('\n\n')});
 const part=finish(1,'Le prix de la traversée','Vous payez votre passage. Gabriel compte les pièces. Il vous en rend une. « Vous avez apporté votre propre cadre. »','Vous retrouvez sur votre malle l’affiche de Sorel, signée de sa main. Il a rectifié lui-même la courbe de son nez.',undefined,'PASSAGE');
 const friend=finish(2,'À parts égales','Il vous serre la main. « Inès dit que vous coûtez moins cher qu’un naufrage. Chez elle, c’est une déclaration. »','Le registre de bord s’enrichit d’une ligne. « Peintre de la compagnie. Consultée sur les courants, les costumes et les questions de goût. »',undefined,'CREW');
 const night=finish(3,'Le troisième bouton','« Je vous laisse compter les minutes. » Gabriel baisse les yeux sur sa chemise. « Ou ce que vous voulez. »','Vous avez gardé un bouton de nacre. Assise sur votre malle, vous le recousez au poignet de votre blouse.','Dans la pénombre de la loge, vous posez la pointe du doigt sur le troisième bouton. « Celui-ci me donne du mal. » Gabriel le défait. Il se montre d’une générosité remarquable avec les deux suivants.\n\nSa peau est encore fraîche de pluie. Vous sentez son ventre se creuser sous votre paume. Il vous attire à lui et le bouton de nacre roule longtemps sur le plancher.','PASSAGE');
 const bond=finish(4,'Les jours de relâche','Il attend encore une seconde avant de vous dire oui. « J’essayais de trouver une réponse spirituelle. Je n’ai rien. » Vous lui proposez d’employer sa bouche autrement.','Au comptoir de l’auberge, Gabriel a demandé deux clefs pour la même chambre. « Pour que vous puissiez toujours rentrer avant moi. »','Les persiennes découpent sur son épaule une bande de lumière. Vous la suivez des lèvres. Il remue un peu pour la faire glisser plus bas. Puis encore un peu.\n\n« Si vous faites encore ça, capitaine… » Il sourit dans vos cheveux. « Je le fais. »','CREW');
 const best=finish(5,'Les deux fenêtres','Vous lui dessinez une maison au creux de la main. Il referme ses doigts sur les vôtres. « Si je la retrouve, je veux que vous soyez la première à y entrer. J’aimerais voir où vous poserez vos pinceaux. »','Au petit déjeuner, Gabriel dessine deux fenêtres pour votre cabine. Vous en voulez une seule, assez grande pour y asseoir deux personnes côte à côte. Inès, consultée, refuse qu’on perce son bateau.','Vous vous réveillez avec une boucle de ses cheveux entre les lèvres. Il vous regarde depuis un moment. « Vous dites des choses intéressantes dans votre sommeil. »\n\nVous glissez une jambe entre les siennes. « Je peux les répéter si vous voulez. » Il effleure du pouce le coin de votre bouche comme le soir de la première. Cette fois, il vous laisse l’embrasser au milieu de votre phrase.','CREW');
 const heat=!f.PALS&&has(5)&&r.a>=43&&r.c>=34;
 const love=heat&&has(3)&&has(6)&&r.a>=60&&r.c>=56;
 const rare=love&&r.won&&[1,2,4].every(has)&&f.ASK&&f.SHARE&&f.PROOF&&r.a>=79&&r.c>=76&&!r.aid34?.used;
 const other=r.c>=38?friend:part;
 const body=[
 r.won?'Sur le quai, on éteint les lanternes. Ninon, qui devait vous y rejoindre, a laissé un billet à l’auberge. « Je pars en avance. Retrouvez-moi à Carthagène. Prenez soin de mes décors. »':'En quittant le théâtre, vous retrouvez Gabriel au débarcadère des chaloupes. Ninon vous fait savoir que la tournée est suspendue jusqu’à ce que vous ayez récupéré vos décors.',
 'Gabriel tend la main pour vous aider à descendre la dernière marche. Vous choisissez de vous y asseoir. Il s’assied à côté de vous.',
 r.won?'« Je vous offre la traversée. Une cabine avec un verrou de votre côté. Pour la première fois, vous allez monter à mon bord de votre plein gré. »':'« Quand mon navire pourra reprendre la mer, je voudrais vous avoir à bord. De votre plein gré, cette fois. »',
 f.PALS?'« Et pour le reste, sommes-nous d’accord sur vos honoraires ? »':'« Voilà pour le capitaine. Maintenant, j’aimerais savoir ce que vous avez décidé de faire de Gabriel. »'
 ];
 if(f.PALS)return sc('Le débarcadère','Le contrat',body,q('A','« À condition de siéger au conseil du bord. »',friend),q('B','Payer le passage comme une voyageuse.',part));
 return sc('Le débarcadère','À bord, de mon plein gré',body,
 q('A','« Quand vous retrouverez la maison, j’aimerais en avoir la clef. »',rare?best:love?bond:other),
 q('B','« Gardez-moi tous vos jours de relâche. »',love?bond:other),
 q('C','Payer le voyage et lui souhaiter bon vent.',part),
 q('D','« Un moment à nous avant de partir. Sans promesse. »',heat?night:other),
 q('E','Lui proposer un contrat de travail, en amis.',friend));
 }
 default:throw Error('Tableau inconnu à La Havane.');
 }
}

function reaction54(r,art){
 if(r.id!=='I')return art;
 const k=r.feedback.src;
 if(k==='I13'&&r.won)return 'Iport';
 if(k==='I10'&&r.flags.LENS)return 'Ibleu';
 if(k==='I16'&&r.won)return 'Isecret';
 return art
}
