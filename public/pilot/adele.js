'use strict';
// Adèle Baptiste. Le droit à la loge et le désir de se revoir sont deux décisions distinctes.
function adeleScene(r,p){
 const i=+r.scene.slice(1), f=r.flags, has=n=>r.locks.includes(n);
 const id=n=>'A'+String(n).padStart(2,'0');
 const sc=(timeLabel,title,body,...choices)=>({timeLabel,title,body,art:id(i),choices});
 const go=(text,a=0,c=0,k=0,key='',clue='')=>({next:id(i+1),text,a,c,locks:k?[k]:[],flags:key?[key]:[],clues:clue?[clue]:[]});
 const q=(id,label,ok,more={})=>({id,label,ok,...more});
 const test=(id,label,stat,dc,ok,fail)=>q(id,label,ok,{stat,dc,fail,confidence:stat==='emp',imageTest:stat==='int',higher:stat==='aud'});
 const seam='Dans la doublure du rideau, le reçu de la commande 29 porte la signature de Lucile et d’Ida. Une partie du prix est à prendre en places de théâtre.';
 const guild='L’atelier des Gardénias, c’est Lucile et Ida. Elles veulent que leur droit à la loge figure dans le registre pour toutes les premières.';
 const bill='Sur la première affiche des Trois-Arches, sous le dessin du rideau, l’atelier des Gardénias porte encore son ancien nom, « Aux Deux Dés ».';
 const proof='Commande 29 dans les deux livres. Les deux sièges de la loge six reviennent aux couturières du rideau à chaque première. Le caissier les a laissés à l’ancien nom de l’atelier.';
 switch(i){
 case 0:return sc('La Nouvelle-Orléans · Théâtre des Trois-Arches','Billet pour deux',`— Si je vous gâche votre soirée, à quelle heure puis-je commencer à vous dédommager ?

Vous levez les yeux de votre billet. Cette voix remplit d’ordinaire trois étages de balcons. À cette distance, vous en sentez le velours jusque dans le creux de l’oreille.

Adèle Baptiste tient la porte de votre loge. Une fleur de magnolia se balance dans ses boucles noires. Vous avez dessiné cette femme vingt fois pour le journal du soir. Vous découvrez seulement maintenant qu’elle a une fossette du côté gauche.

— Le directeur a offert à votre journal les deux places de nos couturières. Je vous propose un échange. Vous leur laissez la loge, je vous garde une place dans les coulisses. Tout près de moi.`,
 q('A','« Voyons d’abord ce que je perds. »',go('Elle pousse la porte du bout du pied. « Vous voyez ? D’ici, vous auriez manqué la fossette. »',7,4,1)),
 q('B','« Dès demain matin. Vous prenez quoi au petit déjeuner ? »',go('La fossette se creuse. « Du café au lait, deux beignets et le journal. Ce dernier point se discute, si j’ai la compagnie de l’artiste. »',10,7,1,'COFFEE')),
 test('C','Faire apparaître sa fossette en trois traits de crayon.','cha',5,go('Elle tourne la joue et rit tout bas. « Voilà. Vous avez maintenant une journée entière pour me trouver un autre défaut. »',11,5,1),go('Le crayon casse. « Prenez le mien. J’en use trois par soir à corriger ce qu’on écrit sur moi. »',3,4)),
 q('D','« Mon rédacteur tient beaucoup à ces deux places. »',go('« Le grand maigre à favoris ? Il y tient surtout les soirs où le buffet est compris. » Elle marque un point.',2,2)));
 case 1:return sc('La loge six','Le meilleur profil',`Deux fauteuils rouges. De l’un, vous voyez tout le théâtre. De l’autre, une frange de soie vous coupe la scène en deux.

Adèle s’assied dans le mauvais fauteuil et soulève la frange du bout du nez.

— À chaque première, Lucile et Ida viennent voir se lever le grand rideau qu’elles ont cousu. Ce soir, le nouveau directeur leur refuse l’entrée. Il paraît que leur nom manque au registre.

Elle vous montre la page blanche de votre carnet.

— Vous écrivez aussi, ou bien tout doit passer par le dessin ?`,
 test('A','Lui répondre par un croquis de la loge vue de la scène.','int',6,go('Vous campez les deux couturières au balcon, chacune avec une paire de ciseaux prête à couper la frange. Adèle ajoute en marge une minuscule ovation.',8,8,2),go('Vous avez dessiné les fauteuils à l’envers. Elle se met à genoux sur le siège. « Comme ça, nous serons très bien. »',4,3)),
 q('B','Inscrire les noms des deux couturières dans la marge.',go('« Vous avez une si jolie écriture. Si vous vous en serviez pour m’envoyer un mot de temps en temps ? »',6,9,1)),
 q('C','Dessiner un œil entre les franges et lui tendre le crayon.',go('Elle dessine le second œil, les paupières baissées. Vous ajoutez deux bouches à un souffle l’une de l’autre. Elle raccourcit le souffle.',11,6,2,'DRAW')),
 q('D','Examiner la vue du fauteuil de droite.',go('Vous manquez tout juste de vous asseoir sur son chapeau. « C’est bien ce que je disais. Il vous faut une place dans la coulisse. »',3,3)));
 case 2:return sc('La scène déserte','Le jardin suspendu',`Une volée de gardénias blancs traverse le lourd velours du rideau. Tout en bas, la dernière fleur penche un peu. En lissant la broderie, Adèle fait craquer quelque chose sous la soie.

— Le soir de l’inondation, Ida a sauvé leurs papiers comme elle a pu. L’eau nous montait aux genoux. Lucile avait retroussé ma robe jusqu’à la taille pour en faire un panier à bobines.

Elle retient le rideau à deux mains.

— Je ne vous autorise à dessiner ça que de mémoire.`,
 q('A','Dessiner Adèle en majesté sur un trône de bobines.',go('Elle décrète que les bobines couleur de miel serviront à payer votre pension à la cour. « Votre chambre sera à deux pas de la mienne. »',10,3,2)),
 test('B','Suivre du doigt le fil le plus récent jusqu’à sa couture.','rus',5,go('Une bride se défait sous votre doigt. Le reçu plié dans la doublure tombe dans sa main. « Voilà une façon bien commode de ranger ses comptes. »',5,9,4,'SEAM',seam),go('Votre manche reste prise à la fleur. Adèle vous libère avec une épingle. « Elle s’attache vite, la pauvre. »',4,3)),
 q('C','Regarder le jardin depuis le parterre.',go('Du bas de la salle, le dessin devient une immense traîne de mariée. Adèle la ramasse sur son bras et vous adresse une révérence.',5,3)),
 q('D','Se glisser derrière le rideau et soulever la doublure de la dernière fleur.',go('Une poche. Au fond, un reçu portant deux signatures et le numéro 29. En vous penchant ensemble pour lire le petit caractère, vous apprenez aussi quel parfum Adèle porte à la naissance de ses cheveux.',7,10,4,'SEAM',seam)));
 case 3:return sc('La coiffeuse aux six bougies','Le repos du modèle',`Devant sa glace, Adèle détache un gardénia d’émail blanc du corsage de sa robe de satin ambré. Sous un pétale, vous distinguez une tasse d’or minuscule.

— Ma première folie avec mon premier cachet. Je comptais ouvrir un café au bord du fleuve. J’avais tout calculé, même le prix de la casse.

Elle défait une boucle d’oreille et entreprend de vous imiter en train de dessiner. Son pouce mesure votre visage. Son regard s’attarde.

— Vous mordez votre lèvre chaque fois que vous trouvez quelque chose à votre goût.`,
 q('A','« J’ai bien peur de me faire mal si vous continuez. »',go('Elle baisse la main. Le temps de ranger la broche dans son écrin, vous voyez dans la glace qu’elle se mord la lèvre à son tour.',12,5,2,'LIP')),
 q('B','« Vous devriez me voir devant une assiette d’huîtres. »',go('Le rire d’Adèle est si sonore qu’un machiniste passe la tête. Elle lui assure que le décor tient encore debout.',7,6,1)),
 q('C','Lui demander ce que coûtait la casse.',go('« Deux sous par tasse. Trois pour celles que je comptais jeter aux clients qui me demanderaient de chanter en servant le café. »',5,8)),
 test('D','La faire poser en patronne de café devant la glace.','aud',6,go('Une main sur la hanche, elle vous réclame une addition de trente baisers. « Je peux vous faire crédit jusqu’à la fermeture. »',13,5,2),go('Elle croise les bras et vous donne la vaisselle à faire. « Un peu de pratique avant de vous confier la caisse. »',4,2)));
 case 4:return sc('L’atelier de couture','À qui de parler ?',`La cire coule sur une soucoupe. Lucile, une petite femme aux cheveux d’argent, retire une épingle de la manche de sa sœur Ida. Elles sont en tenue de soirée. Depuis une heure.

Adèle sort de son gant trois pages couvertes d’une écriture très serrée. Tout en haut, vous lisez « Monsieur le Directeur ». Ida ouvre la bouche et pose une main sur le bras de Lucile.

— Le temps que je lise ceci dans son bureau, dit Adèle, et vous aurez vos fauteuils.`,
 q('A','Lui proposer un essai à pleine voix.',go('Une bougie s’éteint à « inqualifiable ». « Madame Baptiste, dit Ida, vous serez très bien ce soir. Pour notre affaire, on préférerait quelque chose de plus court. »',6,2)),
 test('B','Deviner pourquoi Ida hésite à l’interrompre.','emp',5,go('Vous poussez un tabouret vers Ida. Elle s’y installe et réclame de quoi écrire. « Le nœud de l’affaire, c’est l’année prochaine. » Adèle retourne les trois feuilles et lui offre le verso.',7,11,3,'GUILD',guild),go('Vous lui présentez un verre d’eau. Elle y trempe le bout de ses doigts pour effacer une tache sur sa manche.',3,5)),
 q('C','Demander à Lucile et à Ida ce qu’elles veulent faire du billet.',go('« Nous asseoir dessus, dit Ida. Ce soir et à toutes les premières. C’est écrit dans notre marché. » Lucile acquiesce. Adèle replie son discours en un tout petit carré.',7,12,3,'GUILD',guild)),
 q('D','Offrir votre billet aux couturières pour la soirée.',go('Ida le garde entre ses doigts. « Merci. Mais à la prochaine première, on va encore passer pour deux dames qui ont oublié leur argent. » Elle vous le rend.',4,6)));
 case 5:return sc('La galerie des affiches','Le nom de la maison',`Lucile vous a conseillé de regarder les vieilles affiches pendant qu’elle et sa sœur vont chercher leur carnet de commandes.

— Deux ans pour broder ce rideau. Entre la première fleur et la dernière, on a eu le temps de changer l’enseigne de l’atelier.

Adèle s’arrête sous la première lampe. Tout le long de la galerie, vous voyez son nom grandir. Au début, il faut presque une loupe pour le trouver. À présent il occupe la moitié du mur.`,
 q('A','Lui faire retrouver le soir où son nom a dépassé celui du ténor.',go('« Là. Sa femme avait engagé un autre imprimeur. » Son rire vous vaut une réprimande de l’ouvreuse.',8,5)),
 q('B','Chercher le dessin du rideau sur l’affiche de l’inauguration.',go('Sous la gravure, deux dés à coudre entourent un bouquet. « Aux Deux Dés. » Adèle recopie l’ancien nom sur sa paume et souffle dessus.',6,9,4,'BILL',bill)),
 test('C','Faire apparaître la première affiche sous celle de cette saison.','mys',6,go('La lumière de la lampe, derrière les feuilles, dessine deux petits dés à coudre sur la joue d’Adèle. Elle recule pour vous laisser déchiffrer l’enseigne.',6,10,4,'BILL',bill),go('Trois épaisseurs de papier vous renvoient le portrait d’une dame avec deux moustaches. « Je me plais assez comme ça. »',4,4)),
 q('D','Montrer la toute première affiche d’Adèle à l’ouvreuse.',go('« Une voix grande comme une maison et pas de quoi se payer le fiacre. Elle rentrait à pied, ses souliers à la main. » Adèle en lève un et vous montre les trous de la semelle.',3,6)));
 case 6:return sc('Le piano de répétition','Un neuf bien bas',`Le carnet de l’atelier et le grand registre des locations sont ouverts côte à côte sur le piano. Entre les deux, Ida a posé ses lunettes. ${f.SEAM?'La commande 29 du reçu vous donne un point de départ.':'Il y a bien quarante livraisons de velours pour ce seul théâtre.'}

${f.BILL?'Vous reconnaissez le nom « Aux Deux Dés » dans la colonne réservée aux loges.':'Aucune trace des Gardénias dans la colonne réservée aux loges.'} Adèle vous montre un neuf à la queue si longue qu’elle barre le nom du baryton à la ligne suivante.

— Le vieux caissier s’amusait à le faire chaque fois que cet homme réclamait une invitation.`,
 q('A','Rapprocher le nom de l’atelier de celui qui figure dans les locations.',f.BILL?go('L’ancien nom de l’atelier vous mène à la ligne de la loge six. Ida retrouve le numéro dans son carnet. Les deux sœurs échangent un regard entendu.',5,10,4,'PROOF',proof):go('Ida a gardé le goût des fleurs sous ses deux enseignes. Il y a tout un jardin dans ces pages et pas deux bouquets semblables.',3,4)),
 q('B','Dessiner au baryton une moustache avec la queue du neuf.',go('Adèle ajoute des favoris et Lucile exige que vous signiez votre première collaboration.',9,4,2)),
 test('C','Lire en même temps les deux livres à la manière du vieux caissier.','int',6,go('En descendant les deux colonnes, vous tombez sur deux neuf parfaitement identiques. « Vingt-neuf ! » Adèle et vous avez parlé ensemble. Le piano vous répond d’un soupir.',6,11,4,'PROOF',proof),go('Les deux écritures se brouillent. « Moi aussi, dit Adèle. J’ai envie de relire trois fois chaque ligne qui contient le mot loge. »',2,4)),
 q('D','Comparer les numéros du carnet de commandes et du registre des locations.',go('Même numéro, même neuf à la queue interminable. L’ancien caissier a inscrit la loge six en paiement de la commande 29. Ida marque la page avec une épingle à chapeau.',7,11,4,'PROOF',proof)));
 case 7:return sc('L’escalier de fer','La cinquième marche',`Le directeur est en retard. Adèle vous entraîne sur l’escalier de la cour pour échapper au nuage de poudre de riz du premier étage. L’eau de la fontaine tombe dans un bassin de pierre.

— Quand je viens ici avec quelqu’un qui me plaît, je me mets sur la cinquième marche. C’est la seule qui ne grince pas.

Elle y a déjà posé un pied. L’autre vous laisse juste assez de place. ${f.LIP?'Cette fois, vous la prenez sur le fait. Elle se mord la lèvre.':'Elle se penche pour vous confier autre chose.'}

— Mes voisins de palier sont d’une curiosité épouvantable.`,
 q('A','« Faites-moi un peu de place. » Lui offrir votre main.',go('Vos épaules se touchent. Un de ses doigts dessine les lignes de votre paume. « Ça, c’est le fleuve. Et là, juste au milieu… » Elle y dépose un baiser. « Une île où j’aimerais rester un moment. »',12,10,5,'PALM')),
 q('B','« J’aimerais qu’on en reste à une amitié. »',go('« Bon. Alors je peux vous montrer celle qui grince le plus fort. » À la troisième marche, le ténor ouvre sa fenêtre. Vous saluez ensemble.',0,10,0,'PALS')),
 q('C','« J’aime mieux vous faire la cour de loin. Pour l’instant. »',go('Elle monte d’une marche et la fait grincer exprès. « Bien. Vous entendrez quand je redescendrai. »',7,9,0,'SLOW')),
 test('D','« Un baiser sur la cinquième, ça vous dirait ? »','cha',5,go('« Essayons. » Elle vous rejoint à mi-chemin. Pendant quelques secondes, vous ne savez plus où poser les pieds. La troisième marche annonce votre baiser à la moitié du quartier.',15,6,5,'STAIR'),go('« Sur celle-ci, en équilibre ? Vous avez bien failli perdre votre carnet. Gardons les deux pieds par terre encore un peu. »',5,6)));
 case 8:return sc('La fenêtre du palier','Un matin à soi',`Sur le Mississippi, la roue d’un vapeur se remet à tourner dans un grand bruit de vaisselle. Une ligne de fenêtres jaunes passe entre les montants de la galerie. Adèle l’accompagne des yeux.

— Demain, j’ai congé. Ça fait si longtemps que je me réveille au son d’un piano mal accordé que je ne sais plus à quoi ressemble un matin ordinaire.

Elle pose un coude sur la fenêtre ouverte. À l’étage, le pianiste manque son entrée pour la troisième fois.`,
 q('A','« Pas à ça, j’espère. » Fermer doucement la fenêtre du palier.',go('Vous avez enfermé la fausse note avec vous. Adèle éclate de rire et rouvre les deux battants.',7,4)),
 q('B','« Qu’aimeriez-vous entendre demain en ouvrant les yeux ? »',go('« Des assiettes que l’on pose. Des pas qui font attention. Une tasse trop pleine, le café qui tombe dans la soucoupe… » Elle s’interrompt. « J’ai toujours un peu de chagrin quand je me lève et que la maison est vide. »',8,12,6,'MORNING')),
 q('C','Lui proposer un concert privé dès le lever du soleil.',go('« Avant dix heures, même le ténor, je le préfère au lit. Dans son lit, si vous voulez bien préciser ça pour vos lecteurs. »',3,2)),
 test('D','Lui confier ce qui vous manque le matin, les jours sans travail.','emp',5,go('« Quelqu’un qui se moque de l’éditorial avant moi. » Elle tend le bras vers le journal qui dépasse de votre poche. « Vous aussi, vous trouvez la maison trop grande le matin ? »',9,11,6,'MORNING'),go('Vous cherchez un aveu assez joli pour l’occasion. Le sifflet du vapeur couvre la fin de votre phrase. « Gardons-le pour le prochain bateau. »',4,5)));
 case 9:{
 const certified=f.PROOF||(f.BILL&&f.SEAM);
 const seats={...go('Le directeur barre l’ancienne enseigne et inscrit « Lucile et Ida, atelier des Gardénias, à chaque première ». Il paraphe. Ida tend sa plume à sa sœur. « On a encore le temps de faire raccourcir cette frange ? »',7,12,0,'SEATS'),win:true};
 const tonight=go('Le directeur glisse les deux billets dans la main de Lucile. « Pour ce soir, d’accord. Pour la suite, je veux le numéro sur les deux registres. » Ida lui donne rendez-vous demain à la caisse, avant l’ouverture.',4,6,0,'TONIGHT');
 return sc('Le bureau du directeur','Le prix des fleurs',`Vous séparez les deux places le long du pointillé et les posez sur le bureau du directeur. Il regarde les deux billets, les deux couturières en grande toilette et la chanteuse qui sait exactement le temps qu’il reste avant le lever de rideau.

— Une dernière chose, dit Ida. Nous voulons notre nom dans le registre. À toutes les premières, comme convenu.

${f.PROOF?'L’épingle d’Ida marque la page de la commande 29.':f.SEAM&&f.BILL?'Vous avez de quoi rapprocher le nom de l’affiche et le numéro du reçu.':'Le directeur cherche sous « Gardénias ». Son doigt remonte au début de la colonne.'} Il vous demande ce que vous faites de vos places.`,
 q('A','Céder les places aux deux sœurs pour ce soir.',tonight),
 test('B','Retrouver de mémoire le geste du caissier et ses grands neuf.','int',6,seats,tonight),
 q('C',f.PROOF?'Lui montrer la commande 29 dans les deux livres et lui tendre la plume.':certified?'Réunir le reçu et l’ancienne enseigne pour faire rectifier le registre.':'Le laisser consulter la colonne des Gardénias et lui donner les places.',certified?seats:tonight),
 q('D','Proposer aux sœurs de venir avec vous en coulisse.',go('« On vous prévient, on donne notre avis sur tout. » Lucile passe devant vous, son nécessaire à couture sous le bras. Le directeur referme le grand livre. Il faudra le lui faire rouvrir.',5,5,0,'WINGS')));
 }
 case 10:return sc('Derrière la tenture','Un dessin de trop',`À travers une fente du velours, Adèle vous fait voir ${f.WINGS?'les fauteuils inoccupés de la loge six. Près de vous, Lucile a déjà la bouche pleine d’épingles':'Lucile et Ida dans la loge six. Entre elles, la frange a été nouée au plafond avec un ruban'}. La salle se remplit. Vous avez juste le temps de terminer votre page pour le journal.

— Si je tombe morte de trac, je vous prie de me dessiner avec les yeux ouverts.

C’est la première fois que vous entendez trembler sa voix. Une goutte de sueur s’échappe du creux de sa tempe et court jusqu’à sa boucle d’oreille.`,
 q('A','Lui assurer qu’elle fera la une demain matin.',go('« Avec le trac que j’ai, vous me donnez une belle raison de tenir debout. » Elle se redresse et lisse le satin sur ses hanches.',3,3)),
 test('B','Faire rire Adèle avec une caricature que vous garderez pour vous.','rus',5,go('À votre table, un ténor en chemise de nuit sert les beignets avec des pincettes. « Celui-là, surtout, ne le montrez à personne. Je veux le retrouver demain. »',9,10,0,'PAGE'),go('Un coup d’œil à votre ténor suffit à lui faire hausser les sourcils. « Aussi bien ressemblant, vous risquez le duel. »',5,4)),
 q('C','Mettre le carnet dans votre poche et respirer avec elle.',go('À la troisième inspiration, elle vous donne le départ du bout du pied. La suivante dure si longtemps que vous devez vous y prendre à deux fois.',7,10)),
 q('D','Dessiner sa table du matin sur une page que le journal ne verra jamais.',go('Deux chaises, deux tasses. Adèle vous prend le crayon pour ajouter du sucre sur les beignets. Quand elle vous le rend, sa main a cessé de trembler. « Celle-là, on la garde pour nous. »',10,11,0,'PAGE')));
 case 11:return sc('Les feux de la rampe','Une salle debout',`Adèle commence si bas que vous vous penchez pour l’entendre. Une rangée de têtes s’incline avec vous. À la dernière note, les verres tremblent sur le plateau du garçon d’étage. Quand la salle se lève, vous vous apercevez que vous tenez toujours le crayon à l’envers.

${r.won?'Au premier rang des loges, Ida et Lucile font prendre à toute la salle le rythme de leurs applaudissements.':f.WINGS?'Lucile et Ida applaudissent à côté de vous. De la scène, on voit dépasser leurs gants.':'Lucile et Ida saluent du haut de la loge, leurs billets bien en main.'}

Il y a déjà eu trois rappels. Du bord de la scène, Adèle vous montre du pouce une petite tasse imaginaire.`,
 q('A','Lui envoyer un bouquet pour un quatrième rappel.',go('Elle salue avec les fleurs. « Je laisse le suivant au ténor », vous souffle-t-elle dans un grand froissement de satin.',3,2)),
 q('B','Dessiner dans l’air l’anse de la deuxième tasse.',go('Le rideau descend. Juste avant de disparaître, Adèle penche sa tasse vers la vôtre. Vous êtes la seule personne de la salle à avoir eu droit à ce dernier salut.',10,10,0,'HANDLE')),
 test('C','Répondre d’un salut si discret que personne d’autre ne le verra.','mys',6,go('Vous tapotez le bord de votre tasse invisible. Adèle manque sa révérence à force de vous regarder du coin de l’œil.',10,7,0,'HANDLE'),go('Une dame du premier rang vous rend votre salut avec beaucoup d’enthousiasme. Adèle lui fait une révérence toute spéciale.',6,4)),
 q('D','Applaudir avec le reste du théâtre.',go('Vous avez les paumes brûlantes. Quand le rideau touche le sol, vous entendez le soulagement d’Adèle dans un long soupir.',5,6)));
 case 12:return sc('Dans la loge d’Adèle','Le portrait du lendemain',`Adèle dégage une boucle d’oreille prise dans ses cheveux. Les épingles tombent une à une dans la soucoupe. Il en reste une, à laquelle le magnolia s’accroche avec une obstination admirable.

${f.PALS?'Elle vous pousse un tabouret du bout du pied et vous laisse une moitié du miroir.':has(5)?'Ses cheveux dénoués coulent dans l’ouverture de sa robe. Elle surprend votre regard dans la glace. D’une main, elle ramène les boucles sur une épaule, découvrant la ligne nue de son dos.':'Elle se retourne sur son tabouret pour regarder vos dessins.'}

— La semaine dernière, le journal m’a inventé un mariage. Pour que ça tienne sur la page, il a fallu couper la moitié du nez de mon mari. Demain, qu’est-ce qu’on va voir de moi ?`,
 q('A','Lui laisser choisir le dessin qui partira à l’imprimerie.',go('Elle s’arrête sur une esquisse de ses mains agrippées au rideau. « Celui-ci. J’aimerais que la petite qui attend son tour dans l’escalier sache que moi aussi j’ai peur. » Vous détachez la feuille. Elle la signe à côté de vous.',8,12,0,'PRINT')),
 q('B','« Une femme qui a fait lever trois étages de spectateurs. »',go('« Seulement trois ? » Adèle imite une dame évanouie tout en haut du poulailler. Elle rouvre un œil pour voir si vous appréciez.',7,6)),
 q('C','« Une chanteuse au repos. Le dessin peut attendre. »',go('« J’ai attendu toute la soirée pour ôter mes souliers. » Elle les envoie sous le paravent. L’un d’eux fait un bruit de casserole. « Ah ! Voilà où j’avais mis ma bassine. »',7,9)),
 test('D','Lui montrer vos propres mains lorsque vous dessinez en public.','emp',6,go('Elle reconnaît tout de suite la petite secousse de l’index. « Même quand vous savez le dessin par cœur ? Moi, ça me prend aux genoux. » Elle vous confie l’emplacement exact du morceau de liège qui la cale sur scène.',8,11),go('Votre main se tient admirablement tranquille. « On est toujours plus brave à deux, vous avez remarqué ? »',4,5)));
 case 13:{
 if(f.PALS)return sc('Le balcon de fer','La maison recommande',`La nuit sent la chicorée. Adèle a fait le compte de ses économies, sur le balcon. Vous êtes en mesure d’ouvrir, à vous deux, un café de trois tables. En comptant la caisse.

— Chaque établissement qui se respecte a sa spécialité. Vous connaissez mes talents. Que met-on sur la carte ?`,
 q('A','Un beignet grand comme un chapeau.',go('Elle découpe un rond dans une vieille affiche. « Si le client ne finit pas, il rentre avec sur la tête. »',0,8,0,'RINGS')),
 q('B','Le café au lait à volonté pour la troupe.',go('« Donnons-leur déjà le lait. » Elle a couvert la marge de ses calculs de petites vaches.',0,7,0,'MILK')),
 q('C','Un déjeuner au calme, avec interdiction de chanter.',go('« Nous prendrons le ténor comme portier. C’est le seul rôle qu’il n’a pas encore massacré. »',0,10,0,'QUIET')),
 q('D','Une caricature à emporter avec chaque commande.',go('Elle s’empare de votre crayon et commence par vous. Son premier client aura donc trois oreilles et des cils à n’en plus finir.',0,9,0,'ART')));
 return sc('Le balcon de fer','La distance entre deux chaises',`Adèle a mis deux chaises sur le balcon. Vous vous asseyez côte à côte, les coudes sur la balustrade. Le patron du café du quai allume sa première lampe. ${f.STAIR?'En bas, la troisième marche grince de nouveau. Adèle sourit sans quitter votre bouche des yeux.':f.SLOW?'Elle vous laisse un peu d’espace. « C’est encore trop près ? »':'Les pointes de vos souliers se touchent entre les barreaux de fer.'}

— À force de regarder la rue par ici, j’ai fini par apprendre qui embrasse qui, dans tout le quartier. Cette nuit, j’aimerais beaucoup que quelqu’un d’autre ait les nouvelles avant moi.`,
 q('A','« Alors embrassez-moi là où tout le quartier pourra le voir. »',go('Elle se lève et vous tend les mains. Quand elle vous attire sous la lampe, vous sentez le satin tiède épouser la courbe de ses reins. Vous entendez le premier volet claquer au beau milieu du baiser. « Trop tard », murmure-t-elle contre votre bouche.',14,8,5,'LAMP')),
 q('B','« J’aime les moments que l’on passe ensemble, en amis. Restons-en là. »',go('« En amis, donc. » Elle remet les deux chaises face à la rue et vous indique quelle fenêtre surveiller. « Dans un instant, la boulangère va rendre son tablier au lieutenant. »',0,10,0,'PALS')),
 q('C','« On peut s’embrasser un peu plus loin de la lampe ? »',go('Elle souffle la flamme. Vous vous retrouvez dans le noir, les nez de travers, à rire sans bruit. Puis sa main descend de votre joue à votre nuque et sa bouche trouve la vôtre. Le rire attendra.',13,10,5,'DARK')),
 q('D','« J’ai envie de vous faire la cour tout doucement. On rapproche les chaises ? »',go('Adèle les rapproche jusqu’à ce que leurs pieds se croisent. Vous restez à regarder les fenêtres s’allumer, sa joue contre votre épaule. Aux premières lueurs du matin, vos doigts sont encore enlacés.',10,12,5,'CHAIRS')));
 }
 case 14:{
 const close=!f.PALS&&has(5)&&r.a>=48&&r.c>=36;
 const love=close&&has(3)&&has(6)&&r.a>=64&&r.c>=60;
 const rare=love&&r.won&&[1,2,4].every(has)&&f.PRINT&&f.PAGE&&f.SEAM&&f.PROOF&&r.a>=80&&r.c>=76;
 const finish=(end,endTitle,text,epilogue,privateText)=>({end,endTitle,text,epilogue,...(privateText?{privateText}:{})});
 const part=finish(1,'Sous presse','Vous entendez la voiture du journal. Adèle ferme votre carnet et vous le rend. « Partez avant que je vous commande un autre café. »','À midi, votre dessin fait le tour des terrasses. Une goutte de café a traversé le papier, juste au-dessous de la joue gauche. Il s’en faut d’un cheveu qu’elle passe pour une fossette.');
 const special=f.RINGS?'À la troisième semaine, le maire traverse la place coiffé d’un beignet.':f.MILK?'Le ténor a acheté une part de l’affaire. Elle se trouve au pré et donne douze litres de lait par jour.':f.QUIET?'On y a le droit de chanter une seule fois. La deuxième, on fait la vaisselle.':f.ART?'Vous finissez par réserver un mur aux portraits des clients qui ont plus de deux oreilles.':'Adèle tient la caisse. Vous dessinez le menu. Le dimanche, vous échangez les rôles pour le plus grand plaisir des habitués.';
 const friend=finish(2,'Le café des Trois Tables','« Les matins de congé, vous et moi, on va faire des affaires. » Elle tire le plan de votre établissement sur la nappe et vous confie la place près de la fenêtre.','Un an plus tard, vous inaugurez le plus petit café du quai. '+special);
 const first=f.CHAIRS?'Elle tire de nouveau les chaises l’une contre l’autre. « Nous avons trouvé la bonne distance. »':f.LAMP?'« Le ténor nous regarde encore. » À l’autre bout de la terrasse, le journal du ténor remonte de dix centimètres.':'« À présent je saurais vous retrouver sans lumière. » Elle met une main sur vos yeux.';
 const night=finish(3,'Le premier vapeur','« Ce soir, après le bal du port. Jusqu’au départ du bateau, et puis chacun sa rive. » Elle vous glisse une clef sous la table.','À l’aube, le vapeur quitte le quai dans un grand bruit de vaisselle. À une fenêtre de l’étage, juste au-dessus du café, une main trace dans l’air l’anse d’une tasse.',first+'\n\nAu retour du bal, dans l’entrebâillement de sa porte, vous lui demandez un baiser. Elle vous en donne un au coin des lèvres, puis deux, puis elle vous demande le sien. La première fois que le bateau siffle, vous en êtes au creux de son cou. La deuxième fois, elle a oublié de compter et vos deux mains ont trouvé leur place dans le creux de ses reins.');
 const bond=finish(4,'À l’heure qu’il vous plaira','Adèle détache son gardénia d’émail et vous l’épingle au col. « Voilà qui vous fera penser à moi dès la première tasse. Je compte sur vous pour la seconde. »','Le lendemain, le garçon met d’office deux tasses à votre table. Il apprend vite à ne plus la desservir tant que vos deux chaises se touchent.',first+'\n\nLe soir, la fenêtre de sa chambre est ouverte sur le fleuve. Adèle pose votre main à sa taille et commence à se balancer doucement. Vous dansez longtemps sur le parquet tiède. « Je rêve de faire ça depuis que j’ai vu votre tête, dans la loge. » Vous fermez les yeux. Elle vous ramène contre elle, les lèvres à un souffle de votre tempe.');
 const best=finish(5,'Les jours sans journal','Elle déplie votre dessin de la table. Sur la chaise vide, elle trace votre profil. « Vous voyez ? À force de vous regarder travailler, je sais vous faire de mémoire. » Elle fixe le gardénia d’émail à votre col.','À chaque première, Lucile et Ida prennent place dans leur loge. Le matin qui suit, le journal paraît sans votre dessin. Depuis des années, il y a dans votre maison un grand cahier plein de ces matins-là. Adèle vous dessine de profil. Vous préférez la faire de trois quarts, du côté de la fossette.',first+'\n\nLe lendemain, vous tournez la poignée de sa porte avec le coude, une tasse dans chaque main. Adèle vous attend à la fenêtre, enveloppée de satin couleur de miel. Elle vous demande du sucre. Vous en avez sur le pouce.\n\n« Vous allez renverser le café. »\n\nVous posez les tasses sur l’appui de fenêtre. Elle prend votre main et, du bout des lèvres, goûte le sucre. Quand la roue du vapeur se met à tourner, son rire fait vibrer la vitre sous vos doigts. Vous vous dites que, les yeux fermés, vous sauriez dessiner ce rire-là.');
 const soft=r.c>=36?{...friend,text:'« J’ai envie de vous revoir, mais en amis. Et j’ai une proposition à vous faire pour nos jours de congé. » Elle étale le plan d’un minuscule café sur la nappe.'}:part;
 const leave=q('C','Prendre congé et rejoindre la voiture du journal.',part);
 const pals=q('E','Lui proposer un café dont vous serez les deux associés, en amis.',friend);
 const body=`Au matin, vous retrouvez Adèle sur le quai. Elle porte une robe de dentelle ivoire et le même magnolia, un peu las. Le garçon pose deux tasses trop pleines sur la table. Une goutte de café tombe dans la soucoupe. Adèle se penche pour mordre dans un beignet. Elle a du sucre au bout du nez.

${r.won?'Lucile et Ida vous ont envoyé un petit paquet de deux fils, l’un d’or, l’autre blanc, noués en forme de fleur.':'Le garçon vous apprend que Lucile et Ida sont déjà devant le guichet des locations, avec deux chaises pliantes et de quoi déjeuner.'}

${f.PALS?'— Dans notre café, on servira le petit déjeuner à toute heure. On commence quand ?':f.COFFEE?'— Vous deviez me tenir compagnie au petit déjeuner. Vous ne m’avez pas dit combien de matins.':'— Tiens. C’est la première fois que j’oublie de demander le journal. Qu’est-ce que vous avez de prévu pour demain ?'}`;
 if(f.PALS)return sc('Le quai · Au petit jour','Trois tables',body,
 q('A','« Dès que j’aurai dessiné notre enseigne. »',friend),q('B','« À votre prochain congé. Cherchons un local. »',friend),leave,
 q('D','« Avant tout, il faut apprendre à faire ces beignets. »',friend),pals);
 return sc('Le quai · Au petit jour','L’autre chaise',body,
 q('A','« Tous les matins où il y aura une chaise en face de vous. »',rare?best:love?bond:soft),
 q('B','« Demain, un deuxième rendez-vous ? À l’heure qu’il vous plaira. »',love?bond:soft),leave,
 q('D','« Cette nuit dans vos bras, jusqu’au premier vapeur. Ensuite, chacun sa rive. »',close?night:soft),pals);
 }
 default:throw Error('Scène inconnue au théâtre des Trois-Arches.');
 }
}
