// Les Cartes de Lady Grey · Madère. Water rights and affection are independent.
const episode55={series:'orimara',episode:2,count:6,price:120,
 name:'Lady Noor Grey',short:'Noor',gender:'women',place:'Madère',setting:'Les hauteurs de Funchal',
 portrait:'Q00',shelf:'sagas',gift:'pocketcompass',grade:'Accessible',difficulty:'2/5',title:'La Rue des absents',
 hint:'Douze lettres vous attendent à Funchal. Leurs auteurs habitent tous la même rue. D’après le plan que Noor vient de signer, cette rue n’existe pas.',
 quote:'Je vais vous demander de me rendre un service épouvantable. Il faut que vous me donniez tort. En public, si possible.',
 note:'Votre amie a signé un plan qui prive douze familles de leur source. Retrouvez la rue du Jasmin avant midi. Votre relation avec Noor reste votre choix.'};
function madere55(r,p){
 const i=Number(r.scene.slice(1)),f=r.flags,has=k=>r.locks.includes(k);
 const prior=r.prior55||prior55(p),ending=prior.ending;
 const id=n=>'Q'+String(n).padStart(2,'0');
 const sc=(timeLabel,title,lines,...choices)=>({timeLabel,title,body:lines.filter(Boolean).join('\n\n'),art:i===14&&!r.won?'Qsec':id(i),choices});
 const go=(text,a=0,c=0,k=0,key='',clue='')=>({next:id(i+1),text,a,c,locks:k?[k]:[],flags:key?key.split(' '):[],clues:clue?[clue]:[]});
 const q=(id,label,ok)=>({id,label,ok});
 const test=(id,label,stat,dc,ok,fail)=>({id,label,stat,dc,ok,fail,confidence:stat==='emp',imageTest:stat==='int',higher:stat==='aud'});
 const water='À midi, Vale détournera la source vers son jardin si la rue du Jasmin est déclarée déserte.';
 const rule='Le juge acceptera une distribution de courrier à domicile, devant lui, au-delà de la vanne.';
 const thread='Chaque fleur brodée représente une maison. La feuille trouée marque le lavoir.';
 const ditch='Du lavoir, remonter la rigole. La branche de gauche passe sous les marches.';
 const route='Sous les marches, la rigole traverse un tunnel. Au bout, le numéro 12, la porte bleue de Rosa.';
 const proof='Le douzième foyer est au-delà de la vanne. Que le facteur remette la lettre à Rosa devant le juge.';
 switch(i){
 case 0:return sc('Madère · Sept heures du matin','Douze lettres et un mensonge',[
 'À la descente du paquebot, Lady Noor Grey vous reçoit avec un bouquet de lettres ficelées de bleu, réexpédiées de Londres.',
 '« J’ai fait le compte. Onze personnes vous supplient de venir à leur secours. La douzième menace de me noyer dans son lavoir. »',
 'Il y a un mois, la cartographe vous a écrit de Funchal. « À Londres, vous avez sauvé la carte d’Orimara. Ici, j’ai besoin de vos yeux. » Vous avez pris le premier paquebot. Le courrier de Londres a fait la traversée plus vite que vous.',
 'Les douze lettres viennent de la rue du Jasmin. Noor en a cherché l’entrée pendant trois jours. Hier, elle a signé un plan sur lequel on ne voit aucune de ces maisons. À midi, si personne ne corrige le plan, les douze familles perdront leur source.',
 ['Elle a conservé le premier tirage de la carte d’Orimara. Les noms de Noor et d’Ada Venn se touchent presque.',
 'Depuis le quai de Londres, vous ne vous êtes jamais revus. « Vous faites toujours trois fois le tour d’une salle avant de venir me parler ? »',
 'Vous reconnaissez à son chapeau la plume de la douairière. « C’est une copie. Vous avez l’original. »',
 'Son regard descend vers votre poignet. « Quatre syllabes. Vous rappelez-vous encore la dernière ? »',
 'La dernière fois que Noor a frappé à votre porte, la lampe était allumée. Vous l’avez laissée allumée en partant, par habitude.',
 'Noor vous glisse une cerise dans la main. « Pour celle que je vous ai volée à Londres. J’espère que nous voilà quittes. »'][ending]
 ],
 q('A','« Commençons par vous éloigner de ce lavoir. »',go('« La dame habite au numéro douze. Si je trouve son lavoir, je lui laisserai bien cinq minutes pour essayer. »',6,3)),
 q('B','« Et vous, que me demandez-vous ? »',go('Elle s’approche. « De me donner tort. En public, si possible. » Puis, tout bas. « Et de rester un peu après. »',8,8,1,'STAY')),
 test('C','Faire sourire Noor en improvisant la réponse à la douzième lettre.','cha',5,go('« Madame, pourriez-vous différer la noyade ? J’ai retenu Lady Grey pour le souper. » Noor vous prend le bras. « Moi qui n’avais encore rien de prévu. »',10,6,1,'STAY'),go('Vous butez sur le prénom. « Rosa. Ne l’appelez pas Rosita, elle nous noierait tous les deux. »',2,3)));
 case 1:return sc('À la terrasse du port','Le prix de l’eau',[
 'Noor a commandé deux cafés. Il y en a trois sur le plateau. Elle en écarte un. « C’est le mien d’il y a une heure. J’ai eu le temps d’imaginer toutes les façons dont vous pourriez descendre d’un bateau. »',
 'Le propriétaire du jardin d’orangers, Tomás Vale, veut détourner la source. Une vieille convention lui en donne le droit si plus personne n’habite au-delà de la vanne. Or les douze lettres sont arrivées à Londres dans la même enveloppe.',
 '« Pour le juge, explique Noor, une seule personne a pu tout écrire. Il sera à la vanne à onze heures et demie. À midi, il donnera la clef à Vale. »',
 'Vous étalez les lettres. Onze racontent le bruit que fait la vanne. La douzième porte un dessin de vos deux silhouettes, vous sur le quai, Noor la tête dans un baquet.'
 ],
 q('A','Dessiner une bouée autour de Noor et lui rendre la feuille.',go('Elle ajoute un petit requin près de vos pieds. « Je tiens à ce que nous partagions les périls. »',9,2,0,'SHARK',water)),
 test('B','Distinguer les mains qui ont écrit les douze lettres.','int',6,go('Un même poignet a tracé les douze adresses. À l’intérieur, une main tremble, une autre écrit de la gauche. Vous montrez les différences à Noor.',4,9,0,'HANDS',water),go('Le café coule sur la dernière signature. On peut encore lire « Rosa ».',1,3,0,'',water)),
 q('C','« Qui a mis les douze lettres dans la même enveloppe ? »',go('« La personne qui les a portées à la poste. » Noor retourne le dessin. Une adresse d’atelier, juste derrière le café. « Rosa, brodeuse. Vous me tenez la tête hors de l’eau ? »',6,10,0,'ROSA',water)));
 case 2:return sc('Sur le chemin de l’atelier','Ce que le juge croira',[
 'Un homme en habit noir descend l’escalier en lisant son journal. Noor l’arrête. « Monsieur le juge, nous vous cherchions. »',
 'Il consent à marcher avec vous jusqu’à l’atelier. Sur le plan signé de Noor, la rue du Jasmin finit au lavoir. Au-dessus, rien que le jardin de Vale.',
 '« Je ne peux pas inscrire douze maisons au registre sur la foi de lettres envoyées de la ville basse. Que le facteur trouve cette rue sans être guidé par ses habitants. Qu’il remette un seul pli à domicile, sous mes yeux, et je vous rends la source. »',
 'Noor en oublie de marcher. Le juge, lui, descend toujours.'
 ],
 q('A','Le rattraper. « À onze heures et demie, vous suivrez le facteur ? »',go('« Si vous me trouvez un facteur plus rapide que vous. » Il inscrit le rendez-vous dans la marge du journal. Noor vous attend sur la marche où vous l’avez laissée.',5,9,0,'JUDGE',rule)),
 q('B','Demander à Noor pourquoi elle s’est arrêtée.',go('« Vous avez couru vers un juge pour le convaincre que je me trompais. Ça me fait un bien fou. » Elle vous caresse la manche.',9,4,0,'',rule)),
 test('C','Échanger avec le juge son journal contre les douze lettres, le temps de la descente.','rus',6,go('À la vue du dessin, le juge époussette fébrilement son habit pour en chasser les miettes de son déjeuner. « Je viendrai. »',7,8,0,'JUDGE',rule),go('Il replie son journal avec soin. « Gardez vos lettres. Apportez-m’en plutôt une treizième. »',2,3,0,'',rule)));
 case 3:return sc('Chez Rosa','Un point de trop',[
 'Rosa a les manches retroussées. Sur ses genoux, un mouchoir de lin blanc. « J’ai brodé le trousseau de ma mère quand elle s’est remariée. Le mien attendra que j’aie trouvé son pareil à elle. »',
 'La brodeuse reconnaît son dessin qui dépasse de votre poche. « Ah. C’est aujourd’hui. » Elle pose son aiguille. « Alors pourquoi vous ai-je payé la traversée si vous me ramenez la même carte ? »',
 'Noor rougit. « Rosa a vendu deux nappes pour vous faire venir. Je n’ai pas eu le courage de vous l’écrire. »',
 'Sur le mouchoir, douze petites fleurs de jasmin entourent une feuille trouée. Du doigt, Rosa suit la tige qui les relie. « Ici, c’est chez moi. Je vais y remonter. Mon linge sèche sur le fil. »'
 ],
 q('A','Demander à Rosa de vous y conduire avant l’arrivée du juge.',go('« Vous voulez que Vale nous accuse de tricher ? Filez au lavoir. Le facteur y est. Moi, je vous attends à la maison. » Elle vous laisse le mouchoir. « Vous saurez le lire. »',3,6,0,'LINEN')),
 q('B','« Et la feuille trouée, elle aussi a une adresse ? »',go('« Notre lavoir. Noor l’a très bien dessiné. Pour le reste, essayez de mettre nos deux ouvrages l’un sur l’autre. » Elle vous confie le mouchoir. Noor souffle. « Je lui aurais payé les deux nappes pour ce sourire. »',7,9,3,'LINEN LEAF',thread)),
 test('C','Faire deviner à Rosa, sans l’embarrasser, que vous lui rembourserez la traversée.','emp',5,go('Vous lui commandez deux nappes. Elle prend la mesure de votre table en levant les yeux au ciel, puis vous montre le lavoir brodé. « Là. Regardez par le trou. »',6,10,3,'LINEN LEAF',thread),go('Rosa vous offre le mouchoir avec une révérence excessive. « Considérez que vous me le devez, celui-là. »',1,3,0,'LINEN')));
 case 4:return sc('Sous les bougainvilliers','La distance entre deux mains',[
 'Un mulet chargé de paniers vous oblige à vous serrer sous une arche. Les fleurs frôlent les cheveux de Noor. Un pétale rose s’est posé sur sa lèvre.',
 '« Dans ma lettre, j’aurais pu vous dire que j’avais peur d’avoir mal fait mon travail. À la place, je vous ai dessiné une petite ancre. »',
 'Elle fouille dans son sac. La lettre, pliée en quatre, est encore là. « J’ai recommencé celle que vous avez reçue. Quatorze fois. »',
 ending===5?'Il y a chez vous un tiroir pour les quatorze premières versions de tout ce qu’elle écrit. Elle vous a défendu de l’ouvrir.':'Le mulet est passé depuis longtemps.'
 ],
 q('A','« Je veux bien lire la première. » Tendre la main et attendre.',go('Elle y pose la sienne. « Ma première version tenait en trois mots. Vous me manquez. » Le pétale vient se poser entre vos paumes.',12,8,2,'MISS')),
 q('B','Chasser le pétale en soufflant doucement.',go('Elle ferme les yeux. Le pétale s’envole. « Celui-là, dit-elle sans les rouvrir, il était bien. »',10,3,2,'PETAL')),
 test('C','Lui faire retrouver le pas de votre valse dans cet espace minuscule.','cha',6,go('« Les fleurs, le nord. La mer, le sud. » Vous faites trois pas. Elle vous ramène contre elle pour le quatrième.',14,6,2,'WALTZ'),go('Votre talon écrase un citron oublié par le mulet. Noor parvient tout juste à sauver sa robe.',3,2)));
 case 5:return sc('Le lavoir','Les lettres mortes',[
 'Au bord du bassin, un facteur en gilet brun dénoue une ficelle. Il en sort des lettres tachées de pluie. Toutes sont adressées à la rue du Jasmin. Toutes reviennent à l’envoyeur.',
 '« Simão. Je remplace mon père depuis huit jours. Il m’a laissé sa sacoche et la goutte. Pour la tournée, il comptait vivre plus longtemps. »',
 'Derrière le lavoir, un escalier monte vers les orangers. Deux rigoles se glissent entre les premières marches. L’une se jette dans le bassin. Sur le mur, une flèche neuve indique le jardin de Vale.',
 '« J’ai suivi la flèche tous les matins. Chaque fois, je reviens ici. »'
 ],
 test('A','Remonter le courant à l’oreille, derrière le bruit des battoirs.','int',6,go('Vous entendez l’eau sous la pierre creuse, sur la gauche. Noor retire ses gants. « J’ai toujours rêvé de vous suivre sous terre. »',7,8,0,'FLOW',ditch),go('À la troisième erreur, une lavandière vous prête son battoir. « Au moins, faites quelque chose d’utile. »',2,1)),
 q('B','Envoyer Simão chercher une échelle dans le jardin.',go('Simão repart avec ses lettres. Noor lui crie de revenir à la vanne pour onze heures et demie. « Vous et moi, nous allons prendre le chemin le plus mouillé. »',3,4,0,'LADDER')),
 q('C','Déposer un pétale à chaque embranchement et regarder lequel rejoint le bassin.',go('Le pétale de gauche ressort entre vos doigts. Vous remontez la rigole jusqu’à une marche creuse. Noor s’accroupit près de vous. « C’est tout de même beau, les sciences. »',7,9,0,'FLOW',ditch)));
 case 6:return sc('Le long du canal','Deux pieds de large',[
 'Au-dessus du lavoir, le sentier se glisse entre le canal et le vide. De là, les toits de Funchal ont la taille des timbres que Noor colle sur ses lettres.',
 f.FLOW?'Vous suivez la rigole de gauche. Elle court sous l’escalier et ressort à chaque palier, jusqu’à la vanne.':'Vous rejoignez la vanne par le bord du canal. Une rigole s’en échappe sous les marches.',
 'Une planche manque à la passerelle. Noor enjambe le trou avec aisance. De l’autre côté, elle vous tend la main. Ses doigts tremblent.',
 '« Si je tombe, je préférerais que vous en sachiez la raison. J’ai un vertige abominable. »'
 ],
 q('A','« Le buffet à l’ouest. Vos yeux au nord. Regardez-moi. »',go('Elle vous fixe jusqu’à ce que vos pieds soient à côté des siens. « Pour le buffet, nous avons encore du chemin à faire. » Elle garde votre main.',9,10,has(3)?0:3,'NORTH')),
 q('B','Proposer de faire une pause, assis sur la pierre.',go('Vous comptez ensemble les bateaux blancs. Au douzième, Noor se lève et vous aide à passer. Elle en avait compté onze. Vous lui avez laissé le dernier.',4,9,0,'BOATS')),
 test('C','Passer la coupure d’un seul élan et lui offrir un appui ferme.','aud',6,go('Vos bottes trouvent la pierre sèche. Noor y pose un pied, puis l’autre. Elle pousse un long soupir dans votre cou.',11,6,has(2)?0:2,'LEAP'),go('Votre botte se remplit d’eau. Le temps de la vider, Noor a retrouvé ses couleurs. « Je vous remercie de cette diversion. »',2,3)));
 case 7:return sc('À la vanne','Le mauvais côté de la cascade',[
 'Noor fait le tour de la vanne pour lire la date gravée dans le bois. Un mince filet d’eau lui tombe dans le cou. Elle pousse un cri et se réfugie contre vous. Votre manche est trempée.',
 'Elle éclate de rire. « Je vous préviens. Quand j’aurai fini de rire, je risque fort de vous embrasser. »',
 'Elle s’écarte juste assez pour voir votre visage.'
 ],
 q('A','« Gardons notre amitié. J’y tiens. »',go('« Entendu. Alors, en toute amitié, passez-moi votre manche sèche. » Vous la lui abandonnez de bon cœur.',0,11,0,'PALS')),
 q('B','« J’ai tout mon temps. »',go('Elle rit encore contre votre bouche. Il y a de l’eau jusque sur ses cils. Vous garderez de ce premier baiser à Madère le souvenir très précis de sa main qui cherchait la vôtre.',12,8,5,'KISS')),
 q('C','« Redemandez-le-moi quand nous serons au sec. »',go('« Je vais donc prier pour un grand soleil. » Elle vous offre son bras. Au-dessus de vous, une fenêtre s’ouvre.',5,8,0,'LATER')));
 case 8:return sc('La maison du gardien','La fenêtre de lin',[
 'Le gardien de la vanne vous prête sa table, sa fenêtre et deux serviettes. Vous avez de là une vue parfaite sur les jardins. Aucune maison en vue.',
 f.LEAF?'Vous reconnaissez le lavoir sous votre doigt à travers le petit trou dans la feuille.':'À travers le lin mouillé, on distingue très bien le plan de Noor. La feuille trouée a la forme du bassin.',
 '« On m’a fourni le tracé de la conduite, dit Noor. J’ai vérifié chaque coude du canal. Mais je n’ai jamais vu où allait la petite branche. »',
 'Elle tient le plan face au soleil. À vous de placer le mouchoir de Rosa.'
 ],
 q('A','Faire coïncider la plus grosse fleur avec la vanne.',go('Le jasmin se met à pousser en pleine mer. « Rosa aurait pu nous prêter un bateau. » Noor décroche le mouchoir.',3,2)),
 test('B','Reconstituer le trajet d’après les points de couture au revers du lin.','int',6,go('Le fil passe sous les marches et change de couleur à la sortie du tunnel. Une fleur bleue, la douzième. Vous venez de trouver la porte de Rosa.',7,10,4,'MAP',route),go('La tige disparaît dans un nœud. Vous repérez tout de même un point bleu au bord du tissu.',2,3,0,'BLUE')),
 q('C','Poser la feuille sur le lavoir et la tige sur la rigole.',go('La tige file sous les marches. De l’autre côté, douze fleurs courent le long d’une corniche. La dernière est bleue. « Le douze, dit Noor. Nous regardions la montagne du mauvais côté. »',7,10,4,'MAP',route)));
 case 9:return sc('Onze heures · Au jardin','Un jardin bien mal acquis',[
 'À la sortie, un monsieur vous offre une orange et sa carte. « Tomás Vale. J’espère que Lady Grey vous a prévenu. Je suis l’horrible homme qui aime mieux les oranges que les gens. »',
 'Il déplie un exemplaire du plan. Noor vous montre en silence la fine ligne qui court du lavoir jusqu’au bord de la feuille. Elle s’arrête en pleine montagne.',
 '« J’ai relevé la conduite jusqu’à la cascade, dit Noor. Il y avait une seconde feuille. Où est-elle ? »',
 '« Je vous ai acheté un plan, madame. J’en ai gardé ce qui m’intéressait. » Vale arrache un morceau de peau à son orange avec les dents.'
 ],
 test('A','Lui faire admettre devant le gardien qu’il a rogné le dessin.','rus',6,go('« La marge était trop grande pour mon cadre. » Le gardien, à la fenêtre, fait répéter le mot « marge ». Il écrit lentement.',6,9,0,'WITNESS','Le gardien témoignera que Vale a fait couper le plan.'),
 go('Vale offre aussi une orange au gardien. Celui-ci baisse les yeux et referme ses volets.',2,1)),
 q('B','Replier le plan de Vale jusqu’à faire disparaître son jardin.',go('« Tiens, dit Noor. Où allons-nous bien pouvoir mettre toute cette eau ? » Le gardien éclate de rire à la fenêtre. Il vous lance un double du dessin entier.',8,9,0,'FULL','Au dos du plan complet, on lit « Accès par les marches de la vanne ».')),
 q('C','« Combien pour le jardin ? »',go('Il vous donne un chiffre. À voir la tête de Noor, vous décidez de vous offrir une seconde orange.',4,4)));
 case 10:return sc('Dans la cour de la poste','Une lettre à livrer',[
 'La cour donne sur les orangers. Simão est là, en grande conversation avec le juge, arrivé en avance. De son sac, le facteur tire ses lettres en souffrance.',
 '« Quinze lettres pour Rosa, rien que cette semaine. » Il en choisit une. « Monsieur le juge, si vous voulez bien me suivre… »',
 '« Une minute. Et si ces lettres dataient d’il y a dix ans ? » demande Vale en entrant. « Quand les maisons étaient encore habitées. »',
 'Le juge lève une main. « Je vais numéroter moi-même une feuille blanche. Vous écrirez ici, à qui vous voudrez. Nous irons ensemble jusqu’à la porte. »',
 f.MAP?'Vous revoyez la dernière fleur bleue dans la lumière de la fenêtre.':'Sur le dessin de Rosa, sous le baquet, vous retrouvez sa signature. « Rosa Freitas, 12, rue du Jasmin. »'
 ],
 q('A','Adresser la feuille à Rosa Freitas, 12, rue du Jasmin.',go('Le juge y appose son paraphe. Simão vous prête son crayon. « Elle dit toujours qu’elle aimerait recevoir autre chose que des commandes de nappes. »',6,9,0,'HOME',proof)),
 q('B','Écrire au gardien de la vanne, puisqu’il vous a ouvert sa porte.',go('« C’est mon beau-frère, dit le juge. Il habite en deçà de la vanne. Vous maintenez ce choix ? » Simão garde le crayon en main.',1,2,0,'WRONG',proof)),
 test('C','Retrouver l’adresse de la maison la plus éloignée en classant les plis de Simão.','int',5,go('Tous les chemins mènent au douze. Vous recopiez le nom de Rosa et tendez le papier au juge pour son paraphe.',6,8,0,'HOME',proof),go('Le numéro a coulé. Vous inscrivez « Chez la brodeuse ». Le juge veut une porte, pas un métier.',2,2,0,'WRONG',proof)));
 case 11:return sc('Dans l’orangerie','Ce que la lettre dira',[
 '« Le temps que je trouve mon chapeau », dit le juge. Vous lui avez vu un chapeau sur la tête, mais vous avez la délicatesse de ne pas le lui faire remarquer.',
 'Noor cueille une fleur d’oranger et la pose sur le papier. « Vous pourriez aussi m’écrire un jour. Même si nous sommes dans la même pièce. »',
 f.PALS?'« Les amis ont droit à des lettres. Je suis prête à le soutenir devant ce juge. »':f.LATER?'Un rayon de soleil lui traverse la gorge. « Je ne sais pas pour vous. Moi, j’ai séché. »':'Elle vous montre l’intérieur de son poignet. Il y a tout juste assez de place pour un mot.',
 f.WRONG?'Simão a posé la feuille près de vous. « Pour rectifier l’adresse, c’est maintenant. »':'Derrière les vitres, Vale a déjà son chapeau. Il regarde sa montre.'
 ],
 q('A','Finir la lettre par une invitation à souper, sans changer l’adresse.',go('« Mettez donc deux couverts de plus, dit Noor. Rosa ne se déplace jamais sans sa mère. »',7,4,0,'DINNER')),
 test('B','Composer pour Rosa une déclaration d’amour à la rue du Jasmin, du premier au douzième numéro.','cha',6,go('Simão, conquis, vérifie chaque adresse et s’assure que la vôtre est bien celle de Rosa. Noor réclame la première copie.',9,8,0,'HOME POEM'),go('Votre rime en « douze » se termine en « jalouse ». Noor veut bien vous prêter sa gomme.',3,3)),
 q('C',f.PALS?'Confirmer le numéro 12. Ajouter à l’intention de Noor un dessin du juge et de ses deux chapeaux.':'Confirmer le numéro 12. Écrire « Restez » sur le poignet de Noor.',go(f.PALS?'Noor rit si fort que le juge revient, un chapeau dans chaque main. Il s’est tout simplement trompé de taille.':'Elle replie le poignet contre son cœur. « Voilà qui me paraît beaucoup plus difficile à refuser qu’un souper. »',8,10,0,'HOME INK')));
 case 12:{
 const found=go('Derrière une nappe de lierre se cache un passage taillé dans le roc. Vous n’avez qu’à suivre la rigole. La lumière revient. Une rue entière se déplie au-dessus de la mer.',7,10,4,'STREET','La porte de Rosa est bleue, la dernière au-dessus de la vanne.');
 return sc('Onze heures trois quarts · L’escalier','Le chemin du facteur',[
 'Le juge mène la marche. Dans sa sacoche, Simão a glissé votre lettre sous le rabat, à l’abri des gouttes.',
 'À la vanne, deux chemins. La flèche de Vale monte à droite, vers les orangers. À gauche, trois marches descendent dans le lierre. On entend un rire de femme, puis le claquement d’un drap.',
 f.MAP?'Vous tournez le mouchoir comme à la fenêtre. Entre le lavoir et la première fleur, le fil disparaît au revers du tissu.':f.FULL?'Le gardien a entouré trois marches sur le deuxième feuillet.':f.FLOW?'Un pétale suit le courant qui sort de dessous les marches.':'Noor jette un coup d’œil au mouchoir. « Lequel des deux chemins avons-nous déjà fait trois fois pour rien ? »',
 'Vale tire sa montre. « Douze minutes, mes amis. »'
 ],
 q('A','Écarter le lierre et descendre les trois marches de gauche.',found),
 q('B','Suivre la flèche jusqu’en haut pour avoir une vue d’ensemble.',go('Du sommet, le lavoir ressemble à une pièce de cuivre. Le juge, assis sur un tronc, retire sa chaussure. Vous venez de perdre huit minutes.',1,1,0,'DETOUR')),
 test('C','Grimper sur le mur et repérer le linge de Rosa dans le vent.','aud',f.MAP?5:7,{...found,text:'Un drap claque juste sous vos pieds. Par-dessus le mur, vous voyez l’entrée du passage sous le lierre. Simão vous rattrape par la taille pour vous aider à descendre.'},go('La pierre se déchausse. Quand vous remettez les pieds à terre, le juge a déjà fait la moitié du chemin vers les orangers.',2,2,0,'DETOUR')));
 }
 case 13:{
 const delivered={...go('Rosa entrouvre. « Encore des nappes ? » Elle reconnaît le paraphe, signe le reçu et ouvre grand sa porte. Derrière elle, onze voisins en habits du dimanche. « Monsieur le juge, nous vous attendions. »',8,10,0,'SIGNED','Les douze foyers sont inscrits au registre. La source reste à la rue.'),win:true};
 const inTime=f.STREET&&f.HOME;
 const saved=f.HOME&&(f.MAP||f.FLOW||f.FULL);
 return sc('Quatre minutes avant midi','Le douzième coup',[
 f.STREET?'La porte bleue porte un douze en faïence. Un rideau remue. Le juge s’essuie le front et cherche son carnet.':'Noor finit par trouver le passage dans le lierre. Tout en haut, une rue de maisons blanches. De là où il se trouve, le juge ne voit qu’une rangée de draps.',
 f.HOME?'Simão tient la lettre de Rosa. À la fenêtre, une femme enfile des lunettes.':'Simão vous tend la lettre. « Je ne peux pas la remettre à Rosa. Regardez l’adresse. »',
 '« Il y a des maisons, concède Vale. De là à dire que quelqu’un y habite… »',
 'Noor trace une ligne dans votre paume. À votre tour.'
 ],
 q('A','Prendre la lettre et la glisser sous la porte.',go('Une main la retire. Le juge secoue la tête. « Qui l’a reçue ? » À l’église, midi commence à sonner.',1,1)),
 q('B','Faire monter le juge au numéro 12 et laisser Simão remettre la lettre en main propre.',inTime?delivered:
 go(f.HOME?'La cloche sonne pendant que le juge monte les dernières marches. Rosa a la main sur le verrou. Vale tend déjà la sienne pour obtenir la clef.':'Le juge lit l’adresse par-dessus votre épaule. « Ce pli ne lui est pas destiné. » Au douzième coup, Vale emporte la clef.',2,2)),
 test('C','Faire décrocher les draps d’un seul geste pour que le juge voie la remise depuis l’escalier.','aud',f.MAP?5:7,
 (saved||inTime)?{...delivered,text:'Douze cordes tombent. Au fond de la rue, Simão remet son pli à Rosa. Le juge retire ses lunettes. « Formidable. Je la reconnais. C’est elle qui m’a brodé mes draps. »'}:go(f.HOME?'Les draps tombent. Le temps de montrer à Simão quelle porte choisir, la cloche a fini de sonner.':'Simão lève son enveloppe et vous montre l’adresse. Même devant tout Funchal, il ne la remettra pas à la mauvaise personne.',3,2),
 go('Un drap vous coiffe. Quand Noor parvient à vous en dégager, la cloche a sonné. Le juge ferme son carnet.',2,2)));
 }
 case 14:return sc('La rue du Jasmin','La treizième chaise',[
 r.won?'Le juge écrit douze noms au registre. Vale ferme sa montre. « Mes oranges seront donc petites. » Rosa lui répond qu’il les vendra par deux.':'Vale emporte la clef. Le gardien laisse aux habitants le temps de remplir leurs jarres. Le juge a promis d’entendre leur recours dans huit jours. Rosa vous met un seau à la main.',
 f.WITNESS?'Le gardien donne au juge le récit signé de sa conversation avec Vale.':f.FULL?'Noor joint au registre le deuxième feuillet que le gardien vous a lancé.':'Noor déroule sa copie du plan. Puis elle demande une grande feuille de papier.',
 'Rosa fait sortir douze chaises et une petite table. La treizième chaise, elle l’installe elle-même à côté de la sienne.',
 '« Celle-là, c’est pour votre cartographe. J’ai deux mots à lui dire. » Noor vous regarde. Pour la première fois depuis le port, elle a l’air de vouloir reprendre le bateau.'
 ],
 q('A','Poser un crayon devant chacune et aller chercher du café.',go('Au retour, vous trouvez deux têtes penchées sur le même plan. Tout au bas, Rosa dessine un petit baquet. « Il faut bien une légende. » Noor a les yeux humides.',8,10,6,'CHAIR')),
 q('B','Rester près de Noor pendant qu’elle présente ses excuses.',go('Elle s’excuse sans chercher votre regard. Quand elle a fini, Rosa fait apporter un troisième crayon. « Puisque vous tenez à rester, vous dessinerez les portes. »',5,7,0,'DOORS')),
 test('C','Proposer à Rosa de signer la nouvelle carte avec Noor.','emp',6,go('« Je ne sais pas écrire bien droit. » Noor fait tourner la feuille. « On n’a qu’à pencher la rue. » Les deux signatures se rejoignent dans le virage.',7,11,6,'CHAIR'),go('« Commençons par la dessiner. » Vous finissez par vous rendre utile en tenant l’encrier.',2,3)));
 case 15:return sc('Le balcon de la pension','Chambre dix-sept',[
 'Au crépuscule, un papier glisse sous votre porte. « J’habite désormais à six pas de chez vous. Écrivez-moi ce que je dois faire de cette distance. »',
 'Vous ouvrez sur le balcon. Noor a poussé une chaise contre la vôtre. Le ciel derrière elle a la couleur de la chair des pêches.',
 f.PALS?'Entre les deux chaises, un échiquier. Elle a déjà pris un de vos pions. « Il avait une tête à déserter. »':f.LATER?'Elle vous montre sa manche, bien sèche. « Je crois que je devais vous poser une question. »':f.INK?'Elle ne s’est pas lavé le poignet. Le dernier trait du mot « Restez » a un peu bavé.':'Noor garde un second billet à la main. Le vent de mer en soulève les coins.',
 '« J’ai cru que si vous me voyiez me tromper à ce point, vous auriez moins envie de me voir tout court. »'
 ],
 q('A','« J’ai failli rester à Londres. »',go('« J’ai très peur de ce que vous allez me dire ensuite. » Vous lui avouez que vous avez manqué de peu le départ en vous trompant de quai. Elle rit enfin.',7,6,0,'PIER')),
 q('B','Retourner la feuille. Écrire « Encore cinq pas de trop. »',go(f.PALS?'Elle rapproche le jeu. Vous reprenez votre pion. « Et maintenant, essayez de le garder. »':'Elle vient se tenir à un pas de vous. « Celui qui reste, on le partage ? » Sa main effleure la vôtre.',10,10,has(6)?0:6,'STEP')),
 test('C','Lui confier ce qui vous a fait le plus peur sur le bateau.','emp',6,go('Vous lui racontez vos six nuits à relire sa lettre en vous demandant si elle vous reconnaîtrait de loin. « J’ai reconnu votre écriture sur une malle. À vingt pas. »',8,10,6,'INKWELL'),go('Vous lui parlez de l’orage. Il y en a eu un, c’est vrai. Elle attend un peu puis s’assied près de vous.',3,3)));
 case 16:return sc('La chambre de Noor','Une faute dans la légende',[
 'La dernière épingle tombe dans la soucoupe. Noor secoue la tête, ses cheveux dégringolent dans son dos. Sur la coiffeuse, le plan de la rue du Jasmin sèche à côté de deux tasses.',
 'Vous découvrez votre nom en tout petits caractères dans la légende. Un signe le précède. Une étoile à cinq branches.',
 '« C’est un signe que je réserve aux endroits où j’ai envie de revenir. »',
 f.PALS?'Elle rapproche la lampe. « Si je vous apprends à faire les étoiles, vous me dites comment vous avez pris ma reine ? »':f.LATER?'« J’en suis donc à ma deuxième demande. Aimeriez-vous que je vous embrasse ? »':'« Ai-je commis une erreur ? » Son regard descend jusqu’à vos lèvres.'
 ],
 q('A','Ajouter une étoile devant son nom.',go('« Dans ce cas, il va me falloir un ciel plus grand. » Elle vous laisse le crayon. Vous dessinez ensemble toutes les villes où vous aimeriez aller.',7,9,0,'SKY')),
 q('B','« J’aimerais rester ici un peu, sans rien décider. »',go('Elle vous tend votre tasse et pose ses pieds sur le rebord de la fenêtre. Toute la rue sent le jasmin.',4,7,0,'REST')),
 q('C',f.PALS?'« La reine contre une leçon de cartographie. Marché conclu. »':'« Oui, venez. Il manque une étoile, juste ici. »',go(f.PALS?'Elle trace cinq petits traits. Vous lui montrez comment vous avez déplacé le cavalier. Elle réclame sa revanche à Lisbonne.':'Vous lui montrez le coin de votre bouche. Elle y pose un baiser. « Cinq branches, avez-vous dit ? » Vous lui laissez tout le loisir de corriger son dessin.',11,9,f.PALS||has(5)?0:5,'STAR')));
 case 17:{
 const finish=(end,endTitle,text,dawn,privateText,choice='')=>({end,endTitle,text,privateText,caseWon:!!r.won,flags:choice?[choice]:[],
 epilogue:[dawn,
 r.won?'Simão vous rattrape sur le quai. « Treize lettres ! » Douze remerciements, un par famille. La dernière vient de Lisbonne. Elle est adressée à votre nom.':'Vous repassez par le lavoir avant de vous quitter. Rosa a rassemblé les voisins. Dans huit jours, il faudra que le juge voie de ses yeux le facteur remettre une lettre à la bonne porte.',
 r.won?'Une invitation au bal de l’ambassade. À l’intérieur, une miniature datée du mois dernier. Une femme masquée porte au cou la boussole de l’amiral Grey. Sur le couvercle, la petite entaille faite en ouvrant une huître.':'',
 r.won?(ending>=4?'Vous sortez de votre poche la boussole de l’amiral. Même entaille. Noor prend la miniature entre deux doigts.':'Noor ouvre la main. La boussole de son père est là. Même entaille. Elle retourne la miniature.'):'',
 r.won?'Au dos, vous reconnaissez son écriture.':'',
 r.won?'« Au premier coup de minuit faites-moi danser. Au deuxième, l’une de nous deux sera morte. »':'',
 r.won?'À côté de vous, Noor murmure « Ce n’est pas moi. J’aurais mis une virgule après minuit. »':''
 ].filter(Boolean).join('\n\n')});
 const part=finish(1,'Un timbre pour Londres','Noor plie soigneusement le plan et vous donne la première copie. « Je vous dispense de me faire signe du quai. Je ne porte jamais mes lunettes à terre. »','Au matin, vous la surprenez en train d’essuyer ses lunettes pour vous chercher dans la foule.',undefined,'LAND');
 const friend=finish(2,'Le cavalier de Madère','« Nous nous écrirons le dimanche. » Noor déplace un cavalier imaginaire sur votre manche. « Et tous les jours où je croirai avoir trouvé le moyen de vous battre. »','Le premier billet arrive au petit déjeuner. Vous le retournez à l’expéditrice avec un seul mot. « Échec. »',undefined,'PEN');
 const night=finish(3,'Le goût des oranges','« Ce soir, alors. Demain, j’aviserai. » Elle dérobe à votre assiette une fine tranche d’orange et vous entraîne derrière les persiennes.','Au matin, vous retrouvez dans votre gant un petit morceau de peau d’orange découpé en étoile.','Sous la mousseline, ses cheveux sentent la pluie. Noor prend vos deux mains et les croise dans le creux de son dos. « Ainsi, vous avez meilleure mine. »\n\nLe lit grince quand vous vous y asseyez. Un rire vous échappe. Elle vous fait taire d’un baiser qui a le goût de son larcin. Dans la rue, on rentre les dernières chaises. Personne ne songe à rentrer la vôtre.','NIGHT');
 const bond=finish(4,'La bonne adresse',r.won?'Elle vous fait répéter votre adresse deux fois. « J’ai besoin d’être sûre. J’ai l’intention de vous envoyer une malle. Et de la suivre de très près. »':'Elle vous fait répéter votre adresse deux fois. « Dès que la rue aura retrouvé son eau, je vous enverrai une malle. Et je la suivrai de très près. »','Au matin, deux étiquettes pendent à la poignée de votre malle. Sur l’une, votre nom. Sur l’autre, « Même adresse ».','Elle défait le dernier bouton de votre manche. Du bout des lèvres, elle écrit un mot à l’intérieur de votre poignet. « Restez. »\n\nLa lampe baisse. Dans le miroir, vous apercevez sa nuque, les petites épingles dans la soucoupe et la main qui remonte lentement le long de votre col pour vous attirer contre elle.','HOMEWARD');
 const best=finish(5,'Le treizième foyer','Noor barre les deux adresses sur la feuille. « Je sais où je veux rentrer, maintenant. » Elle dessine une maison minuscule au coin de la rue du Jasmin. Deux chaises sur le balcon.','Au réveil, vous avez une tache d’encre sur la joue. Dans le miroir, vous voyez ce que Noor a ajouté au dessin. Une troisième chaise pour Rosa, sur le balcon voisin.','« Il nous manque une chose. » Elle trace un trait dans votre paume. Cette fois, vous connaissez la réponse. Votre doigt part de son poignet, suit son épaule et s’arrête au bord de la soie. Elle incline la tête pour vous offrir sa nuque.\n\n« Une porte », murmure-t-elle enfin contre votre bouche. Dans la maison que vous venez de dessiner, on a oublié la porte. Il vous faudra attendre le matin pour la mettre à sa place.','JASMINE');
 const heat=!f.PALS&&has(5)&&r.a>=44&&r.c>=34;
 const love=heat&&has(3)&&has(6)&&r.a>=62&&r.c>=59;
 const rare=love&&r.won&&[1,2,4].every(has)&&f.MAP&&(f.STEP||f.MISS)&&(f.STAR||f.SKY)&&r.a>=80&&r.c>=80&&!r.aid34?.used;
 const other=r.c>=38?friend:part;
 const body=[
 'Sur la petite table, à côté des oranges coupées, deux formulaires de réexpédition du courrier. Noor en a pris un pour vous et un pour elle.',
 r.won?'« Demain, au port, on me demandera où faire suivre mes lettres. J’ai dessiné des cartes toute ma vie. Je n’ai jamais eu autant de mal à donner une adresse. »':'« Demain, je ferai suivre mon courrier ici. Tant que les familles n’auront pas retrouvé leur eau, je reste à Madère. »',
 f.PALS?'Elle dessine un échiquier dans la marge. « Une partie par correspondance ? »':'Elle pousse le crayon de votre côté. « Et vous ? »'
 ];
 if(f.PALS)return sc('La pension · Dernière levée','Une partie par correspondance',body,q('A','« À vous les blancs, alors. »',friend),q('B','Écrire votre adresse à Londres et lui souhaiter bonne chance.',part));
 return sc('La pension · Dernière levée','Où faire suivre le courrier ?',body,
 q('A','Dessiner deux chaises sur un balcon de la rue du Jasmin.',rare?best:love?bond:other),
 q('B','« Envoyez vos lettres chez moi. Apportez-les vous-même. »',love?bond:other),
 q('C','Inscrire votre adresse à Londres et lui rendre le crayon.',part),
 q('D','« Pour ce soir, chambre dix-sept. Demain, nous verrons. »',heat?night:other),
 q('E','Lui proposer une partie d’échecs par correspondance.',friend));
 }
 default:throw Error('Tableau inconnu à Madère.');
 }
}
function reaction55(r,art){
 if(r.id!=='Q')return art;
 const k=r.feedback.src;
 if(k==='Q02')return 'Qobjet';
 if(k==='Q12'&&r.flags.STREET)return 'Qrue';
 return art
}
