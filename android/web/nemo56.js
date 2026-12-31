// Les Secrets du Nautilus. The player still works on the lighthouse lenses of Bombay.
const episode56={series:'nautilus',episode:2,count:6,price:120,
 name:'Le capitaine Nemo',short:'Nemo',gender:'men',place:'Maldives',setting:'L’observatoire du lagon',
 portrait:'Z00',shelf:'sagas',gift:'sextant',grade:'Difficile',difficulty:'4/5',title:'Les Étoiles sous la mer',
 hint:'Dans le lagon, trois coupoles ont sombré. Les étoiles s’allument encore sous la mer. Quelqu’un essaie de vous parler.',
 quote:'J’ai passé neuf nuits à vous préparer un ciel. Vous avez l’obligeance de trouver le seul défaut que j’y ai laissé.',
 note:'Aux Maldives, le capitaine a besoin de votre savoir-faire pour retrouver Zahra avant l’aube. Vous pouvez sauver l’astronome en restant amis.'};
function lagon56(r,p){
 const i=+r.scene.slice(1),f=r.flags,has=k=>r.locks.includes(k);
 const prior=r.prior56||prior56(p),ending=prior.ending;
 const id=n=>'Z'+String(n).padStart(2,'0');
 const sc=(timeLabel,title,lines,...choices)=>({timeLabel,title,body:lines.filter(Boolean).join('\n\n'),art:i===14&&!r.won?'Zbrume':id(i),choices});
 const go=(text,a=0,c=0,k=0,key='',clue='')=>({next:id(i+1),text,a,c,locks:k?[k]:[],flags:key?key.split(' '):[],clues:clue?[clue]:[]});
 const q=(id,label,ok)=>({id,label,ok});
 const test=(id,label,stat,dc,ok,fail)=>({id,label,stat,dc,ok,fail,confidence:stat==='emp',imageTest:stat==='int',higher:stat==='aud'});
 const call='Les lampes tournent toutes seules. Seule Zahra peut reprendre le rythme que vous lui proposez.';
 const mark='La pointe de la plume accroche du côté gravé. Tourner cette face vers la lampe, comme pour les projections de Zahra.';
 const moon='La porte du croissant rejoint la chambre des étoiles. La porte du soleil ouvre sur la galerie des miroirs.';
 const star='Le ciel projeté place l’étoile seule à l’ouest. Juste sous elle se trouve la chambre des étoiles.';
 const west='La coupole de l’ouest vous a répondu. La lumière de l’est est un reflet.';
 const line='Deux secousses sur le fil. Quoi qu’il arrive, on rentre ensemble.';
 switch(i){
 case 0:return sc('Les Maldives · Au soleil couchant','Une étoile de trop',[
 '« Inutile de sortir votre loupe. Je sais déjà quelle étoile vous allez me reprocher. »',
 'Sur le pont du Nautilus, le capitaine Nemo vous tend un disque de verre. Au milieu des étoiles gravées, il en brille une couleur de miel. De la confiture d’orange.',
 'Vous avez quitté votre atelier de Bombay il y a neuf jours pour installer une nouvelle lentille dans l’observatoire où les enfants du lagon apprennent à lire le ciel. À l’instant où vous arrivez, une barque coupe la route du Nautilus. Le rameur se lève, les mains en porte-voix.',
 '« Capitaine ! L’observatoire a coulé. Ma sœur est encore dedans. »',
 'Dans le lagon, trois ronds de lumière viennent de s’allumer sous l’eau. La main de Nemo se referme sur la vôtre.',
 ['Vous l’avez déjà vu aussi pâle. C’était à Bombay, quand les petites raies tournaient autour du phare englouti.',
 'Dans votre cabine, vous avez trouvé un panier d’oranges. Sur la plus belle, un billet. « Les intérêts courent toujours. »',
 'Depuis que vous illustrez un atlas ensemble, vous connaissez cette façon de tenir votre main pour empêcher le crayon de trembler. Le crayon est toujours dans la sienne.',
 'La dernière fois que ses doigts ont trouvé les vôtres, dans la chambre des cartes, vous aviez une heure devant vous. Il vous arrive encore de regarder sa montre.',
 'En quittant Bombay, il a partagé son déjeuner avec les six guetteurs de votre atelier. Vous vous souvenez de la solennité avec laquelle il leur a confié vos volets.',
 'De sa fenêtre à la vôtre, à Bombay, un fil suffit à vous faire venir. Il en a tendu un autre entre vos deux cabines.'][ending]
 ],
 q('A','« Dites-moi ce que je peux faire. »',go('Il lâche votre main pour vous confier le verre. « Pour commencer, expliquez-moi comment un observatoire englouti peut encore avoir de la lumière. »',4,7)),
 test('B','Examiner les trois lueurs à travers le verre avant qu’elles ne s’éteignent.','int',7,go('Deux disques tournent à la même vitesse. Le troisième hésite, s’éteint, se rallume. Nemo appelle le rameur à bord.',7,10,1,'ODD','Une des trois lumières s’interrompt à contretemps.'),go('Le sel brouille la vue. Vous essuyez le disque pendant que Nemo lance une amarre.',1,3)),
 q('C','« Appelez-la. Si elle allume son ciel, elle attend peut-être de voir le nôtre. »',go('Le capitaine vous regarde un instant. « J’ai bien fait de vous demander de venir. » Il fait découvrir le projecteur du pont.',8,8,1,'BEAM')));
 case 1:return sc('À bord du canot','Le ciel de Zahra',[
 'Le rameur s’appelle Idris. Il a fait deux fois le tour du récif. On a retrouvé les élèves et les deux matelots. Il manque Zahra, sa sœur aînée, l’astronome qui vous a commandé le verre.',
 'Chaque soir, elle montre aux élèves comment trouver leur île dans la nuit. Pour les soirs de pluie, Nemo lui a construit trois salles flottantes. On peut y faire lever les étoiles au plafond.',
 '« Cet après-midi, les flotteurs ont lâché. Les salles ont glissé ensemble jusqu’au fond du lagon. Ma sœur a eu le temps de fermer une porte. »',
 'Il montre le soleil qui s’enfonce dans la mer. « À l’aube, le courant emportera les trois coupoles au-delà du récif. Les câbles qui les retiennent commencent à céder. »'
 ],
 q('A','Promettre à Idris de ramener sa sœur sur le premier canot.',go('« Pas le premier, je vous en prie. Il prend l’eau. » Il plaque le talon sur un trou dans le fond. Vous vous décalez d’un banc.',6,4)),
 q('B','« Quand votre sœur a la tête dans les étoiles, comment la faites-vous redescendre ? »',go('Idris tape sur le bord du canot. « J’invente un rythme. Elle me répond en le répétant. Si je fais toujours le même, elle me laisse frapper jusqu’au matin. »',6,10,0,'ECHO',call)),
 test('C','Aider Idris à retrouver le dernier échange qu’il a eu avec sa sœur.','emp',6,go('Du bout des doigts, il rejoue sur le bois trois coups très inégaux. « Elle m’a répondu. Avant que la dernière fenêtre disparaisse. » Il vous montre comment faire.',7,10,0,'ECHO',call),go('« Je lui ai dit de ne pas rentrer tard. » Il vous tourne le dos et se hisse sur le pont.',1,2)));
 case 2:return sc('Le salon du Nautilus','L’œil de verre',[
 '« Je lui ai construit ces salles. Je sais à quel endroit j’ai rivé chaque plaque. Et je ne suis pas capable de vous dire dans laquelle elle est. »',
 'Nemo s’est vissé votre loupe dans l’œil. Vous la lui reprenez. À travers le verre, son visage grandit démesurément. Vous découvrez un cil blanc, un seul.',
 'Idris a retrouvé dans une caisse la première plaque de projection de Zahra. Un triangle de trois étoiles, un groupe de cinq et, à l’écart, une étoile seule. Chacune des trois salles porte l’un de ces signes.',
 'Le capitaine tient la plaque à plat. « Dans quel sens faut-il la regarder ? »'
 ],
 q('A','Passer la pointe de votre plume sur les deux faces.',go('Une face est lisse. Sur l’autre, la plume accroche à chaque étoile. « Les creux du côté de la lampe, comme dans votre atelier », se rappelle Nemo. Il a donc regardé ce que vous faisiez.',7,10,0,'ETCH',mark)),
 q('B','Prendre le temps de retirer le cil blanc de sa joue.',go('« Faites un vœu », dites-vous. Il souffle sur votre doigt. « Je n’ai pas eu à chercher longtemps. »',10,4,0,'WISH')),
 test('C','Distinguer les sillons au reflet des poissons qui passent devant le hublot.','int',7,go('Le flanc d’un poisson fait courir un éclair sur les entailles. Votre apprenti se trompe parfois de côté. Pas vous. Vous marquez au crayon le bord qui ira vers la lampe.',6,10,0,'ETCH',mark),go('Un mérou vous contemple longuement. Il a l’air aussi perplexe que le capitaine.',2,2)));
 case 3:return sc('À la table des cartes','Le nom de la chambre',[
 'Sur la carte du lagon, tout près du dessin d’une petite orange, vous reconnaissez votre écriture.',
 'Des mois plus tôt, Zahra vous avait demandé une étoile assez grosse pour qu’on puisse la voir du dernier rang. Vous aviez dessiné une orange pour donner l’échelle. Elle l’a recopiée jusque sur le plan de son école.',
 '« Le jour de l’inauguration, elle est entrée par le soleil, dit Idris. Elle a dû ressortir devant tout le monde et passer par l’autre porte. Je ne l’ai jamais vue aussi rouge. »',
 'Deux symboles encadrent la grande étoile. Un croissant de lune et un soleil aux rayons inégaux.'
 ],
 test('A','Suivre sous le papier les traits d’une ancienne version du plan.','mys',7,go('Une double ligne court du soleil à une enfilade de miroirs. Le croissant conduit droit à la grande étoile. Vous en faites une copie sur votre manchette.',5,9,0,'MOON',moon),go('La lampe fait apparaître une magnifique tache de thé. Elle ressemble de loin à Madagascar.',1,2)),
 q('B','« A-t-elle fini par donner sa leçon ? »',go('« Elle a fait toute la leçon à l’envers pour se venger. » Idris vous dessine sa sœur, la tête en bas. Vous en souriez tous les trois.',5,5)),
 q('C','« Qu’a-t-elle trouvé derrière la porte du soleil ? »',go('« Son reflet. Vingt-sept fois. » Idris vous montre la galerie des miroirs et pose le doigt sur le croissant. « C’est par là qu’on rentre dans la chambre des étoiles. »',6,10,0,'MOON',moon)));
 case 4:return sc('L’escalier de cuivre','La main libre',[
 'Le mécanicien a besoin de deux heures pour dégager le chenal. Par le hublot, son canot tire déjà le premier débris de la jetée.',
 'Nemo descend vers la cabine des lampes. Un pied sur la troisième marche, il vous tend la main. « Je dois vous montrer quelque chose avant que nous plongions. »',
 'Dans le creux de sa paume, une petite demi-lune blanche. La trace d’une ancienne brûlure.',
 '« La première lampe a éclaté pendant les essais. Zahra m’avait prévenu. Je lui ai dit que je savais ce que je faisais. Je n’ai pas changé grand-chose à mon vocabulaire depuis. »'
 ],
 q('A','« Est-ce que cela vous fait encore mal ? »',go('Il plie les doigts. « Quand il va pleuvoir. Et quand on m’adresse exactement cette question. »',6,7)),
 q('B','Lui montrer dans votre paume la marque laissée par votre première meule.',go('Il rapproche les deux cicatrices. Ensemble, elles dessinent un petit cercle irrégulier. « Voilà. Il faudra donc que nous soyons deux pour faire une lune entière. »',10,9,3,'HALVES')),
 test('C','Trouver les mots pour lui faire raconter la suite de l’accident.','emp',7,go('« Elle m’a tenu la main toute la nuit. Le matin, j’avais promis de lui construire un ciel. » Il glisse ses doigts entre les vôtres. « Voilà comment elle s’y prend. »',7,11,3,'PROMISE'),go('« Une autre fois. » Il garde votre main pour la dernière marche.',3,3)));
 case 5:return sc('Le carré · Deux heures à attendre','Un troisième couvert',[
 'Au carré, deux assiettes de poisson grillé refroidissent. Le maître d’hôtel en apporte une troisième pour Idris. « Il refuse de quitter le pont. Quelqu’un aura la bonté de lui monter ceci. »',
 'Le capitaine enlève la grande arête de votre poisson sans vous demander votre avis. Vous lui passez le vôtre et prenez le sien. « Je sais encore faire ça. » Il regarde l’arête qu’il tient en l’air, puis vous.',
 '« Je déteste attendre, avoue-t-il. C’est cela ou faire le tour du salon en vous racontant des choses sur les oursins. »',
 ending===2?'Vous avez déjà eu droit au chapitre sur les oursins. Vous en avez corrigé les épreuves.':'Vous rapprochez votre chaise de la sienne. Il vous laisse juste la place nécessaire pour passer le genou.'
 ],
 q('A','« Commencez par me dire comment les oursins font la cour. »',go('Il pose sa fourchette. « En général, ils restent sur leur rocher et ils espèrent. » Son genou effleure le vôtre. « J’essaie de perdre cette habitude. »',13,6,2,'ROCK')),
 q('B','Emporter les trois assiettes sur le pont.',go('Vous finissez le repas assis en rang, les jambes pendantes. Idris vous laisse la dernière galette. Le capitaine en vole la moitié.',6,9,0,'DECK')),
 test('C','Lui faire admettre que le souper à deux était prévu depuis Bombay.','cha',7,go('Vous soulevez le bord de la nappe. Une carte à votre nom y attendait son heure. « Je m’étais donné jusqu’au dessert. » Il rit, pris sur le fait.',14,6,2,'DINNER'),go('Sous la nappe, un livre ouvert à la page des oursins. Vous le refermez avant qu’il ne trouve son sujet.',3,3)));
 case 6:return sc('Le poste de barre','Un trou dans le ciel',[
 'Deux heures plus tard, un coup de sifflet. Le chenal est libre. Les scaphandres attendent à la porte du sas.',
 'Nemo pousse la barre. Une traînée bleue s’enroule autour du Nautilus. À travers le plancher vitré, vous apercevez un spectacle qui vous fait oublier de respirer.',
 'Les étoiles du ciel se reflètent à la surface du lagon. Celles de Zahra brillent par en dessous. Au milieu, l’ombre de votre navire dessine un grand trou noir.',
 f.ODD?'La lueur qui hésitait a disparu dans votre ombre.':'Deux des lumières s’éteignent au passage de la coque. La troisième poursuit tranquillement sa ronde.'
 ],
 test('A','Guider Nemo entre les têtes de corail à la lueur du sillage.','aud',7,go('Vous lui faites signe d’arrêter juste au bord de la passe. Les trois cercles tiennent dans le hublot. Sous votre main, sa nuque est chaude.',9,7,0,'CLEAR','Les courants font bouger les algues. Les coupoles restent alignées d’est en ouest.'),go('Une ombre vous fait reculer. Nemo reprend la barre. C’est une tortue qui avait décidé de rentrer avant vous.',2,2)),
 q('B','« Reculez d’une longueur. Je veux voir ce que nous cachons. »',go('Les deux lueurs reparaissent ensemble. L’une est nette. L’autre se brise en vingt-sept petits éclats. Le chiffre vous rappelle quelque chose.',6,10,0,'CLEAR','Une des lueurs se décompose en vingt-sept reflets.')),
 q('C','Garder la position pour observer la lumière régulière.',go('Elle fait six tours à la minute. Au septième, vous pourriez régler votre montre dessus. « Je plains les enfants à qui on enseigne la valse sur cette machine. »',5,4,0,'CLOCK')));
 case 7:return sc('Sous la verrière','L’étoile solitaire',[
 'Nemo déroule un écran au-dessus de la baie. Vous fixez le nord en haut du cadre. Devant vous, trois coupoles et, sur le verre de Zahra, trois groupes d’étoiles.',
 'Idris vous a confié le secret de sa sœur. Quand elle avait besoin de solitude, elle se réfugiait dans la chambre de l’étoile seule. C’est là qu’elle a fait entrer les élèves pour la dernière leçon.',
 f.ETCH?'Au bord du disque, votre trait de crayon indique la face gravée.':'L’ongle de Nemo accroche sur les étoiles. Vous avez senti cela des milliers de fois à l’atelier.',
 'Le capitaine allume la lampe. « Si je vous disais où je crois qu’elle est, vous en tiendriez compte ? »'
 ],
 q('A','« Absolument. » Garder la face gravée vers vous, comme il le suggère.',go('L’étoile tombe à l’est. La petite orange du plan aussi. Sauf que la jetée où elle devrait se trouver est à l’ouest. Nemo tousse. « Vous pourriez en tenir un peu moins compte. »',3,2,0,'REVERSE')),
 test('B','Reconstituer la projection en lisant la marque de fabrique au bord du verre.','int',f.ETCH?6:8,go('Les lettres se redressent. L’étoile isolée descend vers l’ouest. Vous retrouvez la première fenêtre dans l’axe exact de la lentille.',7,11,4,'WEST',star),go('Vous lisez très distinctement le nom de votre propre atelier à l’envers. Vous allez devoir chercher une seconde indication.',2,3,0,'REVERSE')),
 q('C','Tourner la face gravée vers la lampe, puis chercher l’étoile seule.',go('Elle se pose sur la coupole de l’ouest. « J’allais dire l’est », avoue Nemo. Il note au crayon sur sa manche « Écouter davantage ».',7,10,4,'WEST',star)));
 case 8:return sc('À l’orgue','Une réponse dans le noir',[
 'Nemo a relié la lampe du pont à une touche de son orgue. L’air ne passe plus dans le tuyau. Quand vous appuyez, seule la lumière sort.',
 'Idris se place devant le hublot. La coupole du milieu éclaire le sable à intervalles réguliers. De chaque côté, une lueur plus faible.',
 f.ECHO?'Vous revoyez les doigts d’Idris sur le banc de sa barque.':'« La seule à savoir me répondre, c’est ma sœur », dit Idris. Il vous demande d’inventer quelque chose qu’une machine ne ferait jamais.',
 'Le capitaine pose l’index à côté du vôtre sur la touche. « Je vous laisse donner le premier bal de la saison. »'
 ],
 q('A','Envoyer deux éclats très rapprochés. Attendre. En ajouter un troisième.',go('Deux éclats, une pause, un troisième. À l’ouest, quelqu’un vient de vous répondre. À l’est, la même réponse se brise en petits morceaux. Idris a le visage contre la vitre.',8,11,has(4)?0:4,'REPLY',west)),
 q('B','Suivre les battements réguliers de la coupole centrale.',go('Au dixième battement, vous retirez la main. La coupole continue. La machine ne vous a pas remarqué.',2,2,0,'CLOCK')),
 test('C','Feindre d’abandonner après un seul éclat, puis en glisser deux autres.','rus',7,go('Vous surprenez un début de réponse à l’ouest. Puis deux petits éclats pressés. « Elle triche toujours au dernier tour », souffle Idris, radieux.',9,9,has(4)?0:4,'REPLY',west),go('Les trois éclats se confondent sous une vague. Idris vous assure qu’il a cru voir un mouvement sous la coupole. Laquelle, il ne saurait le dire.',3,3)));
 case 9:return sc('La galerie des scaphandres','Deux coups sur le fil',[
 'Le cuivre du casque est encore chaud sous la lampe. Vous en essuyez la vitre. Nemo, les deux mains prises dans les manches de sa combinaison, se bat avec le dernier bouton de son col.',
 'Vous passez un doigt sous le lin pour le dégager. Le capitaine s’immobilise.',
 '« J’ai passé neuf jours à me demander si vous alliez recommencer. »',
 'Votre doigt est toujours contre sa gorge. « Défaire un bouton ? »',
 '« Me regarder comme ça. » Il vous tend le fil qui va relier vos deux scaphandres.'
 ],
 q('A','« On plonge en amis, capitaine. Comme deux auteurs d’un même atlas. »',go('Il acquiesce. « À une condition. Vous relisez l’orthographe. » Il donne deux secousses sur le fil. Comme à Bombay, c’est le signal du retour.',0,11,0,'PALS TIE',line)),
 q('B','« J’aimerais en reparler au retour. » Nouer le fil entre vos poignets.',go('« Au retour. » Il tire deux fois sur le fil pour vous rappeler le signal. Le nœud est long à faire avec ses gros gants. Vous attendez sa main.',6,9,0,'WAITING TIE',line)),
 q('C','« J’ai surtout envie de vous embrasser. Est-ce permis par le règlement ? »',go('« J’en suis l’auteur. » Il baisse la tête. Vous sentez sous votre doigt son pouls qui s’affole. Le mécanicien, occupé à vérifier deux fois le même écrou, finit par tousser. Nemo tire deux fois sur le fil. « Ensemble, pour le retour. »',13,8,5,'KISS TIE',line)));
 case 10:return sc('Dans le lagon','L’ombre du capitaine',[
 'L’eau monte jusqu’à vos épaules, puis le monde devient bleu. Le fond est si blanc qu’on croirait marcher sur de la farine. Dans la lumière du Nautilus, les poissons vous font deux immenses ombres maigres.',
 'Quelque chose les traverse. Une raie. Sur le bord d’une aile, une petite fente.',
 'Nemo se tourne vers vous. Derrière la vitre ronde, il a l’expression d’un homme qui vient de croiser une amie sur un quai de gare à l’autre bout du monde.',
 'La raie frôle un câble. Une boucle se lève et glisse autour de la botte du capitaine. Il ne voit rien.'
 ],
 test('A','Lui faire remarquer le piège en projetant sur le sable l’ombre de votre main.','rus',7,go('Votre index dessine un cercle autour de son talon. Il comprend et se dégage. En remerciement, il transforme son gant en crabe. Le crabe vous salue.',9,8,0,'SLACK','Le câble a été entamé par une lame. La coupure est fraîche.'),go('L’ombre de la raie recouvre la vôtre. Nemo trébuche. Il se dégage à genoux et lève un pouce rassurant.',2,2)),
 q('B','Tenir la boucle ouverte et toucher doucement sa cheville.',go('Il retire son pied. Dans la tresse du câble, vous trouvez des fibres tranchées net. Nemo les examine à son tour. Quelqu’un a voulu que les coupoles partent avec le courant.',7,10,0,'SLACK CUT','Des fibres coupées net sur le câble. Quelqu’un a préparé l’accident.')),
 q('C','Lui barrer le passage des deux bras.',go('Il recule aussitôt. La boucle se défait. La raie vous laisse tous les deux plantés dans le sable, les bras en croix.',5,5)));
 case 11:{
 const found=go('Vous suivez la pente de l’ouest. Nemo passe sa main devant la première vitre. De l’autre côté du verre, une paume vient épouser la sienne.',7,10,0,'DOME','Une personne vous attend au hublot de la coupole ouest.');
 return sc('Sur le toit du récif','Trois lunes',[
 'Une longue galerie relie les coupoles. Les arcs de cuivre grincent sous vos bottes. Une nuée de poissons bleus s’en échappe à chaque secousse.',
 f.WEST?'Dans votre tête, l’étoile seule se pose exactement au-dessus de la coupole de l’ouest.':f.REVERSE?'L’orange dessinée par Zahra était du mauvais côté de la jetée. Vous pouvez encore retourner le ciel dans votre tête.':'À travers les bulles, presque impossible de distinguer les groupes d’étoiles.',
 f.REPLY?'À l’ouest, Zahra a répété votre signal. Du côté opposé, la lumière s’est brisée en petits éclats.':'La lampe du milieu tourne sans relâche. À l’est, des dizaines de petites lumières tremblent à la fois. À l’ouest, un seul point blanc.',
 'Un des trois câbles casse. Le sable grimpe en rideau à l’assaut des vitres. Nemo attend votre geste.'
 ],
 q('A','L’entraîner à l’ouest, du côté de l’étoile seule.',found),
 q('B','Choisir le milieu, où la lumière est la plus vive.',go('Le faisceau balaie une pièce vide. Au centre, un petit cheval de bois tourne au bout du bras mécanique. Il vous faudra traverser toute la galerie.',1,2,0,'LATE')),
 q('C','Rejoindre la coupole de l’est, celle qui scintille.',go('Vingt-sept visages vous accueillent. Le vôtre sous vingt-sept angles différents. Vous avez trouvé la galerie des miroirs. Nemo vous ramène vers l’ouest.',2,2,0,'LATE')),
 test('D','Retrouver sa réponse en couvrant et découvrant votre lampe.','int',f.ECHO?6:8,{...found,text:'Un point de lumière à l’ouest vous suit à la perfection, même quand vous changez le rythme. Vous rejoignez la vitre. Zahra vous fait signe de venir vite.'},go('Votre lampe éblouit les poissons. Ils vous ferment la vue. Quand ils se dispersent, le courant a déplacé toute la galerie.',2,1,0,'LATE')));
 }
 case 12:return sc('À la vitre','La leçon de Zahra',[
 f.DOME?'La femme derrière la vitre a relevé ses cheveux avec un crayon. Elle tient une ardoise d’écolier.':'Nemo retrouve enfin Zahra à l’ouest. La galerie a pivoté sur le sable. Vous devez descendre en vous tenant aux barreaux. Derrière la vitre, une femme en robe safran vous attend, une ardoise à la main.',
 'Elle a dessiné trois petits personnages. Deux en scaphandre, le troisième en robe. Le troisième, très impatient, porte les poings sur les hanches.',
 'Puis elle efface son dessin et trace un croissant en regard d’un soleil. Vous avez apporté un casque de secours. Pour le lui passer, il faut ouvrir le bon sas.',
 'Nemo veut vous montrer quelque chose. Entre ses doigts, un morceau de cuivre gravé aux armes de sa famille. Une secousse l’arrache à sa main. Le médaillon descend vers la faille.'
 ],
 q('A','Essayer d’attraper le médaillon avant qu’il ne disparaisse.',go('Vous le coincez dans le sable. Nemo vous le laisse. Derrière le verre, Zahra a déjà effacé sa seconde leçon.',6,3,0,'TOKEN','Une petite plaque de cuivre porte les armoiries de la famille de Nemo.')),
 test('B','Lire le tracé de Zahra sur sa vitre embuée.','int',7,go('Du bout de l’ongle, elle a joint le scaphandre à sa porte. Vous reconnaissez un croissant de lune. Nemo se range derrière vous.',6,10,0,'DOOR',moon),go('La buée retombe. Sous votre nez, votre propre souffle brouille la dernière ligne.',1,3)),
 q('C','Dessiner un croissant sur votre vitre et attendre qu’elle confirme.',go('Zahra lève le pouce. Puis elle montre Nemo, que vous avez laissé s’éloigner d’un pas. Vous tirez doucement sur le fil. Il revient à vos côtés.',7,10,0,'DOOR TOGETHER',moon)));
 case 13:{
 const out={...go('Le croissant de cuivre pivote. Dans le sas, Zahra enfonce le casque de secours et le verrouille elle-même. Vous avez à peine le temps de l’aider à sortir que la galerie s’incline sous vos pieds. Trois ombres remontent vers le Nautilus.',8,10,0,'SAFE','Zahra est à bord. Les trois scaphandres sont rentrés.'),win:true};
 const clear=f.DOME||f.SLACK&&(f.WEST||f.REPLY);
 return sc('La dernière amarre','Un quart de tour',[
 'Deux volants, chacun sous son emblème. En tournant le premier, vous condamnerez l’autre. Derrière le verre, Zahra est déjà dans son sas.',
 f.MOON||f.DOOR?'Vous vous rappelez de quel côté s’ouvre la chambre des étoiles. Le soleil mène aux miroirs.':'Un souvenir vous revient. Le jour de sa première leçon, Zahra s’est trompée en choisissant le soleil.',
 clear?(f.DOME?'Vous arrivez en avance sur la première poussée du courant. Nemo cale ses deux bottes contre le socle.': 'La boucle que vous avez dégagée en chemin vous sert de prise. Elle vous fait gagner les secondes perdues en traversant la galerie.'):'Sous la poussée de la marée, les barreaux de la passerelle se dérobent. Le volant du haut s’éloigne déjà. Il faudrait atteindre la commande de secours par en dessous.',
 'Du fond du sas monte un bruit très léger. Deux coups rapprochés. Une pause. Un troisième.'
 ],
 q('A','Ouvrir le passage du soleil.',go('Votre lumière jaillit à l’autre extrémité de la galerie. Vous voyez le visage de Zahra disparaître derrière un volet. Nemo accroche une bouée à la coupole qui commence à dériver.',1,0,0,'DRIFT')),
 q('B','Tourner ensemble le volant du croissant.',clear?out:go('Vous avez choisi le bon passage. Mais le volant vous échappe au premier tour. Nemo marque le dôme d’une bouée avant que le courant ne vous sépare de Zahra.',2,3,0,'DRIFT')),
 test('C','Passer sous la galerie et saisir la commande de secours du croissant.','aud',f.DOOR?6:8,{...out,text:'Vous passez le bras entre deux barreaux. Le levier de secours cède sous vos doigts. Nemo tend le casque à Zahra. À votre retour au Nautilus, elle a encore la main refermée sur votre fil.'},go('Le levier vous reste dans la main. Nemo a juste le temps de fixer la bouée de repérage avant que le courant n’emporte la coupole.',2,1,0,'DRIFT')));
 }
 case 14:return sc('À bord du Nautilus',r.won?'Une tasse de thé pour trois':'La bouée rouge',[
 r.won?'Idris a préparé un grand discours. En voyant sa sœur retirer son casque, il oublie le premier mot et pleure dans son châle. Zahra lui tapote le dos. « Ton thé va être trop fort. »':'Le Nautilus garde la bouée dans son sillage. Du fond, une lampe répond encore aux appels d’Idris. Le mécanicien prépare une seconde sortie au-delà du récif.',
 f.CUT?'Vous posez sur la table les brins de câble que vous avez rapportés. La lame a laissé une coupe en biseau.':'Le mécanicien a pris un bout de câble sous le gouvernail. Les fils sont tranchés en biseau.',
 '« C’est la même coupe que sur les amarres de mon premier bateau », dit Nemo. Le bord de sa tasse tremble contre ses dents. « La nuit où ma sœur a disparu. »',
 prior.shawl?'« À Bombay, vous m’avez dit qu’elle était morte. » Il acquiesce. « J’ai enterré son châle jaune. C’est tout ce que la mer m’a rendu. »':'« On m’a rapporté son châle jaune. J’ai fait graver son nom sur une tombe vide. »',
 f.TOKEN?'Vous posez le médaillon près de sa main. Il en suit les contours du pouce.':'Il dessine sur la buée du hublot la marque que vous avez vue sur le cuivre. Un tigre qui tourne la tête vers la mer.'
 ],
 q('A','« Comment s’appelle votre sœur ? »',go('« Leela. » Il reprend le nom, juste pour lui. « Voilà quinze ans que je ne l’avais plus dit à voix haute. » Vous laissez refroidir votre thé avec le sien.',7,12,6,'NAME')),
 q('B','Demander qui en voulait à son bateau.',go('« Si je le savais, je ne passerais pas mes nuits à visiter des épaves. » Il se reprend. « Pardonnez-moi. Celle de ce soir comptait pour autre chose. »',2,3)),
 test('C','Lui demander de vous décrire le dernier souvenir heureux qu’il a d’elle.','emp',7,go('« Leela vient de cacher une mangue dans mon turban. Nous posons pour un peintre. Il va falloir tenir deux heures sans rire. » Pour la première fois, le capitaine vous la raconte.',8,12,6,'NAME MANGO'),go('« Je n’arrive pas à la voir avant cette nuit-là. » Il vous demande de lui laisser une minute.',2,4)));
 case 15:return sc('Dans la cabine du capitaine','Un frère sur le papier',[
 r.won?'Zahra dort dans la cabine d’Idris. Le premier trait de jour glisse sur les lattes du pont. En bas, la lampe du capitaine brûle encore.':'Vous avez une heure avant le changement de quart. À travers le hublot, la bouée reste en vue. Vous vous relayez près du capitaine.',
 'Nemo essaie de dessiner sa sœur de mémoire. À chaque tentative, il commence par la bouche. Il en est à la cinquième quand vous entrez.',
 '« Vous auriez dû la connaître. Elle pouvait imiter ma façon de donner des ordres au point de faire changer le bateau de cap. »',
 f.PALS?'Il vous tend un crayon. « Un service entre amis. À quoi est-ce que je ressemble quand je donne des ordres ? »':f.WAITING?'« J’avais une question à vous poser au retour. Elle peut attendre si vous le souhaitez. »':'Il laisse tomber le crayon. « Cette fois, le mécanicien a promis de ne pas tousser. »'
 ],
 q('A','S’asseoir près de lui et lui demander de continuer.',go('Il dessine les deux mains de sa sœur agrippées au bastingage. « On ne pouvait jamais lui faire mettre de gants. » C’est dans le rire de son frère que vous devinez enfin son visage.',5,9,0,'HANDS')),
 test('B','Prendre la pose du capitaine et lancer l’ordre de servir un second petit déjeuner.','cha',7,go('À votre immense surprise, on frappe à la porte. « Pour combien, capitaine ? » Nemo cache son visage dans votre épaule. Tout son corps tremble de rire.',11,8,0,'BREAKFAST'),go('Le rire vous prend au milieu du premier mot. « Il vous manque trois octaves. » Il vous offre son thé.',4,4)),
 q('C','Tracer le demi-cercle de sa paume. Lui confier le soin de dessiner votre moitié.',go(f.HALVES?'Il retrouve tout de suite la place de chaque cicatrice. Il ferme le cercle et écrit au-dessous « Lune de Bombay ».':'Vous lui montrez la marque que vous a laissée votre première meule. Il la dessine contre la sienne. Pour la première fois, la lune est ronde.',9,11,has(3)?0:3,'CIRCLE')));
 case 16:return sc('Près du hublot','Ce que la cloche veut dire',[
 'La petite cloche du salon a tinté une fois. Le capitaine vous avoue qu’il en a fixé le cordon sous la table de travail. « Un seul coup. Le maître d’hôtel sait qu’il peut attendre. »',
 ending===5?'« Et à Bombay ? » Il sourit. « À Bombay, cela veut toujours dire qu’on reste. »':'Vous passez un doigt sous le cordon. « Et deux ? » Il répond sans hésiter. « Deux, on rentre ensemble. »',
 f.PALS?'« J’ai retrouvé le premier dessin de votre raie. Il manque encore une page à notre atlas. »':f.WAITING?'Il se lève. « Avez-vous envie que je vous embrasse ? » Un rayon de jour éclaire la courbe de sa bouche.':'Il a posé la tasse sur le rebord du hublot. Le col de sa chemise s’ouvre un peu plus à chacun de ses mouvements. « La cloche est de votre côté. »'
 ],
 q('A','Laisser retomber le cordon. « Regardons le jour se lever. »',go('Il vous apporte une couverture. Le soleil se lève dans votre dos. Ni lui ni vous n’avez envie de changer de place.',5,9,0,'DAWN')),
 q('B',f.PALS?'Sonner une fois et lui demander une revanche aux dominos.':f.WAITING?'« Oui. Et j’aimerais avoir le temps de vous embrasser aussi. » Sonner une fois.':'Sonner une seule fois. L’attirer doucement par le col.',go(f.PALS?'Il proteste qu’il n’a jamais perdu. Vous ouvrez la boîte. Il y a conservé tous les billets sur lesquels il vous doit des oranges.':'Il vient à votre rencontre. Un baiser lent, suivi d’un autre qui ne l’est plus du tout. À la porte, des pas approchent puis s’éloignent. Vous bénissez la petite cloche.',12,9,f.PALS||has(5)?0:5,'ONCE')),
 test('C','Lui dire en six mots pourquoi vous avez quitté votre atelier.','emp',7,go('« J’avais oublié le goût du large. » Il compte sur ses doigts. « Cela fait six. Et j’espère tout de même que j’y suis pour un peu. »',7,11,has(6)?0:6,'SIX'),go('Vous arrivez à quatorze mots sans avoir trouvé le bon. Il attend les suivants.',3,5)));
 case 17:{
 const finish=(end,endTitle,text,dawn,privateText,choice='')=>({end,endTitle,text,privateText,caseWon:!!r.won,flags:choice?[choice]:[],
 epilogue:[dawn,
 r.won?'À la coupée, Zahra vous attend avec une boîte d’écolier sous le bras. « Voilà ce que l’homme qui a scié nos amarres a laissé tomber. Je l’avais dans la main quand la première salle a coulé. »':'La bouée rouge file encore vers le large. Idris se tourne vers vous. Sa sœur vient de lui répondre, deux éclats puis un troisième. Pour reprendre la route du Nautilus, il faudra ramener Zahra à bord avant que les coupoles ne dérivent.',
 r.won?'Sous le couvercle, deux jeunes gens en habits de fête. Le garçon porte un turban légèrement de travers. La jeune femme s’efforce de ne pas rire.':'',
 r.won?(f.MANGO?'Vous savez exactement ce qui se cache dans les plis du turban.':'« Elle y avait glissé une mangue », souffle Nemo. « J’ai dû tenir deux heures. »'):'',
 r.won?'Le capitaine retourne la miniature. Au dos, une étiquette de vente.':'',
 r.won?'« Zanzibar. Vente de minuit. Lot n° 1. Le véritable nom du capitaine Nemo. »':'',
 r.won?'Il reste une ligne, au crayon. « Mon frère, laisse-les acheter ton nom. Je rachèterai le mien. »':'',
 r.won?'Nemo prend votre main. « Je reconnaîtrais cette écriture entre mille. »':''
 ].filter(Boolean).join('\n\n')});
 const part=finish(1,'La facture','Vous glissez une note sous sa tasse. « Une nuit de travail. Paiement en fruits de saison. » Il promet de vous faire livrer.','À votre adresse, le capitaine a ajouté de sa main « Au premier étage, derrière la fenêtre éclairée ».',undefined,'SHOP');
 const friend=finish(2,'Deux plongeurs dans la marge','« Pour la prochaine planche, vous ferez les poissons. » Il refuse de toucher au texte avant que vous ayez pris ensemble de nouvelles leçons d’orthographe.','Au bas de votre page, Nemo dessine deux scaphandres. Celui de gauche triche aux dominos. Vous lui ajoutez une moustache.',undefined,'ATLAS');
 const night=finish(3,'Le temps d’une tasse','« Le thé est encore chaud », dites-vous. « Vous l’avez bu », répond-il en vous offrant sa tasse. Vous la posez sur le sol et l’attirez contre vous.','Au fond de la tasse, un croissant d’or flotte sur le thé froid. C’est le reflet de la petite lampe.','Il passe le pouce sur la marque de votre paume. « Je me suis souvent demandé ce que vous faisiez, à l’atelier, quand vous éteigniez si tard. » Vous lui montrez comment vous dénouez votre col.\n\nIl apprend vite. Au deuxième bouton, il n’a déjà plus besoin de vous. Au troisième, vous lui reprenez les mains pour les poser à votre taille. Le navire roule un peu. L’espace d’un instant, vous ne savez plus très bien qui, de vous deux, a fait le premier pas.','TEA');
 const bond=finish(4,'La porte de l’atelier','« Quand je descendrai à terre, j’aimerais avoir une clef. » Vous lui demandez s’il a peur que vous ne soyez pas là. « Justement. Je voudrais être là le premier, un jour. »','Au petit matin, le capitaine essaie de dessiner de mémoire le seuil de votre atelier. À la troisième tentative, vous lui faites remarquer qu’il a placé deux fois la même paire de bottes.','« Dites-moi comment vous aimeriez que je vous accueille. » Vous sortez dans le couloir et frappez deux petits coups sur le bois. Il ouvre la porte, s’incline avec le plus grand sérieux et vous ramène bien vite à l’intérieur.\n\nVotre dos rencontre une rangée de cartes suspendues. Il les écarte une à une. « C’est pour mes cartes que j’ai peur », souffle-t-il à votre oreille. Il a les lèvres beaucoup trop près de votre cou pour que vous le croyiez.','KEY');
 const best=finish(5,'Un ciel pour deux','Vous achevez de dessiner la lune. « Et pour nous, que pourriez-vous faire ? » Il vous conduit dans le salon. Sur l’écran qui reçoit les constellations, un petit toit se découpe. Votre atelier.','Au lever du soleil, l’étoile couleur de miel brille encore. Cette fois, c’est un petit carré de lumière. Sous la tache de confiture, Nemo avait fait graver votre fenêtre.','Nemo glisse son disque dans la lanterne. Sur le plafond, une petite fenêtre s’allume, puis une seconde. « Vous en avez oublié une. » Vous guidez sa main. Un point d’or descend sur sa joue. Vous vous haussez pour l’embrasser.\n\n« Encore un peu à gauche. » La fenêtre court sur sa gorge. Vous la suivez du bout des lèvres. Il pose une main au creux de vos reins. La dernière lumière s’éteint quand vous tirez le rideau. Il reste, sur la paroi de verre, le reflet de vos mains qui se cherchent dans le noir.','SKY');
 const heat=!f.PALS&&has(5)&&r.a>=55&&r.c>=42;
 const love=heat&&has(3)&&has(6)&&r.a>=73&&r.c>=68;
 const rare=love&&r.won&&[1,2,4].every(has)&&f.WEST&&f.REPLY&&f.CIRCLE&&(f.ONCE||f.DAWN)&&r.a>=86&&r.c>=81&&!r.aid34?.used;
 const other=r.c>=38?friend:part;
 const body=[
 'Sur la table, le premier verre que Nemo vous a montré sur le pont. Quelqu’un a essuyé la confiture.',
 '« J’ai fait graver ce ciel à Bombay. Celui qu’on voit de votre fenêtre, à la saison où je m’absente. » Il effleure le bord du disque. « À qui dois-je adresser la facture ? »',
 f.PALS?'« En tant que coauteur de notre prochain atlas, je vous préviens. J’exige un reçu. »':'Il vous tend la plume. « J’espère que vous n’allez pas me payer en oranges. »'
 ];
 if(f.PALS)return sc('Le salon · À l’aube','La seconde édition',body,q('A','« À nous deux. Nous partagerons aussi les droits d’auteur. »',friend),q('B','Retourner à l’atelier, une fois cette mission terminée.',part));
 return sc('Le salon · À l’aube','Le ciel de Bombay',body,
 q('A','« À nous deux. Et j’aimerais ajouter notre lune à ce ciel. »',rare?best:love?bond:other),
 q('B','« À moi. Vous me la porterez en personne à l’atelier. »',love?bond:other),
 q('C','Lui présenter votre propre facture et reprendre le bateau du courrier à la fin de la mission.',part),
 q('D','« Offrons-nous le temps d’une tasse de thé. Sans rien nous promettre. »',heat?night:other),
 q('E','Lui proposer un nouveau chapitre à quatre mains, en amis.',friend));
 }
 default:throw Error('Tableau inconnu aux Maldives.');
 }
}
function reaction56(r,art){
 if(r.id!=='Z')return art;
 const k=r.feedback.src;
 if(k==='Z06')return 'Zlagon';
 if(k==='Z16'&&r.flags.ONCE)return 'Zobjet';
 return art
}
