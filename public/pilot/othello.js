'use strict';
// Venise. Le rappel des barques et la comédie à deux se jouent séparément.
function othelloScene(r,p){
 const i=+r.scene.slice(1),f=r.flags,has=k=>r.locks.includes(k);
 const id=n=>'O'+String(n).padStart(2,'0');
 const sc=(timeLabel,title,body,...choices)=>({timeLabel,title,body,art:id(i),choices});
 const go=(text,a=0,c=0,k=0,key='',clue='')=>({next:id(i+1),text,a,c,locks:k?[k]:[],flags:key?[key]:[],clues:clue?[clue]:[]});
 const q=(id,label,ok,more={})=>({id,label,ok,...more});
 const test=(id,label,stat,dc,ok,fail,more={})=>q(id,label,ok,{stat,dc,fail,confidence:stat==='emp',imageTest:stat==='int',higher:stat==='aud',...more});
 const proof='Sur le relevé de la lanterne, le faux général croise les bras. Sous ses pieds, la gondole est suspendue à un fil de fer.';
 const mark='La plaque de la fausse gondole porte la marque de la maison Iago, seule rivale des verriers de Murano au concours.';
 const flash='Le rappel des barques se fait au feu rouge. Deux éclats brefs, un long. La grille du canal doit être levée.';
 const lens='Le verre rouge se glisse dans la rainure du fanal du pont. La poignée commande le volet.';
 switch(i){
 case 0:return sc('Venise · Le bal du palais','Le bon profil',`Au carnaval, vous découpez aux ciseaux le profil des invités dans du papier noir. Dix minutes par tête. Voilà neuf minutes que le général Othello vous regarde de face.

— Si je tourne la tête, comment vais-je savoir si je vous plais ?

Derrière les épaules de sa veste bordeaux, le Grand Canal scintille. Le général doit y faire passer les barques des verriers de Murano avant minuit. Une minute de retard et leurs rivaux fabriqueront tous les réverbères de Venise pendant dix ans.

Le général laisse pendre son masque noir au bout d’un doigt. Sur votre tabouret, il a les genoux à hauteur du menton.`,
 q('A','« On vous le dira par écrit. »',go('Il sort un crayon de sa poche. « Dois-je fournir le papier aussi ? »',6,3)),
 test('B','Dessiner de mémoire la ligne de sa bouche.','cha',6,go('« La lèvre du bas me paraît un peu trop sage. » Il y passe la langue. Vous corrigez le trait sous son regard enchanté.',11,5,1),go('Le crayon glisse. « Gardons la moustache. Elle me donne des idées. »',4,3)),
 q('C','« Je sifflerai. Tournez-vous. »',go('Il tourne la tête. Vous sifflez. Sa joue se creuse d’une fossette absente de votre premier dessin. Vous empoignez une seconde feuille.',10,6,1,'WHISTLE')),
 q('D','Lui proposer un siège à sa taille.',go('« Mon prédécesseur n’a pas eu ce privilège. » Vous confirmez que le dogue de la comtesse a posé debout.',4,6)));
 case 1:return sc('Au débarcadère','Un siège pour deux',`Une trompette appelle Othello au poste de garde, de l’autre côté du canal. Vous lui montrez les deux coups de ciseaux qui manquent à son portrait.

— Sur les genoux de qui faut-il s’asseoir pour se faire tirer le portrait pendant une traversée ?

Le gondolier enlève du banc une corbeille de roses et attend la réponse avec un intérêt manifeste. Votre mallette à dessin est déjà à bord.`,
 q('A','« Un peu à gauche. C’est le banc qui va nous porter. »',go('Vous lui faites une place contre vous. Avec les remous, sa cuisse vient cogner doucement la vôtre. Au milieu du canal, l’eau devient lisse et vos jambes restent exactement où elles sont.',10,6,2,'BENCH')),
 q('B','Placer la corbeille de roses entre vous.',go('Il cale votre carton à dessin sur le bord du panier. À la fin de la traversée vous avez un portrait achevé et le parfum des roses aux poignets.',3,8)),
 q('C','Lui faire régler sa séance à l’avance.',go('Il fait miroiter une pièce d’or. « À ce prix, j’aimerais bien que vous me laissiez mes oreilles. »',6,3)),
 test('D','Lui faire une cour si appuyée que le gondolier se retourne.','aud',6,go('Le gondolier vous demande de bien vouloir reprendre du début. Othello vous le redemande tout bas, à l’oreille.',12,5,2),go('Votre seul admirateur vous tourne déjà le dos pour manœuvrer la rame. Othello applaudit pour deux.',4,2)));
 case 2:return sc('Le poste de garde','Les bras en croix',`Une toile blanche tendue au-dessus du poste sert d’écran aux signaux de nuit. Sur la toile se découpe une gondole. À bord, la silhouette d’Othello croise les bras.

À côté de vous, les deux mains du général sont occupées à retenir votre mallette.

— Fermez le canal ! crie le garde.

Au loin, une grille descend dans l’eau. Les bateliers font demi-tour. Leurs feux s’éparpillent dans la brume. Si leurs barques manquent le concours de minuit, la maison Iago emportera le marché sans avoir à allumer une seule de ses lanternes.`,
 q('A','« Avez-vous un frère ? »',go('« Trois sœurs. Et une seule capable de me faire cette farce. Elle est à Florence. » Il saute sur le quai.',6,4)),
 q('B','Ordonner au garde de relever la grille.',go('Le garde obéit à la silhouette au-dessus de sa tête. Othello lui délègue la surveillance de votre corbeille de roses et vous emmène derrière la toile.',1,4)),
 test('C','Comparer ce profil à votre découpage.','int',6,go('Les deux mentons ont le même pli. Le vrai frémit quand vous l’effleurez de la pointe du papier. L’autre garde une immobilité parfaite.',7,9,0,'WIRE'),go('Une risée fait onduler la toile. Les mentons se dédoublent et vos ciseaux manquent de tomber à l’eau.',2,3)),
 q('D','Suivre des yeux le fil qui dépasse de la proue.',go('Le fil file jusqu’en haut de la toile. Un gondolier debout dans une coque suspendue en l’air ! « Chez moi, quand une barque vole, c’est qu’on joue la comédie. » Othello vous tend le bras.',6,10,0,'WIRE')));
 case 3:return sc('Derrière la toile','Une tête de rechange',`Othello soulève le rideau. Une lanterne magique de laiton projette le profil découpé d’un homme dans une gondole. À chaque tour de manivelle, un ressort lui fait croiser les bras.

En vous voyant, le machiniste lâche sa manivelle et se sauve. Vous entendez les bottes du garde à sa poursuite.

— Il nous faut un témoin. Le plus plat possible.

${f.WIRE?'Le fil de fer jette sur la toile une ombre plus fine qu’un cheveu.':'Le faux général salue pour la dernière fois.'}`,
 q('A','Souffler la lampe pour interrompre le signal.',go('Tout le canal disparaît d’un coup. Othello s’immobilise à côté de vous. « C’était une occasion magnifique de nous éclipser. »',7,2)),
 test('B','Reproduire la machine d’un seul trait dans votre carnet.','int',6,go('Vous dessinez jusqu’au fil de fer de la gondole. « Laissez-moi ce croquis. Mon sergent va enfin comprendre comment j’ai traversé un canal à pied sec. »',5,11,0,'PRINT',proof),go('Votre coude bouscule la lampe. Le nez du général s’allonge démesurément et vous manquez de gâcher la feuille en riant.',4,2),p.access==='monocle'?{bonus:1,reason:'Monocle'}:{}),
 q('C','Intercepter le faisceau avec une feuille blanche. Calquer les contours.',go('Othello tient la feuille. Vous suivez le profil au crayon. Il n’y a plus entre vous que l’épaisseur du papier quand vous lui demandez tout bas un peu plus de lumière.',7,10,0,'PRINT',proof)),
 q('D','Faire danser le pantin au-dessus de l’eau.',go('L’ordre de fermer le canal se termine par un joli pas de gavotte. Le garde revient avec le machiniste par le col, au beau milieu du salut.',9,1)));
 case 4:return sc('La loge du barbier','Les oreilles du miroir',`Le garde a emmené le machiniste. Dans la loge voisine, Othello enlève à son col une épingle brûlante. On entend le barbier qui aiguise son rasoir derrière la cloison.

— Le dimanche, dans une verrerie de Murano, je fais jouer des ombres. J’y tiens le rôle de la lune. Pour ma famille et quelques intimes.

Il pose le masque contre un miroir embué. Vous distinguez derrière son épaule un œil rond à la hauteur du trou de serrure.

— Mon premier spectateur indiscret. Vous voyez pourquoi je préfère jouer sous un autre nom ?`,
 q('A','« Une lune avec des galons, quelle trouvaille ! »',go('Le grincement du rasoir s’interrompt. Othello regarde le trou de serrure. « À midi demain, nous saurons ce que le barbier a retenu. »',6,-2)),
 q('B','Écrire dans la buée « On cherche une étoile ? »',go('Il efface le point d’interrogation. Puis il dessine une toute petite étoile contre le croissant de lune, à l’endroit précis où vous auriez mis vos lèvres.',9,12,3,'STAR')),
 q('C','Couvrir le trou de serrure avec le masque.',go('« Un balcon libre pour dimanche », constate Othello. Il vous apprend comment fabriquer une lune avec une orange et un clou.',4,9,3,'MASK')),
 test('D','Lancer le barbier sur la piste d’un ténor célèbre.','rus',6,go('Le barbier s’en va répandre la nouvelle. Othello essaie une vocalise. Sa carrière de ténor prend fin à la deuxième note.',8,10,3,'TENOR'),go('« Justement, il est dans mon fauteuil ! » crie le barbier. Othello vous aide à pousser le verrou.',4,3)));
 case 5:return sc('Sur le quai','La griffe du lion',`L’officier de garde vous apporte les pièces de la machine. À côté du pantin, une plaque de verre rouge ébréchée porte un lion ailé. Othello détache de sa veste une broche en forme de lion, de la même couleur.

— Agata, la maîtresse verrière, me l’a donné à la première de ma pièce. Si je rentre sans, elle me coupe les vivres.

Le dessin du lion est à moitié caché par la monture de la plaque. ${f.PRINT?'Vous disposez à côté votre relevé de la lanterne.':'Le garde attend son rapport, plume à la main.'}`,
 q('A','Glisser la pointe des ciseaux sous la monture.',go('Le cuivre se soulève. Sous la patte du lion apparaît la signature de la maison Iago. Le garde l’inscrit dans son rapport. « Vous auriez raison des sept serrures de mon bureau », murmure Othello.',6,11,4,'SEAL',mark)),
 q('B','Rendre les pièces au garde sous scellés.',go('Le garde enferme le tout dans sa boîte à documents. La serrure se referme avec un soupir de satisfaction.',1,6)),
 q('C','Rattacher la broche au revers du général.',go('Vous retenez du bout des doigts la chaleur du verre. « Vous l’avez fixée à ma chemise aussi. » Il vous laisse recommencer.',11,3)),
 test('D','Faire apparaître la gravure avec un peu de poudre de riz.','mys',6,go('La poudre se loge dans les lettres d’une signature. Iago. Le garde vous laisse souffler sur son rapport pour en sécher l’encre.',5,11,4,'SEAL',mark),go('Othello ressort de votre nuage de poudre avec les cils tout blancs. Le garde lui passe un mouchoir.',5,1)));
 case 6:return sc('La lagune · Route de Murano','À la poursuite des feux',`Othello ordonne au garde de faire lever la grille. Il reste à rappeler les équipages, dispersés dans la brume. Seule Agata connaît le signal de ses barques.

Vous prenez chacun une rame. Sous les coups réguliers du général, sa chemise blanche commence à dessiner le relief de son épaule.

— Dimanche, je joue devant douze personnes. Onze sont de ma famille. Il y a toujours un oncle qui s’endort au deuxième acte.

La dernière lumière du palais s’éloigne derrière vous.`,
 q('A','« Je pourrais tenir le rôle de l’oncle. »',go('« Très bien. Il ronfle en fa et s’éveille au tintement des verres. » On vous fait passer une brève audition.',8,5)),
 test('B','Ramener la gondole dans le sillage d’une barque de pêche.','aud',6,go('Vous gagnez un bon quart d’heure et une promesse de matinée sur la lagune. « Sans rames », précise Othello. « Cette fois, je paie le gondolier. »',10,7,2),go('Vous attrapez une botte de fenouil à la dérive. Othello salue votre premier exploit de pêche.',3,4)),
 q('C','Lui demander qui occupe la douzième place.',go('« Un critique assez sévère. Le chat d’Agata. Il a fait disparaître trois de mes oiseaux en papier. »',5,8)),
 q('D','« Devant le public de votre choix, sous le nom de votre choix. »',go('Il arrête de ramer un instant. « Vous auriez le droit d’en rire. » Vous attendez. « Je vais vous avouer une chose. J’ai beaucoup plus peur de ces douze personnes que de tout le Sénat. »',7,12,3,'QUIET')));
 case 7:return sc('Murano · La verrerie','Les leçons d’Agata',`Des dragons de verre refroidissent dans le sable. Devant le four, Agata fait les cent pas, une lampe rouge à la main. Othello reçoit deux baisers sonores et une sévère réprimande pour avoir laissé fermer le canal.

${f.SEAL?'Au nom de son concurrent Iago, Agata manque de jeter sa lampe par terre.':'Elle se promet d’aller examiner la machine de ses propres yeux.'}

— Vous avez bien mon rouge ? dit-elle en tendant à Othello un disque de verre. Il faut donner le rappel du haut du pont. Ma lampe n’éclairera jamais toute la lagune. Servez-vous du grand fanal.

La première goutte de pluie grésille à vos pieds.`,
 q('A','Partir tout de suite faire briller le disque rouge.',go('Agata vous rattrape par la manche. « C’est une langue, la lumière. Vous avez l’intention de leur dire quoi ? » Elle vous fourre dans la poche un croquis plié en quatre.',2,3,0,'SKETCH')),
 q('B','« Montrez-moi le rappel sur votre lampe. »',go('Deux éclats brefs, un long. Vous répétez après Agata. Au second essai, Othello vous répond d’un battement de cils si exagéré qu’elle le menace de la pince à feu.',7,10,0,'FLASH',flash)),
 test('C','Déchiffrer la suite de points et de traits gravés sur la lampe.','int',6,go('Deux points, un trait. Vous actionnez le volet et toutes les têtes se lèvent. « Voilà. J’ai enfin trouvé quelqu’un qui écoute », déclare Agata en regardant le général.',6,11,0,'FLASH',flash),go('À votre quatrième clignotement, un homme ouvre une fenêtre. « Laissez donc les gens dormir ! » Agata glisse un dessin dans votre poche.',2,3,0,'SKETCH')),
 q('D','Demander à Othello d’apprendre le signal avec vous.',go('Sur la paume ouverte du général, vous battez ensemble le rythme que vous montre Agata. Deux petites pressions, une longue. Il ferme les doigts.',10,7,0,'FLASH',flash)));
 case 8:return sc('Le passage couvert','Un oiseau sur la peau',`Le chemin du pont passe sous une voûte de brique. Devant une lucarne éclairée du feu des fours, Othello croise les pouces. Sur le mur, une aile se déploie. Puis une autre.

— Il cherche un perchoir.

L’oiseau se pose à la naissance de votre cou. Vous sentez sur votre nuque le souffle tiède qui accompagne son vol. Quand vous vous retournez, les mains d’Othello sont toujours levées. Vous voyez très bien sa bouche.

— Il peut repartir.`,
 q('A','« Qu’il reste. Et vous, pourriez-vous m’embrasser ? »',go('Il fait un pas. L’oiseau se défait et vous sentez une main sur votre joue, l’autre contre vos reins. À la fin du baiser c’est vous qui le retenez un instant par les galons de sa veste. « Il a fait son nid », murmure Othello.',15,8,5,'KISS')),
 q('B','« J’aimerais rester tout près. Sans baiser. »',go('Vous appuyez votre front contre sa joue. Il reste immobile. Sur le mur, les deux ailes se mettent à trembler. « Du vent sous cette voûte ? » dites-vous. « Une tempête. »',10,11,5,'BREEZE')),
 q('C','« J’aimerais que nous restions amis. »',go('Il replie une aile. « Entre amis, est-ce que vous sauriez m’apprendre à faire un lapin ? Le mien a toujours l’air d’un évêque. » Vous lui redressez les deux oreilles.',0,11,0,'PALS')),
 q('D','Lui indiquer le chemin du pont.',go('L’oiseau prend la tête du cortège. Vous franchissez la dernière arcade sous sa protection.',1,6)));
 case 9:return sc('Au pied du pont','Le volet du fanal',`Un grincement de chaîne. La grille se lève et s’égoutte au-dessus du canal vide. De l’autre côté du pont, la brume cache jusqu’aux mâts des barques.

Le gardien vous tend le fanal. Deux fentes se croisent dans l’épaisse monture de cuivre. ${f.FLASH?'Vous vous rappelez le rythme du signal.':'Sur le croquis d’Agata, un dessin de barque côtoie deux points et un trait.'}

— Quand la grille aura fini de monter, je vous ferai signe. Jusque-là, gardez le volet fermé.`,
 q('A','Tenir le verre devant la flamme, à bout de bras.',go('L’air brûlant vous oblige à reculer. Othello retient le disque et vous le rend dans un pan de sa veste.',3,5)),
 test('B','Faire coulisser le disque sans dévisser la monture.','rus',6,go('Une rainure au bord poli accueille le verre. La poignée du volet tourne sans résistance. Vous la confiez à Othello.',5,11,4,'LENS',lens),go('Le disque bute sur une vis. Une manœuvre bien sentie vous vaut une belle traînée de suie sur le nez.',4,2)),
 q('C','Suivre du doigt la rainure usée par les autres disques.',go('Le verre se loge dans la gorge du cuivre avec un petit déclic. D’une seule main vous pouvez maintenant manœuvrer le volet. « N’y touchez surtout plus », sourit Othello lorsque vous manquez d’éclairer le gardien en plein visage.',6,9,4,'LENS',lens)),
 q('D','Plier votre carton à dessin pour en faire un volet de fortune.',go('Le vent le gonfle comme une voile. À deux, avec un peu de chance, vous pourriez le tenir en place.',5,4)));
 case 10:return sc('Sur le pont · Sous la pluie','Le droit de passage',`La chaîne remonte à la vitesse d’un escargot. Othello s’abrite sous l’arche. Au-dessus de sa veste mouillée, une goutte glisse jusqu’au creux de sa gorge. Il vous regarde puis déclame, la main sur le cœur.

« Je suis la lune et je demande
À ce vieux pont qui barre l’eau
De me laisser, pour une amande,
Passer ce soir sous son manteau. »

Vous attendez la suite. Il attend aussi. Une goutte lui tombe sur le nez.`,
 q('A','Applaudir sa tirade.',go('Il salue, un peu surpris. « Si je vous disais que le pont a le meilleur rôle ? » Au loin, le bruit de la chaîne se fait plus lent.',5,4)),
 q('B','Faire parler le pont. « Deux amandes. Et je garde le manteau. »',go(f.PALS?'« Deux amandes ? Un vol de grand chemin ! » La lune tente de vous amadouer en vous offrant un morceau de son croissant. Vous négociez jusqu’à la dernière miette.':'Il éclate de rire. « Je n’ai que mes deux mains. » Il vous les présente, paumes en l’air. Vous en examinez une, puis l’autre. « Le pont vous fait crédit jusqu’à dimanche. »',11,10,0,'DUET')),
 test('C','Improviser la réponse du pont en vers.','cha',6,go('« La lune a beau faire la belle, ici l’on paie en mirabelles. » Othello s’incline. « Enfin quelqu’un qui me répond ! » Vous entamez la deuxième scène.',12,10,0,'DUET'),go('Vous cherchez une rime à « manteau ». Vous trouvez « bateau » au moment précis où il vous souffle « gâteau ». Vous voilà en pleine discussion sur la suite du souper.',4,4)),
 q('D','« Moi, le pont, je vous laisse passer. À charge de revenir. »',go('« Me voici donc à peine arrivé et déjà de retour. » La lune fait le tour du pilier et se retrouve face à vous. Vous lui demandez un autre tour, pour le plaisir de la voir revenir.',8,10,0,'DUET')));
 case 11:{
 const home={...go('Deux éclats brefs. Un long. Une réponse rouge perce la brume. Puis une seconde, dix autres. À vos pieds, les dragons de Murano glissent sous la grille, des flammes au fond de la gorge. Quand le dernier passe, il reste six minutes avant minuit. Othello pousse un sifflement qui réveille toute la rive.',7,12,0,'REGATTA'),win:true};
 const late=go('Un seul feu répond. Le temps de retrouver toutes les barques, les douze coups ont sonné. Agata fait installer les dragons sur le quai. Dès qu’ils s’allument, les fenêtres de Murano s’ouvrent une à une. Le jury a déjà choisi son fournisseur.',3,4);
 return sc('Le fanal du pont','Le rappel',`Le gardien lève le bras. La voie est libre.

${f.LENS?'Le verre rouge est en place.':'Il faut tenir le verre contre la lampe, en plein vent.'} ${f.FLASH?'Vous retrouvez le rythme appris à la verrerie.':'Vous relisez en hâte le croquis d’Agata.'}

— À vous, dit Othello.

Dans le brouillard une voix appelle. Le dernier bateau pourrait être à portée de main ou au bout de la lagune.`,
 q('A','Garder le feu rouge allumé en continu.',late),
 test('B','À deux, reproduire le signal en faisant écran avec la veste.','aud',7,home,late,f.FLASH||f.LENS?{bonus:1,reason:'Les préparatifs du rappel'}:{}),
 q('C','Lancer un long éclair suivi de deux brefs.',{...late,text:'La dernière barque fait demi-tour. Vous inversez le signal. Lorsque tout le monde a compris la manœuvre, le jury a déjà rendu sa décision. Agata console les équipages en faisant allumer les dragons sur son propre quai.'}),
 q('D','Actionner le volet. Deux éclats brefs, un long.',home,{locked:f.LENS&&f.FLASH?false:'Un disque bien ajusté et le signal appris à la verrerie'}));
 }
 case 12:return sc('La loggia d’Agata','À l’affiche',`${r.won?'Une fusée verte au-dessus du palais annonce l’arrivée des verriers au concours.':'Les reflets des dragons rangés sur le quai jouent au plafond de la loggia.'} ${f.SEAL&&f.PRINT?'Dans le rapport qui attend le jury, votre relevé et la plaque signée par Iago tiennent sur la même page.':'Le garde a convoqué le machiniste pour le lendemain matin.'}

Othello a laissé sécher sa veste sur le dossier d’une chaise. En manches de chemise, entre les rideaux couleur de crème, il vous montre l’affiche de sa pièce.

LA GONDOLE SANS OMBRE
Comédie pour la lune et un pont qui parle

Sous le titre, de la place pour deux noms.

— Si je signe, demain tout Venise saura que le général passe ses dimanches à se promener avec une orange sur la tête.`,
 q('A','« Qu’est-ce qui vous ferait le plus peur demain ? »',go('« Que personne ne vienne. » Il retourne le papier. Au dos, douze places numérotées. Il en ajoute une treizième, à côté du chat.',5,13,6,'SEAT')),
 q('B','Lui proposer un nom de scène très distingué.',go('« Le chevalier de la Pleine Lune ? C’est beaucoup d’honneur pour un acteur qui tient dans une corbeille de fruits. » Il note tout de même le nom.',5,4)),
 q('C','Signer de votre nom. Lui tendre la plume et le laisser choisir.',go('Il regarde votre signature et libère un long soupir. « J’avais peur de signer tout seul. » Sa plume accroche le papier à la deuxième lettre. Au bas de l’affiche on lit Othello, avec une minuscule étoile en guise de tache d’encre.',9,13,6,'BILL')),
 test('D','Lui avouer votre trac devant votre premier modèle.','emp',6,go('« J’ai découpé son oreille à l’envers. » Il examine prudemment son portrait puis avoue avoir mis le feu à sa première lune. « Depuis, je pèle toujours mes oranges au-dessus d’une cuvette. »',8,12,6,'NERVES'),go('Vous aviez préparé cette histoire et vous en oubliez la fin. Il vous passe un verre d’eau. « Nous avons le temps. »',4,4)));
 case 13:{
 if(f.PALS)return sc('Le petit théâtre','Le premier rang',`Il tend un drap entre deux piliers. Derrière le drap se dressent trois ponts, deux clochers, une gondole et une queue de chat bien vivante.

— Mon associé a une fâcheuse tendance à se réserver le devant de la scène. Comme vous êtes de mes amis, je peux vous confier la distribution.

Le chat s’installe sur la lune.`,
 q('A','Confier au chat le rôle de la nuit.',go('Une nuit pourvue d’une queue qui fouette les cheminées. Othello lui accorde le premier rôle.',0,9)),
 q('B','Lui offrir un premier rang sur vos genoux.',go('Le critique musical ronronne si fort que le général est obligé de doubler le ton.',0,8)),
 q('C','Découper une souris dans le papier noir.',go('Il vous faut quatre souris et la doublure de la cinquième pour venir à bout de son appétit de théâtre.',0,8)),
 q('D','Faire de l’éclipse le premier acte.',go('Othello vous charge de prévenir son oncle que la pièce commencera désormais dans le noir. L’oncle en sera ravi.',0,7)));
 const yes=(text,key)=>go(text,11,11,5,key);
 return sc('Le petit théâtre','Le côté du drap',`Un drap tendu entre deux piliers sépare le petit théâtre en deux. D’un côté, une rangée de chaises pliantes. De l’autre, la lampe et Othello.

${has(5)?'À travers la toile, vous devinez le V profond de sa chemise. Il lève la main et vous en reconnaissez la forme avant même que le premier oiseau n’apparaisse.':'Il allume la rampe et vous indique un petit pont de carton dont il manque une arche.'}

— Je voudrais que vous veniez de mon côté. Pour la suite, j’aimerais que vous me disiez ce qui vous ferait plaisir.`,
 q('A','« Embrassez-moi là où s’était posé votre oiseau. »',yes('Il écarte le drap. Sa main se pose sur votre taille et sa bouche à la naissance de votre cou. Vous tournez la tête. Il s’interrompt à une largeur de lèvre des vôtres. « Et maintenant ? » Vous lui donnez la réponse qu’il attendait.','SILK')),
 q('B','« Une comédie entre amis, pour nous deux. »',go('Il vous donne la lune au bout d’une baguette. « Je serai le pont, ce soir. » Vous échangez les rôles jusqu’à ce que le chat, lassé de vos représentations, aille dormir ailleurs.',0,10,0,'PALS')),
 q('C','« J’aimerais vous plaire sans un seul baiser ce soir. »',yes('« Vous avez de l’avance. » De part et d’autre de la toile, vous approchez les mains. Quand vos doigts se rejoignent dans le lin, il vous avoue qu’il a perdu le fil de la pièce. Vous aussi.','LINEN')),
 q('D','« Une valse. Tenez-moi de très près. »',yes('Votre main remonte le long de son dos. À travers le lin, sous les muscles qui roulent à chaque pas, la chaleur est vive. Sur un accord imaginaire, il vous fait tourner. « Encore ? » Vous serrez sa taille des deux bras.','WALTZ')));
 }
 case 14:{
 const close=!f.PALS&&has(5)&&r.a>=48&&r.c>=36;
 const love=close&&(has(1)||f.BENCH)&&f.QUIET&&has(3)&&has(6)&&f.DUET&&r.a>=65&&r.c>=61;
 const rare=love&&r.won&&[1,2,4].every(has)&&f.BILL&&f.PRINT&&f.SEAL&&r.a>=82&&r.c>=79;
 const finish=(end,endTitle,text,epilogue,privateText)=>({end,endTitle,text,epilogue,...(privateText?{privateText}:{})});
 const part=finish(1,'Un profil de passage','Vous avez un bateau à prendre, et la prochaine ville du carnaval vous attend. Au bas du portrait, vous inscrivez son nom. Au dos, la date de votre départ.','Au printemps, un barbier de Venise vous adresse une commande. On réclame partout le portrait d’un général assis sur un tabouret beaucoup trop bas. Vous répondez que le seul exemplaire se trouve déjà à Venise.');
 const friend=finish(2,'La troupe du chat','« Marché conclu. Une part pour vous, une pour moi. La troisième en sardines. » Il vous serre la main sur ce contrat magnifique.','Le premier dimanche, vous jouez devant douze personnes. Le mois suivant, Agata abat une cloison. L’oncle d’Othello, réveillé par les travaux, est le seul à se plaindre de votre succès.');
 const touch=f.LINEN?'Il noue à votre poignet une bande du drap. Vous lui rendez la pareille, doigts tremblants. Entre vous, deux pouces de lin, juste assez pour que vous sentiez son pouls contre le vôtre.':f.WALTZ?'Il conduit la valse sur trois dalles de marbre. Sur la deuxième vous lui demandez de rester. Sa main descend au creux de vos reins. Il y a tout juste assez de place pour vous deux.':'Il vous tend son cou, à l’endroit où le petit oiseau s’était posé sur le vôtre. « À mon tour. » À la première caresse de vos lèvres, vous le sentez qui cherche à tâtons un appui sur le mur.';
 const night=finish(3,'Le premier bateau du jour','Othello lit l’horaire cloué sur le ponton. « Pouvons-nous au moins manquer celui de six heures ? » Vous retournez l’ardoise.','Il repart à sept heures, sa veste soigneusement boutonnée de travers. De cette aube sans lendemain, vous gardez le souvenir délicieux d’un homme capable de faire taire un quai entier et de rire si fort contre votre épaule.',touch+'\n\nLa première cloche du matin vous surprend sur le banc de la loggia. Vous avez les jambes en travers des siennes. Il vous demande la permission de se lever pour aller fermer la porte. « Si vous trouvez le moyen de revenir exactement à cette place. » Il mesure la distance à la main. Deux fois.');
 const bond=finish(4,'Les jours où la lune se couche','« Dimanche est beaucoup trop loin. Si nous commencions ce matin, par le chemin du retour ? » Il fixe le lion ailé à votre revers.','Othello vient chaque soir chercher son portrait. Vous en avez déjà découpé vingt-trois, toujours de profil. Quand il se tourne vers vous, il vous est encore parfaitement impossible de travailler.',touch+'\n\nLe jour passe à travers le verre rouge et pose une tache de lumière sur sa chemise. Vous faites bouger le petit lion du bout du doigt. Othello retient son souffle quand la lumière atteint le creux de sa gorge. « Vous pourriez aussi essayer avec la main. »');
 const best=finish(5,'Le pont et la lune','« Vous avez signé pour une représentation », souffle Othello. « Et voilà que j’ai envie de vieillir avec vous. » Vous agrafez vous-même le lion rouge à votre revers. « Commençons par dimanche. »','Tous les dimanches, sous les réverbères que les verriers de Murano ont imaginés pour votre théâtre, la lune vient demander passage. Othello invente chaque soir une offre plus folle. Vous exigez toujours de le voir revenir.\n\nUn soir, dans la salle comble, son oncle reste éveillé jusqu’au dernier mot.',touch+'\n\nSur le drap, la ligne de son épaule rejoint la vôtre. Le premier bouton de sa chemise a cédé sous vos doigts. Vous vous arrêtez. « J’avais une réplique », dit-il. Vous lui laissez le temps de la retrouver.\n\nLe soleil se lève et efface vos ombres.\n\n« J’ai oublié. »');
 const soft=r.c>=32?{...friend,text:'« Voilà une réplique que je ne suis pas prêt à vous donner. » Il vous montre le petit théâtre. « J’aimerais savoir ce que nous pourrions inventer en amis. »'}:part;
 const leave=q('C','Lui donner le portrait et repartir avec la troupe du carnaval.',part);
 const pals=q('E','Lui proposer de monter une troupe entre amis.',friend);
 const body=`Le jour se lève. Les premiers passagers arrivent sur le quai, du pain chaud sous le bras. ${r.won?'Les barques des verriers rentrent du palais.':'On rapporte à la verrerie les dragons qui ont passé la nuit sur le quai.'}

Othello a remis sa veste. ${f.WHISTLE?'Il vous offre son meilleur profil. Vous sifflez.':'Il sort de votre mallette le premier portrait de la nuit.'}

${f.PALS?'— J’ai fait les comptes. Une comédie peut faire vivre deux amis et un chat. Il faudra négocier le salaire du chat.':'— Dimanche, vous savez où me trouver. Mais les six autres jours ? Qu’est-ce que vous avez prévu pour nous deux ?'}`;
 if(f.PALS)return sc('Le quai de Murano','La part du chat',body,
 q('A','« À parts égales pour tous les trois. »',friend),
 q('B','« Et le chat nous paie ses repas. »',friend),leave,
 q('D','Lui proposer une première représentation gratuite.',friend),pals);
 return sc('Le quai de Murano','Les six autres jours',body,
 q('A','« Le pont exige que la lune revienne chaque soir. »',rare?best:love?bond:soft),
 q('B','« Vous revoir dès ce soir. Et demain, si vous le voulez. »',love?bond:soft),leave,
 q('D','« Seulement cette aube. J’ai envie de la passer dans vos bras. »',close?night:soft),pals);
 }
 default:throw Error('Scène inconnue sur la lagune de Venise.');
 }
}
