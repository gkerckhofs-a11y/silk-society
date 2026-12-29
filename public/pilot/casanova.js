'use strict';
// Silk Society — Le Pari de Venise. Les secrets ne s’obtiennent pas par les seules statistiques.
function casanovaScene(r,p){
 const i=+r.scene.slice(1),f=r.flags,has=n=>r.locks.includes(n),id=n=>'G'+String(n).padStart(2,'0');
 const sc=(timeLabel,title,body,...choices)=>({timeLabel,title,body,art:id(i),choices:choices.filter(Boolean)});
 const go=(text,a=0,c=0,key=0,flags=[],clues=[],next=i+1)=>({next:id(next),text,a,c,locks:key?[key]:[],flags,clues});
 const q=(id,label,ok,more={})=>({id,label,ok,...more});
 const test=(id,label,stat,dc,ok,fail,more={})=>q(id,label,ok,{stat,dc,fail,confidence:stat==='emp',imageTest:stat==='int',...more});
 const free=(cond,why)=>({locked:cond?false:why});
 const rule='Le premier qui dit « Restez » à l’autre dans le salon perd son dé. À la dernière cloche, la partie est nulle si personne n’a cédé.';
 const moon='La lune de l’éventail touche le pouce droit d’Ottavia. Elle masque la bouche quand vient la chute.';
 const die='Le dé de nacre a deux faces à cinq points. Les dés du tirage ont été préparés pour favoriser le cinq.';
 const mark='La petite baleine rouge est la marque de l’atelier des Trois-Mâts, au pied du pont.';
 const stage='Giacomo écrit des comédies. Enfant, il attendait en coulisse qu’on lui laisse jouer un personnage sans réplique.';
 const code='À Venise, celui qui pose sa tasse à l’envers s’engage à revenir faire la vaisselle. Une plaisanterie que vous ne partagez qu’à deux.';
 const secret='Il a besoin de lunettes pour lire les petits caractères. Il aimerait choisir lui-même à qui les montrer.';
 const kitchen='Le jeudi, à huit heures, il prépare le chocolat lui-même. Il voudrait que quelqu’un arrive avant la première histoire.';

 switch(i){
 case 0:return sc('Venise · Bal privé','Avec toutes mes excuses',`« Je vous dois des excuses. Il paraît que nous avons passé la nuit ensemble. »

L’homme qui vous adresse cette phrase soulève son masque. Il a la petite cinquantaine, les tempes argentées et la bouche parfaitement injuste de Giacomo Casanova. Lorsqu’il sourit, une fossette se creuse à gauche. Vous en oubliez de lui demander son nom.

Vous n’avez jamais eu le plaisir de le rencontrer.

— Quand cela ?

— Demain. Il existe déjà une gravure. On me fait une jambe admirable. Je me suis dit qu’il était de mon devoir de vous prévenir avant que vous ne risquiez une comparaison.

À la table voisine, on prend les paris. Qui de vous deux suppliera l’autre de rester avant la fin du bal ?

De l’autre côté du salon, une femme en rouge suit votre entretien derrière son éventail. Le sourire de Casanova se fixe une fraction de seconde de trop.`,
 q('A','« Il faudra bien que je compare, alors. »',go('Il avance la jambe. Deux dames applaudissent. « Je savais que nous nous entendrions. » Vous avez le sentiment désagréable que toute la réplique était déjà écrite.',12,0,0,['EASY'])),
 test('B','Lui répondre par un compliment assez osé pour le faire rougir.','cha',8,go('Vous lui faites observer que le graveur a dû travailler de mémoire et que vous enviez sa mémoire. Giacomo s’incline. « Touché. » La dame en rouge lève son verre.',17,1,1,['EASY']),go('Il achève votre phrase avec une adresse irritante. Vous venez de lui fournir son premier bon mot.',3,0)),
 q('C','« Votre jambe peut attendre. Faites-moi voir la mienne. »',go('Il ouvre la bouche. La referme. Puis éclate d’un rire si franc que la dame en rouge abaisse son éventail pour mieux entendre. « Ah. C’est donc vous qui distribuez les rôles. »',10,7,1,['AUTHOR'],['Il aime qu’on lui vole la réplique qu’il a préparée.'])),
 q('D','« Je veux le nom de votre graveur. »',go('« Moi aussi. J’ai seulement entrevu l’épreuve dans les mains de notre hôtesse, la comtesse Ottavia. » Il vous prête son bras.',2,7)));
 case 1:return sc('Le jeu de la comtesse','Les deux cinq',`« Ottavia, dit Giacomo, s’ennuie depuis la mort de son mari. De son vivant aussi, mais alors elle avait quelqu’un à qui s’en plaindre. »

La comtesse a tiré au dé les deux adversaires du jeu de ce bal privé. À l’entrée, vous avez obtenu cinq. Casanova aussi. Vous voilà donc en couple pour la soirée.

Elle a fait relier les règles en maroquin. L’essentiel tient en une phrase. De la première danse à la dernière cloche, le premier qui dira « Restez » à l’autre dans le salon perdra son dé de nacre au profit de l’autre. À la dernière cloche du bal, si personne n’a cédé, le pari sera nul.

« Et nos amis, dit Giacomo, ont déjà misé trois mille pièces d’or sur celui de nous deux qui perdra la tête. »

Il pose son dé à côté du vôtre.`,
 q('A','Lui offrir tout de suite la victoire. « Restez. »',go('Il fait mine de consulter le règlement. « Le jeu ne commence qu’à l’ouverture du bal. J’aurais regretté une victoire si facile. »',7,-2,0,['EASY'],[rule])),
 q('B','Empiler les deux dés en mettant les cinq face contre face.',go('Cinq points vous regardent encore du dessus de la pile. Vous soulevez le dé de Giacomo. Deux cinq sur des faces opposées. Le vôtre est identique. Casanova baisse la voix. « Le hasard a les moyens de se payer un bon artisan. »',4,10,0,['DICE'],[rule,die])),
 test('C','Escamoter les dés et observer qui s’inquiète.','rus',7,go('La comtesse fouille dans son sac. Entre les plis, une douzaine de dés portent le même défaut. Deux cinq opposés. Giacomo vous rend discrètement le vôtre, qu’il vient de dérober dans votre main.',9,8,0,['DICE'],[rule,die]),go('Votre dé roule sous un fauteuil. Il faut le retrouver à quatre pattes en compagnie du nonce et de deux petits chiens.',1,1,0,[],[rule])),
 q('D','« Trois mille pièces d’or ? Et qu’est-ce que votre dé vaut pour vous ? »',go('« C’est le seul que ma mère m’ait appris à ne jamais jeter en public. » Il rit. « Je viens d’inventer cela. C’est plus fort que moi. »',7,5,0,['FICTION'],[rule,'Parfois il invente une histoire simplement pour éviter un silence.'])));
 case 2:return sc('Les loges du palais','Un marché dans le marché',`Le maître de musique frappe son pupitre. La partie commence.

Autour de vous, les preneurs de paris corrigent les cotes à la craie. La manche de Giacomo effleure la vôtre.

« Nous pourrions nous en tenir aux règles. Je serais prodigieusement épris vers minuit, vous me tourmenteriez jusqu’à deux heures et, à trois, l’un de nous ferait une faute de français. »

Il vous sourit.

« Ou bien nous pourrions avoir un secret. Rien qu’un. Il y a très longtemps que cela ne m’est pas arrivé. »

Il vous laisse choisir comment vous vous ferez comprendre quand les autres écouteront.`,
 q('A','« Je vous ferai un clin d’œil. »',go('Vous essayez. Au premier rang, un abbé vous répond. « Retenons-le pour une entreprise à trois. »',7,1)),
 q('B','Convenir que le premier baiser sera vrai.',go('« Excellent. Et comment saurons-nous que ce n’est pas le second ? » Il a déjà fait un petit pas vers vous.',13,1,0,['EASY'])),
 test('C','Convenir d’un signe sous le couvert d’un tour de cartes.','mys',8,go('Vous glissez une dame de pique dans le jeu, face retournée. Sous la table, vous lui faites sentir le sens du geste. Retourner un objet voudra dire « Sortons du spectacle ». Il répète le signe contre votre paume.',10,11,0,['PACT'],['Un objet retourné signifie « Sortons du spectacle ».']),go('Votre dame tombe face visible. Trois voisins la réclament. La convention est éventée.',3,0)),
 q('D','Retourner votre dé. « Quand l’un retourne un objet, l’autre fait diversion. »',go('Il retourne immédiatement son verre vide. Vous interpellez l’orchestre à propos d’une fausse note. Quand on vous rend Giacomo, il a cessé de sourire. « Je voulais savoir si vous le feriez. »',5,12,0,['PACT'],['Un objet retourné appelle une diversion. Il a voulu vérifier que vous teniez parole.'])));
 case 3:return sc('Auprès d’Ottavia','Ce que la comtesse achète',`Ottavia a fait apporter un petit fauteuil pour vous. Elle laisse Giacomo debout, assez près pour qu’il puisse baiser sa main. Elle attend que les violons couvrent sa voix pour vous parler.

« J’ai besoin d’un service. Quand il sera tout à fait sincère, vous viendrez me rapporter sa phrase exacte. Il me manque une bonne légende pour ma gravure. »

Elle vous offre en échange de vous faire disparaître de l’image.

Au même instant, derrière elle, Giacomo retourne sa tabatière sur le tapis vert. Une pluie de tabac tombe sur les genoux d’un ambassadeur.`,
 q('A','Demander à l’ambassadeur si l’on prise de la même façon à Vienne.',go('Il se lance dans une conférence. Giacomo vous glisse à l’oreille : « Avec vous je vais prendre de très mauvaises habitudes. » Vous l’avertissez du prix qu’Ottavia met à une confidence.',6,15,3,['PRIVATE'],['Ottavia cherche à imprimer une confidence de Giacomo sous la gravure.'])),
 q('B','Prendre la tabatière pour la lui rendre devant tout le monde.',go('« Merci », dit-il fort poliment. L’ambassadeur demande si monsieur Casanova n’a pas les mains un peu moins sûres qu’autrefois.',3,-5,0,['SHOW'])),
 q('C','Accepter l’offre d’Ottavia en demandant à voir le cuivre.',go('Elle vous montre le coin de l’épreuve, où un petit cétacé sert de signature. Vous avez donné votre parole. « Je vous dispense de me faire rire, dit-elle. Je veux la vérité. »',0,-2,0,['BARGAIN','WHALE'],[mark,'Vous avez promis une confidence à Ottavia. Giacomo ne vous pardonnerait pas ce marché.'])),
 test('D','Jeter des confettis par-dessus le tabac et accuser les masques.','rus',7,go('L’ambassadeur éternue de toutes les couleurs. À la faveur du désordre vous racontez à Giacomo l’offre de la comtesse. « Gardons-nous quelque chose pour nous », souffle-t-il.',11,13,3,['PRIVATE'],['La comtesse voudrait imprimer les mots les plus intimes de Giacomo.']),go('Vous recevez le contenu de la tabatière en plein visage. Giacomo vous vient en aide. Vous n’avez pu faire diversion.',4,2)));
 case 4:return sc('Entre deux danses','Un ciel à cinq branches',`La comtesse fait tourner un petit monde autour d’elle. Chaque fois qu’une anecdote arrive à sa chute, elle couvre sa bouche avec un éventail rouge. Au-dessus, dans la loge drapée de velours, un masque blanc se penche.

Giacomo vous parle sans remuer les lèvres.

« Le masque blanc était là quand j’ai vu notre gravure. Remarquez bien ce qu’il fait. Je commence à soupçonner que ma jambe est le fruit d’un travail d’équipe. »

Ottavia déploie à nouveau l’éventail. Une lune de fil d’or brille près de son pouce droit.`,
 q('A','Suivre des yeux le masque blanc.',go('Une pointe d’argent file sur une petite plaque noircie. L’homme dessine. Il attend toujours la fin de la phrase pour lever les yeux.',1,5,0,['SPY'],['Un dessinateur travaille dans la loge rouge.'])),
 q('B','Se placer du côté où l’on ne voit plus la bouche de la comtesse.',go('D’ici, vous pourriez mettre n’importe quel mot sur ses lèvres. Vous le faites. Giacomo manque de s’étrangler avec une amande. « Mon cher nonce, ce chapeau était délicieuse. »',8,6,0,['MOON'],[moon,'Dès que l’éventail cache les lèvres, on peut attribuer la réplique à qui on veut.'])),
 test('C','Emprunter l’éventail sous prétexte d’en décrire les constellations.','int',7,go('Une baleine rouge est imprimée sur le manche. Vous connaissez l’enseigne. Vous rendez le ciel à Ottavia, lune à droite, comme elle le tenait.',5,8,0,['WHALE','MOON'],[moon,mark]),go('Ottavia pince votre doigt entre deux brins. « C’est un ciel privé. »',0,1),{bonus:p.access==='monocle'?1:0,reason:'Lentille du monocle'}),
 p.owned.includes('heather')&&q('D','Monter à la loge et chatouiller de votre bruyère le nez qui dépasse du masque blanc.',go('Un éternuement. Un crayon tombe sur le tapis. La petite baleine rouge des Trois-Mâts apparaît sur le bois. Vous remettez la bruyère à votre boutonnière.',8,4,0,['WHALE','SPY'],[mark]),{hint:'Souvenir de Heathcliff · conservé'}));
 case 5:return sc('Le bal','La scène manquante',`Dans la danse, vous devez vous séparer toutes les huit mesures. À chaque retour, Giacomo vous livre un peu plus de la comédie qu’il écrit.

« Un mari jaloux se cache dans un coffre. »

Huit mesures.

« L’amant, à son arrivée, fait livrer un coffre identique. »

Huit autres. Il revient hilare. Sa main retrouve à votre taille l’endroit exact où elle vous avait laissé un peu de chaleur.

« Je vous épargne la suite. Voilà six mois que je n’ai que ces deux coffres. Et une excellente dernière phrase : “Il faudra donc que j’épouse le menuisier.” »

Il attend votre troisième acte. Le violon repart déjà.`,
 q('A','« L’amant se cache aussi. Les deux hommes s’entendent respirer. »',go('« Oui, oui, je l’ai écrit en mai. » Il le dit gentiment. C’est pire.',5,2)),
 test('B','Lui improviser une fin en huit mesures et en vers.','cha',9,go('Il s’arrête au milieu de la figure. « Recommencez. Par pitié. » Il prend des notes au dos d’une carte de visite en dansant.',15,6,2,['PLAY'],[stage]),go('La rime vous vient une mesure trop tard. Vous l’entendez la prononcer dans le cou d’une autre personne.',4,0)),
 q('C','« Qui livre le coffre ? Donnez-moi le rôle du menuisier. »',go('« Naturellement ! Il est là depuis le début et personne ne le regarde. » Il vous entraîne hors de la danse. « Ma mère était comédienne. En coulisse, j’attendais toujours qu’on ait besoin de quelqu’un pour entrer sans rien dire. »',13,9,2,['PLAY','CARPENTER'],[stage,'Sa meilleure idée naît quand on remarque le personnage oublié dans le décor.'])),
 q('D','« Et si nous nous retrouvions tous les deux dans le même coffre ? »',go('« L’exiguïté ferait bien les choses. » Son regard tient sa promesse une mesure de trop. La comédie est oubliée.',16,0,0,['EASY'])));
 case 6:return sc('La galerie des glaces','Le mauvais côté',`Un miroir de Murano embrasse les deux étages du salon. Dans la glace, la lune d’or passe à gauche. Le dessinateur de la loge travaille à partir de ce reflet. Un assistant vient de lui apporter deux feuilles toutes pareilles.

« Quel côté de mon visage préférez-vous ? » demande Giacomo.

${f.MOON?'La lune, du mauvais côté. Le dessin du graveur, fait à partir du reflet. Quelque chose vous échappe encore.':'Vous écoutez la pointe qui gratte la plaque, puis se tait chaque fois que l’éventail se referme.'}

Le masque blanc se lève. Dans un instant la loge sera vide.`,
 q('A','« Celui que vous n’avez pas encore montré. » Monter examiner les deux feuilles.',go('Il vous précède dans l’escalier. Au passage, il vous montre le petit fanal à baleine rouge du bateau amarré sous la loge. « L’imprimeur des Trois-Mâts. En effet, tout un équipage. »',9,5,0,['WHALE'],[mark])),
 q('B','Prévenir publiquement les invités qu’on les dessine.',go('La moitié du salon se retourne. L’autre moitié prend une pose avantageuse. Le dessinateur s’enfuit. Vous montez à sa loge avec Giacomo.',3,-4,0,['SHOW'])),
 test('C','Lui indiquer du regard une autre sortie pour surprendre le dessinateur à revers.','rus',8,go('Coincé, le jeune homme lâche ses deux feuilles et fuit par l’office. « À peine payé pour un dessin, obligé d’en faire deux ! » Vous gagnez la loge avec les feuilles.',6,10,0,['PAIR'],['On a commandé deux versions de la même scène au dessinateur.']),go('Le dessinateur réussit à gagner l’escalier avant vous. Vous ne trouvez que la loge déserte.',1,1)));
 case 7:return sc('La loge rouge','Une petite vanité',`${f.PAIR?'Vous étalez les deux feuilles sur la banquette.':'Sous le coussin, deux esquisses abandonnées.'} Deux silhouettes très proches. Entre leurs bouches, l’éventail d’Ottavia. En bas de chaque dessin, une ligne au crayon que vous devez approcher de la flamme pour la lire.

Giacomo tire des lunettes de sa poche. Il a juste le temps de les poser sur son nez qu’un rire de femme éclate dans l’escalier.

« Ne riez pas. Il me faut déjà un bon éclairage pour plaire. Et maintenant deux verres de plus pour savoir à qui. »

La poignée de la loge s’abaisse.`,
 q('A','Plier les feuilles, le faire entrer dans la plaisanterie avec les arrivants.',go('Les deux femmes le reconnaissent et le prient de lire leurs lignes de vie à travers ses verres. Il se prête au jeu. Sa main se retire de la vôtre.',6,-6,0,['SHOW'],[secret])),
 q('B','S’installer devant lui et réclamer un coussin à travers la porte entrouverte.',go('On vous promet une grande quantité de coussins. Vous refermez. « À cette distance, je peux encore me passer de lunettes », murmure-t-il. Vous sentez son souffle au creux de votre joue.',9,14,has(3)?0:3,['GLASSES','PRIVATE'],[secret])),
 test('C','Déclamer une scène de jalousie pour décourager les curieux.','aud',8,go('Les pas battent en retraite. « Si le rôle du menuisier est pris, je vous engage comme tragédien. » Il garde ses lunettes pour vous contempler.',13,11,has(3)?0:3,['GLASSES','PRIVATE'],[secret]),go('Quelqu’un croit reconnaître la pièce et entre pour vous souffler la suite. Giacomo doit ranger ses verres à la hâte.',3,0,0,[],[secret])),
 q('D','« Prêtez-les-moi, je n’y vois pas plus que vous. »',go('Il vous les tend. Vous accueillez ensemble les deux femmes, le monde réduit à quelques taches d’or. C’est Giacomo qui vous guide jusqu’au rideau.',7,9,0,['GLASSES'],[secret])));
 case 8:return sc('Au pied du palais','Le choix du batelier',`Sur le papier, les deux légendes sont les mêmes. « Restez. » Aucun nom. En marge, une baleine et l’adresse des Trois-Mâts. Un mot du maître imprimeur au dos des esquisses indique que les premières estampes sont au séchage.

Au débarcadère, deux gondoles attendent. L’une porte une lanterne rouge, l’autre un coussin brodé à vos armes. Le batelier de la seconde paraît vous connaître. Il a même disposé deux coussins à l’avant, bien en vue du palais.

« Ce que j’aime à Venise, dit Giacomo, c’est qu’on peut se croire absolument libre en faisant très exactement ce qu’on attend de vous. »

Vous avez encore deux heures avant la dernière cloche. Il faut voir les gravures avant qu’elles ne soient vendues.`,
 q('A','Monter dans la gondole à vos armes et demander d’aller à l’imprimerie.',go('La gondole prend le chemin des écoliers. Dans chaque embrasure de porte, une tête curieuse se penche. On vous promène comme une paire de lévriers primés.',8,-2,0,['PARADE'])),
 test('B','Couper la route au bateau de l’imprimeur et négocier avec son batelier.','rus',8,go('Vous obtenez la barque de service et la parole du batelier qu’il ramera les yeux fermés. Giacomo lui demande tout de même de les ouvrir pour les ponts.',8,8,0,['OFFSTAGE']),go('Le batelier appelle son patron à pleine voix. Vous finissez dans la gondole à vos armes sous les acclamations.',3,0,0,['PARADE']),{bonus:f.WHALE?2:0,reason:'Marque de l’imprimeur'}),
 q('C','Acheter au batelier son silence et celui de son fils.',go('« Et pour ma belle-mère ? » demande l’homme. Casanova paie en riant. Toute la famille vous accompagne du regard.',8,2)),
 q('D','Retourner le coussin brodé, puis laisser Giacomo faire sa part.',go('Il ouvre les bras vers le palais. « Messieurs, mesdames, où sont les musiciens ? » Les curieux refluent vers l’orchestre. Vous hélez une gondole de louage qui passe sous le pont. Quand il saute à bord, il a le souffle court et l’air enchanté.',10,12,0,['OFFSTAGE'],['Il a honoré votre signe quand c’était à son tour de vous soustraire aux regards.']),free(f.PACT,'Une convention à deux')));
 case 9:return sc('Sous le pont','L’espace d’un baiser',`${f.PARADE?'Enfin la dernière fenêtre s’éteint. Le batelier se met à siffler.':f.OFFSTAGE?'Pour la première fois depuis le bal, personne ne cherche à voir vos visages.':'Le palais disparaît derrière un coude du canal.'}

Giacomo se penche pour vous dire tout bas ce qu’il a l’intention de faire à Ottavia.

Il s’arrête à mi-chemin.

« Il se produit généralement à cet instant une petite collision. La gondole heurte une marche, vous perdez l’équilibre, je vous reçois dans mes bras. Pour une pièce de plus, le batelier fait tomber la lanterne dans l’eau. »

Le batelier tousse. Giacomo lui donne une pièce.

« Pour ne rien faire », précise-t-il.

La lanterne demeure à sa place. Vous aussi. Il est tout près. Sur l’eau noire, vos deux reflets s’embrassent déjà.`,
 q('A','« Laissez la lumière. J’aimerais voir à quel moment vous fermerez les yeux. »',go('Il les garde ouverts longtemps, par esprit de contradiction. Vous effleurez sa lèvre du pouce. C’est à ce moment-là. Quand vous l’embrassez, il est encore en train de sourire.',16,6,5,['LIGHT'],['Il a payé le batelier pour que vous puissiez décider vous-même du premier geste.'])),
 q('B','Payer le supplément pour la chute de la lanterne.',go('Le batelier exécute un chef-d’œuvre. Giacomo vous rattrape, vous embrasse et vous redresse en un seul mouvement. Vous vous demandez à quel moment il a pu remettre son chapeau.',18,0,0,['EASY'])),
 test('C','« J’ai une autre fin à proposer. » Retourner sa main et embrasser l’intérieur du poignet.','mys',8,go('Sous vos lèvres, son pouls accélère franchement. Il essaie de retirer sa main pour vous toucher à son tour. « Encore un instant », demandez-vous. Il vous le donne.',17,6,5,['PULSE']),go('Les pointes de sa manchette vous chatouillent le nez. Vous éternuez. Il vous prête un mouchoir encore tiède et vous le gardez.',6,4)),
 q('D','« Votre plan pour Ottavia, Giacomo. Vous en étiez à la partie intéressante. »',go('« Dieu merci. J’ai eu peur que vous vous jetiez sur moi. » Il est suffisamment déçu pour que cela vous plaise. Il propose de demander à l’imprimeur ce qui déclenchera le tirage.',9,7,0,['DELAY'])));
 case 10:return sc('Aux Trois-Mâts','Le prix du papier',`Le bateau vous dépose sous l’enseigne de la baleine. Dans l’atelier, une jeune femme suspend des feuilles à des fils tendus. Vous vous baissez pour passer sous votre propre portrait.

« Monsieur Casanova ! Vous venez corriger les épreuves de vos livres, comme d’habitude ? »

La main de Giacomo se resserre sur sa canne.

« Lucia est mon imprimeuse, dit-il. Je reconnais ce dessin. C’est le frontispice d’une comédie que je lui ai apportée en janvier. Nos deux visages ont été ajoutés depuis. »

Lucia découpe une feuille d’un coup d’ongle.

« J’ai montré votre manuscrit à Ottavia. Il fallait bien vous trouver un mécène. J’ignorais qu’elle en ferait un jeu. »`,
 q('A','Accuser Giacomo d’avoir tout préparé, depuis les dés jusqu’au pont.',go('« Jusqu’à mardi dernier, je ne savais même pas votre nom. » Il laisse la canne contre une chaise et ouvre le fameux tiroir.',1,-9,0,['BLAME'])),
 q('B','Demander à Lucia comment se terminait la pièce de Giacomo.',go('« Le séducteur restait tout seul sur scène avec une réplique dont il ne savait que faire. Alors il disait “Restez” au public. » Elle tire du tiroir un manuscrit intitulé Le Pari. « Aucun acteur n’a jamais voulu finir le spectacle en jouant de dos. »',5,9,4,['SCRIPT'],['Dans sa pièce inachevée, Giacomo adresse le dernier mot au public. Ottavia l’a transformée en pari.'])),
 test('C','Retrouver dans le tiroir la page à laquelle l’encre a le plus souffert.','int',8,go('À force de repentirs, la plume a percé le papier après « Restez ». En marge, vous lisez « Il s’adresse au public ». En face, un dessin à l’encre montre tout un parterre qui lui tend les bras.',5,11,4,['SCRIPT'],['Dans Le Pari, Giacomo voulait que le séducteur supplie le public de rester.']),go('Une brassée de feuilles s’éparpille sur le sol. Il faut trois minutes pour reclasser les deux premiers actes. Le dernier manque.',2,0),{bonus:f.CARPENTER?2:0,reason:'Comédie des coffres'}),
 q('D','Rester près de lui et lui laisser le temps de s’expliquer.',go('« C’était une petite histoire sur un homme qui avait fini par vouloir séduire tout un théâtre. Je n’avais pas prévu d’y jouer mon propre rôle. » Il ne vous regarde pas en le disant.',7,9,0,['THEATRE'])));
 case 11:{
 const twins=go('Lucia place côte à côte les deux estampes que vous avez choisies. Dans l’une, c’est vous qui dites « Restez ». Dans l’autre, c’est lui. Même pli de manche, même bouche cachée derrière le même éventail. Les deux portent la date de la veille et le sceau de la comtesse, vendu avec chaque souscription. Vous emportez les épreuves avec l’accord de Lucia.',4,8,4,['TWINS'],['Il existe deux dénouements imprimés avant la fin du bal. Ottavia a vendu les deux versions de votre défaite.']);
 return sc('La presse','Auquel des deux ?',`La commande est signée Ottavia. Deux cents portraits vendus d’avance aux joueurs. À chacun, la comtesse a garanti que son protégé gagnerait. La preuve, leur a-t-elle dit, c’est qu’elle a vu la gravure de la victoire. Lucia veut être payée. Elle vous autorise à emporter une seule paire d’épreuves pour convaincre la comtesse de régler sa facture.

Sur une table, quatre paquets. Des couples masqués, un dé sur le tapis vert et, chaque fois, le mot « Restez » dans un petit ruban qui désigne la bouche de la personne qui parle.

Si vous montrez qu’elle a fait imprimer deux victoires incompatibles, les parieurs pourront réclamer leurs mises.

${f.MOON?'La lune d’or court d’un côté à l’autre des gravures. Dans un miroir, elle change de côté.':'Une étoile de plus ou de moins, un poignet déplacé, une image vue dans un miroir. Tout est fait pour vous troubler.'}`,
 q('A','Comparer votre profil droit au gauche de Giacomo.',go('Les dessins sont fort ressemblants. Mais ce sont deux couples différents. Il vous faudra compter sur votre éloquence.',4,1,0,['MISS'])),
 q('B','Prendre la même scène et son reflet parfait, lune à droite puis à gauche.',go('Vous avez pris deux états d’une seule image inversée. Le ruban désigne toujours la même personne. Lucia hausse les épaules. « Votre choix. »',1,1,0,['MISS'])),
 q('C','Prendre deux images où la lune reste du même côté et où seul le ruban change de bouche.',twins),
 test('D','Suivre dans le registre les deux acomptes de la comtesse.','rus',9,twins,go('Le registre est en chiffres. Vous prenez les feuilles glissées entre les deux pages. Deux fois la même défaite, malheureusement la vôtre.',0,2,0,['MISS']),{bonus:f.PAIR||f.DICE?2:0,reason:'Double commande'}));
 }
 case 12:return sc('Derrière l’imprimerie','Le jeudi sans histoire',`Lucia doit fermer. Elle vous fait attendre la gondole dans la cuisine. Il reste sur la table deux œufs, de la farine et ce qu’il faut de beurre pour décider Giacomo à retrousser ses manches. Pendant que les biscuits dorent, Lucia pose une chocolatière entre vous.

« Ma mère savait faire tenir une salle entière dans le creux de sa main. Le jeudi, elle dormait tard. Je faisais du chocolat en espérant que l’odeur la réveillerait. »

Il s’est mis de la farine sur le nez. Vous le lui dites. Il en ajoute un peu.${has(5)?' Vous en ôtez du pouce une pincée tombée plus bas, dans le V de sa chemise. Il s’immobilise. « Il doit en rester. » Vous en cherchez ensemble.':''}

« Aujourd’hui encore, le jeudi, je prépare deux tasses à huit heures. Les gens qui sortent de chez moi se couchent à cette heure-là. Ceux qui viennent m’entendre raconter ma vie arrivent à midi. »

Il vous tend une tasse de chocolat. L’anse est cassée. À votre façon de la tenir à deux mains, Lucia vous en fait cadeau.`,
 q('A','« Qu’est-ce que vous faites entre huit heures et midi ? »',go('« J’attends que quelqu’un arrive sans avoir besoin d’une histoire. » Il sourit dans sa tasse. Vous videz la vôtre et la retournez sur la soucoupe. « Attention, dit-il. Chez moi, cela veut dire qu’on reviendra faire la vaisselle. » Vous la laissez ainsi.',6,15,6,['CUP','EARLY'],[kitchen,code])),
 q('B','« Voilà la fin de votre pièce. Un homme, deux tasses et personne. »',go('« C’est excellent. » Il l’écrit au crayon sur sa manchette. La conversation qui s’annonçait vient de devenir une séance de travail.',9,0,0,['WRITER'],['Quand il a parlé de ses jeudis, il ne cherchait pas une idée pour sa pièce.'])),
 test('C','Lui faire assez de place sur le banc pour qu’il n’ait plus à vous faire rire.','emp',8,go('Il reste assis sans parler. Enfin, il retourne sa tasse. « Cela veut dire qu’on reviendra faire la vaisselle. Je viens d’inventer cette règle. » Il vous confie combien il aimerait, un jeudi, qu’on sonne à huit heures.',9,16,6,['CUP','EARLY'],[kitchen,code]),go('Le silence l’inquiète. Il le remplit avec une anecdote très drôle où il est question de bottes, d’un évêque et d’un perroquet. Vous préféreriez savoir à qui est destinée la seconde tasse.',5,2)),
 q('D','« Je me demande ce qu’on donnerait pour ce petit portrait de vous. »',go('Il essuie le bout de son nez. « Je vous donne volontiers la farine. Le reste, je le garde. » Il remet ses manchettes.',0,-8,0,['PRICE'])));
 case 13:{
 const win=(text,flag,a,c)=>({...go(text,a,c,0,[flag],['La comtesse rend les mises. Lucia sera payée et les deux portraits retirés de la vente.']),win:true});
 const stopped=go('Le salon se contente de siffler. Giacomo prend à sa charge la facture de Lucia et lui rachète les planches. La vente est arrêtée, mais la comtesse conserve les mises.',2,3,0,['COST']);
 return sc('Retour au bal','Une salle entière',`Vous confiez la tasse au vestiaire et regagnez le salon à la dernière danse. Ottavia ouvre son éventail.

« Nous attendons votre dernier mot, Giacomo. »

Il prend l’éventail rouge qu’elle lui tend et se tourne vers vous. Sa main hésite. ${f.GLASSES?'Les petits caractères sur les gravures, les lunettes qu’il cache. Vous comprenez qu’il ne pourra pas lire les légendes depuis l’estrade.':'Le maître de musique lève déjà son archet pour la dernière cloche.'}

${f.BARGAIN?'Ottavia vous rappelle la confidence promise. Giacomo ignore encore votre marché.':f.PACT?'Entre ses doigts, l’éventail pivote. La lune se retrouve la tête en bas.':'Pour la première fois de la soirée, il aurait besoin qu’on lui souffle sa réplique.'}

Que ferez-vous de ce public ?`,
 q('A','Livrer à Ottavia le secret des deux tasses en échange de votre portrait.',go('La comtesse tient parole et vous donne votre cuivre. Le jeudi, tout Venise saura désormais où se faire servir le chocolat. Giacomo vous salue de très loin.',0,-35,0,['SOLD'])),
 q('B','Montrer les deux épreuves. Revendiquer haut et fort la victoire sur Casanova.',win('On vous porte en triomphe. La comtesse rembourse les parieurs et paie Lucia pour détruire les cuivres. « Vous avez un talent remarquable pour les rôles principaux », dit Giacomo en vous cédant la place.','VICTOR',11,-4),free(f.TWINS,'Deux gravures contradictoires')),
 test('C','Mettre Ottavia au défi de relancer ses dés devant les parieurs.','aud',9,win('Les deux cinq font merveille. En quelques minutes Ottavia renonce aux paris, paie Lucia et fait retirer la série. Giacomo vous aide à distribuer les bourses. Aucun de vous n’a prononcé le mot attendu.','RESCUE',8,9),stopped,{bonus:f.DICE?2:0,reason:'Les deux cinq'}),
 q('D','Retourner les gravures vers le parterre et souffler à Giacomo de jouer sa pièce jusqu’au dernier mot.',win('Vous faites circuler les épreuves. Quand le public commence à gronder, Giacomo saute sur une chaise. « Messieurs, mesdames, vous qui alliez partir avec deux versions de la vérité… Restez ! »\n\nIl s’adresse à eux. Ni vous ni lui n’avez perdu. Le public exige le remboursement des mises. Ottavia cède, règle Lucia et renonce aux gravures. À la dernière cloche, Giacomo passe la main derrière votre dos et cherche la vôtre.','CURTAIN',10,14),free(f.TWINS&&f.SCRIPT,'Les deux épreuves et la dernière réplique originale')),
 q('E','Lui dire « Restez » avant qu’il ait à le faire.',go('Vous perdez votre dé. Dans le vacarme des applaudissements, il vous demande tout bas : « Vous vouliez que je reste ou que vous ayez le beau rôle ? » Il rachète les gravures pour les soustraire aux curieux.',7,2,0,['LOSE'])));
 }
 case 14:{
 const privateBond=f.PRIVATE&&f.GLASSES&&!f.SOLD&&!f.PRICE&&!f.BARGAIN;
 const open=has(2)&&has(3)&&has(5)&&has(6)&&r.locks.length>=5;
 const love=privateBond&&open&&r.a>=82&&r.c>=78&&f.CUP&&f.OFFSTAGE&&(f.CURTAIN||f.RESCUE);
 const exceptional=love&&r.locks.length===6&&r.a>=95&&r.c>=90&&f.PACT&&f.CURTAIN&&!f.SHOW;
 const hint=f.SOLD||f.PRICE||f.BARGAIN?'Une confidence ne se met pas aux enchères, même pour sauver votre réputation.':!f.PRIVATE?'Un soir de bal, quelques grains de tabac sur les genoux d’un ambassadeur suffisent à éprouver une alliance.':!f.GLASSES?'Repensez à la loge rouge. Ce qui lui coûtait n’était pas de mal voir. C’était d’être vu à cet instant.':!has(2)?'Il attendait un partenaire pour sa comédie. Essayez de monter sur scène avec lui.':!f.OFFSTAGE?'Quelle gondole auriez-vous choisie si vous aviez vraiment voulu semer les spectateurs ?':!has(5)?'Sous le pont, il avait payé le batelier pour que rien ne vous oblige à vous rapprocher.':!f.CUP?'Le jeudi, il y a quatre heures dont il ne fait jamais le récit.':!f.CURTAIN&&!f.RESCUE?'Pouvez-vous faire tomber le pari sans faire de lui le perdant ?':!open||r.a<82||r.c<78?'Il faut au moins cinq serrures avant l’aube, 82 d’attirance et 78 de confiance. Retrouver sa confiance demande davantage qu’une belle réplique.':!exceptional?'Pour la fin la plus rare, il faut avoir ouvert les six premières serrures, convenu d’un signe, évité de le mettre en spectacle et trouvé comment jouer la dernière scène à deux.':'Vous souvenez-vous de ce qu’on fait d’une tasse vide ?';
 const end=(n,endTitle,text,after,privateText)=>({end:n,endTitle,text,epilogue:after+(n<5?'\n\nÀ la relecture · '+hint:''),...(privateText?{privateText}:{})});
 const part=end(1,'Un très joli rôle','« Je ne vous oublierai jamais. » Trois portes plus loin, vous l’entendez adresser le même adieu à quelqu’un d’autre.','Vous retrouvez un jour cette révérence dans une comédie. La salle rit. Vous aussi, finalement.');
 const friend=end(2,'À quatre mains','« Je vous réserve une loge. Et le droit de siffler le troisième acte. » Il vous demande où envoyer les épreuves.','Le soir de la première, le menuisier entre sur scène. Il ne dit rien. C’est lui qu’on rappelle.');
 const night=end(3,'Venise jusqu’à midi','« J’ai encore quelques heures devant moi. Et vous ? » Il attend votre oui avant de vous entraîner à l’étage.','À midi, une barque vous attend. Sur le coussin, un petit billet. « Vous aviez raison pour la jambe. La vôtre est mieux. »','Il enlève son habit et vous laisse défaire le nœud de sa cravate. Un geste suffit à lui donner un autre visage. « Je crois que je préfère celui-ci. » Il appuie ses lèvres dans le creux de votre poignet. « Gardez-le pour vous. »\n\nVous lui offrez l’autre poignet. Il en défait le bouton avec les dents et vous regarde par-dessus la dentelle. « J’aurais dû faire coudre davantage de boutons. » Vous ouvrez son gilet. « Vous en avez encore sept. »');
 const silk='Au seuil de sa chambre, il s’arrête. « Ce que je vais vous dire est malheureusement très ordinaire. » Vous attendez. « J’ai envie de vous. »\n\nVous l’attirez contre vous par les revers de son habit. « Vous pourriez le redire. Un peu moins fort. »\n\nIl trouve, juste sous votre oreille, l’endroit où la même phrase, chuchotée cette fois, vous fait fermer les yeux. Votre main glisse entre le gilet brodé et le lin de sa chemise. Il en oublie de donner le tour de clé. Vous vous en chargez.';
 const bond=end(4,'La tasse ébréchée','« Jeudi, huit heures. Sonnez deux fois. Il se pourrait que je sois en train de rater quelque chose sur le feu. » Il laisse son dé dans votre main et vous propose de monter.','Le jeudi suivant, vous apportez la tasse de Lucia. Il a passé la matinée à lui faire une anse de fil de cuivre. Il faut trois tentatives avant de pouvoir boire sans en rire.',silk);
 const star=end(5,'Avant la première histoire','Il retourne sa tasse à côté de la vôtre. « Alors il faudra bien que je vienne chez vous, moi aussi. »\n\nIl tire de son gilet le dé de nacre, le pose sur la soucoupe et le pousse vers vous. « Pour une fois, j’aimerais beaucoup qu’on ne sache pas comment cela s’est terminé. »\n\nVous acceptez sa main pour monter l’escalier.','Le jeudi, à huit heures moins cinq, vous trouvez Giacomo en robe de chambre et lunettes, dormant à la table de la cuisine. Il a veillé pour ne pas manquer votre arrivée.\n\nVous remettez le chocolat à chauffer. Dans son sommeil, il tend la main vers votre chaise pour vérifier que vous y êtes.\n\nDe toutes les histoires qu’il a racontées sur lui, celle-ci est restée à vous.','Au pied du lit, vous remettez à Giacomo le dé qu’il vous a offert. « Un baiser pour chaque point ? » Vous acceptez. Il tire un cinq.\n\nLa paume, le pli du coude, l’épaule que vous dégagez en faisant glisser le lin blanc. Au quatrième, dans le creux de sa gorge, il vous serre la taille si fort que le dé roule sous le lit.\n\nVous redressez la tête. « Combien ? »\n\nIl effleure du pouce le bord de vos lèvres. « Je vous donne ma parole que je n’en ai pas la moindre idée. »\n\nVous recommencez. Cette fois, c’est lui qui compte.');
 return sc('L’aube · Le balcon','La dernière réplique',`Les invités sont partis. Il reste quelques miettes de biscuits, deux tasses et un homme qui a déboutonné le col de sa chemise.

${f.SOLD?'« J’aurais dû vous demander ce que la comtesse vous offrait. » Il ne vous regarde plus.':f.VICTOR?'« Vous avez gagné votre public. Vous allez voir comme il est exigeant. »':f.LOSE?'Il fait rouler les deux dés dans sa main. « Vous désirez toujours que je reste ? »':'« Je vous préviens, dit Giacomo. Le jour me rend beaucoup plus difficile à séduire. »'}

La cloche a sonné. Plus rien ne vous oblige à choisir vos mots. C’est peut-être le moment le plus dangereux de toute la nuit.`,
 q('A','« Restez. »',has(5)&&!f.SOLD&&r.a>=58?night:part),
 q('B','Lui proposer un souper jeudi, après le théâtre, pour terminer sa comédie.',has(2)&&!f.SOLD?friend:part),
 q('C','Retourner la tasse. « Jeudi, huit heures. Je ferai la vaisselle. »',exceptional?star:love?bond:f.SOLD?part:r.c>=40?friend:part),
 q('D','« Si vous voulez vraiment me revoir, il faudra me le demander. »',!f.SOLD&&has(5)&&r.a>=64?night:part),
 q('E','« Jeudi, avant que le chocolat ne refroidisse. J’apporterai le pain. »',love?bond:f.SOLD?part:r.c>=40?friend:part),
 q('F','Lui laisser le dernier mot et partir sans vous retourner.',part));
 }
 }
}
