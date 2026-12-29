'use strict';
// Nemo · Le phare englouti. Le sauvetage et le rendez-vous à terre sont indépendants.
function nemoScene(r,p){
 const i=+r.scene.slice(1),f=r.flags,has=k=>r.locks.includes(k);
 const id=n=>'T'+String(n).padStart(2,'0');
 const sc=(timeLabel,title,body,...choices)=>({timeLabel,title,body,art:id(i),choices});
 const go=(text,a=0,c=0,k=0,key='',clue='')=>({next:id(i+1),text,a,c,locks:k?[k]:[],flags:key?[key]:[],clues:clue?[clue]:[]});
 const q=(id,label,ok,more={})=>({id,label,ok,...more});
 const test=(id,label,stat,dc,ok,fail,more={})=>q(id,label,ok,{stat,dc,fail,confidence:stat==='emp',imageTest:stat==='int',higher:stat==='aud',...more});
 const pass='À marée descendante, la passe des Aiguilles débouche en pleine mer. La passe du Sud ramène au phare.';
 const ray='Les petites raies suivent la première lueur qui apparaît dans le noir. Chaque tour du feu les ramène sur leurs pas.';
 const vent='Une poche d’air maintient la lentille hors d’eau. Le levier vert de la pompe chassera cet air en noyant le feu.';
 const call='Deux secousses de la ligne entre les scaphandres. On rentre ensemble, sans demander pourquoi.';
 switch(i){
 case 0:return sc('La rade de Bombay · Au couchant','Une garantie singulière',`— À quelle profondeur garantissez-vous votre travail ?

Le capitaine Nemo vous attend sur le pont du Nautilus, un petit sextant de laiton au creux de la main. La dernière averse a laissé des perles d’eau dans sa barbe. Derrière lui, l’apprenti ferme les volets de votre atelier. Deux feux de côte attendent sur l’établi que vous leur rendiez leur éclat.

— Vous souvenez-vous du phare des Aiguilles ?

Vous en avez poli chaque anneau de verre. Vous étiez sur la jetée quand un pan de falaise a cédé, emportant la tour au fond de la mer.

— Hier soir, j’ai vu votre phare tourner. Tout autour, de petites bêtes s’épuisent à chercher le chemin du large. Voulez-vous plonger avec moi ce soir ?

Il passe le pouce sur le bord du sextant.

— Pour vous inviter à souper, j’avais prévu quelque chose de plus simple.`,
 q('A','« Ce sera le double du prix habituel. »',go('« La traversée est offerte. Pour le souper, je me débrouillerai avec le cuisinier. » Il semble craindre le second bien plus que la première.',6,3)),
 test('B','Lire dans son sextant ce qu’il observait avant votre arrivée.','int',6,go('Dans le miroir, la fenêtre de votre atelier. « Vous prenez la hauteur des maisons, capitaine ? » Il referme le couvercle avec une dignité admirable.',10,5,1,'WINDOW'),go('Une belle éclaboussure vous cache la moitié du port. Il vous tend un mouchoir encore plus mouillé.',3,3)),
 q('C','« Combien de fois êtes-vous passé sous ma fenêtre avant de vous décider à monter ? »',go('« Quatre. La troisième fois, vous aviez une loupe à l’œil. Je me suis dit que j’avais tout intérêt à attendre que vous la posiez. » Un sourire creuse un pli très net dans sa joue.',10,6,1,'WINDOW')),
 q('D','« Où se trouve la machine qui nous y conduira ? »',go('« Vous avez le talon gauche sur son écoutille. » Il vous offre son bras pour vous aider à descendre.',3,5)));
 case 1:return sc('Sous le pont','Le règlement du bord',`Au bas de l’escalier de cuivre, le capitaine vous présente le livre de bord. À la page de demain, il a inscrit votre retour sur le quai au premier rayon du jour.

— Vous pouvez même me demander de faire demi-tour avant. Je vous épargnerai le désagrément de trouver une raison.

Il vous montre le cordon qui court le long de la rampe et tire deux fois. Une cloche tinte. En haut, le matelot qui s’apprêtait à rabattre l’écoutille la rouvre aussitôt. L’odeur de la pluie vous rejoint.`,
 q('A','« Et vous ? Qui vous ramène quand vous tirez deux fois ? »',go('« J’attendais d’avoir quelqu’un à qui confier l’autre bout. » Il vous invite à prendre le cordon. Vos doigts se croisent sur la tresse.',8,10,0,'CORD',call)),
 q('B','Signer dans la marge du livre de bord.',go('Il fait sécher l’encre. « Nous voilà donc de la même compagnie jusqu’au lever du jour. »',3,6)),
 q('C','« Vous devriez vous méfier. J’ai beaucoup de mal à quitter un bon souper. »',go('Il parle au matelot à voix basse. Vous reconnaissez cependant le mot « dessert ».',8,3)),
 test('D','Obtenir du capitaine qu’il vous laisse donner l’ordre de plonger.','aud',6,go('Vous vous adressez au porte-voix. « Bien reçu », répond une voix grave. Le capitaine se penche. « Parfait. J’allais justement dire la même chose. »',9,8,1),go('Le dernier mot se perd dans un immense bâillement de métal. « Ses articulations, explique Nemo. Il a passé la quarantaine, lui aussi. »',3,4)));
 case 2:{
 const ink=go('Le trait noir hésite, longe les récifs et sort par la passe des Aiguilles. « La première fois, j’ai fait cette expérience avec du café », vous confie Nemo en désignant une tache brune à l’autre bout de la table.',5,9,0,'PASS',pass);
 return sc('La chambre des cartes','Une mer de porcelaine',`Sur la carte de la baie, une goutte d’encre s’allonge vers le bord de la table. Le Nautilus s’incline. Nemo retient de justesse l’encrier.

Près du compas, une petite mer monte et descend dans un plat de porcelaine. Vous y reconnaissez jusqu’au toit vert de la douane. Un tuyau vide la baie au rythme de la marée.

— Par où feriez-vous sortir une centaine de petites bêtes qui ne peuvent plus nager contre le courant ? Par le sud ou par les Aiguilles ?`,
 q('A','Suivre sur la carte la route des grands voiliers.',go('« La passe du Sud. Excellente route quand on dispose de quinze cents mètres de toile. » Il vous donne le temps de faire le calcul pour une petite bête.',3,3)),
 q('B','« Une centaine de quoi, au juste ? »',go('« De petites raies de verre. Vous pourrez les compter vous-même dès que nous aurons dépassé cette pointe. » Il dessine l’animal au dos de la carte. On dirait un cerf-volant.',5,6)),
 test('C','Faire naviguer une miette du biscuit de Nemo.','rus',7,{...ink,text:'La miette gagne la pleine mer par la passe des Aiguilles. Vous réclamez le reste du biscuit pour vérifier. Il vous en offre la moitié.'},go('La miette s’échoue sur le toit de la douane. Nemo lui accorde le droit d’asile.',5,3)),
 q('D','Déposer une goutte d’encre dans la baie de porcelaine.',ink));
 }
 case 3:{
 const loop=go('Elle file au nord, s’arrête dans le noir, repart vers la première clarté qui perce. Le phare lui a fait décrire un cercle parfait. « Voilà trois nuits qu’elles tournent. Cette petite-là n’aura bientôt plus la force de faire un tour de plus. »',6,10,4,'CIRCLE',ray);
 return sc('Au pied de la falaise','L’aile fendue',`Les volets du grand hublot s’écartent. Sous vos pieds s’étend un jardin de corail bleu. À quelques brasses de là, debout sur une corniche de roche, la tour engloutie balaie le fond de la baie de son faisceau.

Des dizaines de petites raies presque transparentes traversent la lumière. Une seule a l’aile fendue à gauche.

La lueur s’éteint. Quand elle revient, vous distinguez à nouveau une aile fendue.`,
 q('A','Compter les secondes entre deux éclats.',go('« Dix-sept », dites-vous ensemble. « Vous avez toujours aimé les nombres premiers ? » demande Nemo, comme si vous veniez de lui apprendre quelque chose de très intime.',6,4)),
 q('B','Ne plus quitter des yeux la petite raie à l’aile fendue.',loop),
 q('C','Demander à Nemo d’allumer les projecteurs du bord.',go('Une forêt d’ombres brise le banc en deux. Il coupe le courant. « C’est la première chose que j’ai faite. Les pauvres petites ne savent plus où donner de la tête. »',2,3)),
 test('D','Reconstituer la ronde des raies avec votre doigt sur la vitre.','mys',7,loop,go('Le bout de votre doigt en suit trois à la fois. La plus petite disparaît dans l’ombre de la tour.',3,5)));
 }
 case 4:return sc('Le grand salon','Le cavalier absent',`Le mécanicien demande un quart d’heure pour préparer la pompe. Nemo s’assied à l’orgue. Dans le bois verni, le reflet de ses mains vient rejoindre le vôtre.

Il joue quelques mesures, puis laisse en suspens la dernière note.

— Ma sœur les jouait à peu près ainsi, quand mon cavalier tardait à se présenter.

— Votre cavalier ?

— J’avais neuf ans. Elle me faisait danser avec une chaise pour m’apprendre à mener. La chaise manquait de conviction.

Il se lève et repousse le siège du bout du pied.`,
 q('A','« Votre sœur accepterait-elle un élève de plus ? »',go('« Pour peu que vous soyez plus docile que moi. » Il tend les bras pour vous montrer la position réglementaire. Elle laisse entre vous la place de tout un fauteuil.',6,5)),
 q('B','Lui demander la dernière note.',go('Il vous désigne une touche. Vous appuyez. Un son si grave emplit la pièce que la cuillère se déplace toute seule dans sa soucoupe.',3,6)),
 q('C','« J’ai l’avantage sur une chaise de pouvoir vous faire tourner. »',go('Il vous offre ses deux mains. Le navire amorce son virage en même temps que vous. Nemo finit le dos contre l’orgue, votre visage à un souffle du sien. Sous son coude, toute une octave proteste.',12,8,2,'TURN')),
 test('D','L’inviter d’une révérence assez basse pour effleurer sa main des lèvres.','cha',7,go('Il s’incline à son tour. Vos fronts se touchent. Vous restez un moment à rire dans cette position inconfortable, avant qu’il vous invite à danser.',12,7,2,'TURN'),go('Le roulis vous oblige à prendre appui sur le siège. « Je vous avais prévenu. Un rival redoutable. »',5,4)));
 case 5:return sc('Au carré','La part de l’invité',`Une seule orange entre vos deux assiettes. Le capitaine la pèle d’un trait, si finement que la spirale se déroule presque jusqu’au tapis.

Le maître d’hôtel dépose une petite tasse devant vous.

— Enfin ! Je mets ce couvert depuis trois escales.

Nemo attend qu’il ait refermé la porte.

— L’orange est bien meilleure à tribord. J’ai fait des essais très sérieux.

Il occupe précisément le banc de tribord.`,
 q('A','Le rejoindre à tribord. « Je tiens à vérifier vos travaux. »',go('Le banc est court. Vous goûtez un quartier, genou contre genou. « Et maintenant ? » demande-t-il. Vous déplacez à peine la jambe. « Nettement moins bonne. » Il se rapproche à nouveau.',11,6,2,'ORANGE')),
 q('B','« Vous offrez toujours un fruit entier à votre équipage ? »',go('« Seulement aux gens qui ont le bon goût de se faire attendre trois escales. » Il vous laisse choisir le premier quartier.',7,4)),
 q('C','« Gardons-en la moitié pour le mécanicien. »',go('Il prélève deux quartiers pour lui, deux pour vous et fait porter le plus gros de l’orange à la chambre des machines.',3,10)),
 test('D','Faire de l’écorce un bracelet à son poignet.','rus',6,go('Vous en nouez l’extrémité. Une goutte d’essence jaillit. Il porte le poignet à son nez. « Je voudrais que vous me donniez votre avis. D’un peu plus près. »',10,7,2,'ORANGE'),go('L’écorce casse. Nemo conserve les deux morceaux pour parfumer le thé du quart de nuit.',3,5)));
 case 6:return sc('La galerie des scaphandres','Un bout de fil',`Deux casques de cuivre attendent sous la lampe. Le mécanicien vous confie un lourd tuyau souple. Il faudra le visser sur la prise d’entretien, au pied de la lanterne. La pompe fera le reste depuis le bord.

Nemo fixe une ligne entre vos deux ceintures. Il en essaye la tension avec soin.

— Dans ces casques, vous pourriez me faire la plus belle déclaration du monde, je n’en entendrais pas un mot.

Il tire deux fois. ${f.CORD?'Vous reconnaissez le mouvement de sa main dans l’escalier.':'Le cordon de l’escalier vous revient en mémoire.'}

— Deux secousses, et nous rentrons ensemble. Sur-le-champ.`,
 q('A','« Je garderai ma déclaration pour le retour. »',go('Il passe la tête sous la collerette de cuivre. « Je regrette déjà d’avoir choisi des casques aussi épais. »',9,4)),
 q('B','Faire à votre tour le signal et attendre qu’il vous rejoigne.',go('Nemo franchit la longueur de la galerie. « C’est bien ainsi ? » Vous lui faites signe de recommencer. Cette fois, quand il arrive, vous lui ouvrez les bras.',7,11,3,'DRILL',call)),
 q('C','Vérifier ensemble le pas de vis de la prise.',go('« Le même filetage que sur votre établi. » Vous lui montrez comment engager la bague d’un seul geste.',4,7,0,'THREAD')),
 test('D','Trouver les mots pour lui demander ce qui l’inquiète dans cette sortie.','emp',7,go('« Le bruit de la tour. Sous l’eau, quand le courant y passe, on dirait une maison pleine de voix. » C’est à vous maintenant qu’il tend la ligne.',6,11,3,'DRILL',call),go('« J’espère que la pompe tiendra. » Il vérifie encore le joint du tuyau, pourtant tout neuf.',3,4)));
 case 7:{
 const together=go('Vous tournez aussitôt le dos au phare. Sa main gantée cherche la vôtre dans le bleu. Sa paume se pose à plat contre la vôtre. Ainsi, main contre main, vous regagnez le sas.',9,12,3,'RETURN');
 return sc('Sur le fond de la baie','Deux secousses',`À travers la vitre ronde de votre casque, le capitaine paraît immense. De petites étoiles vivantes se rallument après chaque pas de ses semelles sur le sable. Ensemble, vous vissez le tuyau. ${f.THREAD?'Un demi-tour suffit, comme à l’atelier.':'La bague se ferme avec un claquement sec.'}

Au-dessus de vous, les anneaux de verre brillent comme au premier soir. Un escalier fait le tour de la lanterne. D’ici, impossible de distinguer d’où vient sa lumière.

Un long gémissement monte des pierres.

Deux secousses nettes à votre ceinture. La main de Nemo est serrée sur le fil.`,
 q('A','Lui indiquer que vous aimeriez examiner la lanterne sur le chemin du retour.',go('Il fait non de la tête. Vous quittez la tour. Il vous précède jusqu’au sas, un bras tout entier passé autour du tuyau.',3,3)),
 q('B','Lui demander par gestes de montrer ce qui l’effraie avant de partir.',go('Il vous montre la ligne. Vous reprenez le chemin du sas en silence. Au passage, il arrête du pied une pierre qui roulait vers votre cheville.',4,5)),
 test('C','L’entraîner sans attendre dans un raccourci vers le sas.','aud',7,together,go('Une forêt de gorgones vous barre la route. Nemo abrège le détour en vous indiquant le passage sous la corniche. Il rentre le premier.',5,6)),
 q('D','Abandonner l’examen de la tour et rentrer aussitôt à ses côtés.',together));
 }
 case 8:{
 const air=go('Les bulles s’échappent d’une cloche de bronze. Sous la cloche, de l’air. À sa base, des coraux lumineux qui baignent dans l’eau. Vous tracez un dessin dans la buée. Une fois la lanterne noyée, le corail luira toujours, mais le verre dispersera sa lumière. Nemo ajoute un V. Le levier vert commande l’eau.',6,10,4,'LENS',vent);
 return sc('La galerie vitrée','Un œil sous la mer',`Le sas se vide. Un reflet vous attire contre la vitre avant que vous ayez le temps d’ôter vos casques. Le long de la coque, à hauteur de vos yeux, la grande lentille de Fresnel pivote lentement sous sa coiffe de bronze. De minuscules coquillages ont pris place sur ses anneaux.

Vous connaissez ce verre par cœur. Une fois la lanterne pleine d’eau, il ne devrait plus porter bien loin.

Un collier de bulles monte vers la surface. Le faisceau passe entre vos deux casques. La tour gronde encore.`,
 q('A','Faire signe de suspendre la plongée pour cette nuit.',go('Nemo ouvre la porte intérieure du sas. Le mécanicien a déjà pris les commandes de la pompe.',2,5)),
 test('B','Comparer l’image des coquillages de part et d’autre du ménisque.','int',7,air,go('Un nuage de sable recouvre le verre. Le faisceau pâlit puis reprend sa course.',3,4),f.THREAD?{bonus:1,reason:'L’examen de la prise'}:{}),
 q('C','Remonter des yeux le chapelet de bulles jusqu’à sa source.',air),
 q('D','Dessiner sur la buée le profil du capitaine.',go('Il complète votre œuvre en ajoutant à son casque une paire de moustaches qui occupe toute la vitre.',8,4)));
 }
 case 9:return sc('Le sas','Au sec',`Un filet d’eau s’échappe du rebord de son casque. Nemo se passe la main dans les cheveux. L’eau dégoutte le long du V de sa chemise. Il décolle le lin de sa poitrine.

— Enfant, j’ai entendu ma maison s’effondrer sous les pluies. Ça faisait ce bruit-là. Exactement.

Il prend une serviette sur le banc. ${f.RETURN?'« Merci d’avoir laissé cette merveille de verre pour rentrer avec moi. »':'« Sur le fond, j’aurais été bien incapable de vous l’expliquer. »'}

Il s’essuie les mains et, dans sa barbe, vous retrouvez le début d’un sourire.

— Dans cette galerie, pour la première fois de la soirée, je vous entendrai même si vous chuchotez.`,
 q('A','« J’aimerais vous embrasser. Si vous en avez envie. »',go('« Depuis la deuxième escale. » Sa barbe est mouillée, sa bouche brûlante. Quand vous vous séparez enfin, il vous regarde avec une certaine stupeur. « La première, pour être tout à fait honnête. »',14,8,5,'KISS')),
 q('B','« J’ai très envie de retrouver votre main sans ces gants. »',go('Il vous présente sa paume. Vous posez la vôtre dessus. L’un après l’autre, ses doigts se glissent entre les vôtres. « Vous voyez ? » Il sourit. « Celle-là, je l’aurais comprise même dans mon casque. »',10,11,5,'PALM')),
 test('C','Lui proposer de l’aider à sécher les pointes de ses cheveux.','cha',7,go('Il incline la tête. Vous roulez une mèche autour de votre index. Nemo lève les yeux et votre main s’immobilise. « Continuez, s’il vous plaît. »',12,9,5,'CURL'),go('Une secousse de la pompe vous envoie une deuxième douche. À présent il vous faut deux serviettes.',5,6)),
 q('D','« J’aimerais vous compter parmi mes amis. »',go('« À une condition. Vous serez de mon côté à la prochaine partie de dominos. Le mécanicien triche effroyablement. » Il vous prête un peigne.',0,11,0,'PALS')));
 case 10:{
 const home=go('Vous racontez comment, au milieu de cinquante chapeaux, vous guettiez le vieux canotier de votre père. « Moi, c’était un châle jaune. Ma sœur le secouait jusqu’à ce que je lève le bras. Depuis sa mort, je passe très lentement devant la jetée. » Il regarde un instant ses mains. « Je cherche toujours ce jaune. »',8,14,6,'SHAWL');
 return sc('Devant les méduses','La couleur du retour',`Les méduses de l’aquarium déploient leurs ombrelles bleues au-dessus du fauteuil où vous attendez que la pompe monte en pression. Nemo est resté debout contre la vitre.

— Vous savez, d’ici je pourrais mettre le cap sur n’importe quelle île du monde. Et pourtant, quand nous sortirons de la baie, il faudra que je passe devant cette fichue jetée.

Une ombrelle s’ouvre entre vos deux reflets.

— À quoi pensiez-vous la première fois que vous avez revu Bombay, après votre apprentissage ?`,
 q('A','Lui raconter qui vous cherchiez du regard sur la jetée.',home),
 q('B','« Au travail qui devait m’attendre sur l’établi. »',go('Il vous interroge sur votre premier chantier. Pour dessiner la lanterne, vous empruntez le dos d’une carte des îles de la Sonde.',4,7)),
 test('C','Deviner dans la longue hésitation de Nemo le nom de la personne qui lui manque.','emp',7,{...home,text:'« Votre sœur ? » Il hoche la tête. « Elle agitait un châle jaune quand je rentrais au port. Depuis sa mort, je ne peux m’empêcher de scruter la jetée. L’autre jour, une voile couleur de miel m’a fait lever le bras. »'},go('Il entrouvre les lèvres, les referme, puis vous confie qu’il a beaucoup de mal à parler des siens.',4,6)),
 q('D','« J’avais faim. Surtout après huit jours de biscuit de mer. »',go('« J’aurais dû m’en douter. » Il va chercher dans le buffet un petit pot de confiture de mangue et deux cuillères.',7,5)));
 }
 case 11:{
 const freed={...go('Le dernier panache de bulles déchire le faisceau. Dans le noir soudain, vous allumez la lanterne de poupe. La petite à l’aile fendue vient s’y placer. Nemo engage le Nautilus dans la passe des Aiguilles. Derrière vous, un ruban d’argent se déroule jusqu’en pleine mer. Quand vous coupez le feu, les raies poursuivent leur chemin.',8,12,0,'SEA'),win:true};
 const rest=go('Le mécanicien déroule une toile autour de la lanterne. À l’ombre de la tour, les petites raies se posent dans le sable. Elles pourront se reposer. Il faudra une autre plongée pour leur ouvrir un chemin vers le large.',3,6);
 return sc('Au poste de commande','Le dernier éclat',`Le cadran atteint son trait de cuivre. Le tuyau peut envoyer dans la lanterne de l’air sous pression ou de l’eau de mer. À la première manœuvre, la bague se détachera.

Levier rouge pour l’air. Levier vert pour l’eau.

— Je peux occulter le feu jusqu’à demain, propose le mécanicien. Le temps de trouver comment faire sortir ces petites de la baie.

Le capitaine a la main sur la barre. Par la vitre, vous voyez l’aile fendue trembler à chaque tour.`,
 q('A','Accepter la proposition du mécanicien et remettre la sortie au lendemain.',rest),
 q('B','Pousser le levier vert. Guider les raies aux Aiguilles par le feu de poupe.',freed,{locked:f.CIRCLE&&f.LENS&&f.PASS?false:'Le courant, la ronde des raies et la poche d’air'}),
 q('C','Essayer de chasser le corail à l’air comprimé.',{...rest,text:'Les bulles jaillissent sous la cloche. Le corail tient bon. « À moi, dit le mécanicien. » '+rest.text}),
 test('D','Improviser à la barre en noyant le feu au passage des raies dans l’ombre.','int',8,freed,rest,f.PASS||f.LENS?{bonus:1,reason:'Un repère sur la route'}:{}));
 }
 case 12:{
 const tide=r.won?'Au loin, la dernière aile d’argent se fond dans l’eau bleue.':'Le phare est derrière vous. Une bouée marque la position de la tour pour demain.';
 if(f.PALS)return sc('Le grand salon','Le jeu du mécanicien',tide+' Le mécanicien pose sa boîte de dominos sur la balustrade de la mezzanine. À en croire le capitaine, il faudrait compter les pièces avant la partie et les manches de votre adversaire après.',
 q('A','Soumettre les dominos à l’examen de votre loupe.',go('Le double six porte un minuscule éclat au revers. Nemo triomphe. « Alors c’est comme ça ! » Vous lui rappelez qu’il tient la boîte de travers.',0,9)),
 q('B','Proposer de jouer en manches de chemise.',go('Il tombe de la manche du mécanicien un petit tournevis, une clef, deux écrous et, enfin, le double trois.',0,7)),
 q('C','Placer le capitaine dos au grand miroir.',go('Le mécanicien cesse aussitôt de gagner. Vous en concluez que le capitaine triche aussi bien que lui.',0,8)),
 q('D','Parier un pot de confiture.',go('Deux heures plus tard, la confiture a disparu. Le coupable a de la mangue dans la barbe.',0,6)));
 return sc('La mezzanine du salon','Une invitation à terre',`${tide}

Nemo s’accoude à la balustrade. ${has(5)?'Il a retroussé ses manches. Une veine bleue saute au creux de son bras, au rythme de son pouls.':'Il a étendu sa veste sur le dossier d’une chaise.'}

— Demain, je pars pour Ceylan. Au retour, en passant devant votre fenêtre, à quoi saurai-je que vous avez encore envie de me voir ?

Le Nautilus change de cap. La lueur de l’aquarium lui glisse sur la gorge.`,
 q('A','« Je laisserai ma lampe allumée. »',go('« J’en ai compté dix-sept à cette fenêtre. » Il les imite une à une, de la clarté d’un cierge à l’éclat d’un éclair. La dix-septième vous éblouit.',8,5)),
 q('B','« Invitez-moi plutôt à embarquer pour Ceylan. »',go('« Ce serait si facile, pour moi, de vous garder en mer. » Il se retourne vers la côte. « Il y a quelque chose que j’aimerais essayer avant. »',9,4)),
 q('C','« Venez à terre, à la première pluie. Je vous attendrai sur la jetée. »',go(has(6)?'« Je porterai du jaune », ajoutez-vous. Il se redresse. « Choisissez la couleur qui vous plaît. Je veux apprendre à vous reconnaître de loin, vous. » Sa main vient se poser à plat sur la vôtre.':'« Vous aurez les pieds trempés. Les miens aussi. » Le capitaine s’enchante à voix basse de ce plaisir tout neuf.',10,11,0,'QUAY')),
 test('D','Le convaincre de venir vous chercher à pied jusqu’à l’atelier.','cha',7,go('« Vous voulez dire la première fois que je passerai devant ? » Vous lui donnez votre adresse avec beaucoup de sérieux. Il la récite avant que vous n’ayez fini.',11,9,0,'QUAY'),go('« Et si vous recevez du monde ? » Il pose déjà douze conditions à sa visite. Vous remettez l’invitation à une autre fois.',5,5)));
 }
 case 13:{
 if(f.PALS)return sc('La chambre des cartes','La prochaine traversée','Vous cherchez un sujet pour votre premier mémoire commun. Il devra tenir sur les deux pages que la société de géographie réserve chaque mois aux gens de mer.',
 q('A','« L’éclairage des fonds marins. »',go('Il propose d’illustrer l’article par le dessin d’une petite raie à l’aile fendue.',0,8)),
 q('B','« Les sept façons de tricher aux dominos. »',go('Le mécanicien apporte de lui-même les huitième et neuvième. Il exige de signer l’article avec vous.',0,9)),
 q('C','« La navigation en eau peu profonde. »',go('Vous reconstituez la baie sur la table avec le contenu de la corbeille à pain. Le capitaine croque la pointe sud.',0,7)),
 q('D','« Comment mesurer la profondeur d’un silence. »',go('Vous rendez deux pages blanches, et un dessin du capitaine à son orgue. L’éditeur réclame la suite.',0,8)));
 const yes=(text,key)=>go(text,12,10,5,key);
 return sc('La chambre des cartes','Une erreur de six pouces',`Au bord du plan de Bombay, Nemo fait pivoter l’alidade de son petit sextant. Dans le miroir, une étoile descend jusqu’au toit vert de la douane.

— On peut aussi s’en servir pour mesurer la distance entre deux points très proches.

Il ôte son bras de la table pour que vous puissiez prendre place à côté de lui. ${has(5)?'La chemise s’ouvre sur le relief de sa poitrine. Vous avez oublié de regarder dans le miroir.':'Le sextant tient dans le creux de votre main.'}

— De votre bouche à la mienne, par exemple. Je trouve six pouces. Quelle distance vous conviendrait ?`,
 q('A','« Trois pouces. Je vous laisse faire le reste si vous en avez envie. »',yes('Il s’arrête si près qu’un seul mot suffirait à réunir vos lèvres. « Oui », soufflez-vous. Le sextant, oublié entre vos mains, imprime un petit croissant rouge sur sa paume.','NEAR')),
 q('B','« Gardons cette distance. Je préfère que nous restions amis. »',go('« Alors, un peu plus loin encore. » Il écarte les sièges pour dérouler la grande carte. Vous choisissez ensemble la route de la prochaine expédition.',0,9,0,'PALS')),
 q('C','« Je tiens à faire la mesure moi-même. Puis-je vous embrasser ? »',yes('« Oui. » Vous le faites lentement, sa nuque dans votre main. Au deuxième baiser, il a le dos appuyé contre le mur et un léger tremblement au coin de la bouche. « J’ai dû me tromper d’au moins six pouces. »','ZERO')),
 q('D','« Juste assez près pour lire dans vos bras. La carte, pour commencer. »',yes('Il vous fait une place entre ses bras. Vous remontez la côte du bout du doigt. Quand vous arrivez à Bombay, le souffle de Nemo est si doux au creux de votre cou que vous décidez d’aller à pied jusqu’à Calcutta.','MAP')));
 }
 case 14:{
 const close=!f.PALS&&has(5)&&r.a>=55&&r.c>=40;
 const love=close&&f.TURN&&(f.CORD||f.DRILL)&&f.RETURN&&has(3)&&has(6)&&r.a>=74&&r.c>=68;
 const rare=love&&r.won&&[1,2,4].every(has)&&f.QUAY&&f.PASS&&f.CIRCLE&&f.LENS&&r.a>=87&&r.c>=82;
 const finish=(end,endTitle,text,epilogue,privateText)=>({end,endTitle,text,epilogue,...(privateText?{privateText}:{})});
 const part=finish(1,'Le prix de la traversée','Le canot vous dépose sur le quai. Vous portez le prix de la nuit sur la facture. Une orange et les frais de blanchissage.','À l’escale suivante, un panier d’oranges attend à votre porte. Sur la plus belle, un petit billet plié en quatre. « Les intérêts. »');
 const friend=finish(2,'Deux signatures','Le capitaine vous propose d’illustrer à deux un atlas des fonds de la baie. Sa première planche est une merveille. Sa première légende comporte trois fautes dans le mot « bioluminescence ».','Le manuel sert dans toutes les écoles du port. Sur la dernière page, au milieu des prairies de corail, on peut distinguer deux minuscules scaphandres qui jouent aux dominos.');
 const touch=f.MAP?'« La carte peut attendre ? » Vous la roulez lentement, puis vous vous retournez dans ses bras pour lui demander un baiser. « Avec grand plaisir », dit-il.':f.NEAR?'Vous retrouvez le petit croissant dans sa paume et y posez vos lèvres. Il déplie les doigts sur votre joue.':'« J’aimerais beaucoup que vous vérifiiez ma mesure. » Il vous offre sa bouche.';
 const night=finish(3,'Avant le second canot','« Nous avons une heure. » Nemo envoie le premier canot à terre avec le courrier du bord. Vous l’entraînez dans la chambre des cartes.','Du second canot, vous distinguez un homme sur le pont qui regarde le ciel avec une concentration exemplaire. Vous savez très exactement ce que son petit miroir lui permet de voir.',touch+'\n\nLa table frémit quand vous vous y asseyez. Il s’avance entre vos genoux et lève le visage vers vous. « C’est à votre tour de mener. » Vous le faites reculer doucement, du bout du pied, juste assez pour le plaisir de le voir revenir.');
 const bond=finish(4,'Les six pas','Nemo glisse son petit sextant dans votre poche et met le pied dans le canot. « Je vais avoir besoin de vous pour les six derniers pas. » Vous lui faites une place sur le banc.','Il frappe à l’atelier à chacun de ses retours. Au bout de quelques mois, les enfants du quai prennent l’habitude d’accourir chez vous dès qu’ils voient les volets du Nautilus se lever. À vous de trouver comment nourrir six guetteurs affamés.','À la porte de l’atelier, vous le prenez par la main. « Un pas. » Un autre et votre dos rencontre le bois. « Si je vous embrassais ici ? » demande-t-il. Vous lui répondez en attirant sa bouche sur la vôtre.\n\nVous n’avez jamais su comment il avait réussi à tourner la clef sans vous lâcher.');
 const best=finish(5,'Un fil entre deux fenêtres','Le capitaine tire deux fois sur votre manche. Vous le ramenez à terre. Sur le quai, il place le sextant dans votre main, sa bouche tout près de votre oreille. « Pour me voir revenir. »','Un matin de pluie, vous trouvez tendu, de la fenêtre de l’atelier à celle de la maison voisine, un fil terminé par une petite cloche. Vous tirez deux fois. Nemo paraît, les cheveux en bataille.\n\n« J’ai pris une chambre, dit-il. Je voulais voir ce que ça fait de rentrer chez soi sans avoir à faire le tour du monde. »',touch+'\n\nQuand vous dénouez la fine tresse de son col, il ferme les yeux. Une goutte de pluie court le long de sa gorge. Vous la recueillez d’un baiser.\n\nAu-dehors, le vent agite la cloche. Un coup. Sa main se creuse au bas de votre dos. Vous attendez.\n\n« Un seul, murmure-t-il. On reste. »');
 const soft=r.c>=36?{...friend,text:'« Pour l’instant, j’aimerais vous revoir avec un crayon et du papier. J’ai une idée d’atlas. » De la poche de sa veste, il sort la première planche.'}:part;
 const leave=q('C','Prendre congé de Nemo et rentrer à l’atelier.',part);
 const pals=q('E','Lui proposer un atlas à quatre mains, entre amis.',friend);
 const body=`Le soleil atteint la pointe du mât de la douane. Un canot vous attend, comme promis. ${r.won?'Au large, une petite raie à l’aile fendue bondit hors de l’eau.':'Le mécanicien a déjà préparé une seconde pompe pour la plongée du soir.'}

Nemo fait tourner le sextant entre ses doigts. ${f.PALS?'« Le maître d’hôtel voudrait savoir si nous continuons à mettre votre couvert. »':'« La première fois, il m’a fallu un phare au fond de la mer pour oser frapper à votre porte. Je crains de manquer de prétextes. »'}`;
 if(f.PALS)return sc('Le pont · À l’aube','À la prochaine escale',body,
 q('A','« Oui. J’apporte les oranges. »',friend),q('B','« Si je peux apporter mon matériel à dessin. »',friend),leave,
 q('D','« Gardez-moi le banc de tribord. »',friend),pals);
 return sc('Le pont · À l’aube','La seconde visite',body,
 q('A','« Deux petits coups sur ma manche. Je vous emmène chez moi. »',rare?best:love?bond:soft),
 q('B','« Descendez avec moi. J’ai envie que ce soit le début de quelque chose. »',love?bond:soft),leave,
 q('D','« Une dernière heure dans vos bras. Et puis adieu. »',close?night:soft),pals);
 }
 default:throw Error('Escale inconnue à bord du Nautilus.');
 }
}
