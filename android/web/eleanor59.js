// La Veuve de minuit · II. A glassmaker's mark and a promise made on a roof.
const episode59={series:'minuit',episode:2,count:3,price:120,
 name:'Lady Eleanor Ravenscroft',short:'Eleanor',gender:'women',place:'Venise',setting:'Les verreries de Murano',
 portrait:'900',shelf:'sagas',gift:'ribbon',grade:'Difficile',difficulty:'4/5',title:'Le Cygne de verre',
 hint:'Le jury a choisi son cygne. Deux personnes jurent l’avoir fait. À minuit, l’une d’elles prendra la tête de la verrerie.',
 quote:'À Londres, je vous ai montré mon étoile. À Venise, je vous donne la moitié du ciel.',
 note:'Votre grand-mère vous a laissé les plans du premier cygne de Murano. Avec Eleanor, trouvez la signature cachée dans le verre avant que Conti ne vole à Giulia le prix de toute une vie.'};
function venise59(r,p){
 const i=+r.scene.slice(1),f=r.flags,has=k=>r.locks.includes(k);
 const prior=r.prior59||prior59(p)||{},ending=prior.ending||0;
 const id=n=>'9'+String(n).padStart(2,'0');
 const sc=(timeLabel,title,lines,...choices)=>({timeLabel,title,body:lines.filter(Boolean).join('\n\n'),art:i===14&&!r.won?'9fail':id(i),choices});
 const go=(text,a=0,c=0,k=0,key='',clue='')=>({next:id(i+1),text,a,c,locks:k?[k]:[],flags:key?key.split(' '):[],clues:clue?[clue]:[]});
 const q=(id,label,ok)=>({id,label,ok});
 const test=(id,label,stat,dc,ok,fail)=>({id,label,stat,dc,ok,fail,confidence:stat==='emp',imageTest:stat==='int',higher:stat==='aud'});
 const mark='Le cygne primé a gardé l’empreinte du pouce de Giulia dans le pli de son aile gauche.';
 const hollow='Le pied du cygne est creux. Une épingle passée dans le bon trou libère un petit tiroir.';
 const blue='Sur le plan d’Agatha, cinq étoiles forment une croix. La sixième, bleue et seule, ouvre le pied du cygne.';
 const share='Eleanor a demandé la moitié du ciel. Je lui ai promis de chercher les étoiles qui tombent à l’est.';
 const signal='Eleanor a demandé la moitié du ciel. Je lui ai promis de chercher les étoiles qui tombent à l’ouest.';
 switch(i){
 case 0:return sc('Venise · À la tombée du jour','Une veuve à la mer',[
 '« Si cette barque remue encore, je vais me jeter à votre cou. »',
 'La gondole penche. Lady Eleanor Ravenscroft vient de se lever exprès. Dans sa main, un cygne de verre grand comme une poire prend les couleurs du Grand Canal.',
 'À Londres, vous avez hérité des papiers de votre grand-mère Agatha. Depuis, vous savez que le défunt mari d’Eleanor dépouillait des veuves. L’une d’elles, Giulia, vous appelle au secours.',
 '« À minuit, on donnera la direction de ma verrerie à l’homme qui a volé mon travail. Apportez les plans du cygne. »',
 ['C’est votre premier voyage avec la femme qui a fait de son toit de Londres un observatoire.',
 'Pour vous offrir une place à son bord, Eleanor a écrit au dos de la page blanche qu’elle avait glissée dans votre manteau. Deux mots. « Seconde chance ? »',
 'Votre amie exige que vous la préveniez quand ses théories sont ridicules. Celle sur la stabilité des gondoles, par exemple.',
 'À Londres, vous vous étiez promis une seule nuit. Le voyage a comporté huit étapes. Vous avez tenu parole. De justesse.',
 'Depuis ce premier déjeuner, vous savez qu’elle trempe tout dans son chocolat. À Milan, elle a essayé avec un morceau de parmesan. Par amour, vous avez goûté.',
 'Votre dossier indique désormais « Promesse tenue. Trois semaines de leçons d’astronomie. A encore besoin de moi pour le nord. »'][ending]
 ],
 q('A','Lui offrir votre bras et prier le gondolier de ralentir.',go('« Il a cessé de ramer il y a cinq minutes. » Le gondolier étudie le ciel avec application.',4,4)),
 q('B','Vous lever à votre tour. « Et maintenant, comment faisons-nous ? »',go('« Ainsi. » Le bras d’Eleanor passe autour de vous. Elle vous garde contre elle jusqu’au palais. Le gondolier reçoit un généreux pourboire.',10,7,1,'BOAT')),
 test('C','Convaincre le gondolier de prendre le chemin le plus long sans vous faire entendre.','rus',7,go('Il contourne deux fois la même église. « Quelle jolie ville, dit Eleanor dans votre cou. Ils ont tout en double. »',11,8,1,'CHURCH'),go('Le gondolier refuse à voix haute. « Madame m’a déjà payé pour le faire. » Le rouge lui monte aux joues.',4,2)));
 case 1:return sc('Le palais Valenti','Les deux portraits',[
 'Isabella Valenti, qui vous a fait parvenir l’invitation de Giulia, vous montre deux miniatures. Vos grands-parents, le jour de leurs fiançailles. Sur son bureau, un dossier contient votre propre portrait.',
 '« Avec Agatha, j’ai fondé une verrerie où les veuves que l’on avait ruinées pouvaient vivre de leur métier. Giulia y travaille depuis dix ans. »',
 'Tous les cinq ans, Isabella remet les clefs de l’atelier à la personne qui souffle le plus beau cygne. Les œuvres arrivent sans nom. Le jury accroche un fil d’or au cou du plus beau.',
 '« Notre fournisseur, Conti, prétend avoir façonné le cygne primé ce matin. Giulia jure que c’est le sien. Et le registre des inscriptions a disparu. »',
 prior.saved?'Isabella sort une lettre de Charles, le frère d’Eleanor que vous avez tiré des mains de Harrington. C’est Charles qui a envoyé votre portrait à Isabella.':'Le portrait vous ressemble assez pour que vous vous demandiez qui, à Londres, a posé pour vos oreilles.'
 ],
 q('A','« Présidez-vous toujours un jury dont vous soupçonnez les candidats ? »',go('« Quand je soupçonne les juges, je préfère les cartes. » Elle vous rend votre portrait.',3,2)),
 test('B','Comparer les cadres des portraits aux dessins d’Agatha.','int',7,go('Les deux cadres s’ouvrent par le bas. Une légende sur le plan d’Agatha attire votre regard. « Même secret pour le cygne. »',6,9,0,'FRAME'),go('Vous délogez un clou. Votre grand-père vous tombe dans les bras. « Il a toujours eu cette mauvaise habitude », assure Isabella.',2,2)),
 q('C','« Ma grand-mère avait horreur de tenir des registres. Où gardait-elle le double ? »',go('« Exactement la question que j’espérais de vous. » Isabella retourne le portrait d’Agatha. Un petit tiroir apparaît sous le cadre.',7,10,0,'FRAME')));
 case 2:return sc('Au-dessus de la lagune','Une seconde signature',[
 '« Dans l’atelier, chaque personne signe deux fois, reprend Isabella. Dans le livre et sur une bande de papier que l’on glisse dans le pied du cygne une fois le verre froid. »',
 '« Jusqu’ici, le livre suffisait. Pour la première fois, nous devons ouvrir le tiroir. » Edmund, le père d’Eleanor, avait emporté le secret en mer. Agatha en avait gardé les plans.',
 '« À minuit, si nous n’avons aucune preuve, mes associés voteront pour Conti. Sa première décision sera de remplacer nos ouvrières par ses apprentis. »',
 'À la fenêtre, Eleanor a reconnu l’écriture de son père sur l’un des plans. « C’était son dernier voyage. »'
 ],
 q('A','« Quel souvenir avez-vous envie de garder de cette traversée ? »',go('« Il a eu le mal de mer avant de quitter le quai. J’étais chargée de tenir sa perruque. » Elle détache votre main du papier pour la serrer.',8,10,2,'WIG')),
 q('B','Rouler les plans. « Nous regarderons tout cela en route. »',go('Elle garde la feuille signée et vous suit. Les lampes de Murano s’allument une à une.',3,4)),
 test('C','Comprendre ce qui la fait sourire au milieu des larmes.','emp',8,go('Une caricature d’Edmund, malade par-dessus bord. Vous y ajoutez sa perruque au bout d’une ligne de pêche. Eleanor réclame le dessin.',9,11,2,'WIG'),go('Vous prenez son rire pour un sanglot. « Je vais bien. Seulement, vous l’auriez adoré. »',2,4)));
 case 3:return sc('Murano · La halle aux fours','La main de Giulia',[
 'Il fait si chaud que votre première bouffée d’air vous coupe la parole. Une femme en tablier de cuir tourne une canne à bout de bras. Au bout rougeoie une goutte de soleil.',
 '« Conti compte sur votre arrivée. Il vient de me demander si vous sauriez distinguer deux cygnes de la même couvée. »',
 'Giulia pose la canne. Sur son pouce gauche, une cicatrice en croissant. « Il a fini deuxième. Des semaines que je le vois essayer de faire mes ailes. »'
 ],
 test('A','Surprendre le geste qu’elle répète en parlant de ses ailes.','int',7,go('Son pouce replie le bord de son tablier en un petit croissant. « Celui-là, dit Giulia, il ne saura jamais le faire. »',7,9,0,'THUMB',mark),go('Vous imitez si bien le mouvement du poignet qu’elle vous tend la canne. Elle pèse aussi lourd que le gondolier.',1,2)),
 q('B','« Montrez-moi cette aile. Sur le bord de mon gant, si vous voulez. »',go('Giulia donne un pli au cuir avec le pouce. « J’ai pris l’empreinte de ce doigt dans l’argile pour faire mon moule. Ma cicatrice laisse ce petit creux sous l’aile gauche. »',7,9,0,'THUMB',mark)),
 q('C','« Et si vous refaisiez votre cygne devant les juges ? »',go('« Pour demain, si vous voulez. Qui sera maître de ces fours à minuit ? » Vous lui demandez de vous montrer ses autres oiseaux.',3,3)));
 case 4:return sc('L’établi de Giulia','Le fil d’or',[
 'Douze cygnes de rebut sur une planche. Giulia distingue le cri de chacun. Elle en fait chanter deux du bout de l’ongle.',
 '« Ce matin, le jury a passé un fil d’or au cou du mien. Conti l’a emporté dans la salle des prix avec les deux suivants. Depuis, personne ne les a revus. »',
 'Eleanor fait glisser son pendentif le long du ruban noir de son cou. Votre regard suit l’étoile d’or jusque dans le creux de sa gorge. « Que peut bien faire un homme en une heure, avec trois cygnes ? »'
 ],
 q('A','« Se demander comment j’ai pu perdre le fil de la conversation. »',go('Elle laisse l’étoile où elle est. « Moi, je sais très bien où vous l’avez perdu. »',10,3)),
 test('B','Refaire devant Giulia le tour de passe-passe de Conti avec votre mouchoir.','rus',8,go('Votre mouchoir change de cou sous leurs yeux. « Un cygne à lui, le fil du mien », souffle Giulia. Eleanor vous reprend le mouchoir pour son prochain tour.',9,8,3,'SWAP'),go('Vous réussissez un nœud de marin autour de deux cous à la fois. Giulia va chercher des ciseaux.',2,2)),
 q('C','« Changer le fil de cou. Comment les juges reconnaîtront-ils votre ouvrage ? »',go('« Le plus vieux a dessiné l’aile gagnante sur son bulletin. Il l’a encore en poche. » Eleanor vous confie son étoile. « À vous de la surveiller. »',8,9,3,'SWAP')));
 case 5:return sc('La lampe à huile','Six points sous le pied',[
 'Eleanor retourne le cygne qu’elle a apporté de Londres. Un vieux modèle de concours trouvé dans la malle d’Agatha. Six points bleus percent le disque de cuivre sous le pied.',
 'Sur le plan de votre grand-mère, un ressort retient le tiroir des signatures. Cinq trous conduisent à un piège qui bloque le mécanisme. Un seul touche le ressort.',
 '« Lequel ? » De l’huile a coulé de la lampe. La tache masque la moitié du dessin.'
 ],
 q('A','Lever le plan devant la flamme, par la partie sèche.',go('Le papier devient transparent. Vous voyez un ressort et une ligne qui en donne la profondeur. Trois doigts. L’huile a brouillé les points bleus.',6,9,0,'DEPTH',hollow)),
 q('B','Appuyer dans le trou du milieu avec la pointe de votre plume.',go('Un claquement. Le tiroir du modèle est bloqué. « Je propose de faire toutes nos erreurs sur celui-ci. » Eleanor essuie votre plume.',3,2,0,'JAM')),
 test('C','Estimer la course du ressort à l’oreille en inclinant le cygne.','int',f.FRAME?6:8,go('Vous entendez la tige courir d’un bout à l’autre du tiroir. Il faudra une pointe de trois doigts de long pour la pousser.',7,9,0,'DEPTH',hollow),go('« Une seconde. » Eleanor vous tire par la manche. « C’est ma boucle d’oreille qui touche le verre. »',2,3)));
 case 6:return sc('L’escalier de briques','Le partage du ciel',[
 '« Ces six points, je les connais. Venez. » Eleanor vous entraîne dehors. Une pluie fine descend d’un nuage solitaire. Entre les marches on voit, tout en haut, une terrasse de bois.',
 '« Je viens d’en voir une. Une étoile filante. J’en compte depuis le départ de Londres et j’en manque toujours la moitié. »',
 'Elle ouvre le petit carnet où elle tient ses comptes. « Si je vous donnais la moitié du ciel, de quel côté regarderiez-vous jusqu’au jour ? »'
 ],
 q('A','« À l’ouest. Vous me préviendrez quand le soleil se lève. »',go('Elle inscrit « Ouest » et vous fait signer. « Si je m’endors, vous avez le droit de me réveiller. »',9,10,0,'WEST',signal)),
 q('B','« À l’est. Je vous annoncerai le lever du soleil. »',go('Elle inscrit « Est » et vous fait signer. « Vous me réveillerez une minute avant. J’aime ce que le soleil fait à l’eau. »',9,10,0,'EAST',share)),
 q('C','« De votre côté. Je raterai les mêmes que vous. »',go('« Dans ce cas, nous les regretterons ensemble. » Elle vous laisse le crayon mais referme son carnet.',9,3)));
 case 7:return sc('Sur les toits de Murano','L’étoile de trop',[
 'Une lunette de cuivre regarde le clocher de l’autre rive. Eleanor la fait pivoter vers la constellation du Cygne. « Dans le ciel, on peut y dessiner une croix avec cinq étoiles. Sur le pied de verre, j’en ai compté six. »',
 prior.drawing?'Dans son carnet, vous retrouvez l’étoile imaginaire que vous avez signée à deux, à Londres. Son père la dessinait à l’encre bleue.':prior.gift?'Elle déplie la carte céleste que vous lui avez rendue à Londres. Tout près de la croix, son père a dessiné à l’encre bleue une étoile qui n’existe pas.':'Sur sa carte, Edmund avait ajouté une étoile imaginaire à l’encre bleue. Un cadeau pour sa fille de six ans.',
 'Eleanor effleure la tache bleue. « J’ai eu bien tort d’en vouloir à mon père de l’avoir offerte aussi à ces dames. »'
 ],
 test('A','Reporter le dessin du ciel sur votre plan taché d’huile.','int',f.DEPTH?6:8,go('Vous marquez cinq points. Le sixième tombe à l’écart de la croix, sur le ressort. Eleanor y pose le doigt avant vous.',8,9,4,'STAR',blue),go('Les nuages reviennent avant que vous ayez placé la queue de l’oiseau. Eleanor vous prête sa carte pour la suite.',2,3)),
 q('B','« Le centre de la croix est le seul endroit où nos regards se croisent. »',go('Elle essaie de loucher. Vous lui demandez de cesser avant de vous en faire perdre le nord.',6,3)),
 q('C','« Les cinq vraies gardent la porte. La vôtre a la clef. »',go('Le sixième point, tout seul, tombe sur le ressort. « Mon père vous aurait fait une place à sa table. Entre lui et moi, pour vous avoir à l’œil. »',9,10,4,'STAR',blue)));
 case 8:return sc('La dernière marche','Le mauvais œil',[
 'Il a cessé de pleuvoir. À la descente, vous vous retournez tous les deux pour regarder le ciel. Vous voici nez à nez. Une mèche d’Eleanor reste prise à votre bouton.',
 prior.kiss?'« À Londres vous fermiez toujours le mauvais œil. Voulez-vous essayer avec les deux ? »':'« J’aimerais beaucoup vous embrasser, dit-elle. Pouvez-vous faire quelque chose pour ce bouton ? »'
 ],
 q('A','Dégager la mèche. « J’aimerais que nous restions amis. »',go('« Entendu. Entre amis, on peut se dire certaines choses. » Elle dégage de vos cheveux un long fil de toile d’araignée. « Depuis le palais. »',2,12,0,'PALS')),
 q('B','Défaire le bouton. « Avez-vous d’autres exigences ? » Lui offrir vos lèvres.',go('« Une seule. » Sa bouche effleure la vôtre. Vous attendez la suite. Quand elle revient, son bras est autour de votre cou et vous sentez sa taille céder doucement sous votre main. « Ne refaites pas le bouton. »',14,10,5,'KISS')),
 q('C','« Dans la gondole, au retour ? Ce sera ma façon de vous le demander. »',go('Elle libère la boucle et fait mine de l’enrouler autour de votre bouton. « Pour ne pas oublier. »',8,11,0,'LATER')));
 case 9:return sc('La salle des prix','Le favori',[
 'Dans la salle des prix, Conti essaie le marteau qui lui servira demain à appeler les ouvrières au travail. « À quatre heures du matin, mesdames. Pour votre dernier jour. »',
 'Il fait le tour des trois oiseaux sous cloche. « Un fil d’or. Deux candidats. Comment allez-vous trancher ? »',
 f.SWAP?'Le vieux juge serre la main sur sa poche. Il a dessiné l’aile gagnante sur son bulletin.':'Le vieux juge griffonne sur un bulletin. « J’ai dessiné toutes les ailes ce matin et je peux vous assurer que celle qui porte le fil d’or… » Conti lui coupe la parole.'
 ],
 q('A','« Épinglons au mur le dessin du vainqueur. Voilà notre modèle. »',go('Une aile déployée, un croissant sous le pli gauche. « À la taille près, on jurerait la lune », murmure Eleanor. Le jury se rapproche.',7,9,0,'SKETCH',mark)),
 test('B','Flatter le talent du juge pour qu’il montre lui-même son dessin.','cha',7,go('Il montre le petit croissant sous l’aile gauche. Puis deux paysages et sa défunte épouse en déesse de la chasse.',9,8,0,'SKETCH',mark),go('Il vous offre son autoportrait. Conti l’encourage à vous le dédicacer.',2,2)),
 q('C','« À quatre heures ? Comme vous avez hâte de vous lever ! »',go('« À partir de demain, j’aurai quelqu’un pour le faire à ma place. » Il fait retirer la cloche.',5,2)));
 case 10:return sc('Devant le jury','Trois cygnes sous la loupe',[
 'Isabella pose une loupe devant vous. « Lequel ouvrez-vous ? Le règlement autorise l’ouverture du seul cygne primé. Les autres gardent leur secret. »',
 'Le premier porte le fil d’or. Le deuxième a un petit creux en croissant sous l’aile gauche. Le troisième, deux ailes d’une symétrie parfaite.',
 f.THUMB?'Giulia frotte la cicatrice de son pouce. Vous reconnaîtriez entre mille ce petit pli en croissant.':f.SKETCH?'Le juge lève son croquis assez haut pour que tout le monde voie la lune.':'« Conti vous regarde, murmure Eleanor. Je crois qu’il oublie de respirer. »'
 ],
 q('A','« Le premier, celui au fil d’or. »',go('Conti respire à pleins poumons. Giulia se glisse entre deux rangées de chaises pour vous rejoindre.',1,1,0,'GOLD')),
 q('B','« Le troisième. Voyez la perfection de ses ailes. »',go('« Quelle régularité ! » observe Eleanor. Pour la première fois de la soirée, Conti est de son avis.',2,2,0,'THIRD')),
 q('C','« Le deuxième. Celui qui porte la lune sous l’aile. »',go('Le juge applique son dessin contre l’aile. Le croissant épouse la ligne à la perfection. Il tire sur le fil d’or du premier oiseau. Le nœud vient d’être refait.',8,10,0,'BIRD')));
 case 11:return sc('Minuit moins cinq','La coiffure d’Eleanor',[
 'Sur le dessous du cygne, les six points bleus. Au fond de l’un d’eux, le ressort qui commande le tiroir. Il faut une pointe assez longue pour le pousser sans le tordre.',
 f.DEPTH?'Vous mesurez trois doigts sur votre paume. Eleanor a déjà compris.':'« Au moins trois doigts, à en juger par le dessin », souffle Eleanor.',
 'Elle se tourne de profil. Une petite broche ferme sa robe. Une longue épingle d’argent tient à elle seule une masse de cheveux bruns.'
 ],
 q('A','Emprunter la broche. « Nous aurons peut-être de la chance. »',go('La pointe mesure à peine deux doigts. « Je vais avoir du mal à tenir cette robe et à vous aider en même temps. » Vous rendez la broche.',2,2)),
 q('B','« Auriez-vous la bonté de scandaliser le jury en vous décoiffant ? »',go(f.PALS?'« Voilà un service d’ami qui me plaît. » L’épingle est parfaite. Le vieux juge demande son fusain.':'« Je voudrais surtout vous faire de l’effet à vous. » La pointe d’argent glisse dans votre paume. Un flot de boucles vient de vous faire oublier à quoi elle sert.',11,10,0,'PIN')),
 test('C','Faire promettre à Conti de prêter sa longue épingle de cravate devant témoins.','cha',8,go('« Mon premier geste de maître », annonce-t-il. Eleanor prend l’épingle. « Mon préféré jusqu’ici. »',7,9,0,'PIN TIE'),go('« Après vous. » Il vous offre son petit canif et garde son épingle.',1,1)));
 case 12:return sc('Une minute avant le vote','À qui la parole ?',[
 f.BIRD?'Giulia se place face au jury. Conti soulève déjà le marteau. « Votre présence ici est inutile, madame. »':'Giulia vous arrête. « La marque sous l’aile gauche, regardez le deuxième ! » Il faudrait convaincre le jury de reprendre l’examen. Conti lève le marteau.',
 f.STAR?'Vous revoyez le plan d’Agatha. Le bon trou est celui de l’étoile d’Eleanor, à l’écart de la croix.':'Eleanor vous dessine sur la paume une croix de cinq étoiles. Un peu à l’écart, elle en ajoute une sixième. « Celle que mon père a inventée. Essayez celle-là. »',
 f.PIN?'La pointe de l’épingle pèse contre votre index.':'La longue épingle d’Eleanor est toujours dans ses cheveux. Vous n’avez qu’une plume.'
 ],
 q('A','« Giulia, dites aux juges comment vous signez. » Lui céder la place.',go('« Sur la bande de papier, j’ai signé avec deux L. Giullia, comme ma mère. Je signe ainsi depuis sa mort. » Le juge lui offre son fauteuil.',9,11,0,'VOICE')),
 test('B','Deviner ce que Giulia cherche dans sa poche et le lui demander.','emp',8,go('Vous lui demandez un échantillon de son écriture. Elle vous tend son livret d’apprentissage. Elle signe avec deux L, comme sa mère. Le juge l’invite à s’expliquer.',8,10,0,'VOICE'),go('Vous lui proposez votre mouchoir. « C’est mon livret que je cherche. » Le marteau frappe une première fois.',1,2)),
 q('C','Prendre sa défense en commençant par l’histoire du père d’Eleanor.',go('« L’Angleterre, la mer, les veuves… » Conti fait mine de bâiller. Derrière lui, le jury vous accorde une dernière minute.',3,2)));
 case 13:{
 const win=(text,flag)=>({...go(text,9,11,0,flag),win:true});
 const stop=go(f.BIRD?'La plume plie sans pouvoir enfoncer le ressort. Conti emporte le cygne avant que vous puissiez réclamer une épingle.':'Le juge interpose sa main. « Cette aile ne correspond pas à mon dessin. Je refuse de livrer le nom d’un perdant. » Conti fait sonner minuit.',1,1,0,'TIME');
 return sc('Le premier coup de minuit','Le nom dans le verre',[
 'Eleanor tient l’oiseau retourné. Le premier coup retentit. Au douzième, les associés voteront.',
 f.BIRD&&f.PIN?'Vous avez le cygne au croissant et une longue épingle. Les doigts d’Eleanor restent immobiles sous les vôtres.':f.BIRD?'Vous avez bien le cygne au croissant. Votre pointe est trop courte. Pour changer d’outil, il faudra gagner du temps.':'Le deuxième cygne, celui qui porte le croissant, est resté sur la table. Pour en changer, il faudra gagner du temps.',
 'Giulia se lève. « Allez-y. »'
 ],
 q('A','Appuyer au cœur de la croix.',go('Le petit claquement du verrou. Eleanor essaie d’ouvrir le tiroir. Le pied tout entier est bloqué.',1,1,0,'CENTRE')),
 q('B','Enfoncer la pointe dans l’étoile bleue à l’écart des cinq autres.',f.BIRD&&f.PIN?win('Au sixième coup, un ruban de papier tombe dans la main de Giulia. Au huitième, Conti saisit son manteau. Au neuvième, douze ouvrières se rangent devant la porte.','OPEN'):stop),
 test('C','Suspendre le vote en défiant Conti de montrer le croissant sous le fil d’or.','aud',f.VOICE?7:9,win('Il retourne l’oiseau au fil d’or. L’aile est lisse. Le juge vous confie le deuxième cygne et sa longue épingle. Vous pressez l’étoile isolée. Giulia saisit au vol une bande de papier.','CHALLENGE'),go('« Soumettons la question au vote ! » répond Conti. Les mains se lèvent avant même que le douzième coup ait fini de sonner.',1,1,0,'VOTE')));
 }
 case 14:return sc('La porte de la verrerie',r.won?'Deux L et deux clefs':'Les fours éteints',[
 r.won?f.VOICE?'« Giullia. Deux L, comme vous nous l’aviez annoncé. » Le juge lui baise la main. Giulia montre sa signature aux douze femmes massées devant la porte.':'Le juge compare le papier au livret de Giulia. Deux fois la même faute, deux L dans son prénom. « Je signe comme ma mère », explique-t-elle en leur montrant la bande de papier.':'Le vote donne la verrerie à Conti. Giulia retire son tablier et fait le tour des fours. À mesure qu’elle avance, ses compagnes ferment les arrivées d’air.',
 r.won?'Isabella confie à Giulia les clefs de la halle et du coffre. « Nous aurons à parler du registre, monsieur Conti. » Elle lui indique une chaise entre deux solides verrières.':'« J’ai douze ouvrières et un vieux four de l’autre côté du canal, dit Isabella. Demain, je dépose plainte. Cette nuit, j’ai besoin d’une enseigne pour notre nouvelle maison. »',
 r.won?'« Je voudrais changer l’enseigne, dit Giulia. Que mettriez-vous sur ma porte ? »':'« Giullia, avec deux L, comme je signe. » Elle trace les lettres dans la buée. « Une idée pour le décor ? »'
 ],
 q('A','« Le Cygne d’or. »',go('« Il faudrait clouer le fil. » Vous promettez à Giulia de vous charger du marteau.',5,5)),
 q('B','« Au bon sommeil. Ouverture à midi. »',go('Douze voix approuvent. « Nous avons notre première commande », dit Giulia en bâillant.',8,6)),
 q('C','« Votre nom. Et au lieu des deux L, deux ailes. »',go('Giulia trace du doigt dans la buée des vitres une signature immense. Sa première qui se lise depuis Venise.',9,10,0,'WINGS')));
 case 15:return sc('Le ponton de Murano','La plume derrière l’oreille',[
 'Le gondolier dort sous son chapeau. Eleanor vous tend un petit paquet de feuilles pliées qu’elle a porté toute la soirée contre sa peau.',
 'Des colonnes d’heures et de lieux. Trois hivers de nuits blanches à compter les étoiles filantes. Une revue de Londres les publiera si elle trouve un homme pour signer.',
 '« Charles a proposé le sien. Un soir mon mari m’a surprise à l’aube, la plume derrière l’oreille. Il a tellement ri que j’ai fini par rire aussi. »',
 'Elle cherche ses mots. « Je l’entends encore parfois, quand j’ouvre le carnet. »'
 ],
 q('A','« Voulez-vous me lire votre première page comme vous la rêviez ? »',go('« Les pluies d’étoiles, par Eleanor Ravenscroft. » Le gondolier soulève son chapeau. Elle reprend d’une voix plus ferme. « Par Eleanor Ravenscroft. »',11,12,6,'NAME')),
 test('B','Lui faire entendre, à travers les bruits du quai, sa toute première lectrice.','emp',8,go('« Écoutez. » De la fenêtre, Giulia vous appelle. « Quand paraîtra votre livre, lady Eleanor ? » Eleanor répond sans réfléchir. « Dès que j’aurai un imprimeur ! »',10,11,6,'NAME'),go('Une mouette couvre la voix de Giulia. Vous entendez distinctement les jurons du gondolier.',2,2)),
 q('C','« Charles vous reversera les bénéfices. »',go('« Je connais mon frère. Il m’offrira le plaisir de relire ses épreuves aussi. » Elle reprend ses feuilles.',2,2)));
 case 16:{
 const watch=(side,text)=>{
 const right=!!f[side];
 return go(right?text:'« C’était mon côté. » Eleanor attend que vous corrigiez votre erreur. L’étoile file avant vous.',right?10:2,right?11:3,f.LATER?5:0,right?'KEPT':'MISSED')
 };
 return sc('Le retour en gondole','Votre moitié',[
 'Les rideaux de la cabine gonflent au vent. Eleanor en retient un du pied, l’autre de la main. De la pointe de sa chaussure à son épaule, le satin bleu nuit tend une longue ligne que vous prenez le temps de suivre.',
 f.LATER?'« Vous aviez une question pour le retour. » Elle vous ouvre les bras. Vous l’embrassez avec toute la patience qui vous a manqué sur le toit.':f.PALS?'« Entre collègues, je crois qu’une grande observation se prépare. » Elle vous tend un crayon.':'« Vous faisiez preuve de plus de sérieux quand vous regardiez le ciel. » Elle garde le pied contre le rideau.',
 f.EAST||f.WEST?'Une traînée pâle au-dessus de la lagune. « Vite ! Où devez-vous regarder ? »':'Une traînée pâle au-dessus de la lagune. « Nous devions la manquer ensemble, il me semble ? »'
 ],
 q('A','Ouvrir le rideau à l’ouest.',watch('WEST','« Une à l’ouest ! » Vous l’inscrivez. Après un instant d’hésitation Eleanor pousse votre main jusqu’au bas de la page pour que vous signiez.')),
 q('B','Ouvrir le rideau à l’est.',watch('EAST','« Une à l’est ! » Vous la notez à deux et Eleanor laisse sa main sur la vôtre. « La première que j’aurais manquée sans vous. »')),
 q('C','Fermer les deux rideaux et compter tout ce que vous avez manqué.',go('« Pour commencer, le souper. » Du fond de sa poche, elle sort deux amandes au miel.',7,5,f.LATER?5:0,'ALMONDS')));
 }
 case 17:{
 const finish=(end,endTitle,text,dawn,privateText,choice)=>({end,endTitle,text,privateText,caseWon:!!r.won,flags:[choice],
 epilogue:[dawn,
 r.won?'Au palais, Isabella vous attend avec un coffret de malachite arrivé de Saint-Pétersbourg. Giulia a reconnu le fermoir du cygne. Une pression sur l’étoile, et le couvercle s’ouvre.':'Le lendemain, une nouvelle enseigne se balance au-dessus du canal. Pour reprendre son grand atelier, Giulia doit encore prouver qui a soufflé le cygne au croissant. Le vieux juge lui garde son dessin.',
 r.won?'Une miniature d’Eleanor le jour de ses noces. Dans le cadre, un billet de la main d’une femme.':'',
 r.won?'« Madame, le mois prochain j’épouse l’homme de ma vie. Voici le portrait qu’il embrasse tous les soirs. Je vous en supplie, venez me dire pourquoi il vous appelle sa veuve. »':''
 ].filter(Boolean).join('\n\n')});
 const part=finish(1,'Deux pontons','Elle vous raccompagne au ponton. Vous prenez la barque de la rive gauche, elle celle de la rive droite. « Vous voyez ? Nous pouvons très bien partager autre chose que le ciel. »','Vous trouvez un bouton dans votre poche. Il appartient à Eleanor. Vous le déposez chez son portier sans laisser de nom.',undefined,'PIER');
 const friend=finish(2,'La société des insomniaques','« Pour entrer dans cette société, il faut veiller plus tard que moi. » Elle bâille si largement que vous remportez votre élection à l’unanimité.',ending===4?'Le premier compte rendu de votre société occupe deux pages du carnet. La première établit les statuts. La seconde fixe la recette du chocolat. Vous avez tenu à interdire le parmesan.':'Le premier compte rendu de votre société occupe deux pages du carnet. La première établit les statuts. La seconde précise qui préparera le chocolat si la présidente s’endort.',undefined,'CLUB');
 const night=finish(3,'La première cloche','« Jusqu’à la première cloche de la journée ? » Elle vous fait entrer dans sa chambre. « Nous aurions dû choisir une autre ville. »','Vous repartez avec une boucle brune prise à votre bouton. Vous la garderez entre deux feuillets du plan de Venise, à la page des églises.','Une cloche tinte. « Une bouée », décrète Eleanor en faisant glisser sur votre poignet le ruban qui serrait sa gorge. Un autre son, plus proche. « Un marchand de lait. » Vous inclinez la tête vers son épaule nue. « Et ça ? » C’est son rire, tout près de vos lèvres. Puis le baiser qu’elle prolonge tandis que, d’un bout à l’autre de Venise, toutes les bouées saluent le jour.','BELL');
 const bond=finish(4,'Toutes les fenêtres','« Un appartement pour deux, alors ? » Vous lui demandez combien il faudra de fenêtres. « Toutes. »','Au déjeuner, vous faites le tour de la chambre. Sept fenêtres sur le canal et une huitième qui ouvre sur un mur. « Celle-là, dit Eleanor, je la prends pour les jours où je veux vous regarder travailler. »','Elle entrouvre les persiennes. De fines raies d’or courent sur son déshabillé. « Comptez-les. » Vous posez un baiser sur chaque trait de lumière, de son poignet au creux de son coude. Une bretelle de soie glisse sur son bras. « Douze », murmurez-vous. Eleanor lève les yeux. « Vous en avez oublié une. » La dernière traverse sa bouche.','WINDOW');
 const best=finish(5,'Le premier exemplaire','« Et si personne ne veut du livre ? » Vous lui présentez la première page et la plume. « Dédicacez-moi mon exemplaire. » Eleanor reste un moment immobile. Puis elle signe de son nom en entier.','Sur la page de garde, vous découvrez la dédicace. « À la seule personne avec qui je consens à manquer une pluie d’étoiles. » En marge, une addition au crayon. « Une. »','Elle glisse la plume derrière son oreille. « Comment me trouvez-vous ? » Vous cherchez un mot. Il vous vient un geste. Vous l’attirez contre vous et elle vous suit, les yeux ouverts, jusqu’à ce que sa bouche trouve la vôtre. Le duvet de la plume vous caresse la joue. Elle commence à rire. Vous sentez soudain qu’elle pleure aussi. « Cette fois, chuchote-t-elle, quand j’ouvrirai mon carnet, c’est nous que j’entendrai. »','BOOK');
 const heat=!f.PALS&&has(5)&&r.a>=59&&r.c>=47;
 const love=heat&&has(3)&&has(6)&&r.a>=76&&r.c>=74;
 const rare=love&&r.won&&[1,2,4].every(has)&&f.VOICE&&f.KEPT&&f.WINGS&&r.a>=91&&r.c>=90&&!r.aid34?.used;
 const other=r.c>=38?friend:part;
 const body=[
 'Depuis le balcon d’Eleanor, vous assistez au lever du jour sur le canal. Tout en bas un garçon livre le pain. D’un balcon à l’autre les paniers descendent au bout de longues cordes.',
 f.PALS?'« Que diriez-vous de fonder une société à nous deux ? »':'Eleanor vous tend la corbeille. « Dois-je commander pour deux ? Et pendant combien de temps ? »'
 ];
 if(f.PALS)return sc('Le balcon · À l’aube','Les statuts',body,q('A','« À condition d’en choisir le nom, chère amie. »',friend),q('B','« Je préfère vous laisser le ciel tout entier. »',part));
 return sc('Le balcon · À l’aube','Le pain du matin',body,
 q('A','« Pour deux. Jusqu’à la dernière page de votre livre. Après, nous en commencerons un autre. »',rare?best:love?bond:other),
 q('B','« Pour la saison. Cherchons des chambres avec vue. »',love?bond:other),
 q('C','« Pour vous seule. Je dois reprendre ma route. »',part),
 q('D','« Restez avec moi jusqu’à la première cloche. Après, nous serons libres. »',heat?night:other),
 q('E','« Pour deux amis qui ont oublié de dormir. »',friend));
 }
 default:throw Error('Tableau inconnu à Murano.');
 }
}
function reaction59(r,art){
 if(r.id!=='9')return art;
 const k=r.feedback?.src;
 if(k==='907')return '9sky';
 if(k==='917'&&r.won)return '9case';
 return art
}

