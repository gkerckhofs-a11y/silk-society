'use strict';
// Le dernier baiser du pirate. La libération à Sainte-Luce est inconditionnelle.
function pirateScene(r,p){
 const i=Number(r.scene.slice(1)),f=r.flags,has=k=>r.locks.includes(k);
 const id=n=>'P'+String(n).padStart(2,'0');
 const sc=(timeLabel,title,body,...choices)=>({timeLabel,title,body,art:id(i),choices:choices.filter(Boolean)});
 const go=(text,a=0,c=0,k=0,key='',clue='')=>({next:id(i+1),text,a,c,locks:k?[k]:[],flags:[...(i===4?['FREE']:[]),...(key?[key]:[])],clues:[...(i===8?[flowers]:[]),...(clue?[clue]:[])]});
 const q=(id,label,ok,more={})=>({id,label,ok,...more});
 const test=(id,label,stat,dc,ok,fail,more={})=>q(id,label,ok,{stat,dc,fail,confidence:stat==='emp',imageTest:stat==='int',higher:stat==='aud',...more});
 const need=(v,why)=>({locked:v?false:why});
 const trick='Le baiser de théâtre. Du côté du public, le pouce sur la joue cache le jour entre les lèvres. On peut tout se dire à voix basse.';
 const dolphins='Le gouverneur a fait mettre deux dauphins d’or sur la poupe de son brick. Sorel a volé le brick avec les dauphins.';
 const bridge='Le pontier surveille la lune de bois. Quand sa pointe basse touche l’eau, il lève le pont pour le navire du spectacle. Une cloche annonce le passage libre.';
 const chair='Gabriel loue le fauteuil bleu à la première de chacun de vos décors. Son rêve, assister un matin à la naissance d’un ciel.';
 const flowers='Au premier coup de cloche du pont, jeter les œillets rouges. Inès larguera la dernière amarre.';
 const line='Un vrai baiser se demande en coulisse. « On reprend ? » À l’autre de décider.';
 const lesson='Pour sa première leçon, Gabriel apportera la seule couleur que vous n’arrivez pas à faire. Le bleu du verre de mer.';
 switch(i){
 case 0:return sc('Les Caraïbes · À bord de L’Indocile','Une faute de goût',`Le pirate qui vous retient captive vient vous rendre votre chapeau. Il a retiré le poignard qui le clouait au mât.

— Ma seconde a cru que vous cachiez une arme dans la coiffe.
— Et qu’avez-vous trouvé ?
— Six pinceaux. À en juger par ce que vous avez fait de mon nez, c’est bien pire.

Gabriel Sorel déplie une de vos affiches. À vingt-neuf ans, vous peignez les décors du théâtre de Sainte-Luce. Vous n’aviez encore jamais rencontré l’homme qu’on y pend tous les soirs. Votre portrait lui a donné une bouche sévère. Le pli qui se creuse au coin de ses lèvres quand il vous regarde est autrement difficile à peindre.

Derrière lui, les pirates achèvent de vider le bateau qui vous transportait. Sorel donne ordre de vous conduire au port avec vos malles, dès la première accalmie. Vous avez une heure devant vous.`,
 q('A','« Je veux le nom de l’homme qui va me rembourser mon chapeau. »',go('Il inscrit son propre nom sur la doublure. « Présentez ceci à n’importe quel tribunal. Il y a déjà une prime. »',4,6)),
 q('B','« De profil, capitaine. J’aimerais juger par moi-même. »',go('Il tourne la tête. Vous faites mine de mesurer son nez avec le manche du pinceau. Pour les lèvres, vous prenez un peu plus de temps. Il le remarque.',10,6,1)),
 test('C','Lui faire admettre qu’il a surtout de très beaux yeux.','cha',6,go('« Les deux ? » Vous lui répondez qu’il faudra les revoir sous un autre jour. « Demain matin, par exemple ? » Il a répondu bien vite.',11,6,1),go('La seconde vous assure que les siens sont encore plus beaux. Il vous faut plusieurs minutes pour trancher la question.',3,1)),
 q('D','« Un nez de pirate se voit du dernier rang. C’est dans mon contrat. »',go('« Faites attention à ce que vous signerez pour mes oreilles. » Il roule l’affiche et vous invite à examiner la suite des dégâts.',6,2)));
 case 1:return sc('La cabine du capitaine','Une place à la potence',`Sur le bureau, le dessin reprend sa forme. Une femme en robe d’or embrasse le condamné au pied de la potence. Dans son dos, elle coupe ses liens. Au dernier acte, ils s’enfuient sur un navire tout en carton.

— À ma dernière pendaison, personne ne s’est donné cette peine, dit Sorel.

Il fait jouer sous son col une mince cicatrice. Vous relevez les yeux.

— Et vous ? Est-ce vous qui embrassez le pirate ?`,
 q('A','« J’apprends aux comédiennes à le faire sans même l’effleurer. »',go('Vous mimez le geste sur la joue de son portrait. Le pouce du côté des spectateurs, juste à la commissure des lèvres. « Quel épouvantable métier », murmure-t-il.',8,8,0,'TRICK',trick)),
 q('B','« Je suis bien meilleure avec un couteau. »',go('Il vous rend celui qui retenait votre chapeau. « Dans ce cas, gardez-le. Il y a des choses qu’un homme ne souhaite pas revivre. »',6,3)),
 q('C','« La robe d’or me gratte. »',go('« À moi aussi », avoue Gabriel. Vous n’obtenez pas le moindre éclaircissement.',7,2)),
 test('D','Lui faire deviner, avec deux figurines, le truc du baiser.','rus',6,go('Il déplace le petit cavalier, lui met un pouce imaginaire sur la joue. « Personne n’a vu qu’il lui demandait l’heure. » Il est doué.',8,9,0,'TRICK',trick),go('Le navire roule. Le cavalier embrasse un encrier. « Mes compliments aux jeunes mariés. »',1,3)));
 case 2:return sc('Le gaillard d’arrière','Les plumes du crime',`Le soleil revient. Une femme au visage tanné, Inès, la seconde de Gabriel, tire de votre malle un manteau écarlate couvert de galons et un chapeau à plumes. Tout l’équipage réclame un essayage.

Un cri. Un baril roule sur le pont vers un matelot à terre. Gabriel saute la rambarde du gaillard, se jette entre les deux et dévie le baril d’un coup d’épaule. Un autre le suit. Cette fois, son sabre tranche la corde qui retenait le filet. Toute la cargaison finit à la mer.

Il se relève, la chemise déchirée, sous une pluie de plumes.`,
 q('A','Aider Inès à remettre le matelot sur ses jambes.',go('« Je n’aurais pas crié si fort, dit le matelot, si j’avais su qu’il était vide. » Sorel regarde les barils flotter. « Moi non plus. »',3,10)),
 test('B','Lui offrir une ovation digne d’une première.','aud',6,go('Les marins reprennent vos bravos. Sorel vous salue de la pointe de son sabre et oublie de saluer les autres. Inès lève les yeux au ciel.',12,5,2),go('Votre chapeau s’envole. Pour la deuxième fois de la journée, il vous le rapporte.',3,2)),
 q('C','« Si vous faites encore ça, je vais devoir vous peindre de dos. »',go('« Vous préférez mon dos ? » Vous lui faites signe de se tourner, puis de revenir. « Je balance encore. » Inès le rappelle trois fois avant qu’il l’entende.',12,6,2)),
 q('D','Récupérer le costume avant qu’il ne parte aussi à la mer.',go('Gabriel ramasse une plume écarlate. « Celle-là, permettez. C’est le seul butin que j’aie fait ce matin. » Il la glisse dans sa ceinture.',4,3,has(1)?0:1)));
 case 3:return sc('La passe de Sainte-Luce','La chasse',`Le coup de canon vous arrive après le boulet. Le grand foc se déchire au-dessus de vos têtes. À l’horizon, une frégate vire de bord pour vous présenter son autre flanc.

— Tout dessus, Inès. Par les hauts-fonds.

Le brick se couche assez pour que l’eau bouillonne à vos pieds. Les récifs filent sous la coque. Quand L’Indocile redresse enfin ses mâts, un banc de sable vous sépare de la frégate.

— Le gouverneur ne peut plus nous suivre, dit Gabriel. Il lui suffit de nous attendre. La seule autre sortie passe sous le pont-levis du fort.

Sur la grève, des cavaliers galopent déjà vers la ville.`,
 q('A','« Et si nous allions dîner chez le gouverneur ? »',go('« J’ai déjà emporté son argenterie. Ce serait d’un goût douteux. » Inès lui passe une longue-vue.',5,2)),
 test('B','Repérer ce que les cavaliers dessinent sur leurs carnets.','int',6,go('Deux courbes d’or sur fond noir. « Ses dauphins, reconnaît Gabriel. Il me pardonnerait le vol de son navire plus vite que celui de ses dorures. »',5,9,0,'STERN',dolphins),go('Vous ne voyez qu’un panache de sable. Un cavalier vous salue du chapeau, ce qui ne vous rassure guère.',1,2)),
 q('C','Lui faire gagner le quai des théâtres, à l’abri des regards.',go('Vous connaissez chaque appontement du port. Il vous laisse indiquer la route à Inès, qui approuve votre choix.',3,8)),
 q('D','« Comment vont-ils reconnaître votre brick au milieu de cinquante autres ? »',go('Gabriel montre du doigt deux dauphins d’or sculptés à la poupe. « Le goût de son ancien propriétaire. Il affirme que ce vol lui a brisé le cœur. »',5,10,0,'STERN',dolphins)));
 case 4:return sc('Le quai des théâtres','Le pied sur la terre ferme',`Gabriel vous amène en chaloupe au bout du quai. Les malles suivent. Vous en comptez cinq. Dans la dernière, vos pinceaux sont parfaitement rangés, du plus fin au plus gros.

Vous êtes libre. La rue qui mène chez vous sent la cannelle et la peinture fraîche.

— Il y a une heure, dit Gabriel, je vous ai fait une peur de tous les diables.

Il a eu le bon goût de transformer sa question en certitude. Il retient la chaloupe contre la pierre pour entendre votre réponse.`,
 q('A','« Oui. J’ai eu peur. Et je vous ai trouvé beau. Ça m’a mise en colère. »',go('« La prochaine fois, j’essaierai de vous déplaire tout de suite. » Il sourit, puis baisse la tête. « Pour la peur, je vous demande pardon. »',10,12,3)),
 q('B','« Les pirates, vous savez, j’en vois tous les soirs. »',go('« J’espère pour vous qu’ils rendent les chapeaux en meilleur état. » Il dépose sur le quai de quoi en acheter deux.',4,3)),
 test('C','Lui demander ce qui lui a fait peur, à lui.','emp',6,go('« Vous avez plongé chercher un pinceau au moment du tir. Pendant une seconde, j’ai cru… » Vous finissez la phrase pour lui. Il desserre enfin les doigts.',7,13,3),go('« Les récifs. » Il ment assez mal pour vous faire douter de sa réputation.',3,1)),
 q('D','« J’aimerais que vous preniez vos hommes et que vous partiez. »',go('Il s’incline et donne aussitôt le signal du retour. Vous restez seule avec vos affaires, comme vous le souhaitiez.',0,4,0,'SPACE')));
 case 5:return sc('Les coulisses du carnaval','Le rôle de sa vie',`Votre directrice, Ninon, est assise sur une lune de bois doré. Le navire en carton du dernier acte s’est dissous dans l’averse. Et le ténor qui joue Sorel a trébuché sur une étoile. Cheville foulée.

Ce soir, pour le carnaval, le gouverneur a promis de faire lever le pont du fort afin que le navire de la pièce salue la foule des deux côtés du canal.

— Il me faut un brick et un grand imbécile pour le commander, conclut Ninon.

De l’autre côté du rideau, vous entendez Inès marchander le prix d’une douzaine de citrons.`,
 q('A','Envoyer Ninon mener elle-même la négociation.',go('Vous lui expliquez qui attend derrière le rideau. « Le vrai ? Pour le prix d’un ténor ? » Elle compte son fonds de caisse, ravie.',3,3)),
 test('B','Reconstituer la manœuvre du pont avec les machinistes.','int',6,go('Les machinistes trempent la pointe basse de la lune dans le canal. Le pontier répond d’un coup de cloche. Vous courez expliquer l’aubaine à Inès et à Ninon.',5,11,0,'MOON',bridge),go('La lune vous emporte dans les cintres. D’en haut, vous montrez à Ninon et à Inès le brick qui pourrait sauver la soirée.',2,2)),
 q('C','Proposer à Inès de jouer elle-même le capitaine.',go('« D’accord. Je vous laisse la barre et les vingt-huit gaillards qui vont avec. » Vous convenez toutes les trois d’une répartition plus heureuse.',4,6)),
 q('D','« Avant de vous présenter mon grand imbécile, comment fait-on lever le pont ? »',go('Ninon abaisse la lune. « Une pointe dans l’eau et le pont monte. Le pontier sonne quand on peut passer. » Vous appelez Inès. Elle achète toute la corbeille pour fêter ça.',5,10,0,'MOON',bridge)));
 case 6:return sc('Au premier rang','Le fauteuil bleu',`Inès revient avec son capitaine, qui accepte le rôle après avoir fait jurer à Ninon de garder le secret. Pour la première fois depuis que vous le connaissez, Gabriel a l’air intimidé.

Il s’assied dans le seul fauteuil bleu de la salle en plein air. Vous lui demandez de changer de place. Un inconnu le loue chaque soir de première, pour toute la saison.

— Je sais. C’est moi.

Il tire de sa poche un petit carnet de billets avec une souche en moins pour chacun de vos spectacles.`,
 q('A','« C’est la robe d’or, n’est-ce pas ? »',go('« Elle est ravissante. Je la préfère quand elle se pousse un peu vers la gauche. » À gauche de la robe, il y a la mer que vous avez peinte en mars.',6,3)),
 q('B','« Ce matin, sur le pont, vous auriez pu me le dire. »',go('« Ce matin, j’étais votre geôlier. Je n’avais pas très envie de vous demander un autographe. » Il vous tend maintenant un crayon.',5,10,has(3)?0:3)),
 q('C','« Dites-moi ce qu’on voit de si beau depuis ce fauteuil. »',go('« Le ciel. Vous mettez du vert dans le bleu avant les orages. » Vous vous asseyez à côté de lui. Personne ne vous en avait jamais parlé. « Pour une fois, j’aimerais être là le matin. Voir comment ça commence. »',11,10,4,'BLUE',chair)),
 test('D','Vous asseoir à sa place et suivre son regard.','mys',6,go('Le haut de votre toile remplit votre champ de vision. « Quand vous faites un ciel comme celui-là, vous commencez par où ? » Il rêve de vous voir peindre, le matin, dans la salle vide.',12,9,4,'BLUE',chair),go('La plume du chapeau de Ninon vous cache le fond du théâtre. Vous constatez que Gabriel l’observe avec la même irritation.',3,3)));
 case 7:return sc('La passerelle','À vous de commander',`Le brick vient s’amarrer contre la scène. Les premières lanternes s’allument. Ninon a cousu la traîne de la robe d’or à la jupe d’une poupée de son. C’est elle qui doublera la première chanteuse, partie chercher un médecin pour le ténor.

— Pour la fuite, dit Inès, je préfère débarquer les comédiens avant le pont. Mes marins vont devoir travailler vite.

Gabriel vous tend la main depuis la passerelle.

— ${f.SPACE?'Je sais que vous m’avez demandé de partir. Si vous m’y autorisez, j’aurais une faveur à vous demander.':'Ce matin je vous ai embarquée sans vous demander votre avis.'} Ce soir, voulez-vous monter à mon bord ?`,
 q('A','« Ninon vous dirigera. Je m’occupe du décor. »',go('Il retire sa main. « Vous pourriez peut-être obtenir de ma partenaire qu’elle perde un peu de son ? » La poupée a déjà crevé sous un bras.',2,6,0,'DOLL')),
 q('B','Prendre sa main. « Cette fois, capitaine, je monte pour vous. »',go('Il vous hisse à bord. Vous portez sa main à votre taille. « Là. C’est ce qu’on appelle donner le bras à une dame quand la mer est grosse. » Le port est lisse comme un miroir.',13,9,has(2)?0:2,'DECK')),
 test('C','Le faire descendre en lui offrant une révérence de reine.','cha',6,go('« Mes ordres, madame ? » Vous lui demandez le rôle de la dame en or et une répétition particulière, ici même. Il renonce avec bonheur à la poupée.',12,9,has(2)?0:2,'PIER'),go('Il comprend que vous saluez votre remplaçante et vous présente la poupée. Vous voilà chargée de la faire danser en coulisse.',3,5,0,'DOLL')),
 q('D','« Je reste à terre. Descendez donc. J’ai envie de vous donner la réplique. »',go('À mi-passerelle, il saute sur les planches. « Je suis à vos ordres. » Vous réclamez le rôle et la robe de la dame en or. Ninon vous les accorde avant qu’il puisse se relever.',12,10,has(2)?0:2,'PIER')));
 case 8:{
 const mask=go('Inès rit en voyant le résultat. Les reliefs d’or se fondent dans les boucles d’écume. À dix pas, on croirait voir la mer courir sur un mur plat. « Vous allez me donner le mal de terre. »',6,11,0,'PAINT');
 return sc(f.DECK?'Sur la poupe de L’Indocile':'Sur les tréteaux du quai','De l’or sous la vague',`${f.DECK?'Vos talons heurtent les bottes de Gabriel à chaque coup de pinceau. Vous prenez un soin infini à délayer vos couleurs.':f.PIER?'Gabriel s’est chargé de vous tenir la palette. Vous le soupçonnez de pencher la tête chaque fois que vous vous baissez pour prendre du bleu.':'Votre pinceau entre les dents, vous inspectez la poupe depuis les tréteaux.'}

Il reste une toile à peindre. Du premier rang, le navire doit avoir l’air aussi plat que ses voiles de carton.

Inès vous remet une brassée d’œillets rouges. « Quand le pont sera assez haut, jetez-les dans l’eau. Je largue la dernière amarre dès que je les vois. »`,
 q('A','Peindre un autre nom par-dessus celui de L’Indocile.',go('« La Vertueuse ? » Gabriel éclate de rire. Sur le quai, un cavalier interrompt un instant sa ronde.',4,3)),
 test('B','Faire disparaître toute la poupe derrière un monstre de mer.','int',7,{...mask,text:'Une énorme gueule avale la poupe. Gabriel demande si le monstre est comestible. Les cuisines du bord n’ont plus que des citrons.'},go('Votre monstre a le sourire d’un notaire. Ninon le fait ranger derrière une étoile pour lui confier un rôle dans sa prochaine farce.',1,1)),
 q('C','Noyer les deux dauphins d’or sous une vague peinte.',mask,need(f.STERN,'Le signe distinctif du brick')),
 q('D','Accrocher un rideau devant les dorures.',go('Inès vous montre ce qu’en fait la brise au premier souffle. Vous venez d’inventer un rideau qui salue tout seul.',1,3)));
 }
 case 9:return sc('La loge du capitaine','Quatre pas',`${f.DECK?'De retour sur le quai, vous rejoignez Gabriel dans la loge.':'La robe d’or bruisse derrière la cloison.'} Dans la glace, l’ovale des bougies encadre un très beau pirate de velours écarlate. Il a fait disparaître sa cicatrice sous un trait de fard.

— Le baiser, dit-il. Pour celui de la pièce, ${f.DOLL?'ma partenaire pardonnera sans doute mes maladresses.':'je vous promets de m’en tenir au texte.'}

Du bout de sa botte, il mesure la distance entre le rideau et la loge.

— Mais à quatre pas de la scène, une fois que personne ne regarde, comment fait-on pour en demander un vrai ?`,
 q('A','« On regarde la personne droit dans les yeux, comme ceci. On lui demande… On reprend ? »',go('Il soutient votre regard dans la glace. « Et elle répond ? » Vous lissez le revers de son manteau. « Vous n’êtes pas encore à quatre pas. » Il baisse les yeux le premier.',13,8,5,'CUE',line)),
 q('B','« Il faut une permission de la directrice. »',go('Derrière la cloison, Ninon crie qu’elle a d’autres chats à fouetter. Gabriel prie la cloison de bien vouloir l’excuser.',5,5)),
 q('C','« J’aimerais d’abord voir si vous savez faire semblant. »',go('Il lève le pouce pour vous montrer la place exacte où il cachera la distance entre les lèvres. « Je vous assure que j’ai travaillé. »',7,6,0,'TRICK',trick)),
 test('D','Écrire sur le miroir une question, à l’envers pour qu’il la lise.','mys',6,go('« On reprend ? » lit-il. Une lettre a bavé. Il la refait avec votre rouge, qu’il dépose entre vos mains. « Je retiens la question. »',13,8,5,'CUE',line),go('Le fard s’émiette. Vous vous retrouvez tous les deux le nez contre la glace à déchiffrer une tache.',4,3)));
 case 10:{
 const gate=go('La pointe d’or fend l’eau. Un engrenage grince. Puis, distinctement, la cloche. Vous gardez vos fleurs pour la dernière réplique. Inès vous cherche dans la lumière des rampes.',5,10,0,'OPEN','La voie est libre. Les fleurs doivent tomber dans le canal, sous les yeux d’Inès.');
 return sc('Sur les planches','La lune à ses pieds',`Le gouverneur fait son entrée, escorté de deux gardes. Cent spectateurs en masque d’oiseau se lèvent pour mieux voir. Le gouverneur s’arrête devant le brick. ${f.PAINT?'Il tâte la toile du bout de sa canne et paraît satisfait de sa trouvaille.':'Il donne un ordre à l’un des gardes. L’homme se dirige vers la poupe.'}

Dans le rôle du juge, Ninon prononce la sentence. Gabriel est si mauvais dans son propre rôle que le gouverneur lui conseille tout haut de changer de métier.

C’est le moment de faire ouvrir le passage. Dans votre main gauche, les fils de la lune. Dans la droite, les œillets.`,
 q('A','Jeter les fleurs à l’eau et faire monter la lune.',go('Inès rattrape son amarre juste à temps. Le pont est toujours fermé. Elle vous indique d’un geste expressif ce qu’elle pense de votre lune.',0,-3)),
 test('B','Faire répéter au pontier la manœuvre de la répétition.','aud',7,{...gate,text:'Vous criez « Trop haut ! » au machiniste. Il descend la lune jusqu’au canal. La cloche du pont répond. Inès attend vos fleurs.'},go('Le pontier prend votre appel pour une réplique. Il siffle pour encourager le pirate qui arrive sur scène.',2,1)),
 q('C','Garder la lune à mi-hauteur, le temps que le gouverneur se rasseye.',go('L’homme s’installe dans le fauteuil bleu. Ses gardes descendent au pont. Vous avez laissé passer votre chance.',1,1)),
 q('D','Laisser tremper la pointe inférieure de la lune dans le canal.',gate,need(f.MOON,'Le signal du pontier')));
 }
 case 11:{
 const sail=f.PAINT&&f.OPEN;
 const send=(kiss,yes,a,c)=>{
  const signal=yes&&sail;
  const note=signal?'Vos œillets tombent en pluie rouge. Le brick glisse sous le pont et salue le gouverneur d’une bordée de confettis. Les gardes applaudissent.':!f.PAINT?'Un garde vient de reconnaître un dauphin d’or. Inès fait débarquer ses hommes parmi les masques. Les soldats s’emparent d’un navire vide.':!f.OPEN?'Le pont reste baissé. À l’abri des décors, Inès fait débarquer ses hommes dans la foule. Le brick est saisi.':'Inès voit les gardes courir au pont et se résout à abandonner le brick. Le dernier marin disparaît parmi les masques.';
  return {...go(kiss+' '+note,a,c,0,yes?'FLOWERS':''),win:signal}
 };
 const touch=f.DOLL?'Vous cachez l’accroc du mannequin sous son éventail. « Je meurs pour une femme pleine de son », déclame Gabriel, soulevant une tempête de rires.':'Le pouce de Gabriel se pose sur votre joue, du côté du public. Dans le mince espace qu’il laisse entre vos lèvres, vous soufflez « Encore un peu ». Il reste jusqu’au bout de votre souffle.';
 return sc('Le dernier acte','Le baiser du condamné',`${f.DOLL?'Dans l’ombre des coulisses, vous faites avancer la dame de son, un pied sur le bas de sa robe.':'La robe d’or fait de vous une flamme entre les bras du condamné. Vous tranchez les fils de soie qui le retenaient prisonnier. Il approche sa bouche.'}

${f.OPEN?'La cloche du pont vibre encore.':'Vous guettez en vain la cloche du pont.'} Inès attend le signal, prête à emmener le brick au mouillage de l’autre côté du fort. Le gouverneur quitte son fauteuil pour venir voir le baiser de plus près.`,
 q('A','Faire tomber le rideau avant le baiser.',send('Vous faites signe à Ninon. Le rideau tombe. Le public vous réclame à grands cris.',false,2,4)),
 q('B',f.DOLL?'Lever l’éventail de la poupée et lâcher les œillets.':'Lui offrir un baiser en trompe-l’œil et laisser choir les œillets.',send(touch,true,12,10),need(f.DOLL||f.TRICK,'Le secret du baiser de théâtre')),
 test('C','Faire pleuvoir les œillets en saluant au bord de la scène.','cha',6,send('Gabriel se plie en deux devant l’orchestre et vous saluez en même temps que lui.',true,8,10),send('Vous saluez. La robe d’or se prend dans le décor et les fleurs tombent dans la fosse aux musiciens.',false,2,2)),
 q('D','Remettre le dernier bouquet au gouverneur.',send('Il s’incline avec une telle raideur que la foule le prend pour un automate.',false,0,1)),
 q('E','Renoncer au baiser. Jeter les œillets en faisant tomber la potence de carton.',send('Un coup de talon. La potence se plie et Gabriel enjambe triomphalement les débris. Ninon réclame un rappel.',true,4,9)));
 }
 case 12:return sc('Derrière le rideau','Un morceau de bouteille',`${r.won?'Une lanterne se balance au-delà du fort. Inès a gagné la petite baie. L’Indocile y attendra Gabriel jusqu’au lever du jour.':'Inès vous apporte des nouvelles. Tout l’équipage est sauf. « J’ai gardé la chaloupe et les citrons. Pour recommencer une carrière, ça devra suffire. » Elle donne rendez-vous à Gabriel à l’aube, au-delà du fort.'}

Gabriel a quitté son manteau de scène. Il enfile sur un cordon un petit morceau de verre bleu émoussé par la mer. Vous le regardez rater le même nœud à trois reprises.

— Tout à l’heure, sur le quai, on a parlé de votre peur. J’ai soigneusement oublié de vous parler de la mienne. J’ai eu peur, ce soir, que vous ne me regardiez plus une fois le rideau tombé.`,
 q('A','« Et maintenant ? » Lui tenir les deux bouts du cordon.',go('« Maintenant, je crains que vous ne sachiez mieux faire ce nœud que moi. » C’est le cas. Il arrive enfin à serrer la boucle.',8,5)),
 test('B','Lui confier ce que vous espérez toujours entendre à la fin d’une pièce.','emp',6,go('« Qui a peint le ciel ? » C’est la première question qu’il a posée à Ninon, il y a un an. Il vous demande une leçon et promet d’apporter son bleu à lui.',10,13,6,'LESSON',lesson),go('« Bravo », dites-vous. Il applaudit une fois, tout doucement, pour vous seule.',3,6)),
 q('C','« Et moi, qu’un matin je me retourne et qu’il n’y ait personne à qui montrer mon ciel. »',go('« Je peux venir ? » Il lève le verre à la lumière. Vous lui avouez que vous n’avez jamais réussi à faire ce bleu. « Je l’apporterai pour ma première leçon. »',11,13,6,'LESSON',lesson)),
 q('D','« J’avais remarqué que vous aviez le trac. »',go('« J’ai déjà sauté d’un navire en flammes avec plus de grâce que je n’ai franchi ce rideau. » Il rit. Cette fois, le nœud tient.',6,6)));
 case 13:{
 const ready=r.a>=40&&r.c>=30;
 const kiss=ready?go('« Oui. » Il s’immobilise à la distance exacte du baiser de théâtre. De deux doigts, vous déplacez son pouce de votre joue jusqu’à votre nuque. Puis vous faites vous-même le dernier bout du chemin.',14,8,has(5)?0:5,'AGAIN'):go('« Pas ce soir. J’ai encore le cœur qui bat trop vite, et je voudrais savoir pourquoi. » Il s’assied près de vous et vous regardez la pluie.',2,6,0,'WAIT');
 return sc('Sous l’averse','Un, deux, trois…',`La pluie tambourine sur le toit de tôle. Gabriel évite une gouttière et se retrouve face à vous entre deux pans de mer peinte. Il a les cheveux trempés. Vous essuyez sur sa joue la dernière trace de fard.${has(5)?' Une goutte glisse du creux de sa gorge jusqu’à l’ouverture de sa chemise. Vous la suivez des yeux. Quand vous relevez la tête, il sourit.':''}

${f.CUE?'« Combien de pas ? » demande-t-il. Vous en comptez trois depuis le rideau. Il en fait un quatrième, à reculons.':'« Nous y voilà », souffle-t-il. La loge est à quatre pas de la scène.'}

Cette fois, vous avez le temps.`,
 q('A','« Gabriel… On reprend ? »',kiss,need(f.CUE,'La question du miroir')),
 q('B','« Est-ce que vous avez toujours envie de m’embrasser ? »',ready?go('« Oui. Et vous ? » Vous répondez en tirant légèrement sur le col de sa chemise. Il s’incline. La pluie redouble. Vous ne l’entendez plus.',12,7,has(5)?0:5,'KISS'):kiss),
 q('C','Lui offrir votre bras. « Laissons-nous un peu de temps. »',go('Il glisse le vôtre sous le sien. La rue qui mène à la baie est assez longue pour que vous changiez trois fois de sujet sans avoir à vous hâter.',5,9,0,'WALK')),
 q('D','« J’aimerais qu’on en reste au théâtre, Gabriel. »',go('« Alors, pour la prochaine pièce, prenez un vrai comédien. Je serai dans la salle. » Vous partagez son parapluie jusqu’à la fin de l’averse.',0,6,0,'STOP')));
 }
 case 14:{
 const close=(f.AGAIN||f.KISS)&&has(5)&&r.a>=48&&r.c>=36;
 const love=close&&has(3)&&has(6)&&r.a>=63&&r.c>=59;
 const rare=love&&r.won&&[1,2,4].every(has)&&f.AGAIN&&f.BLUE&&f.LESSON&&r.a>=80&&r.c>=76;
 const finish=(end,endTitle,text,epilogue,privateText)=>({end,endTitle,text,epilogue,...(privateText?{privateText}:{})});
 const part=finish(1,'Le nez du pirate','Gabriel remet votre chapeau bien droit, en prenant soin de cacher le trou sous le ruban. Il vous salue avant de rejoindre Inès.','Ninon fait imprimer une nouvelle affiche. Elle la contemple un long moment. « Tu as changé quelque chose à son nez. » Elle ne trouve rien à redire au dessin des lèvres.');
 const friend=finish(2,'Deux billets de faveur','« Parfait. J’amènerai Inès. Elle rêve de me voir de la salle pour savoir si je suis vraiment aussi mauvais qu’on le raconte. »','Tous les ans au carnaval, deux œillets rouges vous arrivent des îles. Vous en gardez un pour vous et l’autre pour la dame de son. Elle a fini par avoir sa propre loge.');
 const night=finish(3,'Jusqu’au dernier café','Inès annonce que la marée leur laisse encore une heure. Il vous regarde. « Et si, pour une fois, on s’épargnait les répétitions ? »','Vous terminez votre café sur le débarcadère, les pieds dans l’eau. La tasse de Gabriel porte sur le bord la même marque de rouge que la vôtre. Vous emportez les deux.','Au-dessus du café du port, le théâtre d’été garde deux loges à l’année. Vous avez la clef de celle qui donne sur la mer. Vous posez sur le velours du fauteuil la chemise que Gabriel vient d’ôter.\n\n« Je vous ai déjà dit ce que je pensais de votre dos ? » Vous lui montrez du bout des lèvres. Sous vos lèvres, vous sentez ses épaules se détendre. Son rire devient un soupir. En bas, quelqu’un essaie vainement de faire monter le café.');
 const bond=finish(4,'Les ports de la tournée','Il déplie le papier qui enveloppait votre verre de mer. C’est le programme de la tournée de Ninon. Chacun de vos ports y est marqué d’une petite croix, jusqu’à Noël. « Lequel voudriez-vous que je manque ? »','L’été suivant, tous les aubergistes du port connaissent la consigne. Si le capitaine Sorel débarque, qu’on aille prévenir la peintre du théâtre. Un seul l’a mal comprise. Il vous réserve chaque fois la chambre du capitaine. Vous le remerciez d’un généreux pourboire.','Le premier soir des retrouvailles, vous trouvez Gabriel devant le miroir de votre loge. À son cou, votre ruban. Au vôtre, son morceau de verre bleu. Vous attirez son visage vers le vôtre en tirant doucement sur un bout du ruban.\n\n« Quand j’ai vu votre navire, j’ai gâché tout un ciel », lui dites-vous. Il croise votre regard dans la glace. Vous guidez sa main vers le nœud de votre robe. Il en dénoue lentement les lacets. « Je vous en dois un. »');
 const best=finish(5,'Un fauteuil pour deux','« Demain ? » Il tend le cou pour regarder la lumière. « Si nous courons, il nous reste vingt bonnes minutes de ce matin. » Il vous accroche le verre bleu au cou, puis crie à Inès de partir sans lui. Elle avait déjà donné l’ordre.','La première toile que vous peignez ensemble montre L’Indocile devant une île verte. La mer est de vous. Le ciel aussi. Gabriel a peint, dans un coin, les deux fenêtres allumées d’une maison qui n’existe pas encore.\n\nIl vous faut trois ans pour la trouver. À l’emménagement, vous vous disputez pour la première fois au sujet du mobilier. Vous tenez à acheter un second fauteuil. Il soutient depuis trois ans que le bleu suffit largement.','Quand vous revenez au théâtre, Gabriel pousse lui-même le fauteuil bleu jusque dans votre loge. Une bande d’aube passe sous les persiennes. À chaque souffle, la toile de sa chemise se plaque contre son ventre puis se soulève. Vous suivez du doigt la bande de lumière jusque sous le dernier pli. Il prend votre main, embrasse la tache verte au creux de votre poignet. « Mes vingt minutes ? »\n\nVous l’installez dans le fauteuil bleu et relevez vos jupes juste assez pour vous asseoir à califourchon sur ses genoux. « Première leçon. Le vert, c’est avant l’orage. » Il ferme les yeux sous votre bouche. Vous n’irez pas plus loin dans la leçon.');
 const soft=r.c>=30?friend:part;
 const invited=!(f.STOP||f.WAIT||f.WALK);
 return sc('La petite baie · À l’aube','La couleur qui manque',`Le café du port ouvre ses volets. ${r.won?'À quelques encablures, les voiles de L’Indocile rosissent.':'Au milieu des voiles blanches, la chaloupe d’Inès semble toute petite.'} Sur les planches du débarcadère, Gabriel roule entre ses paumes le verre bleu.

${f.STOP?'« Deux places pour la prochaine, si vous avez ça. »':f.WAIT||f.WALK?'« Un autre jour, peut-être, quand vous jouerez à nouveau ici. »':f.AGAIN?'Il vous adresse un long regard. « J’aurais une autre question. Que faites-vous après la dernière ? »':'« Votre troupe quitte Sainte-Luce dans huit jours, m’a dit Ninon. »'}

La mer effleure le bord des planches. La dernière réplique est à vous.`,
 q('A',invited?'« Si je vous donnais la liste des ports où nous jouons cet été ? »':'Lui indiquer les dates de la tournée.',love?bond:soft),
 q('B','« Le fauteuil bleu est libre demain matin. Apportez votre couleur. »',rare?best:love?bond:soft,need(f.BLUE&&f.LESSON,'Le secret du fauteuil et la leçon de peinture')),
 q('C','« Deux places pour la prochaine, entre amis. »',friend),
 q('D','Lui souhaiter bon vent et regagner le théâtre.',part),
 close&&q('E','« Une heure à deux avant la marée. Et puis, bon vent. »',night));
 }
 default:throw Error('Rencontre inconnue à Sainte-Luce.');
 }
}
