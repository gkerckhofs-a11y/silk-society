'use strict';
// La chambre aux cent étoiles · Une rencontre sans tirage, avec plusieurs occasions de se plaire.
function louiseScene(r,p){
 const n=Number(r.scene.slice(1)),f=r.flags,has=i=>r.locks.includes(i);
 const id=i=>'F'+String(i).padStart(2,'0');
 const sc=(timeLabel,title,body,...choices)=>({timeLabel,title,body,art:id(n),choices});
 const go=(text,a=0,c=0,k=0,key='',clue='')=>({next:id(n+1),text,a,c,locks:k?[k]:[],flags:key?[key]:[],clues:clue?[clue]:[]});
 const q=(id,label,ok)=>({id,label,ok});
 const key='Au dos de la clef, un zéro. Louise veut ouvrir la première chambre de sa pension avant même de posséder une maison.';
 const call='Un coup de sonnette pour le café. Deux coups pour la lune.';
 const fruit='Louise mange toujours en dernier la fraise du milieu.';
 const paper='Le registre s’ouvre par la fin. Louise y note les petites choses à retenir pour la prochaine visite.';
 const motto=f.LATE?'On dort jusqu’à ce que le café sente assez bon.':f.MUSIC?'On peut chanter faux, à condition de chanter à deux.':f.STARS?'Les étoiles qui filent sont remplacées sans supplément.':'Défense de border les pieds.';
 switch(n){
 case 0:return sc('Spa · Un samedi à l’atelier','Une réparation délicate',`Louise pose sur votre établi une sonnette de cuivre. Vous appuyez. Le son est si pur que le canari de la boutique voisine lui répond aussitôt.

— Elle marche à merveille.
— Je sais. C’est la troisième qui marche à merveille. Vous auriez pu vous en apercevoir dès mardi.

À vingt-huit ans, Louise est femme de chambre au Grand Hôtel. En quatre jours, vous avez réparé pour elle deux sonnettes en parfait état et fait la poussière sur votre comptoir comme jamais de votre vie.

Elle pose le menton dans sa main. « Vous prenez combien pour une visite à domicile ? »`,
 q('A','« Un café, si vous le prenez avec moi. »',go('« À ce tarif-là, je peux vous offrir le petit déjeuner. » Elle vous laisse le temps de faire le calcul.',9,7,1,'COFFEE')),
 q('B','« Pour vous ? Je ferme boutique. »',go('Vous retournez la pancarte. Louise passe derrière le comptoir pour vérifier. « Oh. J’avais encore préparé tout un discours. »',11,7,1,'CLOSED')),
 q('C','« J’avoue. Mercredi, j’ai desserré une vis pour vous garder ici. »',go('Elle tire de sa poche un petit sachet de vis. « On a eu la même idée. »',9,8,1,'SCREW')),
 q('D','Consulter le tarif des déplacements.',go('Elle baisse la feuille du bout de l’index. « J’essaie de vous inviter à sortir. Est-ce qu’il y a un tarif pour ça aussi ? »',3,4)));
 case 1:return sc('La galerie des boutiques','Le numéro de la chambre',`À la porte de l’atelier, elle fait tourner une clef entre ses doigts. Sur la plaque de laiton, à l’endroit où l’on frappe le numéro de la chambre, il y a un beau zéro tout rond.

— J’ai une chambre libre pour cette nuit. Un seul défaut, je n’ai pas encore réussi à lui mettre un plafond.

Elle guette votre réaction. Le canari pousse un deuxième trille.

— Et si vous voulez bien vous occuper de la sonnette, je vous réserve la première visite.`,
 q('A','« Où logent les étoiles quand vous avez du monde ? »',go('« Les petites, sous le lit. Les grosses, je ne sais pas encore. Vous êtes libre après six heures ? » Vous lui promettez la soirée.',10,7,1,'SKY',key)),
 q('B','« J’accepte. Vous me plaisez beaucoup, Louise. »',go('« C’est exactement ce que je voulais dire. Je ne sais pas pourquoi j’ai commencé par le plafond. » Elle vous donne rendez-vous à six heures.',12,8,1,'PLAIN',key)),
 q('C','Lui demander l’histoire de ce drôle de numéro.',go('Elle économise pour ouvrir sa pension. « Je vais faire un essai avant d’acheter les murs. Six heures, à la porte du jardin. »',6,11,1,'ZERO',key)),
 q('D','« Un toit, à Spa, c’est tout de même assez commode. »',go('Elle examine le ciel. « Si vous tenez à apporter votre parapluie, je vous trouverai une place pour le mettre. À six heures ! »',2,5,0,'RAIN',key)));
 case 2:return sc('Le Grand Hôtel · La lingerie','Les draps de famille',`Avant de reprendre son service, Louise vous conduit à la lingerie pour choisir le cordon de la sonnette. D’une armoire, elle sort un drap de lin brodé de deux L.

— Ma grand-mère s’appelait aussi Louise. Elle voulait que ce soit mon drap de noces. Je l’ai mis de côté pour la première nuit de ma pension.

Un ourlet s’est défait. En tirant sur le fil, elle découvre une suite de petits points de couleur, cachés à l’intérieur.`,
 q('A','Tenir le drap à la lumière pour qu’elle puisse les lire.',go('« Un point par lavage, dit-elle. Elle faisait toujours ça. » Vous comptez ensemble. La grand-mère a dormi des années dans le fameux drap de noces.',5,11,3,'STITCHES')),
 q('B','« Et si nous empruntions un drap de l’hôtel ? »',go('« Ah non. Mon premier établissement se passera de l’argenterie du patron et de ses draps. » Elle replie soigneusement les siens.',1,2)),
 q('C','« Quelle chance. On a encore deux heures pour faire connaissance avant les noces. »',go('Louise passe la tête par-dessus le drap. « On pourra toujours allonger les fiançailles jusqu’au dessert. » Elle vous prête une aiguille pour l’ourlet.',10,9,3,'WEDDING')),
 q('D','Prendre le coin décousu. « J’ai du fil et du temps. »',go('« Vous savez coudre ? » Sur vos trois premiers points, il faut en défaire deux. Elle vous montre comment faire le quatrième sans lâcher votre main.',8,10,3,'SEW')));
 case 3:return sc('Six heures · La porte du jardin','Le rendez-vous',`La cloche du dîner s’éteint. Sur la marche, Louise a laissé sa coiffe et son tablier pliés dans un panier. Une broche de lilas mauve retient son col blanc. Elle sort, puis rentre précipitamment.

La porte s’ouvre une seconde fois.

— Excusez-moi. Je voulais voir si votre visage ferait encore ça en me voyant.`,
 q('A','« Regardez. Je crois que ça recommence. »',go('Elle s’appuie au montant et sourit à son tour. « Voilà. C’est ce que je voulais emporter de cette journée. »',12,7,2,'SMILE')),
 q('B','Vous cacher à votre tour derrière la porte.',go('Vous vous retrouvez nez à nez. Elle ne s’écarte que du strict nécessaire pour vous dire bonsoir.',11,6,2,'DOOR')),
 q('C','Lui tendre votre boîte à outils pour cacher votre trouble.',go('« Ça aussi, c’est joli. » Elle vous rend la boîte en ayant soin de vous laisser son bras à prendre.',5,6)),
 q('D','« Je meurs d’envie de vous voir une troisième fois. »',go('Elle recule et ferme la porte. Ses doigts reparaissent dans l’entrebâillement. « Venez donc me chercher. » Vous en ressortez main dans la main.',12,8,2,'THREE')));
 case 4:return sc('La cour fleurie','Le nom sur la porte',`Le jardinier a réservé à Louise les dernières branches de lilas. Les grappes lui arrivent jusqu’au nez. Une abeille examine longuement la petite fleur d’émail à son col avant de se décider pour les vraies.

— Je pensais appeler ma maison Au Brin de lilas. Un jour, je ferai agrandir cette broche pour la suspendre au-dessus de la rue.

Elle s’immobilise en pleine cour, le bouquet dans les bras.

— Et mon nom, à moi, où est-ce que vous le mettriez ?`,
 q('A','« Sur une plaque de cuivre. Je vous la graverai dimanche. »',go('Louise vous fait tracer les lettres dans sa paume. « Le L, très grand. Pour le reste, prenez votre temps. »',9,10,3,'PLATE')),
 q('B','« Tout en haut, en lettres d’or. Et dessous, propriétaire. »',go('Elle répète « propriétaire » tout bas. La troisième fois, elle ouvre les bras et salue les fenêtres. La cuisinière applaudit.',8,12,3,'OWNER')),
 q('C','« Sur l’oreiller, à côté du nom de votre grand-mère. »',go('« Il y a place pour un nom de plus. » Elle vous demande comment se dessine la première lettre du vôtre.',10,8,3,'LINEN')),
 q('D','« Sur les factures, comme tout le monde. »',go('« Je vous en ferai une particulièrement soignée. » Elle vous charge de porter la moitié du bouquet.',1,3,0,'BILL')));
 case 5:return sc('Chez la pâtissière','Les deux tartelettes',`Louise a réservé les deux tartelettes aux fraises de la vitrine. Elle vérifie qu’elles ont chacune un beau fruit bien mûr au milieu.

— Celui-là, je le garde pour la fin. Et vous, vous êtes comment quand vous désirez quelque chose ?

La pâtissière, qui est aussi la tante de Louise, s’arrête en plein milieu d’un nœud.`,
 q('A','« J’ai fait semblant de réparer deux sonnettes. »',go('La pâtissière éclate de rire. « Et moi qui ai prêté la mienne à cette petite pour une affaire urgente ! » Louise paie très vite.',10,7,2,'LOAN',fruit)),
 q('B','« J’hésite longtemps. Puis j’y retourne trois fois dans la semaine. »',go('« Alors nous sommes deux. » Elle vous offre le bout du ruban. De vos quatre mains sort un nœud fort compliqué.',10,8,2,'WAIT',fruit)),
 q('C','Répondre que vous préférez les tartes au riz.',go('La pâtissière, déçue, reprend son ouvrage. Une fois dehors, Louise vous glisse une part de tarte au riz dans la poche. Elle avait tout prévu.',2,5,0,'RICE',fruit)),
 q('D','« Je le dis. Par exemple, j’ai très envie de vous embrasser. »',go('Louise se penche à votre oreille. « Gardez cette idée au chaud. Ici, on nous écoute. » Derrière le comptoir, sa tante soupire.',13,7,2,'WISH',fruit)));
 case 6:return sc('L’escalier en colimaçon','Le petit luxe',`Par les fenêtres de l’escalier, Spa défile sous vos yeux. Les toits d’ardoise. Un pan de forêt. Puis les yeux de Louise qui vous attend, trois marches plus haut.

— Dans ma pension, on pourra sonner de son lit pour avoir du café.

Elle fait tinter une fois votre sonnette.

— Et pour les gens qui auraient envie qu’on leur décroche la lune ?

Deux notes claires descendent l’escalier.`,
 q('A','« Je vous la décroche ce soir. Qui va chercher l’échelle ? »',go('« Un instant. Je l’ai déjà fait scier à la bonne taille. » Un croissant de laiton dépasse de son panier. Elle a prévu votre réponse avec une journée d’avance.',10,10,4,'LADDER',call)),
 q('B','Lui répondre par deux petits coups sur la rampe.',go('« Une commande pour le dernier étage ! » Elle relève ses jupes et gravit la dernière volée au pas de course.',9,10,4,'TAP',call)),
 q('C','« Et si je veux les deux ? »',go('« On verse le café dans le croissant de lune. Il faut boire assez vite. » Elle vous montre le petit astre de laiton qu’elle a fait découper.',9,9,4,'BOTH',call)),
 q('D','« Le café suffira. »',go('« Mieux vaut vous prévenir. J’ai déjà acheté la lune. » Elle en sort un quartier de sa poche.',2,4,0,'JAVA',call)));
 case 7:return sc('Sur les toits · Le Brin de lilas','Le règlement de la maison',`La clef marquée du zéro vous donne accès à une grande terrasse. Un lit de cuivre, une table, deux chaises. Le valet de nuit et sa femme ont aidé Louise à monter les meubles. Les lanternes, elles, sont encore dans leur papier de soie.

Le soleil se pose sur les collines.

— Voilà ma chambre aux cent étoiles. J’en ai compté quatre-vingt-dix-huit hier soir. Les deux autres, nous les trouverons ensemble.

Louise sort un cahier de sa poche.

— Voulez-vous m’aider à rédiger le règlement ? Une seule règle. Je tiens à ce qu’on la respecte.`,
 q('A','« On dort jusqu’à ce que le café sente assez bon. »',go('« Adopté. » Elle jette le réveil dans le panier et y pose un oreiller, pour le cas où il voudrait discuter.',8,10,4,'LATE',call)),
 q('B','« On peut chanter faux, à condition de chanter à deux. »',go('Louise attaque une chanson de marche. Votre entrée au refrain a raison d’une rangée de pigeons.',10,9,4,'MUSIC',call)),
 q('C','« Les étoiles qui filent sont remplacées sans supplément. »',go('« C’est beau. » Elle le note sur la première page du cahier. « Vous allez me ruiner, au mois d’août. »',11,10,4,'STARS',call)),
 q('D','« Défense de border les pieds. »',go('« Enfin une personne raisonnable. » Louise écarte les deux bras pour vous montrer la place qu’elle aime prendre en dormant. Vous poussez une des chaises.',6,7,4,'FEET',call)));
 case 8:return sc('À la tombée du jour','Le mauvais pli',`Vous prenez chacun deux coins du grand drap. ${f.SEW?'Louise vous confie l’ourlet dont vous avez si bien pris soin. ':f.WEDDING?'« L’heure des noces approche », vous souffle Louise. ':''}Au premier mouvement, un coup de vent le gonfle comme une voile. Au deuxième, Louise disparaît. Au troisième, vous voilà tous les deux dessous.

La toile de lin sent la lavande et le fer chaud. Vous distinguez sa bouche, sa joue et une tache de rousseur juste à la naissance de son sourire.

— Je connais trente façons de faire un lit, dit-elle. Celle-ci vient de me sortir de la tête.`,
 q('A','« On attend que ça vous revienne ? »',go('« Ça peut prendre des heures. » Vous trouvez sans tâtonner la main qui vous cherchait dans la pénombre.',12,7,5,'WAITED')),
 q('B','« Pour une fois, laissez-moi le faire. Vous, restez là. »',go('Vous sortez la tête du drap. Louise vous laisse border le premier coin puis tire sur le deuxième pour vous ramener contre elle. « J’aimais mieux tout à l’heure. »',12,10,5,'SHEET')),
 q('C','Chercher la sortie et vous excuser de votre maladresse.',go('« C’est moi qui ai lâché le coin. J’aurais pu vous prévenir. » Elle vous le rend avec un sourire à faire oublier toutes les excuses.',4,7)),
 q('D','« On recommence ? Je crois que je tiens le mouvement. »',go('Vous vous appliquez tant à mal vous y prendre qu’au bout de cinq essais, il faut vous asseoir pour reprendre haleine. Louise garde son genou contre le vôtre.',10,7,5,'AGAIN')));
 case 9:return sc('Au chevet du lit','Un fil pour la lune',`Louise suspend son croissant de laiton au-dessus du lit. En attendant le toit de sa pension, elle a obtenu du jardinier une solide tonnelle.

Vous installez la sonnette sur une tablette. Il suffit de tirer sur le ruban de velours pour que le croissant descende à portée de main. Une fois sur deux, le fil se coince dans les feuilles.

— Dans un hôtel comme le mien, c’est très ennuyeux de promettre la lune et d’avoir à grimper en chemise de nuit pour la chercher.`,
 q('A','Laisser Louise tirer et dégager le fil de votre côté.',go('La lune glisse jusqu’au creux de sa paume. « Je vais avoir besoin de vous assez souvent. » Vous lui faites observer que cela tombe bien.',7,10,3,'READY')),
 q('B','« On pourrait la suspendre un peu plus bas. »',go('Elle s’allonge pour vérifier la hauteur. « Un peu plus bas, c’est sur mon nez. » Elle vous y dépose le croissant pour vous donner une idée.',5,5)),
 q('C','Passer la cordelette dans l’anneau de la clef zéro.',go('Un nœud sur la traverse, un petit essai. La lune obéit. « Si je vous dis que c’est une très belle chose, vous saurez de quoi je parle ? » Elle vous regarde, vous.',9,9,3,'READY')),
 q('D','« À vous la sonnette. Je m’occupe du ciel. »',go('Vous faites descendre le croissant en le tenant par le fil. « Vous voyez ? » dit Louise. « Une grande maison aurait acheté une poulie. Moi, j’ai le bonheur de vous avoir. »',11,9,3,'READY')));
 case 10:{
 const moon=(text,a,c)=>({...go(text,a,c,0,'MOON'),win:true});
 return sc('Ouverture du Brin de lilas','Le premier appel',`Louise allume les lanternes et vous installe à la place d’honneur, au milieu des oreillers. Vous avez changé de rôle. C’est elle qui tient le fil.

— La maison prend les commandes.

Sur le tableau à la tête du lit, deux petites cloches sont dessinées à côté du croissant de lune. Une seule à côté de la cafetière.

Louise se mord la lèvre pour s’empêcher de vous souffler la réponse.`,
 q('A','Deux coups. « La lune, s’il vous plaît. »',moon(f.READY?'Le croissant glisse à travers les feuilles. Louise vous le livre avec une révérence, puis reste là, à regarder la lumière d’or danser de votre joue à la sienne.':'La lune accroche une feuille. Louise secoue la tonnelle et vous livre le croissant avec trois pétales. « Un petit supplément de saison. »',10,10)),
 q('B','« À la réflexion, j’aimerais un café. » Sonner une fois.',go('« Vous êtes la première personne qui refuse la lune pour un café. » Elle vous sert une demi-tasse et, pleine d’espoir, rapproche la sonnette.',5,6,0,'CUP',call)),
 q('C','Lui faire une place. Sonner deux fois ensemble.',moon('Ses doigts couvrent les vôtres. La lune descend entre vos deux visages. « Si j’avais su qu’on pouvait commander à deux, j’aurais fait installer une banquette. »',11,10)),
 q('D','« Une fois pour le café, deux pour la lune. Et pour vous ? »',moon('« Pour moi, il suffit de dire Louise. » Vous prononcez son prénom. Elle se charge des deux coups de sonnette et vous apporte la lune en personne.',12,8)));
 }
 case 11:{
 const second=!r.won;
 const tart=(text,a,c,k,flag)=>({...go(text,a,c,k,flag),...(second?{win:true,flags:[flag,'MOON','ENCORE']}:{})});
 return sc('Le souper','La fraise du milieu',`${second?'« Deux coups pour la lune, dit Louise. Nous pouvons encore essayer. » Elle a le fil de velours au doigt.':'Le croissant de laiton sert de presse-papiers à l’unique règlement de l’hôtel.'}

Les tartelettes ont disparu. Dans l’assiette de Louise, il reste encore la fraise du milieu. Elle la fait rouler au creux de sa cuillère.

${f.WISH?'« Je me souviens très bien de ce que vous m’avez dit chez ma tante. » ':''}Elle pose la cuillère.

— J’ai su mardi que je vous inviterais, quand vous cherchiez ma vis à quatre pattes sous le comptoir. Et maintenant j’ai très envie de vous embrasser. Vous aussi ?`,
 q('A',second?'Sonner deux fois. « Oui, et gardons la lune près de nous. »':'« Oui. Et gardons la lune près de nous. »',tart((second?'La lune descend dans sa main. ':'')+'Louise la suspend à la tête du lit et vient s’asseoir près de vous. Avec une infinie application, elle vous embrasse. À la fin du baiser, le petit croissant oscille toujours.',13,9,5,'KISS')),
 q('B','« J’aimerais prendre mon temps. Restez encore un peu. »',go('Elle vous tend la cuillère. « Nous avons toute la nuit. » Vous partagez la fraise, puis une couverture et, au bout d’un long silence, le récit de vos premières amours.',8,12,5,'SLOW')),
 q('C',second?'Sonner deux fois. « Oui. Avant la dernière fraise. »':'« Oui. Avant la dernière fraise. »',tart((second?'Le croissant atterrit sur la couverture. ':'')+'« La fraise peut attendre. » Elle pose une main dans votre nuque. Au second baiser, vous sentez son sourire contre vos lèvres. « J’aurais dû laisser tomber cette vis bien plus tôt. »',14,8,5,'KISS')),
 q('D','« Je préférerais que nous restions amis. »',go('« Alors faisons ce que font les amis. » Elle coupe la fraise en deux et s’attribue la plus grosse part. « Vous choisirez la prochaine fois. »',1,10,0,'PALS')));
 }
 case 12:{
 if(f.PALS)return sc('Sous les lanternes','La première enseigne',`Louise dessine sa maison sur le papier de la pâtissière. Elle ajoute un jardin, une cuisine, une petite chambre pour sa tante. Un espace reste libre au rez-de-chaussée.

— Si je finis par trouver cette maison, vous mettrez quoi ici ?`,
 q('A','Un atelier pour les sonnettes.',go('« Avec une porte qui va droit à la cuisine. » Elle la dessine, ainsi que le canari sur son perchoir.',1,10,6)),
 q('B','Une salle pour les petits déjeuners qui se prolongent.',go('« Si nous y sommes encore à quatre heures, on servira le goûter. »',2,9,6)),
 q('C','Une chambre avec les initiales de sa grand-mère.',go('« J’aurais adoré voir sa figure devant la sonnette. » Elle écrit les deux L de sa grand-mère sur le papier.',1,9,6)),
 q('D','Laisser la pièce vide, pour avoir une raison de refaire les plans.',go('« Mardi, même heure ? » Elle range le papier dans sa poche.',1,8,6)));
 return sc('Sous les lanternes','Une chose sans prix',`Louise s’est défait les cheveux. Pour la première fois depuis que vous la connaissez, elle se tait assez longtemps pour que le bruit de la ville monte jusqu’à vous.

— Cet après-midi, j’ai eu peur que vous ne veniez pas. Ensuite, j’ai eu peur que vous veniez.

Elle passe un doigt sur le bord de la petite table.

— Ici je sais recevoir, préparer le café, arranger la chambre. Si jamais je m’assois sans rien faire, est-ce que vous aurez encore envie de rester ?`,
 q('A','« Je vous attendais justement. » Lui ouvrir vos bras.',go('Elle s’y installe pour de bon. Au bout d’un instant vous l’entendez rire. « Il y a trois oreillers derrière votre dos et je ne vais pas en redresser un seul. »',11,12,6,'STAY')),
 q('B','« À votre avis, pourquoi mettais-je si longtemps à retrouver une vis ? »',go('« Ah, c’était donc ça. » Elle vous raconte les quatre rues qu’elle prenait pour faire durer le chemin du retour. Vous comparez vos détours.',9,11,6,'STAY')),
 q('C','Lui détailler les avantages de son établissement.',go('« Je note. » Elle fait mine de prendre une commande. « Et maintenant, qu’est-ce que vous pensez de moi ? » Elle attend que vous leviez les yeux.',1,4)),
 q('D','« Essayons. Je ne bouge pas. »',go('Un quart d’heure passe, puis un autre. Elle laisse sa tête glisser dans le creux de votre épaule. « Encore cinq minutes. » C’est la première fois que Louise vous demande quelque chose pour elle.',11,13,6,'STAY')));
 }
 case 13:{
 const first=f.PALS?'« Il faudra que j’y mette la date de notre prochaine réunion. » Elle tourne le cahier vers vous.':'« Je vous y inscrirais bien. » Elle retourne la plume pour vous en offrir le bon côté.';
 return sc('La dernière lanterne','Le livre d’or',`Sur la première page, vous relisez la règle de votre chambre.

« ${motto} »

Puis Louise ouvre le registre par la fin. Ici, explique-t-elle, elle notera les petites choses à retenir pour les gens qui reviennent. Qui aime les fleurs près de la fenêtre. Qui prend le café au lit. Qui a peur de l’orage.

${first}`,
 q('A','« Le café au lit. Deux tasses. »',go(f.PALS?'« Pour mon architecte et moi. » Elle dessine une cafetière qui ressemble à une maison.':'Elle se penche pour ajouter deux petites anses à vos tasses. « C’est la première fois que quelqu’un pense à mon café. »',9,11,6,'RETURN',paper)),
 q('B',f.PALS?'« Une table pour refaire les plans tous les mardis. »':'« Garder une place pour Louise. C’est pour elle que je reviens. »',go(f.PALS?'« Et du papier. De grandes feuilles de papier. » Elle vous donne la plume pour dessiner.':'La plume ne touche pas le papier. « Dites-le encore. Je voudrais être certaine de bien l’écrire. » Au troisième essai, vous vous apercevez qu’elle n’a toujours pas trempé la plume dans l’encre.',12,13,6,'RETURN',paper)),
 q('C','« J’aime la fenêtre ouverte. Même quand il pleut. »',go('Elle trace quatre gouttes et un petit parapluie. « La seule fenêtre que je peux vous promettre ici, c’est le ciel. »',5,8,0,'WINDOW',paper)),
 q('D','Lui donner le choix de ce qu’elle gardera en mémoire.',go('Elle écrit en cachant sa page de la main. Puis, comme elle n’a aucun talent pour les cachotteries, elle vous lit les premiers mots. « Se penche pour écouter les gens qui parlent doucement. »',10,12,6,'RETURN',paper)));
 }
 case 14:{
 const close=!f.PALS&&has(5)&&r.a>=35&&r.c>=30;
 const love=close&&has(3)&&has(6)&&r.a>=50&&r.c>=50;
 const rare=love&&r.won&&[1,2,4].every(has)&&f.RETURN&&r.a>=76&&r.c>=76;
 const finish=(end,endTitle,text,epilogue,privateText)=>({end,endTitle,text,epilogue,...(privateText?{privateText}:{})});
 const part=finish(1,'La clef rendue','Vous déposez la clef sur le registre. « Je vais laisser le zéro, dit Louise. J’y tiens, à présent. » Elle vous raccompagne jusqu’au bas de l’escalier.','Le lendemain, le canari de la boutique voisine a appris une nouvelle chanson. À chaque visite, il répète à la perfection le tintement de la sonnette de Louise.');
 const friend=finish(2,'Les plans du mardi','« Entendu. Vous voilà responsable des sonnettes de mon futur hôtel. Et je vous préviens, j’ai un faible pour les modèles en panne. »','Tous les mardis, Louise et vous dessinez des plans sur les papiers de sa tante. Le Brin de lilas compte désormais quatre cours, onze salons et une pièce entière pour le canari. Il manque toujours un escalier. Aucun de vous n’est pressé de le lui trouver.');
 const night=finish(3,'Le matin nous appartient','« Moi aussi. J’ai ma journée. » Louise retourne une des tasses sur sa soucoupe et vous prend la main.','À midi, elle vous accompagne jusqu’à la galerie. Vous vous quittez sans rien vous promettre. Pendant des semaines, quiconque appuie sur la sonnette de cuivre vous trouve de fort bonne humeur.','Louise a tiré les draps sur les quatre coins de la tonnelle. Le soleil y projette l’ombre des feuilles. « Nous avons enfin des murs », dit-elle.\n\nVous l’embrassez. Elle vous répond par un baiser lent, paresseux, qui vous ramène tous deux sur l’oreiller. Un bras nu se glisse hors des draps et décroche la sonnette.');
 const bond=finish(4,'La visite du mardi','« Alors mardi. Et pour aujourd’hui, je vous propose de rester un peu. » Elle détache de son col la broche en émail et l’épingle sur le vôtre.','Le mardi suivant, vous ouvrez la boutique. Louise attend sur le seuil. La semaine d’après, c’est elle qui vous trouve à sa porte. Vous finissez par vous donner rendez-vous au milieu du chemin. Vous y arrivez toujours trop tôt.','Louise fait mine d’agiter la sonnette. « Dois-je faire monter le café ? » Quand elle se penche pour la poser, le bord de dentelle de son corsage effleure votre main. Vous soulevez une mèche de ses cheveux pour embrasser la peau tendre derrière son oreille.\n\nElle vous attire sous le drap. Le soleil y dessine un carré de lumière et deux profils qui n’en font bientôt plus qu’un.');
 const best=finish(5,'Les dimanches du Brin de lilas','Louise écrit à la dernière page du registre. « Le dimanche, ne réveiller sous aucun prétexte. » Elle épingle son brin de lilas à votre col et vous en confie la garde. « J’ai peur de le tordre en vous serrant trop fort. »','Un printemps, vous accrochez enfin son enseigne au-dessus d’une porte. Sous les lettres dorées, Louise vous a fait laisser assez de place pour un avis de sa main.\n\n« Le dimanche, la maison ouvre à midi. La direction est amoureuse. »\n\nElle vous rejoint sur le pas de la porte, un tournevis derrière l’oreille. Il y a dans cette maison douze chambres, treize sonnettes et pas une seule vis qu’on puisse desserrer sans qu’elle s’en aperçoive.','Louise se retourne vers vous. « Pourriez-vous m’aider ? » Au creux de ses reins, dans les plis du satin prune, un petit bouton résiste. Lorsque vous en venez à bout, elle ne bouge pas. Vous déposez un baiser sur son épaule. « Celui-là, dit-elle en souriant, je le recoudrai bien serré. »\n\nLouise vous fait une place dans le grand lit. « Il reste une chose à essayer. » Vous ouvrez la bouche pour lui poser la question. Elle y pose deux doigts. « Dormir un dimanche matin contre vous. »\n\nVous avez tout le loisir de découvrir, au fil des baisers, combien de temps une femme peut mettre à s’endormir. Quand le soleil dépasse le toit, sa main est toujours au creux de votre nuque.');
 const soft=r.c>=30?{...friend,text:'« J’aimerais mieux qu’on se retrouve mardi autour d’un café. En amis, si le cœur vous en dit. » Vous convenez d’apporter des croissants.'}:part;
 const body=`À l’aube, Louise apporte le café. Vous n’avez même pas eu à sonner. ${f.COFFEE?'« J’acquitte ma dette. » Elle vous sert en premier. ':''}Dans la cour, la tante de Louise ouvre ses volets et fait discrètement mine de regarder de l’autre côté.

${f.PALS?'Louise vous tend la clef zéro. « La prochaine fois, vous me donnez un coup de main pour l’enseigne ? »':'« Et maintenant ? » Louise vous confie la clef zéro. « Si vous la gardez, il faudra me dire quand nous nous reverrons. »'}`;
 const parting=q('C','Rendre la clef et prendre congé.',part);
 const friendly=q('E','« Entre amis, on se doit bien un café tous les mardis. »',friend);
 if(f.PALS)return sc('Au lever du jour','Le premier café',body,q('A','« Comptez sur moi. Je connais un doreur. »',friend),q('B','« J’apporte les outils mardi. »',friend),parting,q('D','« Je vous aiderai à trouver la maison. »',friend),friendly);
 return sc('Au lever du jour','Le premier café',body,
 q('A','« Tous les dimanches, si vous voulez. En commençant par celui-ci. »',rare?best:love?bond:soft),
 q('B','« Au prochain jour de congé. J’ai envie de vous revoir. »',love?bond:soft),
 parting,
 q('D','« J’aimerais passer ce matin dans vos bras. Ensuite, sans promesse. »',close?night:soft),
 friendly);
 }
 default:throw Error('Chambre inconnue au Brin de lilas.');
 }
}
