// Les Armes de la marquise · Episode II. The theatre prompt is a promise, not a random roll.
const episode58={series:'merteuil',episode:2,count:6,price:120,
 name:'La marquise de Merteuil',short:'Madame de Merteuil',gender:'women',place:'Versailles',setting:'Le théâtre de la duchesse',
 portrait:'800',shelf:'sagas',gift:'sealring',grade:'Expert',difficulty:'5/5',expert:true,title:'Le Rossignol de Versailles',
 hint:'Quand cet oiseau ouvre le bec, c’est la voix de la marquise qui en sort. Il vient d’accuser une innocente de vol.',
 quote:'Si jamais vous m’entendez vous dire que je vous aime, ayez la bonté de vérifier que j’ai la bouche libre.',
 note:'Un soir de première à Versailles. Vous soufflez les répliques aux acteurs. Avant minuit, faites entendre aux invités les ordres du maître chanteur. La marquise a gardé pour vous une place où personne ne vous verra.'};
function versailles58(r,p){
 const i=+r.scene.slice(1),f=r.flags,has=k=>r.locks.includes(k);
 const prior=r.prior58||prior58(p)||{},ending=prior.ending||0;
 const id=n=>'8'+String(n).padStart(2,'0');
 const sc=(timeLabel,title,lines,...choices)=>({timeLabel,title,body:lines.filter(Boolean).join('\n\n'),art:i===14&&!r.won?'8fail':id(i),choices});
 const go=(text,a=0,c=0,k=0,key='',clue='')=>({next:id(i+1),text,a,c,locks:k?[k]:[],flags:key?key.split(' '):[],clues:clue?[clue]:[]});
 const q=(id,label,ok)=>({id,label,ok});
 const test=(id,label,stat,dc,ok,fail)=>({id,label,stat,dc,ok,fail,confidence:stat==='emp',imageTest:stat==='int',higher:stat==='aud'});
 const pipe='Un souffle sous le socle. Le rossignol laisse passer la voix de quelqu’un qui parle au même instant.';
 const white='La rose blanche porte les voix de la loge au salon. La rouge les envoie dans la cour des écuries.';
 const close='Quand la marquise ferme son éventail, il faut lui souffler « Restez ».';
 const open='Quand la marquise ouvre son éventail, il faut lui souffler « Partez ».';
 const prompt='Louise va demander à Céran de répéter son ordre. Quand elle portera la main à son oreille, il sera trop tard pour hésiter.';
 const lever='Les deux poignées ne tournent qu’une fois. Pour que le salon entende, ouvrez la rose blanche quand Louise touche son oreille.';
 switch(i){
 case 0:return sc('Versailles · Une heure avant minuit','Deux fois sa voix',[
 '« J’ai vu Louise prendre les diamants. »',
 'Vous connaissez cette voix. À deux doigts de votre visage, la bouche de la marquise mordille le bout de votre gant.',
 'Derrière le rideau, Madame de Merteuil vous rend votre main et décroche un rossignol d’or de son perchoir. « C’est lui qui parle. Et je crois bien qu’il va recommencer. »',
 'À Paris, vous soufflez leurs répliques aux acteurs. Ce soir, chez la duchesse, votre amie Louise joue le premier rôle. Il y a dix minutes, on a annoncé la disparition du collier de diamants de votre hôtesse.',
 ['La dernière fois qu’on a emprunté les mots de la marquise, à Paris, vous avez dû empêcher l’impression d’un billet truqué.',
 'Vous avez encore la monnaie de ces deux cafés. Vous auriez dû lui offrir le second.',
 'Le jeudi, elle vous soumet ses lettres. C’est la première fois qu’elle vous demande de corriger un oiseau.',
 'Votre regard tombe sur son poignet nu. À la dernière représentation, de loin, elle a fait mine d’y lire l’heure. Celle qui a duré jusqu’au matin.',
 'Elle a pris l’habitude d’arriver chez vous avec deux brioches. Vous n’avez jamais su pourquoi elle mord dans les deux.',
 'Soudain, sur votre paume gauche, le tout début d’une phrase. Vous reconnaîtriez entre mille l’écriture de son index.'][ending]
 ],
 q('A','« Avez-vous vu Louise prendre le collier ? »',go('« J’ai vu Louise jouer vingt minutes sans quitter la scène. J’ai eu le temps de perdre une fortune aux cartes pendant sa tirade. » Elle replace le rossignol sur son socle.',3,5)),
 q('B','« Remettez-le en place. Je voudrais voir qui respire pour lui. »',go('« Voilà ce que j’aime chez vous. On vous offre un miracle et vous demandez à voir les poumons. » Elle remonte l’oiseau sur son socle. Un soupir s’en échappe.',9,8,1,'LUNGS')),
 test('C','Refaire son accent devant elle, jusqu’au petit accroc sur « diamants ».','cha',7,go('Elle vous écoute avec délice. « Ma mère prononçait ainsi les mots qui coûtaient cher. » Elle raccroche le rossignol. Il tousse.',11,7,1,'ACCENT'),go('« Ma tante Adélaïde. Très réussi. » Elle remet l’oiseau à sa place. Vous ne demanderez pas l’âge de la tante.',1,2)));
 case 1:return sc('À la lisière du rideau','Le dernier soir de Louise',[
 'Louise vous rejoint. « Céran dit que le rossignol répète ce qu’il a entendu dans la journée. À minuit, il va le faire parler devant tous les invités. »',
 'Céran dirige votre théâtre. Ce soir expire le contrat qui lie Louise à sa troupe. Elle a refusé de le renouveler. À Lyon, elle vient de louer une salle pour monter ses propres pièces.',
 '« Il m’a donné jusqu’à minuit pour signer cinq ans de plus. Sinon, il fait chanter le rossignol. Il sait bien que personne ne voudra d’une voleuse à la tête d’un théâtre. »',
 prior.sold?'« À Paris vous avez livré mon nom pour sauver le vôtre. Ce soir vous allez me le rendre. » Elle ne baisse pas les yeux.':prior.glass?'La dernière fois, à Paris, vous aviez caché son nom sous un morceau de papier. Elle l’a gardé.':'Elle vous tend la plume qu’on a glissée dans son bouquet.'
 ],
 q('A','Proposer à la marquise de démentir en public.',go('« Ma parole contre la mienne ? Voilà une dispute dans laquelle je ne me suis encore jamais engagée. » Louise secoue la tête. Elle veut qu’on entende Céran.',3,4)),
 test('B','L’aider à retrouver le détail qui l’a surprise pendant la menace.','emp',7,go('« Il mâchait de la réglisse. Comme autrefois, quand il imitait la voix de toutes les dames de la cour. » Merteuil vous arrache un petit bout de votre programme pour y noter ce détail.',6,11,0,'SWEET','Céran imitait les dames de la cour. Il mâchait de la réglisse pour se faire la voix.'),go('Elle se souvient surtout d’avoir failli lui planter la plume dans l’œil. « Une imprudence. Je joue encore deux actes. »',1,3)),
 q('C','« Si vous pouviez choisir la dernière réplique de ce soir ? »',go('« Monsieur Céran, dites-le plus fort. » Louise file en scène. Merteuil vous prend le bras. « Voilà notre affaire. Donner à cet homme un public dont il ignore tout. »',7,11,0,'WISH')));
 case 2:return sc('Pendant le deuxième acte','Le souffle du rossignol',[
 'L’oiseau dort sur une console, au bord du petit salon où la duchesse fera servir le champagne à minuit. Il suffit de soulever un pan de la tapisserie pour le voir de la coulisse.',
 'La voix de la marquise reprend. « J’ai vu Louise prendre les… » Un raclement. « … les diamants. »',
 'Tout contre vous, la vraie murmure un mot dont la duchesse ne soupçonne probablement pas l’existence.'
 ],
 q('A','Tenir un fil de votre manche sous le socle.',go('À chaque syllabe, le fil danse. Vous le passez au bord du bec. Il reste immobile. Sous la console, un tuyau de cuivre s’enfonce dans la cloison.',6,10,0,'AIR',pipe)),
 q('B','Immobiliser le bec entre deux doigts.',go('Il conclut son accusation, le bec fermé. « J’admire sa discrétion », dit la marquise. L’aile vous pince le doigt.',4,4)),
 test('C','Retrouver à l’oreille la source du raclement.','int',8,go('Sous le socle, le même raclement revient. Cette fois l’oiseau ne bouge pas. Vous découvrez un tuyau dans la boiserie.',8,9,0,'AIR',pipe),go('Derrière vous, un monsieur prend du tabac. Vous découvrez à vos dépens l’écho redoutable des éternuements dans cette pièce.',2,2)));
 case 3:return sc('La loge du directeur','La doublure',[
 'Le temps de regagner la salle, vous voyez Céran rejoindre sa loge. À son coude, une boîte de réglisse ouverte. Il vous aperçoit, lève sa coupe et, pour vous deux seuls, salue la marquise de sa voix à elle.',
 '« J’ai fait rire les rois avec ce tour. Vous vous souvenez ? » Il s’incline si bas qu’une clef d’or pend au bout de son gilet.',
 'La marquise vous glisse à l’oreille « De cette place, on voit la porte de sa loge de travail, juste sous la scène. Il y garde le contrat de Louise. »'
 ],
 test('A','Faire applaudir son imitation pour le retenir ici.','cha',8,go('Une dame réclame l’évêque. Céran a tout juste le temps de retirer son gilet avant que quelqu’un ne demande le pape. Merteuil vous confie la clef.',9,8,1,'KEY'),go('La duchesse vous rappelle qu’on joue une scène de deuil. Les deux veuves en scène vous regardent fixement.',1,1)),
 q('B','« Madame, il manque une voix à sa collection. La mienne. » Lui offrir de poser.',go('Pour examiner vos lèvres, Céran se penche. Merteuil décroche sa clef. « Vous irez loin, dit-elle quand il se détourne. Un jour vous me laisserez faire son étude. »',10,7,1,'KEY')),
 q('C','Lui demander ce qu’il a fait des diamants.',go('« Vous me prêtez des goûts de duchesse. » Il boutonne son gilet et s’éloigne. Merteuil connaît un autre passage.',1,2)));
 case 4:return sc('Derrière les décors','Le mot de la fin',[
 f.KEY?'La clef donne accès au couloir des loges. Un rideau s’agite au fond. La marquise vous fait signe de passer derrière.':'Vous suivez la marquise sous un escalier. Elle écarte une tenture pour vous faire entrer dans le couloir des loges.',
 'Le régisseur approche. Merteuil vous attire dans un pli du velours. Il reste entre vous à peu près la place d’une pensée. La vôtre a déjà pris des libertés.',
 '« Un service. J’ai appris un rôle pour ce soir. Il me manque le dernier mot. Vous me le soufflerez quand je vous en donnerai le signal ? »'
 ],
 q('A','« Fermez votre éventail. Je vous soufflerai “Restez”. »',go('Elle le ferme. Vous vous penchez à son oreille pour dire le mot. Le régisseur est passé depuis longtemps quand vous sortez.',11,8,2,'STAY',close)),
 q('B','« Ouvrez votre éventail. Je vous soufflerai “Partez”. »',go('Elle déploie son éventail. « Partez », lui dites-vous. « Il faudra y mettre un peu plus de conviction. » Elle reste pour un second essai.',10,9,2,'GO',open)),
 q('C','« Je saurai improviser le moment venu. »',go('« Les meilleurs le disent. Les pires aussi. » Le régisseur tourne le coin. Elle vous lâche à regret.',4,3)));
 case 5:return sc('Le mur mitoyen','Les roses de porcelaine',[
 'Dans le mur de la loge de Céran, deux roses de porcelaine s’épanouissent sur des tiges de cuivre. Une blanche, une rouge. Chaque corolle est creuse.',
 'Un garçon de théâtre passe avec un seau. « Dans cette loge on peut commander du champagne au salon et sa voiture aux écuries. Tâchez de ne pas vous tromper. »',
 f.AIR?'Le tuyau du rossignol a la grosseur exacte de ces deux tiges.':'Vous devinez comment Céran peut prêter sa voix au rossignol depuis cette pièce.'
 ],
 q('A','« Du champagne ! » dans la rose rouge.',go('On vous répond par un sifflement, suivi de deux grossièretés. « Le service de la duchesse se relâche », observe Merteuil.',4,3)),
 test('B','Lire la cire et la poussière au fond des pétales.','int',7,go('Un brin de paille des écuries dans la fleur rouge. Dans la fleur blanche, le parfum d’une bougie du salon. Votre nez a quitté sa tâche et s’intéresse de près au parfum de la marquise.',7,9,0,'WHITE',white),go('De la poudre de riz. Les deux roses en ont plein les pétales. Vous éternuez dans votre coude.',1,2)),
 q('C','Demander sa voiture à la rose rouge. Préciser qu’il faudra six chevaux.',go('« Pour la première fois de votre vie, monsieur Céran, payez les quatre autres ! » Un cheval hennit. Il ne vous reste qu’une fleur pour le champagne.',7,9,0,'WHITE',white)));
 case 6:return sc('L’oreille contre le mur','La faute de la duchesse',[
 'Merteuil approche l’oreille de la rose blanche. Un rire y pétille. « La duchesse ! Elle vient d’inviter le nouvel ambassadeur à venir voir sa collection de dents. Elle voulait dire de dentelles. »',
 'Les yeux de la marquise brillent de malice. « L’ambassadeur lui demande si elle les porte encore. »',
 'Au fond du tuyau, la duchesse baisse la voix. « Entre nous, ma chère, à propos de Merteuil… »'
 ],
 test('A','Détourner son attention avec une imitation de l’ambassadeur.','cha',7,go('« Je ne lui savais pas d’accent espagnol. » Elle rit et votre main trouve la sienne. L’indiscrétion se perd.',8,9,3,'QUIET'),go('Votre accent ne survit pas à la seconde syllabe. Le sien est bien meilleur.',2,3)),
 q('B','Couvrir la fleur de votre paume. Lui laisser choisir de l’enlever.',go('Sa main se pose sur la vôtre et la maintient fermement en place. « Je sais ce qu’elle dit de moi. Vous, j’aimerais encore vous surprendre. »',8,12,3,'QUIET')),
 q('C','Se pencher à deux sur la rose blanche.',go('« Elle nous a vus ensemble à Paris. » Merteuil rabat son éventail sur la fleur. « Les détails sont assez bons. Je lui en veux de savoir les donner. »',4,1)));
 case 7:return sc('La fin du deuxième acte','Une ligne pour elle',[
 'Trois coups sourds sous le plancher. Louise vous rappelle à votre trou de souffleur. Vous arrivez juste à temps pour lui glisser le nom de l’amant qu’elle doit poignarder.',
 'Le rideau tombe. Sur votre livre, Merteuil pose son éventail. « Vous voyez ? À cinq minutes près, il aurait fallu faire mourir mon cousin. »',
 'Vous tracez au crayon le chemin du son. Si Louise attire Céran dans sa loge, les invités pourront l’entendre la menacer à travers le rossignol. Reste à trouver comment ouvrir la conduite du salon au bon instant.'
 ],
 q('A','« C’est à Louise de décider si elle entre en scène. »',go('Merteuil vous regarde. « Et si elle préfère prendre la voiture à six chevaux ? » Vous lui réservez une place près de la portière. « Deux », rectifie-t-elle.',8,11,3,'CHOICE')),
 q('B','Proposer à Merteuil de jouer le rôle de Louise.',go('« Il faudra me faire perdre une tête et gagner deux octaves. Vous avez vingt minutes. » Le temps manque.',6,3)),
 test('C','Prévoir un mot pour interrompre la scène si Louise prend peur.','emp',7,go('« Rideau. » Merteuil approuve. Vous n’avez jamais vu quelqu’un mettre autant de tendresse à souligner un mot.',7,11,3,'CURTAIN'),go('Vous suggérez d’appeler au secours. « Louise s’égosille déjà ainsi pendant un acte entier. »',2,2)));
 case 8:return sc('L’entracte','La réplique de Louise',[
 'Louise se laisse tomber sur votre unique chaise. « Vous pouvez cesser de vous préoccuper de mon courage. Occupez-vous plutôt de ma mémoire. Qu’est-ce que je dois lui dire ? »',
 'Merteuil se met à genoux devant elle et, d’une voix de basse, imite Céran. « Signez ici, mademoiselle. »',
 'Louise serre les dents. « Le gredin dit ça très bas. Même avec le tuyau, vous n’entendrez rien. »'
 ],
 q('A','« J’ai déjà signé chez votre rival. » Essayer de le mettre en colère.',go('Merteuil imite Céran quittant la pièce pour aller étrangler son rival. Louise applaudit des deux mains. « Le rôle est pris, madame. »',5,3)),
 test('B','Trouver le seul mot du contrat qui l’obligera à hausser le ton.','rus',8,go('« Un an ? » suggérez-vous. « Cinq ! » rugit Merteuil. « Alors je ferai semblant de mal entendre », décide Louise. Sa main se porte à son oreille.',9,10,4,'REPEAT',prompt),go('Le contrat compte dix-sept pages. Vous en êtes à la troisième quand Louise reprend sa plume.',2,2)),
 q('C','« Pardon ? » Porter la main à votre oreille et le faire répéter.',go('« Signez cinq ans ou je vous fais passer pour une voleuse ! » tonne Merteuil. Louise se lève. « La main à l’oreille sera votre signal. »',8,11,4,'REPEAT',prompt)));

 case 9:return sc('Le trou du souffleur','Un siège pour deux',[
 'Louise disparaît dans le couloir. Le dernier acte commence par un long ballet. Vous avez le temps de vous glisser sous la scène, si seulement la marquise voulait bien se lever de votre siège.',
 '« J’ai fait l’étude de vos lèvres. Je crois qu’il me reste à vérifier un point. »',
 'La soie de sa jupe frémit contre votre genou. « Comment souhaitez-vous procéder ? »'
 ],
 q('A','« En bons amis. Pour la suite, je vous recommande mon cousin. »',go('« Nous avons essayé. Votre amitié me sera infiniment plus précieuse. » Elle vous cède le siège et prend la meilleure moitié de votre écharpe.',2,12,0,'PALS')),
 q('B','« Tout doucement. Je tiens à ce que l’étude dure. » Lui offrir un baiser.',go('Elle effleure vos lèvres des siennes. « Je craignais que vous ne parliez encore. » Le second baiser vous ôte jusqu’à l’idée de lui répondre. Au-dessus de vos têtes, six danseurs retombent ensemble.',13,9,5,'KISS')),
 q('C','« Quand Louise sera libre de partir. Si vous en avez encore envie. »',go('« J’ai attendu des mois pour avoir cette loge. Je tiendrai un acte. » Elle reprend votre main pour vous aider à descendre.',7,11,0,'LATER')));
 case 10:return sc('Sous le plateau','La porte entrouverte',[
 'Vous arrivez devant la loge du directeur. Louise attend sur le seuil. Du fond du couloir, Céran l’appelle de la voix de la marquise. « Entrez, ma chère enfant. »',
 'Puis, de sa voix à lui, « Vous voyez combien il serait facile de vous faire du tort ? »',
 f.REPEAT?'La main de Louise hésite à mi-chemin de son oreille. Elle vous cherche du regard.':'Louise tourne les yeux vers vous. Elle attend que vous lui souffliez sa réplique.'
 ],
 q('A','Articuler sans bruit « Pardon ? » en creusant votre main à l’oreille.',go('Louise esquisse le geste, puis laisse retomber la main. Elle le gardera pour la menace. Elle entre dans la loge. Céran la suit.',7,11,4,'REPEAT READY',prompt)),
 test('B','Faire croire à Céran que le ballet va couvrir sa voix.','rus',8,go('Vous faites résonner les planches. Céran force la voix. Louise vous montre son oreille. « Je le ferai répéter », lisez-vous sur ses lèvres.',8,10,4,'REPEAT READY',prompt),go('Il se retourne. Vous plongez sous les jupons d’une bergère en carton. Le temps d’en sortir, la porte est fermée.',1,2)),
 q('C','La laisser improviser et vous cacher avec Merteuil.',go(f.REPEAT?'Louise vous fait un clin d’œil et effleure son oreille avant de fermer la porte. Elle se rappelle son rôle.':'Elle ferme la porte sur un sourire de tragédienne. Vous espérez que Céran parlera assez fort.',5,4)));
 case 11:return sc('Le cabinet du machiniste','La clef des voix',[
 'Un pas de plus, et vous voilà de l’autre côté du mur aux deux roses. Les tuyaux de cuivre passent à hauteur de vos épaules. Une grille les protège.',
 f.KEY?'Merteuil tourne la clef du gilet de Céran. La grille s’ouvre. « Les messieurs devraient toujours ôter leur gilet en ma présence. »':'Merteuil essaie une clef du trousseau du machiniste. « Il me doit deux mois de billets gratuits. Je lui ai fait crédit jusqu’à minuit. » La grille s’ouvre.',
 'Deux poignées en forme de rose commandent les conduites. Un ressort fermera les deux dès qu’on lâchera la première. Vous aurez droit à un essai.'
 ],
 q('A','Bloquer le ressort avec une épingle.',go('L’épingle saute et se perd dans le décolleté d’une statue de la Prudence. Merteuil tremble de rire.',6,3)),
 test('B','Distinguer le tintement des verres au travers du cuivre.','int',f.AIR?6:8,go('À droite, des sabots. À gauche, le cristal. Vous nouez votre mouchoir à la poignée blanche.',6,10,0,'WHITE VALVE',white),go('Une timbale retentit dans l’orchestre. Vos dents vibrent encore longtemps après.',1,2)),
 q('C','Suivre du doigt la conduite qui passe sous le parquet du salon.',go('La conduite aboutit à la rose blanche. À l’endroit où elle se coude, un souffle vous chatouille le doigt. Vous l’entendrez avant même que le rossignol ouvre le bec.',7,10,0,'WHITE VALVE',white)));
 case 12:return sc('Minuit moins une','Le miroir de poche',[
 'Il manque un détail à votre mise en scène. De ce placard, impossible de voir Louise. Or vous ne pourrez ouvrir qu’une fois.',
 'Merteuil vous tend sa glace. « Je m’en suis servie des années pour savoir qui me suivait dans la rue. » Elle vous sourit. « De temps en temps, je ralentissais. »',
 f.REPEAT?'Dans la loge, une chaise racle le parquet. Vous devez voir quand la main de Louise touchera son oreille.':'La voix de Louise filtre entre deux planches. « Répétez, je vous prie », essaie-t-elle à mi-voix. Voilà votre occasion.'
 ],
 test('A','Ajuster la glace dans la fente du bois pour surveiller les deux visages.','mys',8,go('Dans le miroir, Céran roule sa réglisse sous la langue. Louise vous aperçoit. Sa main se lève vers son oreille. Vous comprenez qu’elle va le faire répéter.',9,9,0,'MIRROR REPEAT',lever),go('Le reflet d’un œil vous remplit de terreur. Puis vous reconnaissez le vôtre.',1,2)),
 q('B','Laisser Merteuil tenir la glace. Elle vous serrera la main au signal de Louise.',go(f.REPEAT?'« Vous me confiez la seule scène que nous ne puissions répéter ? » Elle vous donne la main gauche. Dans le miroir, les doigts de Louise s’élèvent vers son oreille.':'Dans la glace, Louise presse sa main contre son oreille. « Elle va le faire répéter », devine Merteuil. « Je vous dirai quand. »',8,12,0,'MIRROR HAND REPEAT',lever)),
 q('C','Garder les mains libres et compter les coups de l’horloge.',go('On distribue le champagne. La première bouteille saute en même temps que sonne le premier coup. Ou était-ce le second ?',2,3)));
 case 13:{
 const cue=f.REPEAT&&(f.READY||f.MIRROR)&& (f.WHITE||f.AIR);
 const expose=(text,flag)=>({...go(text,7,10,0,'CLEAR '+flag,'Le salon entier a entendu Céran donner son ordre. Louise n’a rien signé.'),win:true});
 const late=go('La menace se perd dans un éclat de rire au salon. Le rossignol n’a laissé passer qu’une syllabe. Le ressort claque. Dans la loge, Céran prend son élan pour monter sur scène.',1,1,0,'MISSED');
 return sc('Au dernier coup','Une seule fois',[
 'Sur le plateau, le rideau tombe. Au salon, la duchesse lève sa coupe pour porter un toast au directeur du théâtre.',
 f.HAND?'Les doigts de Merteuil se resserrent. Dans la loge, Louise vient de porter la main à son oreille.':f.MIRROR?'La glace se couvre de buée. Juste avant, vous avez vu la main de Louise toucher son oreille.':'Du fond de la loge vous parvient un « Pardon ? » à peine audible.',
 cue?'Céran aspire une grande goulée d’air. Le cuivre frémit sous vos doigts.':'Dans le cuivre, aucun souffle. En ouvrant la rose maintenant, vous risquez de manquer sa réplique. Il reste à lui arracher un cri.'
 ],
 q('A','Ouvrir la rose rouge et la maintenir jusqu’au dernier coup.',go('Dans la cour, les cochers entendent chaque mot. Le meilleur témoin de Louise est un cheval gris. Le salon applaudit le directeur.',1,1,0,'STABLE')),
 q('B','Ouvrir la rose blanche jusqu’à la fin de sa phrase.',cue?expose('Au-dessus des coupes, le rossignol rugit. « Signez pour cinq ans, Louise, ou je vous accuse de vol avec la voix de Merteuil, et cette fois devant eux tous ! » Le dernier coup de minuit sonne dans un silence admirable.','HEARD'):late),
 test('C','Imiter le rire de la duchesse à travers le mur et ouvrir la rose blanche dès qu’il criera.','aud',f.MIRROR?7:9,expose('« Vous l’avez fait venir ? » hurle Céran. « C’est moi qui fais parler ce maudit rossignol ! Signez, ou j’accuse ! » Au salon, la duchesse pose sa coupe. « Tiens. J’aurais juré que c’était moi qui riais. »','LAUGH'),late));
 }
 case 14:return sc('La scène rendue à Louise',r.won?'Le rappel':'La sortie des artistes',[
 r.won?'Céran surgit de la loge pour saluer. La duchesse lui réclame son collier. « Ma chère amie, vous l’avez laissé sous… » Il ferme la bouche trop tard.':'Céran a compris qu’on le surveillait. Il porte le rossignol au salon, prétend que l’oiseau a surpris Louise en plein vol et vous défie de prouver le contraire.',
 r.won?'Louise a déjà soulevé le socle du rossignol. Le collier est là. Elle le rapporte à sa propriétaire, referme la boîte de réglisse de Céran et lui rend sa voix en l’imitant à merveille. « La porte, monsieur. »':'Louise refuse de signer. Elle partira seule pour Lyon. Si l’affaire traîne, elle perdra sa salle. « Vous savez où me trouver, à présent. »',
 r.won?'Le public se lève. Dans le vacarme, Louise vous demande à voix basse « Que leur dis-je ? »':'Sur le seuil, Louise se retourne. « Quelle réplique auriez-vous voulu leur entendre applaudir ? »'
 ],
 q('A','« Ma première pièce se jouera à Lyon. Les réservations sont ouvertes. »',go('Louise en réserve deux à votre nom. « Au premier rang ? » demande la marquise. « Dans le trou du souffleur. Vous faites merveille ensemble. »',8,9,0,'LYON')),
 q('B','« Je vais enfin pouvoir me taire. »',go('« Oh, comme vous me connaissez mal ! » s’écrie Louise. Elle vous embrasse sur les deux joues.',5,4)),
 q('C','« Madame de Merteuil, vous avez un grand avenir dans le rôle du directeur. »',go('« J’ai déjà la moustache », assure Merteuil. Louise efface du pouce une trace de suie sur la lèvre de la marquise.',8,6,0,'SOOT')));
 case 15:return sc('La coiffeuse de Louise','Un soir de première',[
 'Louise a laissé des violettes sur la table. Merteuil en fait un petit bouquet. De sa paume nue, elle en écrase une. « À ma première entrée dans le monde, j’ai joué une bergère. »',
 '« Un seul mot à dire. Je l’avais oublié. Mon mari était au premier rang. Il l’a soufflé à tout le monde sauf à moi. »',
 'Dans la glace, ses yeux retrouvent les vôtres. « Une salle entière qui rit de vous, c’est très long. »',
 f.PALS?'« Au nom de notre amitié, dites-moi ce que vous auriez fait. »':'Elle garde la main fermée. Une tache mauve grandit entre ses doigts.'
 ],
 q('A','« Je vous aurais soufflé toute la pièce, à vous seule. »',go('« C’était une très mauvaise pièce. » Elle porte la violette froissée à son nez. « Mais je serais venue vous en remercier. »',8,9,6,'PLAY')),
 test('B','Chercher dans son regard le mot de la bergère.','emp',8,go('« Encore. » Vous l’avez dit ensemble. Elle sourit à son reflet. « Elle demandait un second baiser. Je n’avais pas encore eu le premier. »',10,12,6,'AGAIN'),go('Vous proposez « Pardon ». « On m’a très vite appris à ne plus le dire. » Elle reprend ses gants.',2,3)),
 q('C','« Combien de temps avez-vous mis à faire rire la salle de lui ? »',go('« Un dîner. » Elle ouvre la main. « Vous voyez, je m’en vante encore. Et quand je rêve de cette soirée, c’est toujours moi qui suis sur scène. » Vous retirez un à un les pétales de sa paume.',10,12,6,'DREAM')));
 case 16:{
 const answer=(right,text)=>go(right?text:'Elle rouvre l’éventail, puis le referme. « Vous avez changé mon texte. » Son sourire est presque triste. « Une habitude de directeur. »',right?10:2,right?11:1,right&&!f.PALS&&(f.KISS||r.won&&f.LATER)?5:0,right?'WORD':'REWRITE');
 return sc('Sur le bord de la scène','Votre tour',[
 'Vous avez passé une bonne partie de la nuit à vous raconter vos pires débuts. Il ne reste dans la salle que deux fleurs au parterre et le chapeau d’un vieux monsieur. La marquise s’assied au bord de la scène, à côté de vous. Son pied effleure le vôtre.',
 f.STAY?'Lentement, elle referme son éventail.':f.GO?'D’un coup de poignet, elle ouvre son éventail.':'Elle tient son éventail entre ses deux mains. « Vous deviez improviser. »',
 f.PALS?'« Voici ma grande scène. Tâchez de me donner le beau rôle. »':f.LATER&&r.won?'« Louise est libre de partir. Si votre question tient toujours, la réponse est oui. »':'La place de la bergère est vide. Merteuil attend votre voix.'
 ],
 q('A','Lui souffler « Partez ».',answer(f.GO,'Elle se lève, fait le tour de la scène et revient s’asseoir près de vous. « J’ai suivi votre direction à la lettre. Pour le retour, j’ai pris une liberté. »')),
 q('B','Lui souffler « Restez ».',answer(f.STAY,f.PALS?'« Il faudra aller chercher mon chapeau. » Vous lui présentez celui du vieux monsieur. Il lui va odieusement bien.':'Elle appuie la tempe contre votre épaule. « Répétez. » Vous recommencez. Au troisième essai, elle dit le mot en même temps que vous.')),
 q('C','« Qu’aimeriez-vous dire à votre public, madame ? »',go('« Qu’il me plaît davantage depuis qu’il tient sur un seul siège. » Elle a retrouvé son aplomb.',6,7,0,'PUBLIC')));
 }
 case 17:{
 const finish=(end,endTitle,text,dawn,privateText,choice='')=>({end,endTitle,text,privateText,caseWon:!!r.won,flags:choice?[choice]:[],
 epilogue:[dawn,
 r.won?'À la grille, Louise vous rattrape avec le socle du rossignol. « Soulevez le fond. Il y en a deux. »':f.STABLE?'Au petit matin, deux cochers se présentent pour témoigner. Il faudra des semaines pour convaincre la duchesse. Une répétition suffirait peut-être pour que la prochaine fois la bonne salle entende.':'Louise vous écrit de Lyon. Elle monte sa pièce dans une remise et vous garde deux places sur un tonneau. À Versailles, la duchesse attend toujours qu’on lui rapporte ses diamants.',
 r.won?'Dans un écrin de velours bleu, une petite mariée de porcelaine. La bouche de Merteuil. Son grain de beauté. Sous sa jupe, une clef d’or et la marque d’un horloger de Prague.':'',
 r.won?'Vous tournez la clef. La poupée vous adresse un petit salut et prononce vos nom et prénoms. Puis, d’une voix très douce, elle dit « Oui, je le veux. »':'',
 r.won?'Cette fois, c’est votre voix.':''
 ].filter(Boolean).join('\n\n')});
 const part=finish(1,'Le prix du billet','« La soirée vous a plu ? » Vous lui donnez deux sous pour le vestiaire. Elle en garde un en souvenir.','Au matin, vous retenez une place pour votre prochain spectacle. Une seule. Le fauteuil voisin a déjà été pris pour toute la saison.',undefined,'TICKET');
 const friend=finish(2,'La mauvaise compagnie','« Un jeudi sur deux, nous irons siffler les mauvaises pièces. » Vous négociez une exception pour celles où joue Louise.','Le premier jeudi, vous manquez l’entrée du traître. La marquise a fait venir des brioches dans votre loge. Une heure plus tard vous cherchez toujours de qui vous pourriez médire sans vous interrompre pour rire.',undefined,'THURSDAY');
 const night=finish(3,'Le quatrième mur','« Tant que nous restons sur cette scène, personne n’a le droit d’intervenir. » Elle se tourne vers la salle vide. « Le monsieur du dernier rang est prié de fermer les yeux. »','Vous la quittez sur la terrasse, une épingle dans votre manche. Pendant des mois, chaque fois que vous faites tomber le rideau, vous songez au plaisir qu’on peut prendre à rester du mauvais côté.','Vous tirez le rideau jusqu’au bout. « J’ai une épingle qui me fait mal. » Vous la cherchez dans ses cheveux. « Plus bas. » Vos doigts trouvent le fermoir du camée. Un clic et le ruban noir reste dans votre main. « Là ? » Elle vous répond par un baiser. Sa nuque est chaude, son pouls rapide sous vos lèvres. « Demain, je cacherai une épingle de plus », souffle-t-elle.','RIBBON');
 const bond=finish(4,'La seule place libre','Elle étend sur vos épaules un pan de son manteau. « Je pourrais vous inviter pour la saison. Est-ce que cela vous suffirait ? » Vous secouez la tête. « Tant mieux. »','Le lendemain, le concierge de votre théâtre vous rend votre clef. « Madame en a fait faire une autre. » Dans votre loge, elle a installé une seconde chaise. Vous ne l’utiliserez jamais.','Elle vous prend le menton. « C’est une question que je n’aime guère poser. Puis-je vous embrasser la première ? » Vous lui offrez votre bouche. Le baiser est d’abord maladroit. Vous sentez son rire et cela vous donne envie de recommencer. Avant le troisième, elle vous dit quelque chose de si tendre que vous lui demandez de l’écrire. « Vous le savez déjà par cœur. »','SEAT');
 const best=finish(5,'À guichets fermés','Vous descendez dans la salle et prenez place au premier rang. « Quand vous voudrez, madame. » Sur la scène, elle cherche votre regard. « Encore. » Elle a retrouvé le mot de la bergère.','Le jour se lève sur les bassins de Versailles. Au déjeuner, Merteuil raconte à toute la table qu’elle a joué devant une salle comble. « Une seule personne, madame », protestez-vous. Elle pose sa tasse. « C’est ce que je dis. »','Vous applaudissez. La marquise descend les marches en soulevant sa jupe. À la dernière, elle hésite. Vous lui tendez les mains et elle vient s’asseoir sur vos genoux. « Encore. » Cette fois vous comprenez ce que demandait la bergère. Après le premier baiser, elle garde les yeux fermés. Après le deuxième, vous lui demandez ce qui lui ferait plaisir. Elle prend votre main gauche et y écrit tout bas, du bout du doigt, une phrase que vous sentez rougir jusque sous votre peau.','SHEPHERD');
 const heat=!f.PALS&&has(5)&&r.a>=59&&r.c>=47;
 const love=heat&&has(3)&&has(6)&&r.a>=78&&r.c>=76;
 const rare=love&&r.won&&[1,2,4].every(has)&&f.WORD&&f.QUIET&&f.HAND&&(f.DREAM||f.AGAIN)&&f.WHITE&&r.a>=92&&r.c>=90&&!r.aid34?.used;
 const other=r.c>=38?friend:part;
 const body=[
 'À travers les fenêtres de la galerie, on devine les premiers reflets du jour sur les bassins. Sur la dernière marche de la scène, la marquise a laissé son éventail.',
 f.PALS?'« Alors, complice, qu’allons-nous faire de nos jeudis ? »':'« C’était votre métier de me souffler mon dernier mot. À votre tour. Que voulez-vous que je fasse ? »'
 ];
 if(f.PALS)return sc('La galerie · À l’aube','Les deux complices',body,q('A','« Louons une loge ensemble, en amis. »',friend),q('B','« Rendons à chacun sa liberté. »',part));
 return sc('La galerie · À l’aube','Votre dernier mot',body,
 q('A','« Rejouez la scène de la bergère. Cette fois, regardez-moi. »',rare?best:love?bond:other),
 q('B','« Gardez-moi une place près de vous pour toutes les premières. »',love?bond:other),
 q('C','« Donnez-moi mon manteau. Il est temps de rentrer. »',part),
 q('D','« Restez avec moi derrière le rideau. Jusqu’au lever du soleil. »',heat?night:other),
 q('E','« J’aimerais rester votre complice. En toute amitié. »',friend));
 }
 default:throw Error('Tableau inconnu à Versailles.');
 }
}
function reaction58(r,art){
 if(r.id!=='8')return art;
 const k=r.feedback?.src;
 if(k==='805')return '8salon';
 if(k==='815')return '8watch';
 return art
}
