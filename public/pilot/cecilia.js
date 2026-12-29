'use strict';
function ceciliaScene(r,p){
 const i=+r.scene.slice(1),f=r.flags;
 const sceneId=n=>'C'+String(n).padStart(2,'0');
 const sc=(art,title,body,...choices)=>({art:sceneId(art),title,body,choices});
 const go=(text,a=0,c=0,key=0,flag='',clue='',next=i+1)=>({text,a,c,locks:key?[key]:[],flags:flag?[flag]:[],clues:clue?[clue]:[],next:sceneId(next)});
 const q=(id,label,ok,more={})=>({id,label,ok,...more});
 const test=(id,label,stat,dc,ok,fail)=>q(id,label,ok,{stat,dc,fail,imageTest:stat==='int',confidence:stat==='emp'});
 const proof='Sur le reçu, sous la signature de Sir Giles, on lit « À ma fille Cécilia, pour la composition du premier acte du Rossignol. »';
 const bird='Le rossignol laisse un silence avant sa dernière note. Cécilia adore qu’on lui réponde.';
 const receipt=go('Vous trouvez le reçu du premier acte. Cécilia le tient à deux mains. « J’avais dix-neuf ans. Avec cet argent, j’ai acheté mon premier piano. »',4,10,0,'PROOF',proof,8);
 switch(i){
 case 0:return sc(1,'La loge sans numéro',`À l’Opéra, trouver la loge de Lady Vale vous a coûté un bouton de manchette. Le petit ouvreur qui l’a exigé le fait sauter dans sa paume avant de soulever pour vous le rideau de velours.

« Pour ma collection », précise-t-il.

Dans la loge, une femme en soie verte arrache avec les dents le fil qui retient une manche déchirée. C’est Lady Cécilia Vale. Vous reconnaissez sa bouche, celle que tous les peintres de Londres s’obstinent à rendre sage. Un brin de soie verte reste accroché à sa lèvre inférieure. Elle surprend votre regard et prend tout son temps pour l’enlever.

« Dans une heure, on donnera mon premier opéra sous le nom d’un autre. Faites-moi l’amitié d’empêcher le chef de donner le premier coup de baguette. »

Elle vous dévisage. « On dit que vous avez déjà fait perdre la tête à quelqu’un. Combien vous faudrait-il pour retourner une salle entière ? »`,
 q('A','« Deux boutons, à en croire votre ouvreur. »',go('Son éclat de rire fait se retourner le parterre. « Mon neveu pratique des prix scandaleux. Venez. »',12,4,1)),
 q('B','Demander ce qu’elle paie.',go('« Mes dettes, en général. » Elle vous laisse le programme pour toute avance.',0,4)),
 test('C','« Vous étiez encore en train d’écrire cet après-midi. » Lui montrer la tache sur son petit doigt.','int',7,go('« Vous reconnaissez l’encre de Chine ? » Elle vous tend la main. « Vous voyez donc autre chose que la bouche. »',8,8,1),go('Elle lèche la tache de chocolat. « Délicieuse hypothèse. »',3)));
 case 1:return sc(3,'L’oiseau qui attend',`Sur le programme, en lettres d’or, on lit « Le Rossignol, opéra de feu Henry Vale ». Son frère. Le favori de Londres.

Cécilia tire de sa poche un rossignol d’or et remonte le mécanisme. Quatre notes tintent. Un silence. Ses lèvres s’arrondissent. Juste avant qu’elle ne siffle, l’oiseau donne la dernière note.

« J’en démonte depuis l’enfance. J’aime ce petit moment où l’on pourrait encore changer la fin. »

Elle remonte le ressort. Cette fois, son regard reste sur vous.`,
 q('A','Applaudir l’imitation parfaite.',go('« Il a ses admirateurs. » Le rossignol retourne dans sa poche.',4)),
 q('B','Siffler une fin différente dans le silence.',go('Elle reprend votre invention une octave plus bas. Puis elle ajoute une note insolente. Vous voici en pleine dispute musicale.',15,6,2,'DUET',bird)),
 q('C','Lui demander de vous montrer le mécanisme.',go('« Penchez-vous », dit-elle. Une de ses boucles vous effleure la joue. Tout près de votre oreille, son souffle se coupe. Elle a oublié le nom du petit levier, et cela vous plaît infiniment.',9,9,2,'GEARS',bird)));
 case 2:return sc(4,'La place du mort',`Un escalier étroit relie la loge à la salle des répétitions. Au piano, Cécilia vous fait asseoir à sa gauche. Sous vos doigts, le bois a gardé deux entailles parallèles.

« Les bagues de mon frère. Il jouait la basse. Moi, j’écrivais. Père a décidé lequel de nous signerait. Demain, il vendra le manuscrit à l’éditeur assis au premier rang. Si le public entend la première mesure en croyant le programme, j’ai perdu. »

Elle essaie une touche. « Je voudrais tant entendre cet orchestre jouer ma musique. Il faut juste que les gens sachent à qui ils la doivent. »

Derrière la cloison, un journaliste salue Sir Giles, leur père. L’occasion est magnifique. Cécilia pose deux doigts sur votre poignet.`,
 q('A','Appeler le journaliste avant qu’il ne parte.',go('« Demandez à Sir Giles qui a composé Le Rossignol ! » Le journaliste sort son carnet. Cécilia referme le piano d’un coup sec. « Même vous, vous avez décidé du moment. »',0,-8,0,'PRESS')),
 q('B','« Jusqu’où puis-je aller en votre nom ? »',go('« Jusqu’à la preuve. Pour le reste, laissez-moi le trac. » Elle garde ses doigts sur votre pouls plus longtemps que nécessaire.',6,16,3,'VOICE','Elle veut annoncer elle-même ce qu’elle a écrit.')),
 q('C','Lui confier un souvenir de votre première conquête.',go('Vous lui racontez cette minute terrible où une réponse tarde à venir. « Alors vous aussi, vous comptez les secondes. »',12,10,3)));
 case 3:{
 const keepsakes=['ribbon','renard','cameo',...storyIds.filter(k=>k!=='C').map(k=>stories[k].gift).filter(Boolean)];
 const gift=keepsakes.includes(p.access)&&p.owned.includes(p.access)?p.access:keepsakes.find(k=>p.owned.includes(k))||'cameo';
 return sc(2,'Un fil qui dépasse',`Dans le couloir, sa manche s’accroche à la poignée. La déchirure s’agrandit de deux bons pouces. Vous apercevez une couture de fil rouge à la doublure, puis le dessin maladroit d’un oiseau.

« Ma mère brodait ça sur tout ce qu’elle voulait qu’on garde. Avant de mourir, elle a caché mes papiers au grenier de l’Opéra. Il doit y avoir un reçu signé de mon père. Mon tout premier salaire de compositrice. Père garde la clé de l’escalier. On peut aussi passer par les cintres, si vous avez le pied sûr. »

${gift==='tambourine'?'Vous avez noué à votre poignet le ruban vert du tambourin d’Esmeralda. Cécilia en suit du doigt le bord effrangé.':'Vous avez sur vous un souvenir d’une autre rencontre. Elle en a suivi le contour à travers le tissu de votre poche.'} « Est-ce que vous gardez tout, vous aussi ? »`,
 q('A',gift==='tambourine'?'Prêter le ruban du tambourin pour retenir la manche.':'Prêter votre souvenir pour retenir la manche.',go('Elle y fixe le fil. « Vous le reprendrez vous-même, tout à l’heure. » En songeant au geste qu’il faudra faire, vous manquez une marche.',10,5,0,'LOAN','Le fil rouge désigne une cachette. Ce qu’on prête revient.'),{locked:p.owned.includes(gift)?false:'Souvenir de conquête',hint:goods[gift][0]+' · prêt sans perte'}),
 q('B','« Je garde surtout ce que je n’ai pas su dire. »',go('« Voilà qui doit faire des poches bien lourdes. » Elle vous donne son bras.',7,6)),
 q('C','Détourner son attention en lui désignant son père.',go('Il vérifie sa montre. Une clé de cuivre est attachée à la chaîne.',0,3,0,'CHAIN','La clé du grenier est attachée au gilet de Sir Giles.')))}
 case 4:return sc(6,'Le prix d’une signature',`Sir Giles vous barre le passage. « Ma fille se cherche un rôle, à présent ? J’ai payé chaque page de ce maudit opéra. » Il se tait en voyant Cécilia surgir derrière vous.

« Dans ce cas, père, à qui avez-vous versé le premier paiement ? »

Sa main se referme sur la clé qui pend à sa chaîne de montre. « Voilà qui vaut une réponse », murmure Cécilia. Une habilleuse passe, chargée de plumes. Tout le couloir disparaît dans un nuage blanc.`,
 test('A','Subtiliser la clé dans les plumes.','rus',f.CHAIN?5:7,go('La clé tombe dans votre paume. Vous ouvrez la porte de l’escalier. Cécilia referme à double tour derrière vous.',8,4,0,'KEY','Le grenier est à vous.',7),go('La chaîne tinte. Sir Giles verrouille l’escalier. Cécilia vous entraîne dans les cintres.',0,0,0,'','',5)),
 q('B','Emprunter la passerelle au-dessus de la scène.',go('« J’espérais que vous diriez cela. » Tandis que Sir Giles vérifie que sa clé est toujours là, elle vous entraîne vers les cintres.',0,5)),
 q('C','Ouvrir l’accès de service avec la clé d’or.',go('Vous tournez la clé de votre Maison. « Un talent de famille ? »',5,4,0,'KEY','Une porte dérobée mène au grenier.',7),{locked:p.house==='Vesper'?false:'Maison Vesper'}));
 case 5:return sc(7,'Le vertige',`Cécilia retire ses souliers et les passe à sa ceinture. Une seule planche sépare les deux galeries. En dessous, quarante musiciens accordent leurs instruments. Au-dessus, une trappe porte un oiseau rouge. La planche tremble. Cécilia s’immobilise.

« Dites-moi quelque chose d’épouvantablement banal. »`,
 q('A','Décrire la cuisson idéale d’un œuf à la coque.',go('À la troisième minute, vous soulevez la trappe du grenier. « Je tiens à vous dire que vous avez tort au sujet du sel. »',6,10,0,'','',7)),
 test('B','La faire rire en imitant le premier violon.','cha',7,go('Elle enfouit son rire dans votre épaule. La trappe se soulève au premier essai.',10,6,0,'','',7),go('Un machiniste vous repère. Il vous fait redescendre par l’escalier de la fosse. Cécilia remet ses souliers à la hâte.',0,0,0,'','',6)));
 case 6:return sc(5,'Les doublures',`Dans la fosse, deux copistes se disputent pour savoir qui doit corriger les parties d’orchestre. Sur la poche du tablier de l’un d’eux, vous distinguez un oiseau brodé de rouge. Une feuille pliée en dépasse. Au bas, la signature de Sir Giles. Cécilia reconnaît le copiste de sa mère et lui demande s’il a gardé le reçu.

« Elle m’a chargé d’en garder le double. Votre mère vous a-t-elle montré le signe qui me permettra de vous le remettre ? »`,
 q('A','Montrer au copiste l’oiseau sur la manche de Cécilia.',{...receipt,text:'Il rapproche les deux oiseaux brodés et tend à Cécilia le double du reçu.'}),
 q('B','Lui proposer un marché.',go('L’homme se raidit. « On a déjà vendu assez de choses ici. » Il s’éloigne.',0,-3,0,'','',8)));
 case 7:return sc(9,'Tout ce que mère gardait',`${f.KEY?'En haut de l’escalier, vous poussez la porte du grenier.':'Vous vous hissez par la trappe. Cécilia remet ses souliers.'}

Des dizaines de robes d’enfant pendent aux solives. Dans une malle, la première veste de scène de Henry et une pile de partitions mangées aux souris. Un oiseau rouge, presque effacé, se cache sous le revers de la veste.

Trois coups sourds montent du plateau. On réclame les artistes.`,
 q('A','Découdre le revers brodé.',receipt),
 test('B','Chercher une date sur les feuillets.','int',7,{...receipt,text:'Entre deux pages, vous trouvez le reçu épinglé à la première ébauche.'},go('Tout est daté de la main de Henry. Cécilia se mord la lèvre.',0,1)),
 q('C','Prendre la veste pour la lui passer sur les épaules.',go('Elle se serre dans le vieux drap. « Il sent encore le savon au citron. »',6,7)));
 case 8:return sc(8,'Ce que le programme tait',`${r.history?.[0]?.src==='C06'?'Vous quittez la fosse par le petit escalier qui donne sur la coulisse.':f.KEY?'Vous rouvrez la porte de l’escalier et descendez en courant.':'Vous repassez la planche sans regarder en bas et regagnez la coulisse.'} Dans l’embrasure de la porte, Cécilia vous retient. « Avant que vous m’aidiez à faire enlever son nom, il faut que je vous dise… Il y a quatre mesures de lui. La basse, à la fin. Il me les jouait les nuits où j’avais peur. »

Elle se tourne vers la scène. « Je voulais son nom tout petit, à côté du mien. Depuis sa mort, j’ai honte de vouloir encore le mien en grand. »`,
 q('A','« Alors deux noms. Et précisons qui a écrit quoi. »',go('« Même les quatre mesures ? » Vous hochez la tête. Elle vous chante tout bas la part de Henry.',6,14,4,'BASS','Henry a composé les quatre dernières mesures de basse.')),
 q('B','« Quatre mesures, qui s’en soucie ? »',go('« Moi. » Elle ajuste sa manche et rejoint le rideau.',0,-6)),
 test('C','Retrouver sa basse en fredonnant l’air du rossignol.','mys',7,go('Vous la fredonnez. Elle ajoute la voix du dessus. « Enfin quelqu’un qui entend les deux. »',12,10,4,'BASS','Les quatre mesures de basse sont de Henry.'),go('Vous vous trompez. Elle vous corrige, les yeux humides.',2,2)));
 case 9:{
 const win={...go('Cécilia écarte le rideau. « Mon frère a écrit quatre mesures magnifiques. Pour les deux mille autres, adressez vos plaintes à sa sœur. » Le premier rire vient de la fosse. Puis les archets frappent les pupitres. L’éditeur se lève. « Lady Vale, apportez-moi demain une partition à vos deux noms. » Cécilia s’incline et fait enfin signe au chef de commencer.',8,9),win:true};
 const miss=go('La salle couvre sa voix. Ce soir le programme reste inchangé. Dans la coulisse, elle retrousse ses manches. « Demain, je vais chez l’éditeur. De bonne heure. »',0,2);
 return sc(11,'La première',`${f.PROOF?'Cécilia relit le reçu. « Ce papier prouve que le premier acte est de moi. Pour le reste, il faudra me croire. »':'« Sans le reçu, ma parole contre celle de mon père… » Cécilia inspire à fond. « Allons-y. »'}

Le chef lève sa baguette. Cécilia frappe le plateau du talon. La baguette reste en suspens. Son père se lève dans la loge royale.

${f.PRESS?'Le journaliste crie déjà au scandale. ':''}${f.PROOF?'Vous tenez la preuve signée.':'Vous n’avez qu’un instant pour faire entendre sa voix.'} Elle cherche votre regard.`,
 q('A','Faire passer le reçu à l’éditeur et laisser Cécilia prendre la parole.',win,{locked:f.PROOF?false:'Reçu de Sir Giles'}),
 test('B','Exiger le silence du parterre.','aud',f.PRESS?9:7,win,miss),
 q('C','Monter sur scène et tout raconter à sa place.',go('Votre récit arrache quelques bravos. Mais l’éditeur veut entendre Cécilia elle-même. Cécilia s’est éclipsée. Vous la retrouvez dans la coulisse.',0,-12,0,'SPOKE')))}
 case 10:return sc(10,'Derrière le rideau',`Les premières mesures montent enfin de la fosse. Le rideau respire contre votre dos. ${f.SPOKE?'« Je voulais parler. Vous m’avez volé ça. » Vous lui demandez pardon. Elle écoute en silence la première aria avant de reprendre votre main.':r.won?'« Ils savent. » Elle rit encore en prononçant ces deux mots.':'« J’irai seule chez l’éditeur. Mais pour ce soir, restez encore un peu. »'} ${f.LOAN?'Cécilia vous tend le bras. « Vous vous souvenez de ma promesse ? » Du bout des doigts, vous dégagez votre souvenir du fil rouge.':'Elle effleure de l’ongle l’oiseau rouge de sa manche.'}

« Il y a une chose que j’aimerais essayer avant le dernier accord. » Sa main vient s’appuyer tout près de votre joue. « Seulement si vous en avez envie. »`,
 q('A','« J’en ai envie. » La laisser choisir l’instant.',go('Elle attend l’entrée des cordes. Son premier baiser est bref. Vous sentez contre vous le froissement de la soie verte, le souffle court de Cécilia. « Vous comptez aussi ? » Vous lui répondez par un second baiser. Pour la première fois de la soirée, elle laisse passer la reprise.',18,6,5)),
 q('B','Lui proposer une danse à l’abri des regards.',go('Son pas se glisse entre les vôtres. À chaque tour, sa joue frôle un peu plus longtemps la vôtre. « Vous aussi, vous savez faire durer les choses. »',12,9,5)),
 q('C','Préférer écouter la fin ensemble.',go('Vous restez côte à côte. Elle bat la mesure contre votre main et souffle des indications à un chef qui ne peut pas l’entendre.',0,10)));
 case 11:return sc(4,'La pire des critiques',`Après le départ du public, elle vous ramène au piano et pose deux doigts sur les entailles du bois.

« À la fin de chaque morceau, je me tourne encore vers la gauche pour voir si Henry a aimé. Ce soir aussi. »

Elle vous fait une place. « Et vous ? Qu’avez-vous peur de trouver en rentrant ? »`,
 q('A','« Une autre invitation. Je crains de ne savoir que commencer. »',go('Elle ferme le couvercle sur vos deux reflets. « C’est la première fois que vous me faites un peu peur. Et la première que je vous crois tout à fait. »',8,15,6,'HONEST')),
 q('B','« Ma table, avec une seule tasse. »',go('« J’en ai six. Toutes ébréchées. » Sa voix se brise sur la dernière syllabe. Vous restez un moment sans parler.',8,13,6)),
 q('C','« Rien qui mérite de gâcher une telle soirée. »',go('« C’est une belle réponse de salon. » Elle se lève et enfile ses gants.',3,-5)));
 case 12:{
 const love=r.a>=70&&r.c>=60&&[3,5,6].every(k=>r.locks.includes(k));
 const rare=love&&r.a>=90&&r.c>=75&&r.won&&r.locks.length===6&&f.BASS;
 const end=(end,endTitle,text,epilogue,privateText)=>({end,endTitle,text,epilogue,privateText});
 const part=end(1,'Un bouton de nacre','« Votre voiture est avancée. » Elle vous tend la main. Vous effleurez le bout de ses doigts gantés.','Au fond de votre poche, vous retrouvez votre bouton. Il est enveloppé dans une page du programme. Au crayon, le petit ouvreur a écrit : « Pour votre prochaine visite. »');
 const friends=end(2,'Deux places au balcon','« J’aurai besoin d’une oreille impitoyable. » Vous convenez de vous retrouver au balcon mardi prochain.','Chaque mardi vous vous disputez sur le dernier acte. À la fin de l’hiver elle le coupe tout entier, à votre immense désarroi.');
 const silk={
  3:`Chez elle, Cécilia vous tend le bout du fil rouge. Vous tirez doucement. La manche glisse sur son épaule. « Maintenant, vous pouvez. » Vous posez les lèvres sur sa peau. Elle défait votre col avec la minutie qu’elle réserve aux rouages les plus délicats.

Quand elle vous attire contre elle, le petit oiseau chante dans la poche de sa robe. Vous éclatez de rire, bouche contre bouche. Elle dépose la robe sur une chaise, hors de portée des concerts imprévus.

Dans le velours du canapé, sa chevelure défaite se mêle à la dentelle de sa chemise. « Où en étions-nous ? » Vous retrouvez sur son épaule la trace légère de la couture.`,
  4:`Chez Cécilia, la table est mise pour deux. Elle arrive pieds nus, en chemise de batiste, deux tasses ébréchées passées au même doigt. « J’ai gardé les plus belles. »

Vous choisissez celle où l’on voit encore une rose. Cécilia vous montre la sienne. En rapprochant les anses, on reconstitue le bouquet.

— J’aimerais bien vous embrasser, dites-vous.

— Depuis quand ?

Vous avouez que ce fil de soie, tout à l’heure, sur sa lèvre… Elle ne vous laisse pas finir. La batiste se froisse sous vos mains et vous découvrez au creux de sa taille combien un rire peut être doux à sentir.`,
  5:`Sur le canapé de velours rouge, Cécilia vous prend la main. « Voulez-vous essayer quelque chose ? » Vous acquiescez. Elle pose quatre baisers à l’intérieur de votre poignet. Puis elle attend.

Pour toute réponse, vous l’embrassez au creux du cou. Sa tête bascule contre le coussin. La dentelle blanche se soulève au rythme de son souffle. Vous la sentez sourire quand vos lèvres retrouvent les siennes.

— À vous de commencer, maintenant.

Le rossignol est resté sur le piano. Toute la nuit, vous trouvez à sa place de nouvelles façons de vous répondre.`
 };
 const night=end(3,'Jusqu’au laitier','« Une nuit, alors. Et demain, chacun gardera sa version. » Elle vous fait une place à ses côtés dans la voiture.','Au petit matin, le cri du laitier monte de la rue. Sur votre manche, un fil rouge. Vous ne le coupez pas.',silk[3]);
 const bond=end(4,'Deux tasses ébréchées','« Demain, chez moi, à huit heures. Si vous craignez d’être en retard, venez dès ce soir. »','Vous apprenez qu’elle sale beaucoup trop ses œufs. Trois semaines plus tard, elle vous confie la clé de chez elle pour que vous puissiez surveiller la cuisson.',silk[4]);
 const duet=end(5,'Le temps de répondre','Vous laissez passer quatre notes, puis inventez la cinquième. Elle ouvre la portière. « Venez. J’ai toute une vie de silences à vous proposer. »','Sur la première édition du Rossignol, on lit enfin les deux noms des Vale. Sous la dédicace, une mesure vide. Le soir, au piano, vous n’y jouez jamais deux fois la même chose.',silk[5]);
 return sc(12,'La cinquième note',`Au pied des marches de l’Opéra, le cocher vous attend. Cécilia remonte le rossignol. « À présent, que voulez-vous de moi ? »

Quatre notes. Une place libre. La ville entière semble retenir son souffle.`,
 q('A','« Une place à vos répétitions. »',r.c>=30?friends:part),
 q('B','« Cette nuit. Sans promesse. »',r.a>=45&&r.locks.includes(5)?night:part),
 q('C','« Demain matin. Si nous prenions le petit déjeuner ensemble ? »',love?bond:r.c>=40?friends:part),
 q('D','Répondre à l’oiseau et lui tendre la main.',rare?duet:love?bond:part,{locked:f.DUET||f.GEARS?false:'Le secret du rossignol'}),
 q('E','Lui souhaiter une bonne nuit et partir.',part))}
 }
}
