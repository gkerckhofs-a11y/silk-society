'use strict';
// Le gant du lieutenant. Aucune épreuve de tarot. Le portrait et la romance ont des issues distinctes.
function officierScene(r,p){
 const n=Number(r.scene.slice(1)),f=r.flags,has=i=>r.locks.includes(i);
 const id=i=>'V'+String(i).padStart(2,'0');
 const sc=(timeLabel,title,body,...choices)=>({timeLabel,title,body,art:id(n),choices:choices.filter(Boolean)});
 const go=(text,a=0,c=0,keys=[],flag='',clue='')=>({next:id(n+1),text,a,c,locks:keys.filter(i=>!has(i)),flags:flag?[flag]:[],clues:clue?[clue]:[]});
 const q=(id,label,ok)=>({id,label,ok});
 const glove='Il a laissé tomber son propre gant pour me parler. Il lui reste le gauche.';
 const smile='Pour le portrait, rester près de l’objectif et garder son regard pendant cinq secondes.';
 const date='Dimanche à neuf heures, au petit pont de bois. Praline connaît le chemin.';
 const place='Adrien veut une place à côté de moi sur la prochaine photographie.';
 switch(n){
 case 0:return sc('Spa · Le parc de Sept Heures','Le troisième gant',`— Pardon… Je crois que vous avez laissé tomber ceci.

Un officier en vert et or vous présente un gant blanc. Vous levez lentement les deux mains. Elles sont gantées.

Le jeune homme ferme un instant les yeux. Une fossette se creuse dans sa joue.

— J’avais préparé trois façons de vous aborder. Vous venez d’assister à la meilleure.`,
 q('A','« Il paraît à votre taille. Donnez-moi la main pour vérifier. »',go('Il vous la donne aussitôt. Le gant va comme prévu. Sa main dans la vôtre, encore mieux.',10,6,[1],'HAND',glove)),
 q('B','« Et si nous faisions semblant que je l’ai perdu ? »',go('« Oh, merci. Je peux donc vous offrir mon bras. C’était la suite de mon discours. » Il s’incline. « Adrien de Valsay, lieutenant de hussards. »',10,8,[1],'GAME',glove)),
 q('C','Lui sourire, un peu à court de mots.',go('« J’ai eu exactement la même réaction en vous voyant arriver. » Il se présente et, pour vous laisser le temps, entreprend de boutonner son gant d’une seule main.',7,9,[1],'QUIET',glove)),
 q('D','Lui indiquer le bureau des objets trouvés.',go('« Vous avez raison. » Il fait trois pas dans la mauvaise direction. Puis il revient, les joues roses. « Permettez que je recommence. Je m’appelle Adrien. »',1,3)));
 case 1:return sc('La promenade','La fleur à la boutonnière',`Le lieutenant Adrien de Valsay a trente et un ans. Vous l’apprenez de la bouche d’une dame qui passe à votre hauteur et lui lance, sans ralentir, qu’à son âge il devrait savoir se présenter sans accessoire.

— Ma sœur Madeleine. Elle a vu le gant.

Un bleuet d’un éclat singulier est piqué dans les brandebourgs d’or de sa veste. Vous vous penchez. Sur la tige minuscule, on distingue les nervures de chaque feuille.`,
 q('A','« De près, votre uniforme me plaît encore davantage. »',go('« Je le porte aussi en hiver. Si jamais vous aviez envie de vérifier. » Il vous montre le fermoir du bleuet. De l’or et de l’émail, un cadeau de sa mère.',10,6,[1],'BLUE','Le bleuet est une épingle offerte par sa mère. Même en hiver, il la porte sur le cœur.')),
 q('B','« Parlez-moi de cette fleur. »',go('« Maman en portait une à son mariage. Elle m’en a donné une qui ne fane pas. » Il décroche le bijou et le réchauffe dans sa paume avant de le poser dans la vôtre.',7,10,[1],'BLUE','Sa mère lui a offert un bleuet d’émail à la tige d’or.')),
 q('C','« J’aimerais entendre les deux autres façons de m’aborder. »',go('« La deuxième suppose une averse. Quant à la troisième, il faut que je tombe de cheval. » Son regard implore votre indulgence.',9,7,[1],'HORSE')),
 q('D','Demander à quelle heure commence le concert.',go('« Dans une heure. Je pourrais vous montrer le parc d’ici là. » Sa voix baisse. « J’en serais vraiment heureux. »',4,4)));
 case 2:return sc('La verrière de Madeleine','L’engagement du lieutenant',`Madeleine vous attend près d’un appareil photographique, la tête enfoncée dans une grande étoffe noire. Seule sa voix en sort.

— Vous tombez bien. J’ai besoin de vous.

Sur la table, six portraits d’Adrien. Six fois la même mine sévère.

— C’est pour les soixante ans de notre mère. Elle veut une photographie où elle reconnaisse le garçon qui rit si fort à table qu’il fait trembler les verres.

Adrien vous glisse à l’oreille qu’il n’a tenu jusqu’ici que deux secondes avant de se raidir. Il en faut cinq.`,
 q('A','« Il souriait très bien en me donnant son gant. »',go('« Vous voyez, Madeleine, mon idée avait du bon. » Il vous adresse un clin d’œil. Sa sœur vous fait une place à côté de l’objectif.',8,7,[1,3],'ALLY',smile)),
 q('B','Lui demander s’il a envie de faire un nouvel essai.',go('« Oui. Surtout si vous restez. » Il passe la main sur le velours du fauteuil pour y effacer le pli de la dernière bataille.',7,11,[3],'ALLY',smile)),
 q('C','« Regardez-moi. Je reste ici, juste à côté de l’objectif. »',go('« Cinq secondes à vous regarder ? Je peux tenir tout l’après-midi. » Madeleine sort la tête de dessous le drap. « Ah. C’est donc comme ça. »',10,9,[1,3],'ALLY',smile)),
 q('D','Feuilleter l’album pendant qu’il se prépare.',go('De page en page, les galons se multiplient. Le sourire, lui, disparaît. Sur la dernière page, sa mère a écrit au crayon « Où est passé mon fils ? »',2,5,[],'ALBUM',smile)));
 case 3:return sc('Sous la verrière','Garde à vous',`À peine assis, Adrien redresse le menton. Sa main droite se pose sur son genou, sa gauche serre le pommeau du sabre. La fossette a disparu.

— Épargnons les plaques, dit Madeleine. Répétons d’abord.

Elle se cache sous le drap. Une voix parfaitement militaire s’élève du fauteuil.

— Ne riez pas. Il y a quelque chose que je n’arrive plus à faire.

— Sourire ?

— Respirer.`,
 q('A','Inspirer avec lui et relâcher les épaules.',go('Vous expirez au même instant. Il vous imite si bien que, lorsque vous inclinez la tête, il en fait autant. « Voilà qui me donne une idée pour le bal. »',8,9,[2,3],'BREATH')),
 q('B','« Permission de respirer accordée, lieutenant. »',go('« À vos ordres. » Il inspire si fort qu’un bouton saute. Il s’agissait de celui du fauteuil. Madeleine en est quitte pour un point de couture.',9,7,[2],'ORDER')),
 q('C','Lui conseiller de se tenir plus droit.',go('Le voilà encore plus droit. « S’il grandit davantage, prévient Madeleine, il va me falloir un autre appareil. » Vous avez le temps de changer de méthode.',1,2)),
 q('D','Vous approcher pour redresser son col. « Et maintenant ? »',go('« Maintenant, c’est bien pire. » Sous votre index, son pouls bat beaucoup plus vite. Le coin de sa bouche vient enfin de remonter.',11,8,[2],'COLLAR')));
 case 4:return sc('Les écuries','La confidente',`Madeleine vous donne congé jusqu’à ce que le soleil passe derrière les hêtres. Vous gagnez les écuries, où une jument alezane pose aussitôt son grand front contre la joue du lieutenant.

— Praline. Elle sait tout de vous.

Devant votre air surpris, il retire délicatement une mèche de crin de sa bouche.

— Enfin, ce que je savais ce matin. La couleur de vos gants, votre banc préféré et le fait que j’aimerais beaucoup vous y retrouver.`,
 q('A','« Dites-lui qu’à côté de moi, il reste une place. »',go('Il fait la commission. Praline lui donne un coup de tête qui l’envoie tout contre vous. « Elle dit que je tarde. »',10,7,[2,3],'BENCH')),
 q('B','Murmurer à Praline que le sentiment est réciproque.',go('« J’ai tout entendu. » Il appuie son front contre celui de la jument, juste à côté du vôtre. « J’espérais vraiment que vous parleriez assez fort. »',10,10,[2,3],'MARE')),
 q('C','Avouer que les chevaux vous intimident un peu.',go('Il referme la demi-porte et vient s’appuyer à côté de vous. « Je connais bien ce sentiment. Il y a dix minutes, j’avais encore du mal à vous regarder. »',6,11,[3],'SHY')),
 q('D','« Les hussards racontent donc tout à leur monture ? »',go('« Seulement les choses importantes. » Il en glisse une de plus à l’oreille de Praline. Vous n’en saisissez que le dernier mot. Votre prénom.',7,6,[3])));
 case 5:return sc('À la sortie du parc','Une faute sur la tenue',`Vous achetez une gaufre encore brûlante. Les perles de sucre craquent sous la dent. Adrien hérite du coin le plus caramélisé et d’une remarquable moustache de sucre blanc.

Un colonel remonte l’allée dans votre direction.

— Dites-moi vite si quelque chose ne va pas. Vous me regardez depuis une bonne minute.`,
 q('A','« J’admire la nouvelle moustache réglementaire. »',go('Il porte la main à sa lèvre, puis au bord de son képi. Le colonel, qui a tout vu, lui répond par un salut d’une majesté parfaite.',9,7,[2],'SUGAR')),
 q('B','Lui tendre votre mouchoir sous la table.',go('Il le prend avec un petit sourire. Le colonel a passé son chemin depuis longtemps quand Adrien vous rend enfin votre main.',8,10,[2,3],'HANKY')),
 q('C','Laisser passer le colonel sans rien dire.',go('« De Valsay, vous avez oublié de poudrer l’autre côté. » Le lieutenant s’essuie, un peu rouge. Vous lui devez une revanche.',1,1,[],'BLUSH')),
 q('D','« Ne bougez plus. » Effleurer du pouce le coin de sa lèvre.',go('Le sucre reste sur votre pouce. Le regard d’Adrien s’y attarde. « Encore un peu à gauche », murmure-t-il. C’est vous qui souriez maintenant.',12,7,[2],'SUGAR')));
 case 6:return sc('Le banc des glycines','En cas de pluie',`Sur le banc, il laisse d’abord entre vous la place d’un chapeau. Puis d’un livre. Puis il retire ses gants, qui tenaient encore un peu de place.

— Vous voulez connaître mon deuxième prétexte ? J’avais loué les deux seuls parapluies du kiosque, pour être certain de pouvoir vous en offrir un.

Il lève les yeux. Le ciel de Spa est d’un bleu éclatant.

— Le loueur me les facture à l’heure.`,
 q('A','« Rendez-en un. Si jamais il pleut, je veux le même que vous. »',go('Il file jusqu’au kiosque et revient en courant. Le garçon lui crie que le second est gratuit pour les amoureux. Adrien se rassied tout contre vous. « Je n’ai pas rectifié. »',11,9,[4],'RAIN','Un seul parapluie pour nous deux. Le garçon du kiosque nous croit déjà amoureux.')),
 q('B','« La prochaine fois, demandez-moi simplement si j’ai envie de vous voir. »',go('Il reprend son souffle. « Avez-vous envie de me voir dimanche ? » Vous lui répondez en rapprochant votre main de la sienne. « À neuf heures au pont, alors. »',9,11,[3,4],'SUNDAY',date)),
 q('C','« Et la troisième idée ? »',go('« Une chute de cheval à vos pieds. » Praline devait rester immobile. Elle a appris à se coucher à sa place. « Je peux vous montrer dimanche au pont. À neuf heures ? »',8,9,[4],'SUNDAY',date)),
 q('D','« Je vous laisse aller vous faire rembourser. »',go('Il se lève, puis se rassied. « C’est que le prix de ces quelques minutes me paraît tout à fait raisonnable. »',3,4)));
 case 7:return sc('Retour à la verrière','Un prénom pour deux',`Les rideaux de mousseline se gonflent au vent. Adrien en soulève un pan pour vous laisser passer.

— J’aimerais vous demander une faveur. On m’appelle toujours lieutenant. Quand j’entends ce mot, j’ai envie de me tenir droit. Et je crois que nous avons assez vu ce que ça donne.

Madeleine, derrière sa porte, s’affaire dans le noir. Vous avez le temps d’essayer.`,
 q('A','« Adrien. » Rien de plus.',go('Il laisse retomber la mousseline derrière vous. « J’aurais dû vous demander ça beaucoup plus tôt. » Le voici qui essaie votre prénom à son tour.',10,9,[3,4],'NAME','Quand on l’appelle Adrien, le lieutenant oublie de poser.')),
 q('B','« Puis-je vous appeler Adrien même quand vous êtes en uniforme ? »',go('« C’est même là que c’est le plus utile. » Il s’incline et vous confie qu’il attendait cette question depuis le kiosque.',8,10,[3,4],'NAME','Son prénom lui fait oublier le garde-à-vous.')),
 q('C','« Adrien… Vous avez encore du sucre. »',go('Sa langue passe sur sa lèvre. « Où ? » Vous lui indiquez le bout du nez. Il éclate de rire. De l’autre côté de la porte, Madeleine crie « Gardez-moi celui-là ! »',10,9,[2,4],'NAME','Son prénom lui fait oublier le garde-à-vous.')),
 q('D','Lui promettre d’y penser une fois le portrait terminé.',go('« Très bien. Je compte sur vous pour me le rappeler. » Il vous écarte le rideau et va s’asseoir.',3,5)));
 case 8:{
 const portrait=go('Un, deux… La fossette se dessine. Trois, quatre… Adrien vous regarde avec une douceur qui vous fait perdre le compte. « Cinq », souffle Madeleine. Elle remet le bouchon sur l’objectif. Il continue à vous regarder.',9,9,[1,3],'SMILE');
 return sc('La première plaque','Cinq secondes',`Le lieutenant prend place sur le fauteuil rouge. Madeleine disparaît sous son drap. Une main en sort et vous fait signe.

— À côté de l’objectif. Une fois qu’il sourit, il faut qu’il ne bouge plus. Ni vous non plus.

${f.NAME?'« Vous savez comment je m’appelle », vous rappelle-t-il tout bas.':'« Appelez-moi Adrien », vous propose-t-il, tout bas.'}`,
 q('A','Retirer un de vos gants et le laisser dépasser de votre poche.',{...portrait,text:'Ses yeux descendent vers le gant, remontent vers vous. « C’est le mien ? » La question reste au bord de ses lèvres. Madeleine en profite pour prendre la photographie.'}),
 q('B','Vous placer près de l’objectif. « Adrien. » Lui sourire.',portrait),
 q('C','Faire un tour du fauteuil pour le détendre.',go('Il vous suit des yeux. Et de la tête. Madeleine remet le bouchon. « Parfait. Nous aurons les deux profils sur la même plaque. Il m’en reste une. »',4,4)),
 q('D','Garder son regard en silence, sans bouger.',portrait));
 }
 case 9:{
 const good={...go('Les deux fossettes sont là. Au bord de l’image, dans le cuivre d’un grand vase, vous découvrez aussi votre propre reflet. Vous avez l’air tout aussi épris l’un de l’autre.',8,9,[3,4],'PHOTO',place),win:true};
 const again={...good,text:'Madeleine reprend l’appareil. Vous restez à côté de l’objectif, les yeux dans les siens. Cinq secondes, sans bouger. Au second portrait, la fossette est si nette que vous pourriez y mettre le bout du doigt.'};
 const fail=go('« La prochaine fois, nous ferons poser Praline. » Il garde tout de même la photographie. « C’est le jour où j’ai fait votre connaissance. »',4,6);
 return sc('La table des épreuves','Le garçon du dimanche',`En attendant le résultat, Adrien vous montre le portrait sévère de la semaine passée. « Il fait peur, celui-là. Je ne lui confierais même pas mon cheval. »

Madeleine paraît avec l’épreuve du jour. ${f.SMILE?'Elle sourit presque autant que son frère sur l’image. « Voilà le garçon du dimanche. Maman va l’encadrer. »':'Le visage est flou. « Il nous reste une plaque et juste assez de lumière. Vous tentez votre chance ? »'}

Le lieutenant avance un deuxième fauteuil près du sien. « Et pour la prochaine, si nous posions ensemble ? »`,
 q('A',f.SMILE?'« Gardez-moi cette place. »':'Proposer un second essai. Rester près de l’objectif.',f.SMILE?good:again),
 q('B','« Pour la prochaine, j’aimerais bien monter sur Praline. »',f.SMILE?good:fail),
 q('C','Décliner la prochaine séance. Lui demander la première danse.',f.SMILE?{...good,clues:[],text:'Il donne le portrait à Madeleine. De la main gauche, il vous offre déjà son bras. « Êtes-vous libre aussi pour la deuxième ? »'}:fail),
 q('D',f.SMILE?'Rapprocher les deux fauteuils jusqu’à ce qu’ils se touchent.':'« Encore une. Cette fois, regardez-moi bien en face. »',f.SMILE?good:again));
 }
 case 10:return sc('Le bal des hussards','Un cavalier de trop',`Comme le premier couple s’élance, un grand capitaine à moustache demande à consulter votre carnet de bal. Toutes les lignes portent, de la même écriture soignée, le nom de Valsay.

Adrien est derrière vous, la main tendue. Il lit par-dessus votre épaule et devient écarlate.

— Je vous assure que j’ai seulement inscrit la première.

Sur l’estrade, Madeleine essuie consciencieusement la pointe d’un crayon.`,
 q('A','« Il faudra bien honorer votre signature. » Lui donner la main.',go('« Toutes ? » Sa main gantée se pose à votre taille. Au premier tour de piste, il trouve déjà le moyen d’échanger la place de deux couples pour allonger votre trajet.',11,8,[2,5],'DANCE')),
 q('B','Lui accorder la première et la dernière. Garder les autres libres.',go('« J’aime assez l’idée d’être attendu à la fin. » Il vous serre un peu plus près. « Et, entre les deux, je me rendrai indispensable au buffet. »',9,9,[2,5],'DANCE')),
 q('C','« J’ai surtout envie de vous parler. On sort ? »',go('Il retire ses gants en passant la porte. « J’espérais justement une danse où je pourrais vous tenir la main comme ça. » Vous faites trois pas sur la terrasse, paume contre paume.',10,10,[3,5],'OUT')),
 q('D','Danser d’abord avec le capitaine.',go('Le capitaine a beaucoup de conversation. Il vous raconte notamment comment le lieutenant l’a supplié de l’accompagner à Spa dans le seul espoir de vous revoir.',4,4)));
 case 11:return sc('La terrasse','La dernière permission',`Dans le jardin, un garçon allume les lanternes une à une. Très bientôt, il atteindra celle qui pend au-dessus de vos têtes.

${f.OUT?'Sous vos doigts, le pouls d’Adrien s’accélère.':'Adrien vient vous retrouver contre la balustrade. Il a retiré ses gants.'}

— Vous savez, j’ai une question à vous poser depuis cet après-midi.

Une autre lanterne s’allume.

— Est-ce que je peux vous embrasser ?`,
 q('A','Faire oui de la tête et le laisser venir.',go('Il vous embrasse doucement. Sa fossette revient sous vos doigts. Il sourit encore quand vous rapprochez une deuxième fois son visage du vôtre.',12,10,[2,5],'KISS')),
 q('B','« Pas encore. Restons un peu comme ça. »',go('« Avec plaisir. » Vous appuyez la tête contre son épaule. La lanterne s’allume. Pour tenir votre main sans vous gêner, il reste penché de côté pendant tout un quadrille.',8,12,[3,5],'SLOW')),
 q('C','« Oui. Mais la première fois, laissez-moi faire. »',go('« À vos ordres. » Vous prenez son visage entre vos mains. Vos lèvres se rencontrent. Tout contre vous, le lieutenant perd la mesure.',13,10,[2,5],'KISS')),
 q('D','« Je préférerais que nous restions amis. »',go('« Alors je vais pouvoir vous dire ce que je pense des valses de mon colonel. » Il vous en chante une à voix basse. C’est une imitation impitoyable et le début d’une belle amitié.',0,9,[],'FRIEND')));
 case 12:return sc('Les lumières de Spa','Le garçon sans galons',`Une fenêtre s’éclaire dans une maison de la colline. Adrien suit la petite lumière des yeux.

— Demain, je rentre chez ma mère pour huit jours. Elle habite là-haut. Avant même d’avoir ôté ma veste, je sais ce qu’elle va me demander.

Il imite une voix joyeuse.

— Alors, mon chéri, combien de personnes ont été assez curieuses pour te demander ce que tu fais quand tu n’es pas à cheval ?

Il se tourne vers vous. « Je peux encore améliorer mon score. »`,
 q('A','« Racontez-moi un dimanche sans uniforme. »',go('« Je fais du pain. » Il replie ses manches pour vous montrer comment il travaille la pâte. « Si je m’applique, le quartier sait que je suis de retour avant huit heures. »',7,12,[3,6],'BREAD','Adrien fait le pain chez sa mère le dimanche matin.')),
 q('B','Lui raconter en premier votre plaisir du dimanche.',go('Vous lui faites une place à votre table en la lui décrivant. Il propose d’apporter le pain, qu’il tient à pétrir lui-même. Vous vous mettez d’accord sur la taille de la miche.',8,10,[3,6],'BREAD')),
 q('C','« Je dois avouer que l’uniforme a beaucoup de charme. »',go('« Je lui transmettrai. » Il rabat le col de sa veste puis vous jette un coup d’œil de côté pour voir si vous le préférez ainsi.',8,4,[2])),
 q('D','« Et vous, Adrien, qu’aimez-vous faire quand vous êtes chez vous ? »',go('« Du pain. Et des tresses au beurre pour les voisins. » Il parle de la croûte qui chante à la sortie du four. Jamais encore vous ne l’avez entendu parler avec autant de passion.',9,13,[3,6],'BREAD','Le dimanche matin, Adrien pétrit le pain et des tresses au beurre chez sa mère.')));
 case 13:{
 if(f.FRIEND)return sc('Le vestiaire','Les affaires de Madeleine',`Madeleine veut connaître l’issue de ses audaces au crayon. Adrien lui annonce que vous avez décidé de devenir amis. Elle vous regarde, puis pousse un soupir de soulagement.

— Dans ce cas, l’un de vous pourrait-il m’aider à porter cet appareil ?`,
 q('A','Prendre le trépied.',go('Adrien porte le reste et vous suit en réclamant le droit de choisir la prochaine promenade.',0,7)),
 q('B','Proposer de chercher une voiture.',go('Vous rentrez à trois et l’appareil prend deux places. Madeleine vous invite au petit pont demain matin pour une photographie de groupe.',0,8)),
 q('C','Charger Adrien de l’appareil et offrir le bras à sa sœur.',go('Vous apprenez qu’il y avait une quatrième idée pour vous aborder. Elle aurait nécessité une barque et le concours de deux canards.',0,6)));
 const meet=go('« Dimanche à neuf heures. Au petit pont de bois. » Il inscrit cette promesse tout au bas de la page, entre le nom du chef d’orchestre et celui de l’imprimeur. « Et demain matin, on va reconnaître le terrain ? »',10,10,[1,4,5,6],'TOMORROW',date);
 return sc('La dernière mesure','Une ligne en trop',`Votre carnet de bal est plein. Adrien le retourne. Le dos est vierge.

${f.SUNDAY?'— Nous avons déjà dimanche à neuf heures. Vous m’autorisez à l’écrire pour que je sois certain de ne pas l’avoir rêvé ?':f.SLOW?'— J’ai aimé tenir votre main. J’aimerais bien le refaire. Avez-vous un moment dimanche ?':f.KISS?'— Je commence à être terriblement jaloux de demain. C’est lui qui va avoir droit à votre prochain baiser.':'— Je crois que vous me plaisez davantage à chaque heure. Et j’ai très envie de vous revoir.'}

Son crayon est suspendu au-dessus de la page.`,
 q('A','« Une promenade dimanche. Inscrivez-nous tous les deux. »',meet),
 q('B','« Écrivez dimanche. Et réservez-moi déjà le suivant. »',{...meet,text:meet.text+' Il écrit le deuxième dimanche en lettres bien plus grandes.'}),
 q('C','Prendre le crayon. « À mon tour de faire le premier pas. »',{...meet,text:'Vous écrivez « Dimanche, neuf heures, au petit pont. » Il ajoute un petit dessin de Praline puis un rendez-vous demain matin pour vous montrer le chemin.'}),
 q('D','« Laissez-moi y réfléchir cette nuit. »',go('« Vous me direz cela demain. Je pars à neuf heures par le petit pont. » Il vous rend le carnet avec un sourire tranquille.',3,5,[],'WAIT',date)));
 }
 case 14:{
 const close=!f.FRIEND&&r.a>=35&&r.c>=30;
 const love=close&&r.a>=50&&r.c>=46&&has(3)&&has(5)&&has(6);
 const rare=love&&r.won&&f.TOMORROW&&f.BREAD&&r.a>=75&&r.c>=70&&[1,2,3,4,5,6].every(has);
 const finish=(end,endTitle,text,epilogue,privateText)=>({end,endTitle,text,epilogue,...(privateText?{privateText}:{})});
 const part=finish(1,'La route de la colline','Vous le saluez de la main. Il attend que vous atteigniez le bout du pont, puis s’élance sur le chemin.','De votre promenade à Spa, vous gardez le souvenir d’un officier en vert qui aurait voulu trouver un gant. Une fois, en passant devant une sellerie, vous manquez entrer pour lui en acheter une paire.');
 const friend=finish(2,'Deux amis et une jument','Il sort de sa sacoche trois pommes, soigneusement choisies. La plus grosse revient à Praline. La jument trouve le partage équitable.','Aux courses de l’automne, vous partagez un banc et une longue-vue. Madeleine photographie le moment où vous vous levez d’un bond pour applaudir la même jument. Elle en fait trois exemplaires. Le dernier est cloué à la porte du box.');
 const night=finish(3,'Une matinée de permission','« Une matinée ? » Il consulte sa montre et, d’un geste décidé, la remonte à l’envers. « J’ai fait au mieux. »','Vous quittez Spa par le train de midi. Juste avant le départ, une petite boîte de carton passe par la fenêtre. Une gaufre encore chaude. Cette fois, le sucre est dans un sachet séparé.','Le soleil traverse en fines bandes les persiennes du salon de votre hôtel. Adrien se débarrasse enfin de son col raide. « Et maintenant, qu’est-ce que vous regardez ? »\n\nVous répondez en déposant un baiser au creux de sa gorge. Le bouton suivant se défait sous vos doigts. Dans la rue, on dresse les tables pour le déjeuner.');
 const bond=finish(4,'Les deux dimanches','« Vous avez de la chance. C’est justement le jour où je suis le plus amoureux. » Adrien détache le bleuet d’or de son uniforme et l’épingle à votre col.','Chaque dimanche matin, il descend la colline avec du pain sous le bras. Bientôt, vous prenez l’habitude de faire chacun la moitié du chemin. Il reste sur le pont une petite tache de beurre que les premières pluies ne parviennent pas à effacer.','Au bord de l’eau, il vous cueille un second bleuet. « Celui-ci ne pique pas. » Vous le ramenez à l’hôtel pour le café. Il ôte ses gants et prend le temps de défaire chacun des minuscules boutons des vôtres. « Vous savez depuis hier ce que je veux faire de cette main ? »\n\nIl la pose à sa nuque. Sous vos doigts, les boucles blondes sont encore fraîches de la brume. Quand on frappe pour apporter le café, ni vous ni lui ne songez à répondre.');
 const best=finish(5,'La place à côté','Il dépose dans votre main le gant qu’il vous avait offert la veille. À l’intérieur, la tige d’or du bleuet est glissée dans la doublure. « Et si, pour une fois, vous le gardiez ? J’ai épuisé mes prétextes. Je vous aime. »','Pour ses soixante ans, sa mère reçoit deux portraits. Le premier, celui où elle retrouve enfin le sourire de son fils. Le second, celui où vos deux fauteuils se touchent.\n\n« Tu as eu du mal à le faire sourire comme ça ? » vous demande-t-elle.\n\nMadeleine répond à votre place. « Le plus difficile, ç’a été de les faire regarder de mon côté. »','Dans le petit salon de l’hôtel, Adrien pose le bleuet sur la table. « Vous voulez connaître ma troisième idée ? »\n\nVous posez un doigt sur ses lèvres. « Je vous dispense de tomber de cheval. »\n\nIl rit contre votre paume. Sa veste rejoint le dossier d’une chaise. Un rayon de soleil traverse les persiennes et dessine une ligne d’or dans l’ouverture de sa chemise. Vous en suivez le chemin du bout des doigts. Pour une fois, Adrien ne trouve rien à dire.\n\nVous le faites basculer avec vous sur le canapé. La joue contre votre cou, il murmure que c’est, de très loin, la chute qu’il préfère.');
 const soft=f.FRIEND||r.c>=30?friend:part;
 return sc('Le pont de bois · Le lendemain','La main libre',`Praline attend près du pont, une étoile blanche au milieu du front. Au bout de l’allée, Adrien vous aperçoit. Il lève la main pour vous saluer. Un gant blanc tombe dans l’herbe.

${f.FRIEND?'— Oh non, cette fois, c’est un accident !':f.WAIT?'— Vous avez eu toute la nuit. Et moi, le temps de rater trois fois le même nœud de cravate.':f.TOMORROW?'— J’espérais que vous viendriez. Je voulais vous montrer le pont avant dimanche.':'— Et voilà. Je recommence.'}

${f.FRIEND?'Il vous propose de faire quelques pas ensemble.':'Il vous tend la main nue.'}`,
 !f.FRIEND&&q('A','Ramasser le gant et le lui tendre. « Cette fois, c’est moi qui vous fais la cour. »',rare?best:love?bond:soft),
 !f.FRIEND&&q('B','« J’ai envie d’être avec vous. Commençons par dimanche. »',love?bond:soft),
 q('C','Lui souhaiter bon voyage et rejoindre la promenade.',part),
 !f.FRIEND&&q('D','« Une matinée à deux, si vous le désirez. Je partirai à midi. »',close?night:soft),
 q('E','Lui offrir une promenade entre amis, avec Praline.',friend));
 }
 default:throw Error('Rencontre inconnue à Spa.');
 }
}
