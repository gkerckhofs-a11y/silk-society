'use strict';
// La valse à quatre mains · les indices et les confidences suivent deux chemins distincts.
function julianScene(r,p){
 const i=+r.scene.slice(1),f=r.flags,has=n=>r.locks.includes(n);
 const id=n=>'J'+String(n).padStart(2,'0');
 const sc=(timeLabel,title,body,...choices)=>({timeLabel,title,body,art:id(i),choices:choices.filter(Boolean)});
 const go=(text,a=0,c=0,k=0,flag='',clue='')=>({next:id(i+1),text,a,c,locks:k?[k]:[],flags:flag?[flag]:[],clues:clue?[clue]:[]});
 const q=(id,label,ok,more={})=>({id,label,ok,...more});
 const t=(id,label,stat,dc,ok,fail)=>q(id,label,ok,{stat,dc,fail});
 const need=(x,msg)=>x?{}:{locked:msg};
 const code='Deux coups brefs, un long. « Je suis là. » Notre signal sur le bois du piano.';
 const violet='Une violette séchée en deux moitiés. L’une sur la partition, l’autre sur le morceau de titre.';
 const press='Un bon à tirer signé Wycliffe ordonne de ne garder que le nom de Lord Ash.';
 const blue='Les feuillets sont cousus de fil bleu. Lucie fait toujours trois nœuds, le premier à l’envers.';
 const promise='Le premier dimanche du mois, à sept heures, on déjeune en chemise dans la cuisine. Apporter les abricots.';
 switch(i){
 case 0:return sc('Londres · Le concert privé','Votre pied gauche',`Le ténor a pris tout l’air de la pièce. Lord Julian Ash en profite pour vous tendre un petit carnet.

« On vend ma valse ce soir. Il manque un nom sur le programme. Pour récupérer le manuscrit avant les enchères, il me faudrait une danse avec vous et un petit scandale. »

Il tourne la page.

« Lequel de vos deux pieds m’est-il permis d’écraser ? »

Vous le regardez. Il ne sourit pas. Un homme, derrière lui, crie son nom pour la troisième fois. Julian, qui est sourd, vous a déjà expliqué dans son billet qu’il lit sur les lèvres quand la lumière est bonne. Ce soir les trois cents bougies de Lord Wycliffe fonctionnent à merveille. Il attend toujours votre réponse. Vous vous apercevez que vous regardez sa bouche, vous aussi.`,
 q('A','Écrire dans le carnet que vous préférez garder les deux.',go('Il fait un trait en face de votre nom. « Très raisonnable. » Vous ignorez encore si c’est un compliment.',1,4)),
 t('B','Dessiner vos souliers et lui demander un devis.','rus',6,go('« Deux valses et le déjeuner. » Le devis porte déjà sa signature.',11,6,1),go('Il examine vos deux poissons. « On vous sert donc le souper si tôt ? » Vous lui abandonnez le crayon.',3,1)),
 q('C','Vous mettre dans la lumière. « Le gauche. À qui en voudrons-nous ? »',go('Il vous détaille avec une lenteur délicieuse. « À l’homme qui paie les bougies. » Sous la table, le bout verni de son soulier effleure le vôtre.',9,7,1)),
 q('D','Montrer le ténor qui le réclame.',go('« Mon cousin. Il lui faut ordinairement une demi-heure pour s’apercevoir que je lui tourne le dos exprès. »',2,3)));
 case 1:return sc('Près de la scène','Le bois du piano',`Julian pose la paume à plat sur la caisse. De l’autre côté du couvercle, il vous ménage une place.

« Tout à l’heure, ils vont tirer le rideau entre le clavier et la piste. Je voudrais pouvoir vous demander de revenir. Quel signe ferons-nous ? »

Tout en parlant, il tapote le bois. Deux coups brefs. Sa main se pose un peu plus longtemps la troisième fois.`,
 q('A','Proposer de laisser le rideau ouvert.',go('« Alors tous nos amis sauront à quel moment je commence à m’ennuyer sans vous. »',6,1)),
 q('B','Répéter son geste à l’autre bout du piano. Puis attendre sa réponse.',go('Deux petites secousses sous votre paume, puis la longue pression de la sienne. « Cela voudra dire que je suis là. » Il recommence, pour le plaisir.',7,10,0,'SIGN',code)),
 q('C','Lever votre verre pour lui donner le signal.',go('« À travers le velours ? J’aurais dû vous prévenir de mes modestes talents de voyant. »',1,0)),
 t('D','Lui répondre du bout des doigts, sans regarder vos mains.','emp',6,go('Vous répétez son appel. « Je suis là », articule-t-il, le regard rivé au vôtre.',10,10,0,'SIGN',code),go('Vous inversez les temps. Il va vous corriger quand un domestique réclame le clavier.',2,2)));
 case 2:return sc('Le mécène','Une œuvre de bienfaisance',`Lord Wycliffe promène de groupe en groupe une chemise de maroquin. Une valse inédite, composée par son protégé Julian Ash, sera mise aux enchères après le concert.

« Ce pauvre garçon ne peut même pas entendre son chef-d’œuvre. »

Julian lève les yeux au ciel avec une telle application que vous craignez de ne plus jamais les revoir. Une violoniste en bleu, près du buffet, brise le pied de sa coupe.`,
 q('A','Demander le prix de départ.',go('« Cinquante guinées. » Julian se penche. « Pour ce prix-là, on peut avoir un très bon cheval. »',1,1)),
 q('B','Défendre publiquement Julian.',go('« Le pauvre garçon vous remercie », vous dit-il une fois Wycliffe parti. « Il avait justement préparé sa propre réplique. »',0,-4)),
 t('C','Observer le reflet de la couverture dans l’argenterie.','int',7,go('Le titre est neuf, le dos usé. Du fil bleu dépasse. Julian vous fait un clin d’œil.',5,8,0,'THREAD','Une couture bleue sort du dos de la chemise que Wycliffe présente comme neuve.'),go('La soupière vous renvoie un portrait singulièrement large de votre personne. Julian approuve la ressemblance.',4,0)),
 q('D','Vous tourner vers Julian. « À qui aurais-je dû demander une seconde signature ? »',go('« Lucie Bell. La dame en bleu. Elle a écrit avec moi chaque mesure de cette valse. » Il regarde son mécène. « Il ne sait pas que je sais. »',7,9,0,'DUET','Lucie Bell et Julian ont composé la valse ensemble.')));
 case 3:return sc('Le premier tour','Un scandale à la mesure',`« Volez-moi cette valse », dit Julian. « Prenez ma place le temps d’un tour. Guidez-moi. Si nous nous rendons suffisamment ridicules, Lucie pourra récupérer le manuscrit. »

Sa main vient se loger au creux de la vôtre. Sur la piste, un espace se libère. Vous avez l’occasion rare de provoquer une catastrophe avec l’accord de la victime.`,
 q('A','L’entraîner à contre-courant, puis pousser un cri avant même qu’il vous touche.',go('Tous les éventails se retournent. Julian s’incline jusqu’à votre oreille. « Votre pied est un acteur remarquable. » Il rit contre votre joue et manque pour de bon le pas suivant.',13,5,2,'FOOT')),
 q('B','Danser sagement et lui rendre la conduite.',go('« Quel dommage. J’aimais bien ne pas savoir où nous allions. » Lucie devra se débrouiller.',4,3)),
 q('C','Lâcher brusquement sa main pour tomber.',go('Il vous rattrape de justesse, blanc de peur. La seconde fois que vous demandez sa main, il regarde d’abord où vous posez le pied.',0,-5)),
 t('D','Improviser une révérence aux pieds du mécène.','aud',6,go('Lord Wycliffe se découvre une passion pour votre cheville. Julian vous relève, ses doigts à votre taille. « Encore une ? »',12,6,2,'FOOT'),go('Une traîne se prend dans votre boucle. Vous passez la fin du tour à présenter des excuses.',1,2)));
 case 4:return sc('La bibliothèque','Le bord déchiré',`Lucie vous attend derrière la porte avec une chemise de maroquin sous le bras. « Merci. J’ai eu le temps d’ouvrir le fermoir. »

Dans la chemise, le haut de la première page manque. Julian montre les trous laissés par l’aiguille. « J’avais écrit nos deux noms ici. Lucie refuse que je fasse une scène à Wycliffe. Elle perdrait ses élèves. »

Une poussière mauve s’est déposée sur la manche de votre habit.`,
 q('A','Demander à Julian de rétablir les noms à l’encre.',go('« Il dirait que nous avons ajouté le sien après la vente. » Julian rebouche sa plume.',1,3)),
 q('B','Examiner la déchirure avant de toucher à la poussière.',go('Un demi-pétale adhère encore au papier. Julian reconnaît la violette que Lucie a fait sécher entre les feuillets. Il manque la moitié supérieure.',4,9,0,'PETAL','Une violette a laissé son empreinte sur la partition déchirée.')),
 q('C','Proposer de brûler la partition.',go('« Vous êtes la deuxième personne ce soir à vouloir faire disparaître mon travail », dit Lucie.',0,-5)),
 t('D','Relever la couture en passant une épingle sous le fil.','int',6,go('Trois nœuds bleus. « Lucie ne finirait jamais une page autrement. »',4,8,0,'KNOT',blue),go('Vous retirez l’épingle en emportant une petite boucle. Lucie la reprend.',0,2)));
 case 5:return sc('Le premier violon','La condition de Lucie',`« Pendant dix ans on m’a payé les leçons, jamais ce que j’écrivais. Si vous rendez l’affaire publique, que croyez-vous que les mères de mes élèves retiendront de moi ? »

Julian se tait. Lucie fait tourner l’archet entre ses doigts. « J’aimerais bien tout de même voir ma fille ouvrir un jour un cahier de musique où il y aurait mon nom. »`,
 q('A','Lui promettre une part de la vente à titre anonyme.',go('« J’imagine la joie de ma fille à la vue du reçu. » Elle range son archet.',1,0)),
 q('B','Jurer à Julian que le public saura tout.',go('Lucie se dirige vers la porte. « Nous aurions dû nous mettre d’accord à deux », dit Julian.',1,-6)),
 t('C','Proposer un feuillet de souscription signé de sa main.','emp',6,go('« Je le présenterai moi-même, avec la preuve. » Julian vous tend sa plume, puis referme vos doigts dessus.',8,10,3,'VOICE','Lucie souhaite présenter elle-même la preuve.'),go('« Je n’ai pas les moyens d’avancer les frais. » Julian se tourne pour lui répondre.',1,3)),
 q('D','Demander à Lucie dans quelles conditions elle accepterait de parler.',go('« Que je puisse apporter la preuve moi-même. Ma fille pourra la raconter sans avoir à me défendre. » Julian fait glisser son petit carnet dans votre poche. « Gardez-le. »',6,12,3,'VOICE','Lucie veut montrer elle-même la preuve. Elle a cousu les feuillets de fil bleu.')));
 case 6:return sc('Le vestiaire','Le revers du billet',`Une bande de papier dépasse du chapeau de Lord Wycliffe. Le valet s’en sert pour ajuster le tour de tête. « C’est son secrétaire qui me l’a donnée. Les affaires de monsieur finissent souvent ici. »

Deux noms sur la bande. Des débris de fleur à son bord. Le valet, qui tient à son emploi, vous regarde faire.`,
 q('A','Glisser la bande dans votre gant.',go('Le valet vous reprend le papier. « J’ai des consignes. » La porte se ferme à clef.',2,-3)),
 t('B','Faire signer au valet un reçu pour le prêt de la bande.','rus',7,go('Lucie dépose la bande à sa place sur la feuille. La violette est entière. « Nous la rapporterons », promet-elle gravement.',4,10,0,'PROOF',violet),go('« Une signature ? Je tiens à ma place. » Il vous reconduit.',0,1)),
 q('C','Faire venir Lucie avec la partition, sans déplacer le chapeau.',go(`Les deux bords coïncident. ${f.PETAL?'Vous rapprochez les deux moitiés du pétale.':'Lucie reconstitue la violette.'} Le valet accepte de porter lui-même le chapeau au salon quand elle le demandera.`,5,10,0,'PROOF',violet)),
 q('D','Demander au valet de confirmer la couleur de la fleur.',go('« Violette, je dirais. » Avec une certaine dignité, il referme le tiroir.',1,2)));
 case 7:return sc('L’escalier de service','Un aveu en marge',`Dans l’étroit escalier, Julian vous précède. À la troisième marche il se retourne. Vous voilà exactement à la même hauteur.

Il retrouve son carnet, hésite, puis l’ouvre à la dernière page. Un dessin malhabile vous représente devant un piano. La date remonte à votre première rencontre, chez les Bellamy.

« Je n’ai jamais su comment commencer cette conversation. »`,
 q('A','Lui montrer le coin du dessin. « Ici, ma main attend encore la vôtre. »',go('Il pose l’index sur le papier. Vous lui glissez la main dessous. Longtemps après que l’escalier s’est vidé, vos doigts cherchent encore la meilleure façon de s’accorder.',10,10,4,'SKETCH')),
 q('B','Lui demander qui d’autre il dessine.',go('« Mon chien. De profil surtout. » Une marche de plus vous sépare.',3,3)),
 q('C','Féliciter le modèle pour sa patience.',go('« Si vous saviez depuis combien de temps je la mets à l’épreuve. » Il laisse la page ouverte en repartant.',6,4)),
 t('D','Lui avouer ce que vous espériez déjà chez les Bellamy.','cha',7,go('Il vous demande de répéter. Vous écrivez la phrase au bas de la page. « Maintenant je peux vous croire. »',12,7,4,'SKETCH'),go('Le palier est trop sombre. « Écrivez-le-moi un jour. » Il descend une marche.',3,3)));
 case 8:return sc('Dans la cour','L’épreuve de minuit',`Le programme sort encore de la petite presse de Wycliffe. Le mécène fait distribuer un exemplaire à chaque invité au moment du dessert.

Au mur, une pointe retient les instructions du maître. L’imprimeur s’essuie les mains.

« Une minute. Après, je lance le tirage. »`,
 q('A','Acheter la première épreuve avec vos compliments.',go('L’imprimeur sourit. L’épreuve porte un seul nom. Il ne vous dira pas sur quel ordre.',3,1)),
 q('B','Demander qui va payer la remise en place du second nom.',go('« Pas moi. J’ai la décharge de milord. » Il décroche le billet signé et vous en confie le double pour la comptabilité. Dehors Julian, plié en deux, en oublie de tenir la lanterne.',7,7,0,'ORDER',press)),
 t('C','Repérer le nom de Lucie, encore assemblé dans la casse.','int',6,go('L’imprimeur récupère la ligne entière. « Vous voyez ? J’avais tout préparé avant cet ordre. » Il vous prête le billet.',5,9,0,'ORDER',press),go('L’encre fraîche a traversé vos gants. Julian vous prête les siens.',4,1)),
 q('D','Vouloir arrêter le tirage à tout prix.',go('La porte vous est fermée au nez. La presse reprend dans la seconde.',0,-3)),
 p.owned.includes('sealring')&&q('E','Laisser le sceau de Merteuil en gage du prix de la correction.',go('« Vous fréquentez des gens qui écrivent beaucoup. » L’imprimeur vous remet l’ordre de Wycliffe. Julian récupère votre bague au passage.',9,7,0,'ORDER',press),{hint:'Souvenir de Merteuil · conservé'}));
 case 9:return sc('Sous le piano','Le ruban rouge',`Un ruban rouge pend sous le piano. Vous vous baissez en même temps que Julian pour le ramasser. Vous vous cognez le front.

Un instant plus tard, vous êtes encore tous les deux assis par terre, à l’abri de la nappe de velours. Le ruban est noué à une clef d’accord. Julian en a passé la boucle autour de son poignet.

« J’ai oublié ce que j’étais venu prendre. »`,
 q('A','Lui rendre la clef et sortir avant lui.',go('Vous faites tomber le tabouret. Julian sort à son tour, la mine très digne et les oreilles roses.',4,2)),
 t('B','Lui proposer un pari sur la première personne qui osera se rapprocher.','cha',6,go('« Perdu », dit-il. Il s’est avancé d’un pouce. Vous acceptez de lui payer votre dette, les lèvres contre sa joue.',13,5,5),go('Il fait mine de chercher sa monnaie. La jupe d’une invitée effleure la nappe. L’occasion passe.',4,2)),
 q('C','Lui tendre votre poignet. « Je peux rester encore un peu ? »',go('Il enroule le bout libre du ruban autour de votre poignet. « Jusqu’à ce qu’on nous trouve. » Son pouce s’attarde à l’endroit où bat votre pouls. Dehors les invités ont déjà fini leur dessert.',12,8,5)),
 q('D','Lui demander ce que le public dirait en vous trouvant là.',go('« Exactement ce que nous aurions voulu faire. » Il vous aide à vous relever.',6,0)));
 case 10:{
 const prove=f.PROOF||f.ORDER;
 const exposed={...go('Lucie avance devant le pupitre. '+(f.PROOF?'Le valet apporte le chapeau. Deux noms réapparaissent sur le papier. La fille de Lucie, au fond de la loge, a reconnu celui de sa mère.':'L’imprimeur reconnaît le billet de Wycliffe devant la salle.')+' Lord Wycliffe fait mine de chercher ses lunettes. Julian fait monter Lucie sur l’estrade.',6,9,0,'DUO'),win:true};
 return sc('Le salon','À qui est cette valse ?',`La vente s’ouvre. Wycliffe vient de promettre une œuvre autographe de Lord Ash, « écrite de sa seule main ».

Lucie serre son archet. Julian attend au clavier. Le commissaire lève son marteau et prononce la première enchère.`,
 q('A','Faire signe à Lucie. Lui laisser choisir la pièce qu’elle produira.',f.VOICE&&prove?exposed:go('Lucie secoue la tête. « Un nom imprimé contre une parole, qui croiront-ils ? » Le marteau s’abat. Julian refuse de signer.',1,2),need(f.VOICE,'L’accord de Lucie')),
 q('B','Raconter ce que vous avez vu au vestiaire.',f.PROOF?{...go('Le valet confirme. Les deux noms sont rétablis. Julian vous attend au bas de l’estrade. « Vous auriez pu la laisser parler. »',0,-6),win:true}:go('Le valet a déjà rendu le chapeau. Wycliffe vous invite à rapporter un autre jour la preuve de ce que vous avancez.',0,-4)),
 q('C','Demander au commissaire de lire l’ordre signé.',{...exposed,text:'La salle entend la consigne de retirer le nom de Lucie Bell. Le commissaire suspend la vente. Lucie obtient une nouvelle impression à deux noms.',flags:[],c:3},need(f.ORDER,'Le bon à tirer de Wycliffe')),
 q('D','Prendre la main de Julian avant que le marteau tombe.',go('« Je ne signerai jamais. » Il range sa plume. Le lot est retiré, mais les programmes ont déjà circulé. Lucie n’aura pas son nom sur la couverture ce soir.',6,5)));
 }
 case 11:return sc('Le rappel','Derrière le rideau',`Une vague de velours bleu balaie le parquet. Les musiciens sont de l’autre côté du rideau. Vous apercevez, dans un pli, le coin verni du piano.

${r.won?'Une voix réclame la valse de Bell et Ash. Une deuxième reprend les deux noms.':'Julian a proposé de laisser Lucie jouer seule. Elle refuse de commencer sans lui.'}

Il vous a réservé cette dernière danse. Vous ne pouvez plus vous voir.`,
 q('A','Appeler Julian et attendre qu’on lui transmette votre message.',go('Le régisseur revient. « Milord demande si vous êtes resté près du piano. » Vous y retournez trop tard.',0,2)),
 q('B','Marquer trois temps égaux sur le piano.',go('Un accompagnateur prend votre geste pour le départ. On l’arrête après deux mesures. Du mauvais côté du rideau, vous riez au même instant que Julian.',5,1)),
 t('C','Passer la main sous le rideau et retrouver le bout du ruban.','mys',6,go('Le ruban se tend. Il vous rejoint dans l’ombre de la loge et vous tend la main gauche. La droite marque le pas sur votre épaule.',9,8,0,'BACK'),go('Votre main se referme sur un gland de passementerie. Le rideau s’ouvre sous les rires.',2,0)),
 q('D','Frapper deux coups brefs, puis laisser peser la main au troisième.',go('La réponse vous remonte jusqu’au coude. Le rideau s’entrouvre. « Vous êtes là. » Et sur les trois premières mesures, sa bouche effleure l’intérieur de votre poignet.',11,10,0,'BACK'),need(f.SIGN,'Votre signal au piano')));
 case 12:return sc('Le jardin d’hiver','Une mauvaise habitude',`Julian a posé sa veste sur vos épaules. La neige glisse le long des vitres. ${has(5)?'Sa chemise est ouverte au col. De la chaleur de son corps, vous connaissez déjà deux choses. Celle de ses mains, et celle qui reste prise dans le velours de sa veste.':''}

« J’ai payé la location de cette salle en donnant quarante leçons de piano. Lucie en a donné quarante et une. ${r.won?'Demain elle viendra me réclamer la différence.':'Demain, je vais devoir lui expliquer comment nous allons recommencer.'} »

Un sourire traverse son visage. « Quand j’ai peur qu’on me quitte, je me mets à faire les comptes. »`,
 q('A','Lui proposer de régler la quarante et unième leçon.',go('Il vous remercie poliment. Ses deux mains se referment sur le dossier de la chaise.',0,1)),
 q('B','« Et moi je fais semblant d’avoir froid, pour garder votre veste. »',go('« Je commençais à me demander combien d’heures vous alliez tenir. » Sous la veste, il vient chercher vos mains. La buée sur la vitre finit par cacher tout le jardin.',8,10,6,'COAT')),
 q('C','Lui promettre que personne ne le quittera jamais.',go('« Vous devriez vous méfier de ce genre de contrat. » Il dessine une petite addition dans la buée.',3,2)),
 t('D','Écrire dans la buée ce que vous craignez de lui demander.','emp',6,go('Il lit votre question puis efface le point d’interrogation. « Moi aussi. » Le reste, la neige le garde.',9,10,6,'COAT'),go('Sur la vitre ruisselante, le dernier mot s’efface. Il ne vous demande pas de recommencer.',2,3)));
 case 13:return sc('La cuisine','Les abricots',`Au petit jour la cuisinière vous sert deux tranches de pain brûlantes. Julian se bat avec un pot de confiture. « Je donne un concert ici le premier dimanche de chaque mois. À sept heures. »

Il arrive enfin à ouvrir le pot. « Admission en chemise. La cuisinière passe le chapeau. C’est la seule personne de Londres qui me paie en tartines. »

Un domestique vient annoncer votre voiture.`,
 q('A','« Qu’est-ce qu’on apporte quand on veut revenir ? »',go('« Des abricots. Et, si vous tenez à me faire plaisir, la veste que je vous ai prêtée. » Il sourit. « J’en aurai besoin pour vous raccompagner après. »',6,9,0,'JAM',promise)),
 q('B','Demander deux billets pour la prochaine réception.',go('« Je vous inscrirai sur la liste. » Il essuie la lame du couteau sur son pain.',3,3)),
 q('C','Reprendre une tartine en lui laissant la dernière bouchée.',go('Il vous la dérobe avant que vous posiez la main. « Vous apprenez vite. »',7,4)),
 t('D','Marchander une place à vie avec la cuisinière.','rus',6,go('« Un panier d’abricots et votre place est assurée. » Julian rougit. La cuisinière feint de chercher une soucoupe.',7,9,0,'JAM',promise),go('« À vie ? Vous avez déjà goûté ses gammes ? » Julian se cache derrière sa tasse.',5,2)));
 case 14:{
 const love=r.a>=63&&r.c>=60&&has(3)&&has(5)&&has(6)&&f.BACK;
 const rare=love&&r.won&&[1,2,3,4,5,6].every(has)&&f.VOICE&&f.DUO&&f.SKETCH&&f.SIGN&&f.JAM&&r.a>=85&&r.c>=82;
 const solve=r.won?'Le lendemain, une nouvelle couverture paraît chez le libraire. Les noms de Lucie Bell et Julian Ash sont imprimés dans des caractères de même taille.':'Lucie et Julian retireront la valse de la vente. Wycliffe gardera ses programmes et les deux musiciens chercheront un autre éditeur.';
 const end=(n,endTitle,text,after,privateText)=>({end:n,endTitle,text,epilogue:solve+'\n\n'+after,...(privateText?{privateText}:{})});
 const part=end(1,'Le marchepied','« Je vous souhaite bon voyage. » Julian tient la portière ouverte. Pendant un instant, il a l’air de chercher une dernière plaisanterie.','Vous gardez le programme dans un tiroir. Quand il neige, il vous arrive encore de vérifier si le pied gauche de vos souliers porte une marque.');
 const friend=end(2,'Deux places au balcon','Julian inscrit votre nom dans la marge de son carnet. « Au premier rang ? » Vous lui demandez le balcon pour mieux voir Lucie jouer.','Vous ne manquez plus une première. Le soir du concert, il y a toujours deux places au balcon et un petit dessin au dos de votre billet.');
 const close=r.c>=38?friend:part;
 const night=end(3,'Le premier fiacre','Julian monte et s’assied en face de vous. « Voulez-vous vraiment me laisser de ce côté ? » Vous lui faites une place.','Un autre hiver, un fiacre s’arrête devant les mêmes marches. Vous souriez à la pensée de cette heure volée. À la descente, vous aviez chacun un gant de l’autre.','La voiture tourne au coin du square. Julian attend votre signe avant de fermer le rideau. Vous lui prenez le visage entre les mains. Quand le baiser s’interrompt à cause d’un cahot, son rire vous secoue encore, poitrine contre poitrine. Le fiacre a retrouvé depuis longtemps les pavés lisses du square quand, d’une légère pression des genoux, Julian vous invite à vous rapprocher encore.');
 const bond=end(4,'La veste oubliée','« Je viendrai la chercher chez vous. » Il vous remet sa clef d’accord. « Ainsi, si vous me rendez la veste, j’aurai encore une excuse. »','Le premier dimanche, Julian paraît sans manteau. Vous lui demandez s’il a perdu la raison. « Je compte bien récupérer la mienne », répond-il en désignant la veste sur vos épaules.','Dans le vestibule, il dépose un baiser au creux de votre paume. Vous défaites la première boucle de sa cravate. « Vous me donnez une minute ? » Il sourit et tourne la clef. Le nœud de soie vous prend trois secondes. Julian suit du regard chacun de vos doigts, le long de sa chemise. Vous arrivez au second bouton quand il vous embrasse enfin. Vous perdez le compte.');
 const best=end(5,'Les dimanches en chemise','« Vous avez retenu l’heure. » Il détache la clef d’accord du ruban rouge, vous la confie et noue le ruban à son poignet. « Gardez une main libre dimanche. »','Le printemps venu, la cuisinière refuse de passer le chapeau. « Je fais payer les invités. » Elle vous indique votre place à côté de Julian. « Vous, ça fait déjà trois mois que vous êtes de la maison. »\n\nSous la table, vous lui donnez deux coups brefs et un long. Il répond avant même la fin du troisième.','Dans sa chambre encore bleue de neige, Julian fait glisser sa veste de vos épaules. Il vous demande, les yeux dans les yeux, s’il peut vous embrasser. Vous dites oui. Il effleure vos lèvres des siennes, puis vous prend la main et la pose à plat contre sa poitrine, là où le linge s’ouvre. Sous votre paume, son cœur bat à une allure folle. Vous souriez. Il interroge vos lèvres du regard. « J’aurais juré que c’était le mien. »\n\nBeaucoup plus tard, sous les draps, il retrouve le pli de votre poignet. Vous reconnaîtriez son signal entre mille. Cette fois, la réponse sera un baiser.');
 return sc('Le perron','Le prix du billet',`La neige a cessé. Julian grimpe sur le marchepied pour vous tendre la main. L’autre tient toujours cette petite clef au ruban rouge.

« Tout à l’heure, quand je vous ai demandé votre pied gauche, qu’avez-vous cru que je voulais ? »

${f.FOOT?'Il regarde vos souliers. « J’espère que vous ne songez plus à porter plainte. »':'Son pied cherche timidement le vôtre.'}`,
 q('A','« Un scandale. Vous avez eu ce que vous vouliez. »',part),
 q('B','« Une place pour moi à votre prochain concert ? »',friend),
 q('C','« Un prétexte pour me revoir. J’ai encore votre veste. »',love?bond:close),
 q('D','« Une heure à deux. Montez, si vous la voulez encore. »',r.a>=46&&r.c>=28&&has(5)?night:close),
 q('E','« Le premier dimanche, à sept heures. J’apporte les abricots. »',rare?best:love?bond:close,need(f.JAM,'Une place au petit déjeuner')));
 }
 default:throw Error('Scène inconnue dans La valse à quatre mains.');
 }
}
