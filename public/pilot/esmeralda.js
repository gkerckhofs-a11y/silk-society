'use strict';
// Le deuxième nom · Paris, 1848. Le bal et la romance ont chacun leur dénouement.
function esmeraldaScene(r,p){
 const i=Number(r.scene.slice(1)), f=r.flags, has=n=>r.locks.includes(n);
 const id=n=>'S'+String(n).padStart(2,'0');
 const sc=(timeLabel,title,body,...choices)=>({timeLabel,title,body,art:id(i),choices:choices.filter(Boolean)});
 const go=(text,a=0,c=0,key=0,flags=[],clues=[])=>({next:id(i+1),text,a,c,locks:key?[key]:[],flags,clues});
 const q=(id,label,ok,more={})=>({id,label,ok,...more});
 const test=(id,label,stat,dc,ok,fail,more={})=>q(id,label,ok,{stat,dc,fail,confidence:stat==='emp',imageTest:stat==='int',...more});
 const need=(v,why)=>({locked:v?false:why});
 const lesson='Djali met trois semaines à apprendre un prénom. Le second sachet de lettres est encore fermé.';
 const step='Deux coups de talon, puis deux temps de silence. Esmeralda laisse à l’autre le plaisir de répondre.';
 const task='Pour décrocher les trois engagements, La Traversée doit faire danser les trois pontons avant le dernier coup de cloche.';
 const promise='Le tambourin doit rester entre mes mains jusqu’à l’aube. Esmeralda viendra le reprendre en personne.';
 const windowSeat='Le dimanche à neuf heures, la table du fond, près de la fenêtre. Elle commande deux cafés pour qu’on lui laisse la chaise en face.';
 const truth='Elle a aimé Phœbus. Il a fait applaudir en public les mots qu’elle lui réservait. Elle a rompu au premier rappel.';
 const bells='Quasimodo donnera trois coups de cloche. Du dernier ponton, on voit les bras des danseurs par-dessus les chapeaux.';
 const mirror='Pour franchir la distance, le premier rang se tourne vers le suivant et lui passe le pas. La danse voyage à reculons.';
 const privateSign='Deux petits coups du bout des doigts, à l’intérieur du poignet. Une invitation que personne d’autre ne peut voir.';
 switch(i){
 case 0:return sc('Paris · Bal des Fous','Le prix du premier rang',`« Si vous continuez à regarder ma bouche, vous allez manquer le meilleur. »

Esmeralda se penche au bord de la scène. Une étoile de cuivre s’est prise dans ses boucles. À chaque souffle, la pierre blonde à son cou se soulève au bord de la dentelle noire. Vous remontez sagement les yeux. Elle a grand-peine à retenir son sourire.

Depuis un mois, la danseuse passe chaque matin devant votre atelier de gravure, quai aux Fleurs. Demain à midi, vous partez installer une presse à Rouen. Il a fallu attendre la veille du départ pour qu’elle vous invite à son bal. Au premier rang, comme promis.

Au balcon, on parie sur le nom que sa chèvre blanche va écrire ce soir. Djali renverse un sac de lettres en buis. Les vôtres. Vous reconnaîtriez entre mille ce P dont la boucle ferme mal.

— Alors ? Vous regardez quoi, maintenant ?`,
 q('A','« Le P. Il est affreux. Je vous le referai demain. »',go('« À la bonne heure. Il aura fallu que je découvre mes épaules pour qu’on se décide à me rendre justice. » Elle vous fait signe d’approcher.',5,5)),
 q('B','« J’hésite encore. Auriez-vous l’obligeance de répéter la question ? »',go('Elle s’accroupit pour vous la répéter à l’oreille. Ses lèvres effleurent votre peau sur le dernier mot. « Voilà. À présent nous avons manqué le meilleur tous les deux. »',12,5,1,['REPEAT'])),
 test('C','Faire rire la salle aux dépens de votre propre distraction.','cha',6,go('« Pourriez-vous demander à la chèvre de danser ? J’aimerais voir mademoiselle épeler. » Esmeralda s’agenouille aussitôt et choisit trois lettres. O, U, I.',14,4,1),go('Le dernier rang crie qu’il n’entend rien. « C’était pour moi », dit-elle avec une indulgence terrible.',2,2)),
 q('D','Lui tendre votre lorgnon pour juger de la chose à votre place.',go('Elle examine votre bouche avec le plus grand sérieux. « Je vois fort bien le problème. » Elle vous rend le lorgnon, beaucoup moins sûre de son aplomb.',11,6,1),need(p.owned.includes('monocle'),'Monocle d’écaille')));
 case 1:return sc('Au bord de la piste','Un nom au balcon',`Du sabot, Djali aligne les dernières tablettes. La salle se lève pour lire.

PHŒBUS.

Le capitaine au premier balcon salue comme si le mot lui avait coûté un grand effort. On réclame le baiser. Esmeralda embrasse sa chèvre.

Il y a trois semaines jour pour jour, vous lui avez vendu deux alphabets complets. Elle vous a même fait signer les boîtes de votre prénom. Le premier tient dans ce petit sac rouge. Le vert, à sa ceinture, est toujours fermé.

Dans votre poche, vous froissez le billet pour Rouen. Pour la première fois, le voyage vous paraît mal choisi.`,
 q('A','« Le capitaine a donc droit au baiser quand la chèvre est malade ? »',go('Elle noue le cordon du sac rouge. « Vous pourriez le lui demander. Il adore parler de lui. »',5,0)),
 test('B','Deviner ce qu’elle cache dans le sac vert en observant l’usure du cordon.','int',7,go('Le fil de soie est presque scié. « Matin et soir, depuis trois semaines », admet-elle. « C’est le temps qu’il faut à Djali pour apprendre un nom. » Elle vous prend le menton. « Défense de tricher. Et votre prénom, combien de lettres ? » Vous les comptez à son oreille.',7,10,1,['COUNT'],[lesson]),go('Votre doigt accroche la soie. Esmeralda récupère le sachet. « Vous me laissez encore un secret ou deux ? »',2,-2),{bonus:p.access==='monocle'?1:0,reason:'Monocle'}),
 q('C','« Combien de temps vous a-t-il fallu pour lui apprendre son nom ? »',go('— Trois semaines.\n— Quel dommage…\n— Pourquoi donc ?\n— Je comptais repartir demain.\n\nEsmeralda vous dévisage, puis sourit.\n\n— Combien de lettres comporte votre prénom ?\n\nVous les comptez à son oreille. Elle vérifie sur ses doigts, comme si elle en connaissait déjà le nombre.',10,8,1,['COUNT'],[lesson])),
 q('D','Applaudir Djali et lui offrir le sucre de votre café.',go('« Voilà enfin quelqu’un qui paie l’artiste. » Djali inspecte aussitôt vos autres poches. Sa maîtresse vous aide à sauver votre billet pour Rouen.',3,8)));
 case 2:return sc('La piste · Dix heures','Un temps de trop',`Une polka emporte les chaises et les bonnes manières. Esmeralda vous entraîne dans le cercle. Sa main se pose à votre taille. La vôtre hésite.

« Un peu plus bas, si vous tenez à ce que je puisse respirer. »

Elle vous guide du bout des doigts jusqu’au creux de ses reins. Vous sentez sous le velours le départ de la figure avant même qu’elle ait bougé les pieds. Deux coups de talon. Elle s’immobilise contre vous pendant deux temps entiers. Déjà la musique recommence.

La troisième fois, elle lève un sourcil.`,
 q('A','Lui répondre du talon dans le silence qu’elle vous laisse.',go('Votre premier coup est juste. Le second tombe sur son soulier. Elle éclate de rire sans desserrer son étreinte. Au tour suivant, vos deux corps savent très exactement ce qu’ils font.',15,6,2,['STEP'],[step])),
 test('B','La faire tourner assez vite pour soulever ses jupes et vos deux réputations.','aud',7,go('Elle ressort du tour, une boucle sur les lèvres. « Encore. » Cette fois, c’est elle qui vous renverse en arrière. On vous retient de justesse.',18,2,2),go('C’est la nappe qui tourne. Vous sauvez le vin. Elle sauve le violoniste.',5,0)),
 q('C','Lui demander de vous compter les pas tout contre l’oreille.',go('« Un, deux… à vous. » Sa voix vous fait manquer le départ. Ce n’est qu’à la quatrième reprise qu’elle se rend compte que vous le faites exprès.',9,7,2,['STEP'],[step])),
 q('D','Garder la pose pour le dessinateur du journal.',go('Il croque admirablement votre profil. Sur le dessin, Esmeralda regarde déjà ailleurs.',5,-2)));
 case 3:return sc('Café de la Cour des Miracles','Une affiche pour deux',`Dans la cour du café, on soupe sous les becs de gaz. Une affiche circule entre les assiettes.

LE BAISER DU CAPITAINE. À L’AUBE SUR LE QUAI.

« Qui donc va faire danser les gens de mes trois pontons avec un seul baiser ? » demande Mme Roussel, la patronne des bals flottants.

Esmeralda lui prend son crayon et barre le titre. Elle écrit à sa place « La Traversée ».

— Ma danse. À chaque ponton qui se met à danser avant le dernier coup de cloche, vous m’accordez un dimanche de bal.

— Trois pontons, trois dimanches. Marché conclu.

Sous la table, un genou frôle le vôtre. « On vient de m’acheter ma première danse. J’ai envie de faire une bêtise. »`,
 q('A','Lui proposer un baiser au beau milieu de l’affiche.',go('Elle roule l’affiche en cornet et vous embrasse à travers. Le baiser court sur le papier. Au moins celui-là ne fera pas la une.',10,2,0,[],[task])),
 q('B','Négocier un quatrième dimanche si la patronne se met à danser.',go('Mme Roussel montre sa jambe de bois. « Le quatrième, je le garde pour mes amants. » Esmeralda manque d’avaler son verre.',7,6,0,[],[task])),
 test('C','Faire disparaître l’affiche sous le nez de Phœbus.','rus',6,go('Vous la glissez dans son propre chapeau. Quand il se couvre, le baiser du capitaine lui descend sur les yeux. Esmeralda vous entraîne derrière le comptoir avant de céder au fou rire.',11,6,0,['LAUGH'],[task]),go('Il vous signe une dédicace avec une bienveillance exaspérante.',1,1,0,[],[task])),
 q('D','« Filez sous la table. Je vous rejoins. »',go('Entre les bottines et les bas de soie, elle vous tend la main. « Vous savez ce que ça fait de signer sa première affiche à vingt-quatre ans ? » Sa paume tremble dans la vôtre. Vous restez là jusqu’à ce qu’elle cesse.',8,10,0,['TABLE'],[task])));
 case 4:return sc('Le vestiaire','En dépôt',`Sur le velours du comptoir, elle pose un tambourin au ruban vert.

« J’en ai un neuf à la maison. C’est avec celui-ci que j’ai appris à danser. »

Elle a surpris le régisseur en train de le faire porter dans la loge du capitaine. C’est ainsi que commence leur ancien numéro. Phœbus lui rend le tambourin au prix d’un baiser.

« Gardez-le jusqu’à l’aube. Je viendrai le chercher moi-même. Même si c’est moi qui vous envoie quelqu’un, méfiez-vous. J’ai une signature très facile à imiter. »`,
 q('A','Laisser l’instrument au vestiaire et prendre le ticket.',go('La préposée détache le numéro douze. « Je vais le retenir, dit Esmeralda. C’est aussi le numéro de la loge du capitaine. » Elle glisse le ticket dans votre poche.',0,2,0,['TICKET'])),
 q('B','Passer la main dans le ruban. « Il faudra me le dénouer. »',go('Elle fait le nœud elle-même. La soie glisse sur l’intérieur de votre poignet. « Comme ça, je suis certaine de vous revoir. » Elle garde votre main une seconde de plus qu’il ne faut.',9,13,0,['GUARD'],[promise])),
 test('C','Trouver une cachette dans la doublure de votre manteau.','rus',6,go('Elle noue le ruban à votre poignet et referme un à un les boutons sur l’instrument. « Défendu de rire. On vous entendrait jusqu’à Rouen. »',8,13,0,['GUARD'],[promise]),go('À votre premier pas, toutes les cymbalettes tintent. Elle noue le ruban à votre poignet. Vous porterez le tambourin sous le bras. Elle vous confie le soin d’inventer une explication.',3,7,0,['GUARD'],[promise])),
 p.owned.includes('die')&&q('D','Lui confier le dé de nacre de Casanova en gage.',go('Elle fait rouler le dé dans votre paume. « Cinq. Cinq minutes de plus avec vous avant le départ. » Elle vous rend le dé et noue le ruban à votre poignet.',12,13,0,['GUARD','DIE'],[promise])));
 case 5:return sc('La table du fond','Deux cafés',`Vous connaissez cette fenêtre. De l’autre côté de la rue, on aperçoit votre établi.

« Vous travaillez même le dimanche », constate Esmeralda.

Elle rompt un pain chaud et vous donne le talon. À côté du couvert attend une seconde tasse, retournée sur sa soucoupe.

— Tous les dimanches, à neuf heures, je commande deux cafés. Sinon on m’enlève la chaise.

— Et qui attendez-vous ?

Elle fait mine de réfléchir.

— Quelqu’un qui finira bien par lever le nez de son travail.`,
 q('A','« À quelle heure, le dimanche, perdez-vous patience ? »',go('« Neuf heures cinq. Après, je bois les deux. » Elle déchire la mie en tout petits morceaux. « Dimanche dernier, j’ai attendu jusqu’à dix heures. » Vous ramassez une miette au coin de ses lèvres. Elle ne bouge plus.',10,10,0,['COFFEE'],[windowSeat])),
 q('B','« Laissez la chaise au capitaine. Je saurai bien où m’asseoir. »',go('Elle rit, puis touche le dossier de la chaise vide. « J’aurais pourtant aimé vous voir là. »',10,-2)),
 test('C','Lui dire pourquoi vous avez déplacé l’établi devant la fenêtre.','emp',6,go('« Pour me voir danser ? » Vous secouez la tête. « Pour vous voir rentrer le pain sous le bras, les cheveux en bataille. » Elle vous apprend le prix exact de six cafés gaspillés pour vous.',8,14,0,['COFFEE'],[windowSeat]),go('Le garçon croit que vous commandez du café. Quand il revient, la conversation a pris un tour beaucoup plus convenable.',3,4)),
 q('D','Lui céder la meilleure moitié du pain.',go('Elle en fait deux parts égales et pose la vôtre sur la soucoupe. Vous mangez en regardant les amoureux se disputer dans la rue.',3,6)));
 case 6:return sc('La sortie des artistes','Le capitaine',`Phœbus vous attend sous la marquise. Le billet de votre traversée dépasse de votre poche. Il en lit la destination à voix haute, puis vous ouvre la portière de sa voiture.

« Esmeralda, ma chère, à votre place je me méfierais des gens qui prennent un billet de bateau avant de faire la cour à quelqu’un. »

Il retire un gant, doigt après doigt.

« Et vous, méfiez-vous des femmes qui font écrire le nom d’un autre homme tous les soirs. »

Esmeralda se tourne vers vous. « Il a raison sur un point. J’aimerais savoir quand vous aviez prévu de m’annoncer la durée de votre absence. »`,
 q('A','Inviter le capitaine à régler la question à l’épée.',go('« Demain à midi ? » suggère Phœbus. Esmeralda referme la portière sur lui. « Les hommes que j’invite à danser ont décidément beaucoup de mal à tenir l’heure. » Vous précisez que vous partez huit jours.',6,-8,0,['DUEL'])),
 test('B','Obtenir du capitaine qu’il vous prête sa voiture pour la semaine de votre absence.','cha',8,go('« Huit jours ? s’écrie-t-il. C’est tout ? » La portière claque. Elle en rit encore en vous prenant le bras.',13,5,0,['WEEK']),go('« Huit jours à Rouen, cela vous laisse le temps d’apprendre à conduire. » Il salue Esmeralda. La voiture s’éloigne.',2,0),{higher:true}),
 q('C','« Huit jours. Et depuis le début de la polka, j’essaie de les réduire à sept. »',go('« Gardez le huitième. Si vos caractères sont de travers, on m’en voudra à Rouen. » Elle rabat la capote de la voiture pour que le capitaine puisse vous regarder partir à pied, bras dessus, bras dessous.',9,8,0,['WEEK'])),
 q('D','« Huit jours. Vous pourrez les compter avec lui. »',go('« J’ai appris à compter toute seule. » Elle décline la voiture. Sa main reste enfouie dans son manchon.',0,-7,0,['JEALOUS'])));
 case 7:return sc('Minuit · Quai aux Fleurs','La leçon particulière',`La Seine prend la couleur des réverbères. La musique du bal arrive par bouffées chaque fois que la porte s’ouvre.

« Vous devez vous demander pourquoi je garde le nom de Phœbus au programme. »

Elle vous tend la main. Un fiacre passe. Dans l’obscurité qu’il laisse un instant derrière lui, vous sentez sa joue contre la vôtre.

« Ce soir, j’aimerais danser une fois sans avoir à finir dans les bras de quelqu’un sous les applaudissements. »`,
 q('A','« Alors ne dansons pas. Venez voir ce que je grave quand je pense à vous. »',go('À la vitrine de l’atelier, vous lui montrez les étoiles dont vous ornez tous vos alphabets depuis un mois. Elle effleure celle qui retient ses cheveux. « Ah. C’était donc ça. »',12,7,2,['STARS'])),
 q('B','Faire deux pas dans l’ombre. La laisser choisir la distance.',go('Elle vient si près que le médaillon de son collier laisse une empreinte tiède sous votre chemise. « Vous entendez encore la musique ? » Vous faites signe que non. « Moi non plus. » Puis deux légers coups sur votre poignet. « Quand je ferai ça, vous saurez que je vous invite. Même si vous êtes à côté de la reine. »',14,8,5,['SIGN','STEP'],[step,privateSign])),
 test('C','Inventer un pas que les passants prendront pour une promenade.','mys',7,go('Les passants ne voient qu’un couple très lent. Elle guide vos doigts contre son poignet, y imprime deux battements. « Si je fais ça, rejoignez-moi. » Vous traversez trois fois le même pont.',13,9,5,['SIGN','STEP'],[step,privateSign]),go('Un cocher devine la figure et vous la siffle. « Il danse probablement mieux que nous », admet-elle.',5,2),{bonus:f.STEP?1:0,reason:'Le pas du bal'}),
 q('D','Lui demander ce qui s’est réellement passé avec Phœbus.',go('« Je l’aimais. Un soir, il a récité sur scène, pour faire rire, ce que je lui avais dit au lit. J’ai rompu au premier rappel. Djali, elle, a un contrat jusqu’à ce soir. » Elle prend votre bras. Vous repartez à pas lents.',2,14,4,['TRUTH'],[truth])));
 case 8:return sc('Notre-Dame · La chambre des cloches','La vue du sonneur',`À une heure, Esmeralda vous présente son complice, le sonneur de Notre-Dame. On l’appelle Quasimodo depuis qu’il a joué ce rôle au théâtre du quartier.

« Ma plus belle critique, dit-il, c’est ma mère qui me l’a faite. Elle a réclamé son argent. »

Il doit donner les trois coups qui marqueront la fin du bal à l’aube. De sa lucarne, il vous montre les pontons.

« La dernière fois qu’elle a essayé sa danse, tout s’est arrêté au deuxième. Je sais pourquoi. »

Une corde vibre. Le sonneur tend la paume vers la poutre. Il a perdu presque toute son ouïe. Esmeralda descend chercher du café.`,
 q('A','Écrire sur l’ardoise du sonneur. « Qui occupait le dernier ponton ? »',go('« Moi. Un soir de congé. Par-dessus les chapeaux, je ne voyais que ses bras. » Il dessine trois petites embarcations et vous prête son crayon.',2,7,0,['VIEW'],[bells])),
 test('B','Repérer le défaut de la piste à travers la lucarne.','int',7,go('Le troisième ponton flotte plus bas que les deux autres. Quasimodo vous lit sur les lèvres et acquiesce. « Les pieds, là-bas, disparaissent. Montrez-leur la danse plus haut. »',4,8,0,['VIEW'],[bells]),go('Vous incriminez un mât que Quasimodo fait disparaître en vous retirant une mèche de cheveux de devant les yeux.',1,2),{bonus:p.house==='Bellamy'||p.access==='monocle'?2:0,reason:'Lentille'}),
 q('C','Demander à Quasimodo si Esmeralda parle de vous.',go('« Tous les dimanches. Elle dit que vous travaillez trop. » Il souffle la poussière de sa table. « Moi, ça m’ennuie. C’est mon seul jour pour prendre le café avec elle. »',6,4,0,['COFFEE'],[windowSeat])),
 q('D','Poser votre main à côté de la sienne sur la poutre. Attendre la suite.',go('Il frappe le bois du doigt. Les deux coups vous traversent la paume. « J’ai voulu lui répondre, ce soir-là. D’en bas, je voyais seulement ses bras. Et je n’ai pas su à quel instant c’était mon tour. » Il a fabriqué de quoi le lui montrer.',3,10,0,['VIEW'],[bells])));
 case 9:return sc('La table du sonneur','Trois poupées',`Quasimodo a sculpté trois danseurs de bois. Il les dispose en file devant une clochette. Esmeralda arrive avec le café et fait avancer la petite dame en robe rose.

« Me voilà donc. Un peu courte sur pattes. »

Deux coups de talon sur la table. Le danseur de devant répond. Celui du fond a le nez dans le dos du premier.

${f.VIEW?'Vous repensez à la vue qu’on a du dernier ponton.':'Le sonneur vous cède sa place derrière les figurines. De là, on distingue à peine la danseuse.'}

« À vous de faire danser le troisième. »`,
 q('A','Retourner le premier cavalier et lui faire lever les mains à hauteur de tête.',go('Esmeralda bat deux fois des mains. Le cavalier transmet les deux coups à son voisin. Quasimodo soulève la dernière poupée et la fait danser sur votre genou. « Je vais la garder comme ça », dit Esmeralda. « La figure », précise-t-elle un peu tard.',8,10,0,['RELAY'],[mirror]),need(f.STEP||f.VIEW,'Le pas de la polka ou la vue du sonneur')),
 q('B','Placer la dame tout en haut de la clochette.',go('« Il nous faudrait un escabeau de dix pieds. » Elle contemple la figurine. « Et je tiens à vous dire que je n’ai pas de dessous prévus pour cet exercice. »',9,0,0,['HIGH'])),
 test('C','Faire danser les ombres sur le mur, de proche en proche.','int',7,go('Vous tournez chaque ombre vers la suivante. Esmeralda reproduit le geste, les mains levées. « Le dernier ponton aura enfin quelqu’un en face de lui ! »',7,11,0,['RELAY'],[mirror]),go('Une ombre gigantesque mange les trois danseurs. C’est Djali qui a fini par arriver tout en haut de l’escalier.',3,1),{bonus:f.VIEW?2:0,reason:'La vue du dernier ponton'}),
 q('D','Faire un couple avec les deux cavaliers. La laisser mener seule.',go('« Ça, on me l’avait interdit au bal de l’Opéra. » Elle échange les deux cavaliers de place. « J’ai bien envie de voir si on me l’interdit aussi sur la Seine. »',8,4,0,['PAIR'])));
 case 10:return sc('La galerie de Notre-Dame','Le baiser du capitaine',`Le vent accroche la jupe d’Esmeralda à votre manteau. Vous vous penchez pour la dégager. Quand vous vous relevez, ses bras sont passés autour de votre cou.

${f.TRUTH?'« Ce que Phœbus a répété devant la salle, c’était une question. »':'« J’ai aimé Phœbus. Un soir, il a fait rire toute une salle en répétant une question que je lui avais posée dans le secret de son lit. Je l’ai quitté au premier rappel. »'}

Une épingle vous pique la joue. Elle la retire. Toute une mèche tombe entre vos lèvres.

« Le plus vexant, c’est qu’il ne m’a jamais répondu. »`,
 q('A','« Qu’est-ce que vous lui aviez demandé ? »',go('« Si j’étais aussi jolie au réveil que la veille. » Elle rit et remet ses cheveux en ordre. « Les gens ont trouvé ça très drôle à deux francs la place. »',3,6,4,['TRUTH'],[truth])),
 test('B','Lui confier à voix basse une question que vous n’osez pas lui poser.','mys',8,go('« Vous arrive-t-il de vous réveiller en pensant à moi ? » Elle vous répond entre deux baisers. « Je vais vous dire mieux. Il m’arrive de me coucher de bonne heure pour ça. » Puis elle vous parle de sa peur au réveil de perdre tout son charme, la confidence dont Phœbus avait fait un refrain.',16,11,4,['TRUTH','KISS'],[truth]),go('Le vent emporte vos mots. Elle croit que vous avez froid et vous abrite de son châle. Ce n’est déjà pas si mal.',6,4),{bonus:f.STARS?2:0,reason:'Les étoiles de l’atelier'}),
 q('C','« Posez-la de nouveau. Je vous jure qu’il n’y aura qu’une personne à l’entendre. »',go('« Au réveil, les cheveux sur la figure, la joue rayée par le drap… est-ce que vous me trouveriez encore jolie ? »\n\nVous ramenez sa mèche en travers de son visage. « Pour les cheveux, je peux déjà vous dire que oui. » Elle vous embrasse à travers la boucle, puis la chasse avec impatience pour recommencer.',13,12,4,['TRUTH','KISS'],[truth])),
 q('D','« On devrait lui rendre la politesse. Je connais un excellent caricaturiste. »',go('« Et je passerais encore une saison à jouer la maîtresse du capitaine. » Elle remet l’épingle. Le vent n’a plus aucune prise sur elle.',1,-9,0,['REVENGE'])));
 case 11:return sc('Dans l’escalier','Ce que coûte un billet',`À la première marche, elle s’assied. La chandelle à la main, elle se décale juste assez pour que vous puissiez prendre place à côté d’elle.

« Vous avez déjà le billet de retour ? »

Vous sortez de votre portefeuille le billet pour Rouen. Il n’y en a qu’un.

« Je vous ai observé à la fenêtre de votre atelier, le jour où on vous a livré la malle. Vous aviez l’air si heureux que j’ai failli ne pas vous envoyer cette invitation. »

Vous avez fait inscrire votre nom sur la malle en lettres d’or. Vous n’avez jamais dit à personne pourquoi.`,
 q('A','« J’aime qu’on lise mon nom quand j’arrive quelque part. »',go('« Moi aussi. J’ai répété ma signature sur un coin de nappe avant de m’en prendre à cette affiche. » Elle vous montre la trace de crayon au bord de son petit doigt.',8,7)),
 q('B','« Mon père mettait une étiquette en papier. Il a toujours pu la décoller. Un jour il l’a fait. »',go('Elle attend la suite. « J’avais huit ans. Depuis, quand je pars, je tiens à ce qu’on sache à qui rendre la malle. » Elle pose la tête sur votre épaule. « Revenez avec. Je me charge de vous trouver un tiroir. » Vous manquez de rire et de pleurer dans le même souffle.',8,16,6,['TRUNK'],['Elle a proposé un tiroir. C’est la première fois que nous parlons du retour.'])),
 test('C','Avouer que cette malle est le premier achat fait de votre propre argent.','emp',7,go('Vous lui racontez les repas de pain sec et les dorures payées sou par sou. « Mon premier cachet, je l’ai dépensé en violettes. Toute une brouette. » Vous laissez la chandelle se consumer entre vous.',9,14,6,['TRUNK'],['Nous avons échangé le souvenir de nos premières extravagances.']),go('Vous commencez par le prix des ferrures. Elle écoute avec une attention qui vous fait perdre courage avant d’arriver aux lettres d’or.',3,5)),
 q('D','Déchirer votre billet pour elle.',go('« Et demain, quand il faudra en racheter un, je vous aurai coûté combien ? » Elle rassemble les morceaux. Il vous faudra les recoller à l’atelier.',9,-8,0,['TORN'])));
 case 12:{
 const held=f.GUARD;
 const keep=go('Elle glisse l’ongle sous le nœud du ruban et prend tout son temps. « Vous avez donc reconnu ma signature ? »\n\n— Oui. C’est ce qui m’a mis la puce à l’oreille.\n\nElle retourne votre main et embrasse la marque laissée par la soie. « J’avais très envie que vous teniez parole. »',9,15,3,['KEPT'],['Elle a repris elle-même le tambourin.']);
 const slip=go('Quelques minutes plus tard, le régisseur siffle. Phœbus paraît, l’instrument à la main. Esmeralda lui prend le tambourin et dépose deux sous dans sa paume. « Gardez la monnaie. » Elle regagne la piste sans vous regarder.',1,-22,0,['GAVE']);
 return sc('Avant l’aube · Les trois pontons','La signature',`Il a fallu repasser par l’atelier ${f.TORN?'pour recoller le billet et fermer la malle':'pour boucler la malle'}. En arrivant sur le quai, vous trouvez les musiciens sous la tente rayée. Esmeralda se change derrière un paravent.

Le régisseur accourt. Il vous présente un billet signé d’un grand E qui prend toute la largeur du papier.

« Confiez à ce brave homme ${held?'mon tambourin':'le ticket de mon tambourin'}. On m’a cousu la jupe sur le corps, je ne peux plus bouger. »

Un rire étouffé traverse la toile.`,
 q('A',held?'« Dites-lui qu’il y a un nœud que je n’arrive pas à défaire. »':'Courir au vestiaire et rapporter l’instrument à Esmeralda en personne.',held?keep:go('La préposée est déjà en manteau. Vous la rattrapez de justesse. Esmeralda reprend son tambourin, un sourcil levé. « J’espère qu’il ne vous faudra pas courir chaque fois que je vous demanderai un service. »',6,10,3,['KEPT'])),
 q('B','Lui remettre ce qu’il demande. La représentation va commencer.',slip),
 test('C','Faire avouer au régisseur qui a vraiment écrit ce billet.','rus',7,go('« Elle-même ! Pour voir si vous vous souveniez… » Une main sort du paravent et le coiffe de son chapeau jusqu’au menton. Vous rendez le tambourin à Esmeralda en personne'+(held?'.':' après un détour par le vestiaire.'),8,12,3,['KEPT']),slip,{bonus:held?2:0,reason:'La promesse du vestiaire'}),
 q('D','Répondre de deux coups sur le bois du paravent.',go('Deux petits coups vous répondent. Elle vient en personne, dénoue la soie et retourne votre main pour embrasser la marque qu’elle y a laissée. « Voilà. Cette fois, la signature est bonne. »',13,14,3,['KEPT','KISS']),need(f.SIGN&&held,'Le signe du quai et le tambourin sur vous')));
 }
 case 13:{
 const yes=(s,flag,a,c)=>({...go(s,a,c,0,[flag],['Trois pontons en danse. Mme Roussel a signé pour les trois dimanches.']),win:true});
 const two=go('Le dernier coup s’éteint. Sur le troisième ponton, un couple commence tout juste à tourner. Mme Roussel signe pour deux dimanches. « Le troisième, vous l’aurez quand vous saurez le faire sans moi », dit-elle en quittant le bras de son cavalier.',5,4,0,['TWO']);
 return sc('La Traversée','Le dernier ponton',`Au premier roulement du tambourin, Phœbus descend sur la piste. Esmeralda tend le bout du ruban vert au plus vieux des bateliers et l’emporte dans une polka. Le capitaine en reste bouche bée.

Un coup de cloche.

Le premier ponton danse. Sur le deuxième, on suit les violons tant bien que mal. Le troisième, plus bas sur l’eau, attend toujours.

Deux coups.

${f.RELAY?'Un homme sur le dernier ponton se hausse sur la pointe des pieds. Vous reconnaissez la pose exacte du petit cavalier de bois.':'Mme Roussel a ouvert son carnet. Dans un instant, la troisième cloche décidera du nombre de dimanches.'}

Esmeralda vous cherche des yeux.`,
 q('A','Monter sur scène et l’embrasser à la place du capitaine.',go('Elle pivote à temps. Vous embrassez le vide. Le public applaudit la plaisanterie. Seul le premier ponton a dansé. Mme Roussel signe pour un dimanche. « Je voulais en finir avec ce numéro », vous dit Esmeralda.',0,-30,0,['STOLE'])),
 test('B','Passer la rambarde pour entraîner les derniers couples vous-même.','aud',8,yes('Vous atterrissez dans les bras de Mme Roussel. Elle tient fort bien la mesure. À sa suite, les trois pontons tanguent ensemble avant le dernier coup. Elle signe les trois engagements sur votre dos.','LEAP',10,8),two,{bonus:f.VIEW?2:0,reason:'La vue du sonneur'}),
 q('C','Rester au bord de la piste et battre la mesure pour elle.',two),
 q('D','Tourner le dos à la scène. Lever les mains et passer les deux coups au rang suivant.',yes('Les mains se lèvent, rangée après rangée. Au dernier ponton, les bateliers retournent la figure. La vague revient jusqu’à Esmeralda. Elle reçoit les deux derniers coups dans ses paumes au moment où la cloche sonne.\n\nMme Roussel signe trois fois. Esmeralda garde un instant vos mains entre les siennes. « Vous avez vu ? Ils m’ont répondu. »','WAVE',10,14),need(f.RELAY,'Les cavaliers de bois')),
 q('E','Laisser le capitaine se rendre utile au dernier rang.',yes('Il vous voit désigner les deux cavaliers côte à côte. Un salut militaire, et il enlève son ordonnance dans une polka folle. Tout le quai suit. Trois dimanches. Esmeralda vous lance un baiser par-dessus leur tête.','PAIRWIN',7,10),need(f.PAIR,'La figure interdite au bal de l’Opéra')));
 }
 case 14:{
 const good=f.KEPT&&!f.STOLE;
 const spark=good&&(has(5)||f.KISS)&&r.a>=55&&r.c>=38;
 const love=spark&&has(4)&&has(6)&&r.locks.length>=5&&r.a>=76&&r.c>=71;
 const rare=love&&r.locks.length===6&&f.COUNT&&f.COFFEE&&f.WAVE&&f.SIGN&&f.GUARD;
 const hint=f.STOLE?'Le public attendait un baiser. Qu’attendait Esmeralda ?':!f.KEPT?'À qui aviez-vous promis de rendre le tambourin ?':!has(4)?'Dans la galerie, laissez-la vous poser la question qui lui a coûté tant de rires.':!has(6)?'Dans l’escalier, parlez de ce que vous avez mis de vous dans les lettres d’or.':!love?'Cherchez cinq serrures avant le départ, dont le Secret et la Vulnérabilité. Il faut aussi un geste de désir partagé, 76 d’attirance et 71 de confiance.':!f.COUNT?'Combien de temps faut-il pour apprendre un prénom ?':!f.COFFEE?'Qui attendait-elle le dimanche derrière cette fenêtre ?':!f.GUARD?'Une promesse faite au vestiaire peut se porter au poignet.':!f.SIGN?'Sur le quai, une invitation peut se faire sans un mot.':!f.WAVE?'Quasimodo a sculpté la réponse. Il faut que le dernier cavalier puisse la voir.':r.locks.length<6?'La plus belle fin exige les six premières serrures. Faites-la rire, puis apprenez les pas de sa polka.':'À quelle heure pourrait-on vous trouver de l’autre côté de votre fenêtre ?';
 const finish=(end,endTitle,text,epilogue,privateText)=>({end,endTitle,text,epilogue:epilogue+(end<5?'\n\nÀ la relecture · '+hint:''),...(privateText?{privateText}:{})});
 const part=finish(1,'La rive gauche','Elle retire une étoile de ses cheveux pour épingler votre billet à la malle. « Il serait dommage que vous manquiez le bateau. » Elle va rejoindre ses musiciens.','À Rouen, vous gravez une série de petites étoiles pour un imprimeur de partitions. Chaque fois que vous en voyez une au bas d’une page, vous tournez le feuillet un peu moins vite.');
 const friend=finish(2,'Deux signatures','« Votre nom en bas à droite. Le mien au milieu, aussi grand que vous pourrez. » Elle vous serre la main pour conclure le marché.','L’affiche de La Traversée reste plus d’un mois dans votre vitrine. À force de passer vous en commander d’autres, Esmeralda devient la seule personne à qui vous laissez le soin de tailler vos crayons.');
 const night=finish(3,'Le bateau de midi','« Chez moi, alors. La pendule retarde. » Elle vous entraîne par la main. Dans l’escalier, vous convenez que ni l’un ni l’autre ne parlera d’avenir.','Vous arrivez sur le bateau au dernier coup de sifflet. Dans la poche où vous aviez mis votre montre, vous trouvez une petite clé de pendule.','Vous lui demandez où elle cache la pendule. « Plus tard. » Elle vous attire par le col, vous embrasse et, de la main restée libre, tire la chaîne de votre montre. Vous entendez le déclic du boîtier qui se referme.\n\n« Tic. » Un baiser au coin de votre bouche. « Tac. » Un autre à la naissance de votre cou. Vous lui demandez si elle sait aussi sonner les heures. Elle éclate de rire. « Pour vous, ce sera midi. »');
 const intimate='Derrière les persiennes, Paris s’éveille. Esmeralda vous tourne le dos et soulève ses cheveux. « Le troisième crochet résiste. » Vous défaites les deux premiers. Un rayon de jour suit la courbe de son dos jusqu’au velours froncé à la taille. Au troisième, vous posez les lèvres dans le creux de sa nuque.\n\n« Encore. »\n\nVous cherchez le crochet à tâtons. Elle vous arrête. « Je parlais du baiser. »\n\nCette fois, elle se retourne. Ses doigts glissent sous le col de votre chemise. Vous sentez contre vous le battement rapide de son cœur. Les musiciens, en bas, rangent les chaises sur le quai. Entre deux grincements, elle vous dit tout bas ce qu’elle aimerait. Vous fermez les persiennes.';
 const bond=finish(4,'La clé de l’atelier','Elle ouvre votre main et y dépose le tambourin. « Celui-ci, vous pouvez l’emporter. À votre retour, vous me ferez une place près de la fenêtre ? »\n\nVous détachez la seconde clé de l’atelier. Elle vous donne le bras pour rentrer chez elle.','Huit jours plus tard, la porte de votre atelier est grande ouverte. À côté du visiteur venu commander cent cartes de mariage, Esmeralda, les manches retroussées, en a déjà imprimé trente-deux. La trente-troisième porte une invitation à dîner.',intimate);
 const name=p.name;
 const best={...finish(5,'La seconde tasse','« Neuf heures moins cinq, dit-elle. Je veux vous voir arriver. »\n\nElle vous offre son tambourin, puis se ravise et le passe à votre autre bras. À l’intérieur du poignet ainsi libéré, vous sentez deux petits coups.\n\nVous lui répondez. Elle vous emmène chez elle.','Avant midi, sur la table de sa chambre, Esmeralda dénoue enfin le sachet vert. Djali avance les lettres du bout du sabot.\n\n'+name+'\n\nVotre prénom. Sans une hésitation.\n\n— Mais… il lui faut trois semaines.\n— Oui.\n— Alors, quand vous m’avez demandé combien de lettres…\n— J’essayais de savoir combien de temps vous alliez encore me parler à l’oreille.\n\nLe dimanche qui suit votre retour à Paris, vous arrivez à huit heures cinquante. Elle a déjà bu les deux cafés.','Une fois les persiennes tirées, elle vous invite à danser. « Quelle musique ? » Elle vous prend la main et la pose à son cou, contre le pouls qui s’affole. « Celle-là. »\n\nLentement, elle tourne sous votre bras. Le lacet de sa robe défait, le velours vert descend de ses épaules. Elle soulève son médaillon. Sur sa peau, la pierre a laissé une petite marque rose au bord de la batiste. D’un signe elle vous invite à y poser les lèvres.\n\n« Et maintenant ? »\n\nC’est à votre tour de lui offrir votre poignet. Elle en écoute le battement, la bouche posée sur votre peau. « Ah, vous aussi, vous avez perdu la mesure. »'),nameTiles:name};
 const soft=good&&r.c>=36?friend:part;
 return sc('Le quai · Au soleil levant','Le départ',`Le bateau à vapeur pour Rouen n’appareille qu’à midi. Sur le quai, Djali mâche avec application le coin de l’ancienne affiche. Du capitaine, il reste une botte.

${f.STOLE?'« Nous avons eu notre rappel. » Esmeralda fait claquer le fermoir de sa malle.':f.GAVE?'« Vous savez, j’aurais aimé pouvoir compter sur vous. » Elle rembobine le ruban vert.':r.won?'« Trois dimanches. Je n’avais jamais rien signé d’aussi long. » Elle s’appuie contre votre épaule.':'« Je vais recommencer. Je sais à quel moment je les ai perdus. » Elle vous dessine déjà le prochain bal du bout du pied.'}

${f.DIE?'« Vous m’aviez gagné cinq minutes. Les voilà. » ':''}Le café de la Cour des Miracles ouvre ses volets. ${good?'« Et vous ? Qu’est-ce que vous avez envie de me demander avant de partir ? »':'Les porteurs commencent à charger les malles. Que voulez-vous lui dire ?'}`,
 q('A','« Il nous reste quelques heures. Vous les passeriez avec moi ? »',spark?night:soft),
 q('B','« Vous me confieriez la prochaine affiche ? »',good?friend:part),
 q('C','« Le dimanche après mon retour, neuf heures. Laissez-moi commander le deuxième café. »',rare?best:love?bond:soft,need(f.COFFEE,'La chaise près de la fenêtre')),
 q('D','« Quand je reviendrai, choisissez le jour. Je vous garderai une clé. »',love?bond:soft),
 q('E','Lui souhaiter bonne chance. Prendre votre malle et gagner la passerelle.',part));
 }
 default:throw Error('Scène inconnue dans Le deuxième nom.');
 }
}
