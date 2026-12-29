'use strict';
// L’île sans nom. L’attribution de la carte et la réponse de Noor sont indépendantes.
function noorScene(r,p){
 const i=Number(r.scene.slice(1)), f=r.flags, has=n=>r.locks.includes(n);
 const id=n=>'N'+String(n).padStart(2,'0');
 const sc=(timeLabel,title,body,...choices)=>({timeLabel,title,body,art:id(i),choices:choices.filter(Boolean)});
 const go=(text,a=0,c=0,key=0,flags=[],clues=[])=>({next:id(i+1),text,a,c,locks:key?[key]:[],flags,clues});
 const q=(id,label,ok,more={})=>({id,label,ok,...more});
 const test=(id,label,stat,dc,ok,fail,more={})=>q(id,label,ok,{stat,dc,fail,confidence:stat==='emp',imageTest:stat==='int',...more});
 const need=(v,why)=>({locked:v?false:why});
 const word='O-ri-ma-ra. Le nom de l’île, tel que le prononce Ada Venn, sa pilote.';
 const sign='Un trait dans la paume veut dire « à votre tour ». Attendre le signal de Noor.';
 const copy='Le graveur a tiré deux versions de la carte. La plaque dont la poignée est ronde partira sous presse, sauf ordre contraire.';
 const light='Entre les deux phares, Ada a sondé deux brasses. Le bateau du courrier en exige trois. Il doit contourner les récifs.';
 const plate='Dans le miroir, la plaque à poignée carrée porte un 2 entre les phares et les initiales d’Ada. L’autre porte un 5 et une seule signature.';
 const order='Pour réserver une plaque, tirez une épreuve, faites-la viser par la pilote et rapportez-la au chef d’atelier après l’audience.';
 const card='Noor voudrait recevoir une lettre de la chambre d’à côté. Même une ligne, pourvu que l’on reste pour la réponse.';
 const passage='Le nom d’Orimara et les deux signatures sont sur le bon à tirer. Le courrier prendra le large des récifs.';
 switch(i){
 case 0:return sc('Londres · Au bal du palais','Une lacune sur la carte',`« Si vous venez me demander une danse, la réponse est oui. Si vous venez me demander pourquoi il manque un nom sur ma carte, la réponse est un peu plus longue. »

Lady Noor Grey, cartographe, vous fait une place entre elle et le grand plan déployé sur la table à jeu. Depuis un quart d’heure, vous cherchez comment l’aborder. Elle vous a vu faire trois fois le tour de la salle. À présent, elle vous laisse tout juste la place de vous glisser contre elle. Son éventail cesse de battre.

Demain, elle présente cette carte à la reine. Du bout de son éventail, elle vous montre une île.

— Mon père voulait lui donner son nom. Mon éditeur me promet un navire pour ma prochaine expédition si j’y inscris celui de Sa Majesté. Vous qui connaissez si bien l’art de tourner autour d’une chose, quel serait votre avis ?`,
 q('A','« L’île de la Reine. Vous aurez votre navire dès demain. »',go('« Mon éditeur vous emploie déjà, ou faut-il que je vous présente ? » Elle vous laisse le soin de replier son éventail.',0,-3)),
 q('B','« Et les gens qui y vivent, quel nom lui donnent-ils ? »',go('« Voilà. C’était si simple. » Elle referme son éventail sur vos doigts. « Vous avez tout de même mis trois tours à le trouver. »',6,9,1)),
 q('C','« J’étais ici pour la danse. »',go('« Et moi pour le souper. La vie nous réserve de ces surprises. » Elle vous fait signe de rester.',7,1)),
 test('D','Retrouver le port d’attache d’après les marques de son compas.','int',6,go('« Vous avez l’œil ! Ce petit trou dans le papier est la maison de la pilote. C’est elle qui m’a appris à dire le nom de l’île. »',7,9,1),go('« C’est un trou de ver. » Elle mord sa lèvre. « Pardon. J’espérais vraiment que ce serait un port. »',3,1)));
 case 1:return sc('Derrière les rideaux','Quatre syllabes',`Noor trempe sa plume dans l’encre de Chine.

— Me prêteriez-vous votre poignet ?

Vous relevez votre manche. Sa main est chaude, le bec de la plume étonnamment froid.

— O-ri-ma-ra. Voilà comment Ada Venn, la pilote qui m’a guidée, appelle son île. J’ai promis de faire entendre ce nom à la reine. Seulement, mon éditeur se mêle de répondre chaque fois qu’une question m’est posée.

Elle pose le dernier point, puis souffle dessus. L’encre est sèche depuis longtemps lorsqu’elle relève les yeux.

— Si je vacille demain, soufflez-moi ces quatre syllabes.`,
 q('A','Promettre de répondre pour elle dès que la reine parlera.',go('« Un second éditeur ! Mon Dieu, qu’ai-je fait du premier ? » Elle referme votre manche sur les lettres.',1,-4,0,[],[word])),
 q('B','Répéter le nom tout bas, à son oreille.',go('« Le dernier a est plus long. » Trois essais plus tard, elle vous avoue que le premier était parfait.',10,3,0,[],[word])),
 q('C','« Quel signe me ferez-vous si vous avez besoin de moi ? »',go('Elle trace lentement une ligne dans votre paume. « Ceci. Jusque-là, laissez-moi tenter ma chance. » Puis elle recommence, pour s’assurer que vous avez bien compris.',6,10,0,['SIGN'],[word,sign])),
 test('D','Imiter au premier essai l’accent chantant de Noor.','cha',6,go('« À votre tour. » Elle vous dessine un trait dans la paume et vous fait répéter le mot à chaque passage de son doigt.',11,8,0,['SIGN'],[word,sign]),go('Le nom sort tout de travers. Elle le découpe en quatre temps de danse et vous le rend.',2,3,0,[],[word])));
 case 2:return sc('La valse','Le nord se déplace',`L’orchestre attaque une valse. Noor vous entraîne sur la piste. À chaque tour elle nomme à voix basse un point de la salle.

— Le buffet, l’ouest. Les fenêtres, l’est. La douairière aux plumes, le nord.

La douairière traverse brusquement la piste pour rejoindre le buffet. Noor s’immobilise en plein milieu d’une mesure.

— Miséricorde. Il va falloir tout recommencer.`,
 q('A','« Et si, pour un tour, je ne me repérais qu’à vous ? »',go('Votre regard ne quitte plus le sien. La salle tourne, se fond en or et en lumière. « Encore un, dit-elle quand la musique se tait. Un tout petit. »',14,5,2)),
 q('B','Fixer plutôt le nord au lustre central.',go('Noor lève le nez et se met à rire. « Il vient de perdre une bougie. Décidément. » Elle resserre sa prise sur votre bras.',4,7,has(1)?0:1)),
 q('C','Reconduire Noor à sa table, avant de perdre la mesure.',go('Elle remercie votre bras d’une petite révérence et regarde un instant les autres valser.',0,2)),
 test('D','Prendre la douairière de vitesse dans un double tour.','aud',6,go('Les plumes vous effleurent. Vous retrouvez Noor tout contre vous, secouée d’un rire parfaitement inconvenant. « Vous dansez comme on s’évade. »',16,6,2),go('Une plume se plante dans votre col. « Ne l’enlevez surtout pas. Vous êtes mon nouveau nord. »',5,0)));
 case 3:return sc('La galerie des portraits','L’aiguille',`Au bout de la galerie, un amiral au nez busqué tient une petite boussole de laiton. Noor sort de sa poche la même boussole. Sur le portrait, l’aiguille indique le nord. Dans sa main, elle tremble et s’arrête de travers.

— Mon père l’a cassée en essayant d’ouvrir une huître. Il a fait peindre le portrait le lendemain.

À l’autre bout de la galerie, son éditeur, M. Pike, l’appelle. Sa voix couvre la dernière mesure de la valse. « Lady Grey, les plaques sont prêtes ! Notre affaire est faite. »

Noor vous tend la boussole.

— Tenez-la un instant. Sinon je vais la lui jeter.`,
 q('A','Lui offrir de la faire réparer.',go('« Mais comment saurais-je alors que c’est la sienne ? » Elle vous la reprend avec douceur.',1,1)),
 test('B','Proposer à Pike d’aller vérifier ensemble les épreuves.','rus',6,go('« Deux personnes de plus pour admirer mon travail ! » Pike court chercher son chapeau. « Vous savez le prendre », souffle Noor.',6,12,3,['PASS']),go('« Les artistes entre eux, je vous prie. » Pike vous ferme la porte au nez. Noor la rouvre. « J’ai horreur qu’on décide qui m’accompagne. »',2,2)),
 q('C','Mimer le lancer, puis lui rendre la boussole avec une révérence.',go('Elle imite la trajectoire, choisit soigneusement l’endroit de l’impact et vous prend le bras, ravie.',10,3,has(2)?0:2)),
 q('D','« Je la garde. Vous me la réclamerez après avoir vu les plaques. »',go('« Les deux plaques, oui. Comment un seul dessin a-t-il pu en donner deux ? » Elle vous confie la boussole et vous présente à Pike. « Sans cette personne, monsieur, j’aurais déjà perdu le nord. »',5,12,3,['HOLD'])));
 case 4:return sc('Chez Pike · L’atelier','Deux poignées',`L’imprimerie se trouve de l’autre côté du parc. Des tabliers sèchent sur une corde près du poêle. Au mur, la pendule retarde de deux heures pour ne pas décourager les ouvriers de nuit.

${f.PASS?'Tout fier de ses visiteurs, Pike vous conduit en personne à la presse.':'Pike vous laisse avec le chef d’atelier.'} Sur l’établi, deux plaques de cuivre brillent. L’une a une poignée ronde, l’autre une poignée carrée.

« La ronde part sous presse après l’audience, dit le chef d’atelier. Sauf ordre contraire. »

Noor passe un doigt au-dessus du cuivre. Les côtes sont gravées à l’envers. Le nom de l’île est en blanc sur les deux versions.`,
 test('A','Lire à l’envers les instructions épinglées sous la lampe.','int',6,go('Une fiche signée de Pike permet à la pilote de réserver sa plaque. « Vous faites cela pour toutes les femmes avec lesquelles vous dansez ? »',6,9,0,['ORDER'],[copy,order]),go('Vous déchiffrez une recette de colle de poisson. Noor vous la laisse pour le cas où vous voudriez la refaire chez vous.',2,0,0,[],[copy])),
 q('B','« Comment peut-on encore changer de plaque ? »',go('Le chef d’atelier vous indique où il range les épreuves à signer. « Il vous faudra le visa de la pilote. » « Ada est en chemin », dit Noor.',3,9,0,['ORDER'],[copy,order])),
 q('C','Demander si l’auteur de la carte touche deux fois ses droits.',go('« Voilà une question que je vais poser à Pike. » Noor vous donne un coup de coude complice.',8,1,0,[],[copy])),
 q('D','Féliciter Pike pour son zèle.',go('Le chef d’atelier soulève les yeux de sa presse. « Ah. C’est ainsi qu’on appelle ça. »',0,-2,0,[],[copy])));
 case 5:return sc('Près de la presse','La pilote',`Une femme en manteau de marin entre en secouant la pluie de son chapeau. Noor la serre dans ses bras.

— Ada Venn. Sans elle j’aurais coulé à trois reprises. Quatre, si l’on compte le canot.
— Je compte le canot, dit Ada.

La pilote déroule son carnet de sondages sur le cuivre. Entre les deux phares d’Orimara, la profondeur se lit mal. La pluie a fait couler l’encre.

— Pike voudrait que le nouveau bateau du courrier passe entre les phares. Il gagnerait une demi-journée. Je lui ai déjà dit ce que j’en pense.`,
 q('A','« Et de combien de brasses a-t-il besoin, ce bateau ? »',go('« Trois. J’en ai mesuré deux. » Ada pose un ongle sur le passage. « Pike a fait effacer mon nom le jour où j’ai refusé de lui en trouver une troisième. » Noor vous regarde, livide.',3,11,4,['DEPTH'],[light])),
 q('B','« Lady Grey, étiez-vous donc à ce point mauvaise navigatrice ? »',go('« Encore pire. » Noor vous montre la cicatrice qu’elle porte au menton. « C’était avant qu’Ada me prenne comme élève. »',10,1)),
 test('C','Retrouver la profondeur en lisant l’empreinte sur le feuillet suivant.','int',6,go('Deux brasses. Ada vous montre le tirant d’eau du courrier. Trois. « Ma signature devait figurer sous ces sondages. Pike a refusé. »',5,12,4,['DEPTH'],[light]),go('Le chiffre a disparu dans un pli. Ada vous laisse essayer de le défaire. Elle n’a jamais eu le cœur de repasser ses carnets.',1,2)),
 q('D','Présenter vos excuses à Ada pour le canot, au nom de l’Angleterre.',go('« Enfin ! » Ada vous salue de son chapeau mouillé. Noor prend votre défense contre une deuxième averse.',7,5,has(1)?0:1)));
 case 6:return sc('Le miroir de l’atelier','La carte à l’endroit',`Noor décroche le miroir du vestiaire et le tient au-dessus de l’établi. Vous voici tous deux côte à côte dans la glace. Elle incline un peu le cadre et vos joues se touchent.

— Si vous regardez un peu plus bas, vous verrez aussi les cartes.

Dans le miroir, un 5 se lit entre les phares de la plaque ronde. Sur la carrée, c’est un 2. ${f.DEPTH?'Vous vous rappelez le coup d’ongle d’Ada sur le papier.':'Ada grommelle que le courrier ne traversera ce chenal que sur les épaules de ses passagers.'}`,
 q('A','« Regardez-nous. Nous ferions un très joli portrait. »',go('« Faites au moins l’effort de prendre un air studieux. » Elle prolonge le portrait quelques secondes avant de raccrocher le miroir.',12,0)),
 q('B','Demander à Ada de confirmer le chiffre qui sauvera le courrier.',go('« Deux brasses entre les phares. Il faut prendre le large. » Elle vous montre ses initiales au bas de la plaque carrée.',2,10,has(4)?0:4,['DEPTH','PLATE'],[light,plate])),
 test('C','Distinguer les deux signatures dans l’angle du miroir.','mys',6,go('La gravure se précise. Noor et Ada figurent ensemble sur la plaque carrée. La date de leur premier voyage est gravée dans le cadre. Noor effleure du pouce le reflet de votre joue.',9,8,has(3)?0:3,['PLATE'],[plate]),go('La buée vous cache le bas du dessin. « De quel droit respirez-vous dans mon cou ? » demande Noor, sans bouger d’un pouce.',7,0)),
 q('D','Comparer les signatures au bas des deux cartes.',go('Sur la plaque carrée, les initiales A. V. suivent le nom de Noor. Sur la ronde, Noor est seule à garantir les cinq brasses de Pike. « Si le bateau touche le fond, c’est moi qu’on viendra chercher. »',4,10,has(3)?0:3,['PLATE'],[plate])));
 case 7:return sc('Dans le fiacre','Le chemin le plus long',`Le chef d’atelier vous attendra à l’ouverture pour tirer une épreuve avant l’audience. Ada reste auprès des plaques. Vous reprenez le fiacre avec Noor pour aller chercher le journal de bord chez elle.

${f.HOLD?'Elle réclame enfin sa boussole. Vous la lui rendez. Elle en fait jouer le fermoir d’une main distraite.':'Elle fait jouer le fermoir de sa boussole d’une main distraite.'}

Au premier tournant, elle glisse sur la banquette. Votre main se referme sur sa taille.

— Merci. D’habitude, je déteste ce tournant.

Elle ne s’écarte pas. Derrière la vitre, le cocher hésite entre le pont et les quais.`,
 q('A','Retirer votre main et proposer le chemin du pont.',go('« Le pont, naturellement. » Noor remet en place une épingle. « Trois fois plus court. »',0,4)),
 q('B','« Vous devriez vous méfier de moi. J’ai soudoyé le cocher. »',go('« C’est donc pour cela qu’il a refusé mon argent. » Vous demandez combien elle offrait. Elle refuse de vous le dire.',11,2,has(2)?0:2)),
 q('C','« Combien y a-t-il de tournants le long des quais ? »',go('« Beaucoup, je l’espère. » Noor frappe à la vitre. « Les quais ! » Puis elle ramène votre main à sa taille avant même que les roues ne repartent. Sous votre paume, la soie se tend au rythme de sa respiration. Le fiacre prend le premier tournant dans l’autre sens. Ni elle ni vous ne changez de place.',14,5,5,['QUAYS'])),
 test('D','Lui avouer l’effet que vous fait sa bouche quand elle retient un sourire.','cha',6,go('Elle sourit pour de bon, vous embrasse au coin des lèvres et demande au cocher de prendre les quais.',15,6,5,['QUAYS','KISS']),go('Le fiacre cahote. Vos dents s’entrechoquent sur le dernier mot. Noor finit votre phrase à votre place, très doucement.',4,3)));
 case 8:return sc('La Tamise · Marée haute','Des nouvelles du bout du monde',`Le fleuve a gagné la dernière marche de l’escalier qui descend du quai. Noor enlève un soulier et trempe les orteils dans l’eau. La lune se brise autour de sa cheville.

— Tout le monde m’écrit quand je pars. J’ai reçu un billet doux roulé dans une longue-vue, une demande en mariage sur une peau de morue et, un jour, un tout petit mot que j’aurais aimé garder.

Elle secoue le pied au-dessus de l’eau.

— En revanche, depuis mon retour à Londres, le facteur passe devant chez moi sans même tourner la tête.`,
 q('A','« Et qu’avez-vous répondu à la morue ? »',go('« Je lui ai fait dire que j’avais le mal de mer. C’était vrai au moment de la rédaction. » Son rire réveille un cygne.',10,2,has(2)?0:2)),
 q('B','« D’où voudriez-vous que je vous écrive ? »',go('« De la chambre d’à côté. Une seule ligne suffirait. Et pour une fois, la personne qui me l’aurait écrite serait encore là pour la réponse. » Elle remet son soulier sans défaire la boucle.',8,10,has(3)?0:3,['LETTER'],[card])),
 q('C','Promettre de lui écrire chaque semaine depuis Londres.',go('« Attendez d’avoir vu combien coûte le timbre. » Elle vous rend votre promesse, bien pliée, comme un mouchoir.',2,3)),
 test('D','Deviner qui lui avait écrit le billet qu’elle regrette.','emp',6,go('« Mon père, oui. Du salon à la cuisine. Il proposait de faire l’école buissonnière et de m’emmener au port. J’aimerais recevoir une autre lettre de la chambre d’à côté. »',6,12,has(3)?0:3,['LETTER'],[card]),go('« Vous avez l’imagination d’une tante qui voudrait me marier. » Sa main vient se poser sur la vôtre pour adoucir la phrase.',2,2)));
 case 9:return sc('Chez Noor · À la chandelle','La place à table',`Sur le journal de bord, un papier attend d’être signé. Pike financera une seconde expédition si Noor donne le nom de la reine à l’île. Si elle refuse, il vendra le navire.

— J’ai fait les comptes. Avec mes économies, il me reste de quoi acheter un billet sur un paquebot de ligne. Deux, en partageant la cabine.

Elle repousse le papier. Sa manche renverse un dé à coudre rempli de miettes.

— J’ai servi le dîner pour deux toute la première semaine après la mort de mon père. Le couvert de trop, aujourd’hui, c’est pour la souris.

Un petit nez gris paraît dans une fente de la boiserie.`,
 q('A','« Chez moi je laisse une lampe allumée. J’aime rentrer quand quelqu’un m’attend. »',go('« Et si nous faisions une expérience ? » Noor se lève et passe derrière la porte. « Je rentre », annonce-t-elle. « Dites-moi bonsoir. » À la seconde tentative, sa voix se brise. Vous lui ouvrez les bras.',9,13,6,['LAMP'])),
 test('B','Trouver les mots pour lui demander si elle a peur de repartir.','emp',6,go('« J’ai surtout peur de revenir. » Elle raconte les ports, les retrouvailles des autres et les fiacres où il reste toujours une place. Elle se rassied tout près de vous.',9,13,6,['RETURN']),go('« J’ai peur de perdre ma place dans le livre de comptes de Pike. » Elle referme le journal et vous demande de rallumer la bougie.',0,2)),
 q('C','Proposer de tenir compagnie à la souris pendant ses voyages.',go('« Elle vous trouve fort à son goût. Je vous préviens, elle ronfle. » Sous la table, la pointe de son soulier accroche votre cheville.',10,2,has(5)?0:5)),
 q('D','Lui conseiller de signer avant que Pike se ravise.',go('« La souris et vous êtes du même avis. » Noor retire le contrat avant que le petit nez gris ne s’attaque à la signature.',0,-7)));
 case 10:{
 const ready=go('Le chef d’atelier encre la plaque carrée. Entre les phares, un 2 apparaît sur le papier. Ada le compare au journal de bord et signe. Le chef réclame cette feuille après l’audience pour régler la presse.',3,8,0,['PROOF'],[plate,order]);
 return sc('L’imprimerie · À l’aube','Le bon à tirer',`La presse est chaude. Le chef d’atelier vous présente les deux poignées de cuivre et une unique feuille de grand format. La cloche du palais sonne déjà.

— Une seule épreuve avant le départ, annonce-t-il. Laquelle ?

Noor tourne les pages de son journal avec Ada. Vous apercevez le dessin d’une chaloupe qui contourne les deux phares par le large.

${f.ORDER?'Vous vous rappelez les conditions du chef d’atelier.':'« Si je la vise, dit Ada, nous pourrons exiger qu’on imprime celle-ci. »'}`,
 q('A','Choisir la plaque à poignée ronde, déjà en place.',go('Le chiffre 5 apparaît entre les phares. Ada refuse de signer. « Il va falloir compter sur le bon sens de la reine. Et elle n’a jamais pris ce chenal. »',0,-5,0,['FALSE'])),
 test('B','Repérer les initiales de la pilote au toucher.','int',6,ready,go('Vos doigts rencontrent la marque du graveur. L’épreuve qui sort de la presse n’a qu’une signature. Ada secoue la tête.',0,-2,0,['FALSE'])),
 q('C','Emporter le journal de bord comme seule preuve.',go('« Le journal prouvera que nous avions raison. Pour arrêter la presse, c’est autre chose. » Ada détache le feuillet des sondages pour la reine.',0,2)),
 q('D','Faire tirer la plaque à poignée carrée et demander le visa d’Ada.',ready));
 }
 case 11:return sc('Au palais','La question de la reine',`Pike est déjà penché sur la carte lorsque vous entrez dans la salle d’audience. Il offre un navire, la dédicace de tout un atlas et l’île par-dessus le marché.

— Monsieur, j’ai déjà une île, répond la reine. Comment les habitants appellent-ils celle-ci ?

Noor ouvre la bouche. Pike prend une grande inspiration. Sans quitter la souveraine des yeux, Noor glisse sa main dans la vôtre et trace un trait dans votre paume.

${f.SIGN?'Vous aviez convenu de ce signal derrière le rideau du bal.':'Sa main se referme sur votre poignet, à l’endroit où l’encre a séché.'}`,
 q('A','Annoncer à la reine qu’elle donnera son nom à l’île.',go('Pike déploie son contrat. Noor retire sa main. « Je vous avais confié quatre syllabes. Vous auriez pu me les rendre. » Elle refuse de signer et sort avec Ada.',0,-28,0,['SOLD'])),
 q('B','Laisser à Noor tout le temps de répondre.',go('Pike s’élance. Ada l’interrompt et prononce elle-même le nom. « Orimara », répète la reine. Noor regarde sa main vide.',0,-4,0,['NAME'])),
 q('C','Lui souffler « O-ri-ma-ra », juste assez bas pour qu’elle seule l’entende.',go('« Orimara », dit Noor à la reine. Vous entendez à peine la suite. Sous la table, son petit doigt trouve le vôtre et s’y enroule.',8,12,has(4)?0:4,['NAME','WHISPER'])),
 test('D','Obtenir de la reine qu’elle invite Ada à répondre aux côtés de Noor.','aud',6,go('Les deux femmes disent ensemble « Orimara ». La reine leur fait répéter le mot pour le plaisir. Noor vous serre la main.',5,11,has(4)?0:4,['NAME','WHISPER']),go('Pike a parlé plus fort. La reine lui rappelle que sa question demeure sans réponse. L’audience prend fin avant que Noor ait pu prononcer le nom.',0,-4),{higher:true}));
 case 12:{
 const exact=f.NAME&&f.PROOF;
 const print=exact?{...go('Le chef d’atelier lit le visa d’Ada, chasse la plaque ronde et met la carrée sous presse. Sur le premier exemplaire, Noor inscrit « Orimara ». Ada signe à sa droite. Pike se retire avant la distribution des copies.',5,9,0,['PRINT'],[passage]),win:true}:
  go(f.PROOF?'Ada conserve son épreuve. Sans l’accord de la Cour sur le nom, le chef d’atelier refuse le tirage. Noor fait suspendre la vente de l’atlas.':'Le chef d’atelier réclame une épreuve visée par la pilote. Faute de mieux, Noor emporte les deux poignées de cuivre. Au moins, personne ne prendra le mauvais chenal demain.',1,3);
 return sc('Retour à la presse','Deux places sous la carte',`${f.NAME?'Le secrétaire de la reine vous a remis le nom d’Orimara de la main de Sa Majesté.':'Le secrétaire de la reine a ramené le projet de dédicace sans signature.'} Le nom de Pike, lui, brille déjà en lettres d’or sur la couverture de l’atlas.

Le chef d’atelier vous aperçoit.

— Nous tirons la ronde ?

${f.PROOF?'L’épreuve visée par Ada dépasse de votre poche.':'Vous n’avez aucune épreuve signée par Ada à lui opposer.'} Noor et Ada attendent près de la presse.`,
 q('A','Exiger la carte des deux femmes, avec le nom de l’île et leurs deux signatures.',print),
 q('B','Mettre la plaque ronde sous clé en attendant un autre éditeur.',go('Ada emporte la clé et le journal. « Je connais un imprimeur à Bristol. Mais il faudra recommencer toute la gravure. »',1,5)),
 q('C','Se contenter de la signature de Noor sur la plaque de Pike.',go('« Une signature de moins et trois brasses de trop. » Noor retire la plaque de la presse avant le premier tour de roue.',0,-18,0,['FORGE'])),
 test('D','Convaincre le chef d’atelier de vérifier chaque pièce devant Pike.','rus',6,print,go('Pike s’empare du registre des commandes et quitte l’atelier. Le chef refuse d’actionner la presse. Ada prend la plaque en dépôt.',0,-2)));
 }
 case 13:return sc('Le quai · Huit jours plus tard','Poste restante',`Le paquebot lèvera l’ancre à midi. ${r.won?'Une pile de cartes signées par Ada et Noor est déjà à bord. Le capitaine a tracé sa route au large des deux phares.':'Ada est partie à Bristol chercher un autre imprimeur. Noor emporte ses relevés pour une seconde campagne de sondages.'}

Noor s’accoude à la balustrade. Elle sort une enveloppe et vous tend un crayon.

— Voici ma nouvelle adresse. Cabine dix-sept. Si vous avez des réclamations à formuler avant mon départ, je les recevrai par écrit.

${f.SOLD||f.FORGE?'Son ton reste égal, poli. Elle n’a toujours pas retiré ses gants.':f.KISS?'Elle a gardé le sourire qu’elle avait dans le fiacre, juste après vous avoir embrassé.':'Elle se penche pour lire par-dessus votre épaule. Sa bouche est tout près de votre joue.'}`,
 q('A','Écrire « Puis-je vous embrasser ? » et attendre qu’elle lise.',go(r.a>=45&&!f.SOLD&&!f.FORGE?'« Ici ? Devant tout le monde ? » Elle vous conduit sous la passerelle, entre deux piles de malles, et vous donne sa réponse.':'« Vous faites bien de poser la question. » Elle replie l’enveloppe. « Gardons plutôt le souvenir du bal. »',5,4,r.a>=45&&!f.SOLD&&!f.FORGE&&!has(5)?5:0)),
 q('B','Écrire « Je suis dans la pièce d’à côté. Je reste pour la réponse. »',go(f.SOLD||f.FORGE?'« Vous savez encore tenir parole. » Elle vous rend le billet avec un sourire un peu triste.':f.LETTER?'Noor relit deux fois. « Vous n’aviez donc pas froid aux pieds, ce soir-là ? Vous m’écoutiez vraiment ? » Elle plie très soigneusement le billet. « Votre facteur a une drôle de tête. Il va falloir le récompenser. »':'« Un facteur qui attendrait la réponse ! » Elle retourne l’enveloppe, la lisse et la glisse dans son corsage.',8,10,has(6)?0:6,['POST'])),
 q('C','Noter l’adresse d’un éditeur de vos amis.',go('« Enfin quelqu’un qui a compris l’objet de ma démarche », dit-elle avec un sérieux admirable. Elle range le billet dans sa serviette à dessins.',1,6)),
 test('D','Dessiner la carte du trajet de vos lèvres aux siennes.','cha',6,go(f.SOLD||f.FORGE?'Elle barre d’un trait le tracé de vos lèvres. « Il y a tout de même un cap que nous ne passerons pas. »':'Elle emprunte le crayon pour supprimer un détour. « Là. C’est suffisamment près. » Elle attend votre accord pour franchir la distance.',13,5,has(5)?0:5),go('Le vent emporte l’enveloppe avant qu’elle puisse déchiffrer la légende. Elle suit votre dessin du regard jusqu’au premier remorqueur.',1,1)));
 case 14:{
 const close=!f.SOLD&&!f.FORGE, spark=close&&has(5)&&r.a>=52&&r.c>=30;
 const love=spark&&has(3)&&has(6)&&r.a>=68&&r.c>=65;
 const best=love&&r.won&&[1,2,4].every(has)&&f.LETTER&&f.POST&&f.WHISPER&&r.a>=78&&r.c>=78;
 const ending=(end,endTitle,text,epilogue,privateText)=>({end,endTitle,text,epilogue,...(privateText?{privateText}:{})});
 const apart=ending(1,'La passerelle levée','Noor incline la tête. Vous lui laissez le passage. Le second de bord tire la chaîne, et le fleuve se met à grandir entre vous.','Au prochain bal, vous cherchez la douairière aux plumes. Vous aimeriez savoir où se trouve le nord. Elle a changé de coiffure.');
 const friends=ending(2,'Le courrier d’Orimara','« Avec plaisir. À une condition. Vous vous chargerez du timbre. » Elle inscrit votre adresse à la dernière page du journal.','Vous recevez le récit de chaque escale, accompagné d’une caricature du capitaine. Dans la dernière enveloppe, Noor a glissé une plume de la douairière. Vous ne saurez jamais comment elle l’a obtenue.');
 const night=ending(3,'Avant la marée','« Une heure. » Elle consulte la montre du second. « Une heure et douze minutes, si vous cessez de me faire répéter. » Vous la suivez jusqu’à sa cabine.','Quand vous redescendez sur le quai, vous avez au poignet quatre syllabes écrites de frais. Vous n’osez pas retrousser votre manche de tout le jour.','Le hublot est si bas que le reflet du fleuve court sur le plafond. Noor tire le verrou et s’appuie contre le bois. « Je vais vous demander de faire quelque chose de fort difficile. » Elle dépose votre main au creux de sa taille. « Cette fois, laissez-moi mener. »\n\nVous retrouvez le pas de la valse. Au troisième tour, sa bouche se pose sur la vôtre. Au quatrième, son dos rencontre la porte. Elle vous y retient par le col. Vous ne dansez plus depuis longtemps lorsque la cloche vous rappelle sur le quai.');
 const bond=ending(4,'La maison éclairée','« À mon retour, vous me direz bonsoir. » Elle vous donne la boussole de son père. « Je n’ai jamais confié cela à personne pour si longtemps. » Il vous reste une heure avant le départ. Elle vous entraîne à bord.',`Un soir de brouillard, on frappe à votre porte. Vous avez juste le temps d’allumer la lampe. « Je rentre », dit une voix de l’autre côté. ${f.LAMP?'Cette fois, vous savez quoi répondre.':'Noor jette un coup d’œil au fiacre qui repart. « Je crois que je vais me mettre à aimer les retours. »'}`,'Dans la cabine, elle pose un doigt sur la couture de votre col. « Vous souvenez-vous du fiacre ? J’avais demandé au cocher de nous perdre un peu. » Vous effleurez sa joue. Elle ferme les yeux et vous offre ses lèvres.\n\nLa lumière du fleuve couvre son épaule de petites écailles d’argent. Vous les comptez du bout des lèvres, une à une, jusqu’au bord de sa robe. « Vous en avez oublié une. » D’un doigt elle écarte un peu la soie.');
 const star=ending(5,'Le facteur d’Orimara','Elle sort une carte d’Orimara. Au dos, sous le tracé du chenal, vous lisez « J’ai retenu une cabine pour deux. »\n\n« J’aurais attendu votre réponse, mais vous aviez mon crayon. » Elle glisse la boussole de son père dans votre poche et vous présente son bras.','Vous avez fait ensemble le tour de l’île et trois fois celui de la table de la cuisine en vous disputant la dernière cerise. À Londres, une lettre arrive sous la porte.\n\n« J’ai des nouvelles du bout du monde. Venez vite. »\n\nVous trouvez Noor dans la chambre d’à côté. La cerise est entre ses dents.','La première nuit en mer, vous trouvez sous l’oreiller une enveloppe minuscule. Un seul trait de plume, pareil à celui que Noor vous a dessiné dans la main.\n\n« À mon tour ? » demandez-vous.\n\nElle vous tourne le dos et relève ses cheveux. « Départ ici. » Elle désigne sa nuque. « Et l’arrivée ? » Son doigt descend le long de la soie jusqu’au creux de ses reins. Vous prenez tout votre temps. À mi-chemin, elle laisse échapper un soupir. Au bout du voyage, elle vous attire à elle. Dehors, les deux feux du port s’éloignent. Vous sentez encore son sourire contre votre bouche quand ils disparaissent.');
 const soft=close&&r.c>=30?friends:apart;
 return sc('Sur la passerelle','Une ligne à écrire',`Le second appelle les derniers visiteurs. Noor tient sa boussole ouverte entre vous. L’aiguille s’obstine à montrer la rive opposée.

${!close?'« Nous avons eu de bien jolis moments. J’aurais aimé qu’ils me suffisent. »':f.POST?'« Vous attendez la réponse, comme promis. Écoutez bien. »':'« On me dit toujours bon voyage. De vous, j’espérais autre chose. »'}

Un matelot soulève la chaîne. Vous avez le temps d’une phrase.`,
 q('A','« Il nous reste une heure. Je voudrais la passer avec vous. »',spark?night:soft),
 q('B','« Et si nous nous écrivions ? Je veux tout savoir de vos escales. »',soft),
 q('C','« Accepteriez-vous un facteur à bord ? Il voyage sans bagages. »',best?star:love?bond:soft,need(f.LETTER&&f.POST,'Retrouvez la confidence du quai et écrivez-lui la première lettre.')),
 q('D','« Je laisserai la lampe allumée. Chez moi, vous pourrez rentrer. »',love?bond:soft),
 q('E','Lui souhaiter bon voyage et rejoindre le quai.',apart));
 }
 default:throw Error('Scène inconnue dans L’île sans nom.');
 }
}
