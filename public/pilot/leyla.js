'use strict';
// Les délices du harem · La pluie et le rendez-vous ont chacun leur dénouement.
function leylaScene(r,p){
 const n=Number(r.scene.slice(1)),f=r.flags,has=i=>r.locks.includes(i);
 const id=i=>'L'+String(i).padStart(2,'0');
 const sc=(timeLabel,title,body,...choices)=>({timeLabel,title,body,art:id(n),choices:choices.filter(Boolean)});
 const go=(text,a=0,c=0,k=0,key='',clue='')=>({next:id(n+1),text,a,c,locks:k?[k]:[],flags:key?[key]:[],clues:clue?[clue]:[]});
 const q=(id,label,ok,more={})=>({id,label,ok,...more});
 const test=(id,label,stat,dc,ok,fail,more={})=>q(id,label,ok,{stat,dc,fail,confidence:stat==='emp',imageTest:stat==='int',higher:stat==='aud',...more});
 const need=(v,why)=>({locked:v?false:why});
 const scent=f.FIG?'la feuille de figuier':'la fleur d’oranger';
 const clay='Première impression de pluie. Une poignée de tuiles sèches, encore chaudes, au fond de la vasque.';
 const leaf='Deuxième impression. Des feuilles froissées, en aval des tuiles. Garder les fleurs pour nous.';
 const blow='Le courant va du treillage aux coussins bleus. Ouvrir la vanne du côté du treillage.';
 const bread='À la première fournée, deux cafés et un pain au sésame. Leyla aime les petites graines qui restent dans le papier.';
 const cue='« J’ai oublié mon ombrelle. » Le prétexte convenu pour s’éclipser à deux.';
 switch(n){
 case 0:return sc('Le Bosphore · Palais des Deux Rives','L’autre poignet',`— Donnez-moi votre poignet. L’autre. Celui-ci, vous l’avez préparé pour moi.

Le marchand vous avait pourtant juré qu’on prendrait ce parfum pour l’odeur même de votre peau.

Leyla approche votre poignet de son visage. Ses cils vous frôlent. Le parfum le plus troublant des deux, vous en mettriez votre main au feu, c’est le sien.

Ce soir, pour les Délices du harem, le jardin du palais s’ouvre aux gens de la ville. Sur votre invitation, la courtisane la plus recherchée des Deux Rives a ajouté quelques mots de sa main. « Aidez-moi à mettre la pluie en flacon. J’en ai besoin pour minuit. »

— Je pourrais vous reconnaître entre cent, même les yeux fermés, dit-elle. Vous me croyez ?`,
 q('A','« On me l’a déjà dit. »',go('« Comme c’est contrariant. » Sa main rejoint le bouchon du flacon. « Il va falloir me donner le nom de ma rivale. »',4,1)),
 q('B','Dénouer votre ruban et le lui offrir en guise de bandeau.',go('Elle éprouve la soie sur ses lèvres. « Un peu mince. Je verrais votre sourire au travers. » Elle le glisse à son corsage. « J’en ai un autre. »',10,7,1)),
 q('C','Lui demander où vous pourriez acheter son parfum.',go('« À la troisième porte après les cuisines. On vous fera un prix. » Elle a déjà tendu la main au convive suivant.',0,2)),
 test('D','Retrouver dans son sillage la note qui vous a fait tourner la tête.','mys',6,go('« Du café ? » Elle vous regarde enfin. « J’en ai renversé sur ma manche. On m’a déjà proposé du vétiver et une variété de rose qui n’existe pas. »',9,8,1),go('« Du musc ? » Elle rit. « C’est le monsieur derrière vous. Il a fait bon usage du flacon. »',2,1)));
 case 1:return sc('L’atelier des parfums','Deux gouttes',`Deux fioles sans étiquette. De l’une monte une odeur de fleur d’oranger. L’autre sent la feuille de figuier, verte, presque laiteuse.

— Choisissez. Une goutte à votre poignet, une à ma nuque. Ni vous ni moi n’en porterons d’autre ce soir.

Elle dégage sa nuque de ses cheveux. Un petit fermoir d’or s’obstine à remonter en travers de sa peau. Vous le redressez. Le silence se prolonge exactement le temps qu’il faut.`,
 q('A','Déposer la fleur d’oranger sous la boucle sombre.',go('« Vous avez la main fraîche. » Elle rabat la boucle sur votre doigt. Il va falloir négocier pour le reprendre.',9,7,0,'BLOOM','Notre parfum. La fleur d’oranger, une goutte à mon poignet, une à sa nuque.')),
 q('B','Prendre la feuille de figuier. « À nous deux, un jardin. »',go('Elle approche sa nuque de votre poignet pour vérifier le mélange. « Un jardin avec un mur très haut, j’espère. »',9,7,0,'FIG','Notre parfum. La feuille de figuier, une goutte à mon poignet, une à sa nuque.')),
 q('C','Lui demander de décider pour vous.',go('Elle choisit la fleur d’oranger et rebouche la seconde fiole du bout du pouce. « La prochaine décision est pour vous. »',2,5,0,'BLOOM','Notre parfum. La fleur d’oranger.')),
 test('D','Lui faire deviner la fiole choisie au bruit du bouchon.','rus',6,go('« Le figuier. Vous avez reposé le bouchon de verre. L’autre est en liège. » Elle dépose elle-même la feuille à votre poignet.',10,6,has(1)?0:1,'FIG','Notre parfum. La feuille de figuier.'),go('Le bouchon roule sous la console. Vous voilà à quatre pattes devant Leyla. Elle choisit la fleur d’oranger.',3,1,0,'BLOOM','Notre parfum. La fleur d’oranger.')));
 case 2:return sc('La cour des orangers','Douze ombrelles',`Feride, qui veille sur la bibliothèque du harem, distribue douze ombrelles rouges aux dames installées autour de la fontaine. Elle ouvre la dernière au-dessus de Leyla.

— Vous avez dit que vos parfums me feraient tout croire. Faites-moi croire à la pluie, ici, à minuit. Que six de ces dames ouvrent leur ombrelle de leur propre mouvement, et la terrasse du levant sera à vous chaque vendredi matin.

— Et si je perds ?

— Vous viendrez lire mes romans à haute voix. Avec les imitations.

Leyla se tourne vers vous. « Le dernier comporte neuf cent vingt pages et trois perroquets. »`,
 q('A','« Je me charge des perroquets. »',go('« Faites voir. » Votre cri rauque attire une réponse indignée du haut d’un platane. Vous avez une doublure.',7,4)),
 test('B','Négocier le droit de faire jouer les tambours de l’orage.','aud',6,go('Feride accorde un roulement. Leyla se penche. « Trop tard. Quand le ciel gronde, la terre sent déjà la pluie. »',6,7,0,'EARLY','Faire sentir les premières gouttes avant tout bruit d’eau.'),go('« Si nous autorisons les tambours, ma chère, autant faire venir la marine. »',2,0)),
 q('C','« Quand avez-vous su, pour la dernière fois, qu’il allait pleuvoir ? »',go('« Sur les toits. J’avais les pieds brûlants. J’ai senti la pluie avant de l’entendre. » Elle replie l’ombrelle, ravie. « Nous allons commencer par nous déchausser. »',6,10,0,'EARLY','Faire sentir les premières gouttes avant tout bruit d’eau.')),
 q('D','Suggérer à six convives de l’aider en échange de parfums.',go('« Dans ce cas, il faudra que j’achète aussi le plaisir d’avoir gagné. » Elle rebouche ses flacons.',0,-5)));
 case 3:return sc('Le pavillon des glaces','La cuillère d’argent',`Sur le chemin des toits, Leyla vous détourne vers un plateau de sorbets. Pistache, citron, rose de Damas. Les pieds nus sur la mosaïque, vous éprouvez déjà le soulagement du froid.

Elle prend la dernière coupe à la rose. Une seule cuillère dépasse du givre.

— J’ai vu ce que vous regardiez pendant que Feride parlait. Si c’était bien le sorbet, nous allons devoir partager.`,
 q('A','« Je vous laisse la rose. Le citron ira très bien. »',go('« Quel dommage. J’aurais aimé vous disputer la dernière cuillerée. » Elle y plante tout de même deux éclats de pistache.',3,3)),
 q('B','Faire apporter une seconde cuillère.',go('Elles arrivent par douzaines. « Pour la discrétion, dit Leyla, nous voilà servis. »',1,2)),
 test('C','Soutenir son regard pendant qu’elle goûte la première bouchée.','cha',6,go('La cuillère effleure ses lèvres. Une perle rose roule sur son menton. « Vous pourriez au moins me prêter votre mouchoir. »',12,5,2),go('C’est vous qui détournez les yeux. Elle vous indique la très belle faïence du plafond.',4,1)),
 q('D','« Je n’avais pas encore remarqué le sorbet. »',go('Elle retarde sa réponse en faisant lentement le tour de la coupe avec la cuillère. Puis elle vous la tend, le manche encore tiède. « Moi non plus. »',12,5,2)));
 case 4:return sc('Le toit du harem','Un été en poussière',`Le détroit rougit entre les cheminées. Leyla a les joues chaudes d’avoir grimpé. Au bas du toit, des maçons ont laissé une pile de tuiles de rechange.

Vous avez un broc d’eau, un mouchoir et les premières ombres de la soirée. La parfumeuse s’allonge sur le ventre, le menton posé sur ses mains.

— À votre tour. Faites-moi fermer les yeux.`,
 q('A','Verser l’eau sur le mouchoir et l’éventer doucement.',go('« Vous venez d’inventer la lessive du mardi. » Le mouchoir s’envole et va sécher sur un cyprès.',3,3)),
 q('B','Mouiller le creux d’une tuile encore chaude et lui tendre la tuile.',go('Elle ferme les yeux. « Voilà. J’ai huit ans et on rentre les draps en courant. » Vous emportez quelques tessons dans le broc.',6,10,0,'CLAY',clay)),
 q('C','Lui décrire les premières gouttes sur le Bosphore.',go('Elle garde les yeux ouverts. « Continuez. » Vous découvrez que le seul mot qui vous manque est précisément celui qui décrirait l’odeur.',5,4)),
 test('D','Retrouver la poussière de l’averse dans les rainures du toit.','int',6,go('L’eau prend une couleur de brique. « Il nous en faut toute une brassée. » Leyla vous aide à remplir le broc de terre cuite.',7,9,0,'CLAY',clay),go('Vous avez découvert le nid d’un pigeon. Leyla lui présente vos excuses.',0,3)));
 case 5:return sc('Le vestibule du hammam','À voix basse',`Dans la vapeur, le parfum de ${scent} s’éveille de nouveau sur votre peau. Une voix, juste derrière la cloison de marbre, réclame une histoire sur Leyla.

— Demandez donc à la personne qu’elle a emmenée sur les toits !

Derrière les jalousies, on éclate de rire. Leyla, elle, guette votre réponse. À votre oreille, elle murmure ce que vous êtes désormais deux à savoir.

— Je n’ai jamais fait monter personne là-haut.`,
 q('A','« Je pourrais vous raconter ce que j’ai vu, si on m’offrait un café. »',go('Un plateau arrive. Vous avez beau garder le silence, une partie de la table croit déjà vous avoir payé pour la suite.',0,-6,0,'GOSSIP')),
 test('B','Conter en détail les amours scandaleuses de deux pigeons.','cha',6,go('Au troisième œuf, Feride réclame des nouvelles du père. Dans la vapeur, les doigts de Leyla ont cherché les vôtres.',8,10,3),go('Vos pigeons sont encore en train de faire connaissance quand l’auditoire vous abandonne.',3,3)),
 q('C','Protester qu’il ne s’est absolument rien passé.',go('« Absolument rien ? » Elle a la décence de prendre un air offensé. Ses doigts frôlent distraitement votre manche.',4,2)),
 q('D','« Sur les toits, j’ai appris que leur pente est bien trop raide. »',go('« Un danger public », ajoute Leyla. Les rires reprennent. Elle vous attire à l’abri des regards. « Si je vous dis un jour que j’ai oublié mon ombrelle, venez me retrouver. »',8,12,3,'SHADE',cue)));
 case 6:return sc('Le jardin bas','Le vert de la pluie',`Les arbres portent encore quelques fleurs, et déjà des oranges amères. Un jardinier vient d’écraser une feuille sous son soulier.

— Là ! dit Leyla.

Sur le pourtour de la fontaine court une rigole cachée qui traverse deux vasques avant de se perdre sur les coussins du salon. Les deux vasques sont vides, à quelques pétales de rose près dans la seconde.`,
 q('A','Enlever les pétales. Froisser des feuilles pour la seconde vasque.',go('La senteur verte chasse le sucre des roses. Leyla approche sa joue de la vôtre. « D’abord le toit. Ensuite, le jardin. »',5,9,0,'LEAF',leaf)),
 q('B','Faire flotter une brassée de fleurs d’oranger.',go('« On dirait le mariage de ma cousine. Il a beaucoup plu, d’ailleurs. Dans les deux familles. »',3,2)),
 q('C','Garder la rose, y ajouter l’écorce d’une orange.',go('« Encore une poignée de sucre et vous pourrez servir le dessert. » Un papillon approuve votre choix.',3,2)),
 test('D','Retrouver les feuilles les plus odorantes du jardin.','mys',6,go('Vous en cassez une au ras de la tige. « Celles-ci, dans la deuxième vasque. » Le jardinier vous en donne un plein panier.',6,9,0,'LEAF',leaf),go('Une pointe d’épine vous fait lâcher la branche. Leyla vous débarrasse d’une feuille accrochée à votre col.',1,3)));
 case 7:{
 const found=go('Ses lèvres s’arrêtent juste avant votre peau. « Ici. » Elle enlève le bandeau. « J’en étais sûre. Les trois premières fois, je sentais aussi l’encre de la bibliothèque. » Feride a fait trois fois le tour de la table.',10,10,4,'MATCH',cue);
 const lost=go('« Feride, rendez-moi mon flacon. » La bibliothécaire a trouvé la même essence que vous. Leyla retire son bandeau et vous reconnaît à votre rire.',4,3);
 return sc('Le jeu des poignets','La quatrième main',`Leyla noue un bandeau de soie noire sur ses yeux. Un plateau passe de main en main. Vous y reconnaissez les deux flacons de l’atelier.

— Un poignet après l’autre, dit-elle. Sans un mot.

Feride invite les convives à s’emparer du parfum que vous portez. Le plateau va passer devant vous avant d’arriver entre ses mains. Vous avez le temps d’escamoter une des deux fioles.

Quel flacon écarter du plateau pour lui donner une chance ?`,
 q('A','Retirer la feuille de figuier.',f.FIG?found:lost),
 q('B','Laisser les deux et compter sur son talent.',go('Elle s’attarde à votre poignet. « Je dirais que c’est vous. Ou alors je dois un dîner à la personne qui est assise à votre gauche. » Feride réclame son dîner.',6,4)),
 q('C','Retirer la fleur d’oranger.',f.BLOOM?found:lost),
 test('D','Lui faire retrouver votre pouls sous le parfum.','cha',6,{...found,text:'Leyla pose deux doigts sur votre pouls. « Il vient de s’emballer. » Son rire vous effleure le poignet. « Et le mien aussi. »'},go('Vous retenez votre souffle si longtemps que Feride vous évente avec le plateau.',1,2)));
 }
 case 8:return sc('Derrière le treillage','L’ombrelle oubliée',`${f.MATCH?'En vous rendant le bandeau, Leyla vous explique comment elle fausse compagnie aux invités.':'Au milieu des rires, Leyla vous fait un signe et quitte le cercle.'}

— J’ai oublié mon ombrelle.

Elle l’a pourtant à la main. Vous la retrouvez de l’autre côté du treillage. La lumière dessine des trèfles sur sa joue. Vous avancez d’un pas. Elle en fait autant.

— Je vous préviens. Si vous m’embrassez maintenant, je vais manquer la moitié du souper.`,
 q('A','Lui promettre de la raccompagner à table avant le premier plat.',go('« Vous êtes d’une ponctualité désolante. » Elle se laisse ramener et vous sert la meilleure part du poisson.',3,5)),
 q('B','« Et pour vous faire manquer le souper tout entier ? »',go('« Il faudrait m’embrasser deux fois. » Vous attendez. C’est elle qui vous embrasse la première, très doucement. Au second baiser, vous sentez son sourire. Du côté du jardin, on apporte déjà les fruits.',14,8,5,'KISS',cue)),
 q('C','« J’aime ce que nous avons. Gardons cette amitié. »',go('« À une condition. Vous me réservez la place à côté de vous. » Elle vous ouvre son ombrelle pour deux.',0,9,0,'FRIEND')),
 test('D','Lui avouer tout bas ce que vous espérez depuis la première goutte.','aud',6,go('Elle vous écoute avec la plus grande attention, puis lève la main pour fermer le volet. « Vous alliez trop vite. Reprenons depuis le premier baiser. »',12,9,5,'KISS',cue),go('Le volet se rabat sur votre manche en plein milieu de votre aveu. Vous arrivez à table l’air parfaitement coupable.',5,2)));
 case 9:return sc('Une heure avant minuit','Le souffle du détroit',`La cour se vide. Des coussins bleus attendent les douze invitées à un bout de la galerie. À l’autre, les lanternes encadrent le treillage.

Le jardinier peut faire venir l’eau d’un côté ou de l’autre. Il vous montre deux petits robinets de cuivre.

— Lequel faut-il ouvrir ? demande-t-il. Le parfum doit leur arriver avant que l’eau coule à leurs pieds.

Dans le verre d’une lanterne, une flamme s’incline puis se redresse.`,
 q('A','Choisir le robinet le plus proche des coussins.',go('La flamme se couche vers les coussins. Vous renvoyez le parfum droit vers le jardinier. Il en aura la primeur.',1,2)),
 test('B','Suivre la fumée des veilleuses d’un bout à l’autre de la cour.','int',6,go('Un filet pâle s’étire du treillage vers les coussins. Vous faites marquer le premier robinet avec un peu de craie.',7,9,0,'WIND',blow),go('La cuisinière passe avec du café brûlant. Vous suivez le sillage de la cafetière jusque dans les cuisines.',2,2)),
 q('C','« Les deux à la fois. Il faut que le parfum se répande partout. »',go('L’eau remonte au milieu de la rigole. Un petit geyser soulève le coussin de Feride. Il faut une serviette.',0,1)),
 q('D','Tenir un fil de soie au centre de la cour pour lire le vent.',go('Le fil vole vers les coussins. C’est du treillage que la pluie devra venir. Leyla enroule le fil à son annulaire. « Au cas où le vent tournerait. »',6,9,0,'WIND',blow)),
 p.owned.includes('opallamp')&&q('E','Ouvrir le volet de la lanterne d’opaline de Nadir.',go('Sur le mur, la flamme agrandie pointe vers les coussins. « Je reconnais cette lampe, dit Leyla. Nous parlerons de cette traversée tout à l’heure. »',7,9,0,'WIND',blow),{hint:'Lanterne de Nadir · conservée'}));
 case 10:{
 const cascade=go('Une tuile chaude, une feuille déchirée. Au dernier essai, le jardinier tend la main pour vérifier s’il reçoit des gouttes. Leyla lui saute au cou.',6,10,0,'RAIN');
 return sc('Les deux vasques','L’ordre des choses',`Il reste un fond d’eau pour faire un essai à l’écart du salon. Leyla ouvre la vanne un instant et recueille le filet dans ses paumes.

— Si le jardinier devine ce que nous fabriquons, ce sera gagné. Il vient d’affirmer que le temps resterait sec pendant encore quinze jours.

Vous avez devant vous des fleurs, des feuilles, quelques tuiles plates, et même la théière de Feride qui a dû se tromper de plateau.`,
 q('A','D’abord la terre cuite chaude, ensuite les feuilles froissées.',cascade,need(f.CLAY&&f.LEAF,'Les deux senteurs du toit et du jardin')),
 q('B','Poser les fleurs sur les tuiles et les arroser d’eau froide.',go('« Un jardin après l’arrosage », propose le jardinier. Ce n’est pas encore tout à fait l’averse de Leyla.',4,2)),
 q('C','Laisser infuser les feuilles dans la théière.',go('« Un excellent thé. » Le jardinier en reprend. Leyla le prie de laisser les feuilles au fond de la tasse.',1,4)),
 test('D','Reconstituer de mémoire l’instant où l’été bascule.','mys',7,{...cascade,text:'Le toit brûlant. Le feuillage malmené. Les paupières du jardinier battent. « Diable, ma chemise est encore sur le fil ! » Il en oublie sa théière.'},go('« Je sens bien l’été », fait le jardinier en s’épongeant le front. Vous avez oublié de briser les feuilles.',2,1),f.EARLY?{bonus:1,reason:'Le souvenir de Leyla'}:{}));
 }
 case 11:{
 const win={...go('Une corolle rouge, trois, cinq. Feride garde un œil sur les cinq autres, triomphante. Leyla lui indique alors ce qu’elle tient au-dessus de sa propre tête. La sixième. Au milieu des rires, la bibliothécaire remet à Leyla la clef de la terrasse.',9,12,0,'SIX'),win:true};
 const miss=go(f.RAIN?'Le jardinier se fie au vent de ce matin. Les senteurs se perdent du côté des cuisines. Deux cuisiniers rentrent le linge. Dans la cour, les douze ombrelles restent fermées.':'Une dame demande si l’on a changé l’eau des fleurs. Feride envoie déjà chercher le premier tome. Leyla prend sa voix la plus grave. « Au voleur ! Au voleur ! »',3,4);
 return sc('Minuit · Les Délices du harem','La sixième',`Douze ombrelles fermées sur douze genoux. Une dernière note de luth vibre encore dans le salon. Le jardinier attend votre geste.

À côté de vous, Leyla serre très fort la poignée de son ombrelle. « Trois perroquets », murmure-t-elle.

La pendule du jardin commence à sonner.`,
 q('A','Ouvrir votre ombrelle pour entraîner les autres.',go('Une douzaine de corolles rouges vous imitent. « C’est ravissant. Hélas, nous avions dit de leur propre mouvement. » Feride vous tend le premier tome.',1,-1)),
 q('B','Faire couler l’eau en partant des coussins bleus.',go('Un murmure d’admiration s’élève de la galerie déserte, où les musiciens rangent leurs instruments. Ils sont cinq. Aucun n’a d’ombrelle.',2,3)),
 q('C',f.WIND?'Ouvrir du côté du treillage. Laisser le silence se prolonger.':'Laisser le jardinier choisir la vanne et lui faire signe.',f.WIND&&f.RAIN?win:miss),
 test('D','Éventer le salon avec le pan de soie du treillage.','rus',7,f.RAIN?win:miss,go('Le pan de soie gonfle comme une voile et vous enveloppe des pieds à la tête. Vous assistez de l’intérieur à la victoire de Feride.',3,1)));
 }
 case 12:return sc('La coiffeuse de Leyla','Ce que coûte un vendredi',`${r.won?'La clef de la terrasse tinte contre la première boucle d’oreille.':'Le premier tome sert à caler le pied du miroir.'} Leyla cherche dans vos yeux le courage d’enlever la seconde.

— Le vendredi matin, je n’ai ni coiffure, ni trait d’esprit, ni l’envie de me faire désirer. J’aime le pain chaud. Je passe une éternité à ramasser les graines au fond du papier.

Elle enlève la boucle. Un petit rond rouge marque le lobe de son oreille.

— Une fois, quelqu’un est resté pour le voir. Au bout de dix minutes, il m’a demandé à quelle heure arriverait Leyla.`,
 q('A','« Il n’a pas dû voir votre visage dans cette lumière. »',go('Elle fait pivoter le miroir. « Celle-là ? Je l’ai fait régler exprès. » Elle souffle une des bougies.',5,2)),
 q('B','Lui proposer un déjeuner avec toute la Cour.',go('« Oh, pour cela, j’ai tous les autres jours. » Elle glisse ses boucles dans une petite boîte.',1,1)),
 test('C','Lui dire de quoi vous avez peur le matin, vous aussi.','emp',6,go('Elle se retourne sur son tabouret. Vous n’avez toujours pas fini d’en parler quand le boulanger allume son four. « J’irai chercher le pain. Vous vous chargez du café ? »',8,13,6,'CRUMBS',bread),go('Vous vous entendez promettre d’être de très agréable compagnie au petit matin. « Voilà qui fait beaucoup de travail dès le réveil. »',1,3)),
 q('D','« Moi, je trempe le pain dans le café. Vous voilà prévenue. »',go('Son rire finit en un soupir de soulagement. « Après la première fournée, alors. Un seul pain pour deux. Et vous me laissez ce qu’il y a dans le papier. »',9,13,6,'CRUMBS',bread)));
 case 13:{
 const friends=go('Vous restez sur les coussins de la galerie à imiter les trois perroquets jusqu’à ce que le fou rire vous en chasse. Au premier bruit des fournées, elle vous prend le bras.',2,7,0,'FRIEND');
 if(f.FRIEND)return sc('Le pavillon du levant','Un rôle de choix','Leyla a trouvé une place pour vous dans le roman de Feride. « Choisissez bien. Un des oiseaux survit aux deux autres de trente-sept chapitres. »',q('A','L’oiseau qui a de la mémoire.',friends),q('B','Celui qui répond toujours à côté.',friends),q('C','Proposer d’être la voix de la tempête.',go('Vous faites si bien la tempête que Feride referme sa fenêtre. Leyla se promet de vous écouter derrière sa porte à la prochaine lecture.',3,5)));
 const kiss=go('« Depuis le début du souper. » Elle vient à votre rencontre. Ses cheveux dénoués sentent encore '+scent+'. La première fois que ses lèvres quittent les vôtres, c’est pour vous demander de rester.',12,9,5,'DAWN',cue);
 return sc('Le pavillon du levant','Sous la soie',`Leyla fait glisser un rideau sur son anneau de cuivre. Au-dehors, le détroit commence à pâlir. Il vous reste juste assez de nuit pour un dernier secret.

— Je ne veux plus avoir à deviner ce que vous désirez.

${f.KISS?'Elle pose un doigt au coin de vos lèvres, à la place exacte où elle a posé les siennes tout à l’heure.':'Elle attend votre réponse, les yeux dans les vôtres.'}`,
 q('A','« J’aimerais rester ici jusqu’au matin. Parlons encore. »',go('Vous parlez à voix basse de ce que vous auriez fait du vendredi de l’autre. Elle aimerait savoir dessiner les bateaux.',5,9,0,'TALK')),
 q('B','« Vous avez oublié votre ombrelle. J’aimerais vous embrasser. Vous aussi ? »',kiss),
 q('C','« Je tiens à notre amitié. Cela me suffit. »',friends),
 test('D','Lui dire à voix basse ce que vous feriez d’une heure de plus.','cha',6,{...kiss,text:'« Recommencez. » Vous répétez la première phrase. « Un peu plus près. » La troisième tentative se perd dans un baiser.'},go('Votre phrase finit dans le rideau de soie. Leyla le repousse très doucement. « Je crois que vous avez surtout besoin d’un café. »',3,4)));
 }
 case 14:{
 const close=!f.FRIEND&&has(5)&&r.a>=48&&r.c>=33;
 const love=close&&has(3)&&has(6)&&r.a>=64&&r.c>=60;
 const rare=love&&r.won&&[1,2,4].every(has)&&f.MATCH&&f.DAWN&&r.a>=80&&r.c>=76;
 const finish=(end,endTitle,text,epilogue,privateText)=>({end,endTitle,text,epilogue,...(privateText?{privateText}:{})});
 const part=finish(1,'Le dernier caïque','Une barque quitte le ponton. Vous descendez les marches en courant. Leyla vous salue de la main.','À mi-chemin de l’autre rive, le vent tourne. Vous retrouvez sur votre manche le parfum de '+scent+'. Vous avez beau relever le poignet, il est déjà parti.');
 const friend=finish(2,'Le quatrième perroquet','« Alors nous lirons le roman à deux. J’ai justement besoin d’un complice. » Elle vous offre le premier morceau de pain.','Les lectures de Feride font désormais salle comble. Chaque fois que vous faites votre entrée, une ombrelle rouge s’ouvre au premier rang. Leyla est la seule à savoir pourquoi vous ratez systématiquement la première phrase.');
 const night=finish(3,'Avant que le café ne refroidisse','« Tout de suite, alors. Le mien est déjà tiède. » Elle se lève et vous tend les deux mains.','Elle vous raccompagne au ponton. La ville s’éveille et vos mains sont encore chaudes. Vous n’avez échangé ni billet ni promesse. Longtemps après, il suffira que quelqu’un verse le café pour vous ramener dans cette chambre.','Elle reprend le ruban noir. « Gardez les yeux ouverts. J’ai envie de vous voir. » Elle s’en sert pour relever ses cheveux. Elle incline la tête pour guider vos lèvres. Vous retrouvez dans le creux de sa nuque la goutte de la veille, adoucie par la chaleur de sa peau.\n\nQuand vous relevez la tête, elle a défait son chignon. Les épingles tintent sur le marbre, une par une.');
 const bond=finish(4,'La porte des cuisines','« Vendredi matin. Entrez par les cuisines, la porte est ouverte. » Leyla dépose son flacon rouge dans votre paume.','Le vendredi suivant, la boulangère vous sert sans vous demander ce que vous voulez. Au troisième vendredi, elle vous confie la clef de la porte. Au quatrième, elle vous demande très poliment si vous pourriez venir chercher le pain avant midi.','De retour dans sa chambre, Leyla s’assied sur le bord du lit. Elle vous attire à elle par les deux revers de votre col. « Il y a tout de même une chose que vous faites mieux que le café. »\n\nLe petit flacon de rubis pend à son cou. Du bout de l’ongle, elle en suit la chaîne jusqu’au creux du décolleté. « Devinez où j’ai caché la dernière goutte. » Vous effleurez sa clavicule d’un baiser. « Presque. » Elle vous rapproche encore.');
 const best=finish(5,'Les vendredis de pluie','Vous repliez le papier en petit cornet. Leyla en verse les graines dans le creux de sa main. « Vous savez ce que j’aimerais ? Que tous les jours soient vendredi. » Elle sort le flacon rouge. Sur le verre, à la pointe d’une épingle, elle a gravé deux minuscules ombrelles.','À la fin de l’été, il pleut pour de bon. La terrasse est trempée. Ni Leyla ni vous n’avez bougé. Elle a pris l’habitude de tremper son pain dans votre café. Vous lui avez volé le goût des graines au fond du papier.\n\nDans la cour, Feride se met à rire. Sous la première averse de la saison, elle voit deux amoureux fermer leur ombrelle.','« Il en reste une. » Du bout du doigt, Leyla recueille au coin de votre bouche une graine de sésame. Au lieu de la manger, elle la repose exactement au même endroit.\n\nCette fois, elle vient la chercher avec les lèvres. Elle se tourne, vous tend les deux bouts du lacet qui retient sa robe et vous regarde par-dessus son épaule. Vous tirez doucement. À mesure que le satin se desserre, une ligne de lumière descend au creux de ses reins.\n\n« Et les yeux fermés ? » lui demandez-vous. Elle ferme les siens. Sa main retrouve la vôtre entre les plis de sa robe. « Entre cent », murmure-t-elle.');
 const soft=r.c>=30||f.FRIEND?friend:part;
 return sc('L’aube · Le Bosphore','Au fond du papier',`Deux tasses. Un anneau de pain au sésame, tout juste tiré du four. ${r.won?'Pour la première fois, la terrasse du levant est à Leyla.':'Vous partagez une marche de pierre devant les cuisines.'}

${f.FRIEND?'Leyla vous montre dans le roman votre prochaine entrée.':f.DAWN?'Un fil d’or de sa robe est resté pris à votre manche. Aucun de vous deux ne se presse de le détacher.':'Une barque attend au bout du ponton.'}

— Je ne vous ai pas encore demandé ce que vous faites le vendredi.`,
 q('A','« Je vous garde les graines au fond du papier. Chaque vendredi. »',rare?best:love?bond:soft,need(f.CRUMBS&&!f.FRIEND,'Le secret du petit déjeuner et un désir partagé')),
 q('B','« Je reviendrai pour le café, si vous voulez bien de moi. »',love?bond:soft),
 q('C','Prendre congé et gagner le ponton.',part),
 !f.FRIEND&&q('D','« Pour ce matin, j’aimerais une heure dans vos bras. Ensuite je partirai. »',close?night:soft),
 q('E','« Entre amis, on se doit bien quelques chapitres. »',friend));
 }
 default:throw Error('Rencontre inconnue dans le harem.');
 }
}
