'use strict';
// La clause écarlate · Les rôles changent le dialogue, jamais les chances de conquête.
function sadeScene(r,p){
 const n=Number(r.scene.slice(1)),f=r.flags,has=i=>r.locks.includes(i);
 const id=i=>'X'+String(i).padStart(2,'0');
 const go=(text,a=0,c=0,k=0,key='',clue='')=>({next:id(n+1),text,a,c,locks:k?[k]:[],flags:key?[key]:[],clues:clue?[clue]:[]});
 const q=(id,label,ok,more={})=>({id,label,ok,...more});
 const test=(id,label,stat,dc,ok,fail,more={})=>q(id,label,ok,{stat,dc,fail,confidence:stat==='emp',imageTest:stat==='int',higher:stat==='aud',...more});
 const need=(v,why)=>({locked:v?false:why});
 const active=!f.FREE&&(f.DIRECT||f.FOLLOW)&&n>=2&&n<=11;
 const role=(follow,direct,equal)=>active?(f.DIRECT?direct:follow):equal;
 const sc=(timeLabel,title,body,...choices)=>{
  if(active)choices.push(q('Z','« Assez. » Continuer sans ordres.',{...go('Il retire le ruban et le range dans la poche de son habit. « Entendu. » Vous convenez de poursuivre à deux, sans autre règle que votre envie. La même scène vous attend.',0,0,0,'FREE'),next:id(n)},{hint:'Sans pénalité'}));
  return {timeLabel,title,body,art:id(n),choices:choices.filter(Boolean)};
 };
 const clause='En rouge, sur le dernier feuillet. « À la première parole vraie, la salle doit se taire. »';
 const glove='Il retire son gant gauche pour écrire en son nom. De la main droite, il écrit les répliques du marquis.';
 const wheels='Sous les fauteuils, deux lames de bois figurent les mains du public. Une corde rouge les relie au grand cylindre.';
 const ivory='La poignée d’ivoire arrête les applaudissements. Le laiton commande la lumière. Garder la salle éclairée.';
 const quill='La plume en travers de la page signifie que le souffleur doit se taire. La laisser ainsi jusqu’à ce que le comédien trouve ses mots.';
 const name='Il consent à dire « je vous désire » devant toute une salle. Un mot lui coûte bien davantage, le dernier de la lettre de sa main gauche.';
 const wait='« Restez. » Le mot qu’il n’a jamais su dire autrement qu’en donnant un ordre.';
 switch(n){
 case 0:return sc('Provence · Le théâtre privé','Vous êtes en retard',`Le marquis de Sade vous attend derrière le rideau rouge, une plume grenat entre les doigts. À quarante-six ans, il a ce talent particulier de faire paraître indécente la façon dont il vous regarde ôter votre manteau.

— Vous êtes en retard, dit-il.

Vous lui montrez la pendule. Onze heures précises.

— De trois semaines. C’est le temps que j’ai mis à me décider à vous écrire.

Il vous tend une pièce en un acte, pour deux personnes. Il prétend y avoir prévu chacune de vos réponses. Si vous lui faites oublier une seule de ses répliques, la plume de rubis sera à vous.`,
 q('A','« Et si je perds ? »',go('Il tourne le premier feuillet. Votre question y est, au mot près. « Vous voyez ? » Il a l’air presque déçu.',3,1)),
 test('B','Prendre la plume avant qu’il ait le temps de finir sa phrase.','aud',7,go('Le temps de retrouver sa plume, il a perdu le fil. « Les trois coups n’ont pas encore sonné. » Il vous invite à recommencer de plus près.',10,5,1),go('Il referme ses doigts sur la plume. « Celle-là aussi, je l’avais prévue. »',2,1)),
 q('C','« Barrez ma première réplique. Je préfère entendre la vôtre. »',go('Il lit à voix basse. « Depuis trois semaines je dors fort mal. » Un trait de plume rageur raye la suite. Voilà déjà quelque chose qu’il n’avait pas l’intention de vous dire.',9,7,1,'CUT','Il a rayé la suite de son premier aveu. Le papier porte encore la marque de la plume.')),
 q('D','« Je n’ai jamais su résister à une belle plume. »',go('« Ligne trois. » Il ne vous fait pas l’affront de vérifier. Vous commencez à comprendre à qui vous avez affaire.',5,0)));
 case 1:return sc('La table noire','Le ruban',`Sur le velours, une chandelle, deux verres et un long ruban écarlate.

— Tant que nous en aurons envie, celui de nous deux qui porte le ruban au poignet pourra donner des ordres à l’autre. Une voix, un regard, un geste. Pas de public. Et chacun peut refuser.

Il pose le ruban entre vous.

— Un seul « Assez » et nous quittons les rôles. Nous pouvons aussi laisser cette soie sur la table. Vous m’intéressez tout autant sans elle.`,
 q('A','Nouer le ruban à votre poignet. « Ce soir, c’est moi qui commande. »',go('Il s’incline avec une insolence délicieuse. « À votre guise. Je vous avertis que j’ai fort peu de pratique. » Il vous tend la pièce, ouverte à la dernière page.',7,9,0,'DIRECT')),
 q('B','Laisser le ruban sur la table. « D’égal à égal. »',go('Il met sa chaise à côté de la vôtre. « Nous aurons donc le même point de vue. » Son genou effleure le vôtre. Il ouvre la pièce à la dernière page.',7,9,0,'FREE')),
 q('C','« Du théâtre, des mots et du désir. Gardons le reste pour plus tard. »',go('« Voilà trois occupations qui devraient nous mener au matin. » Il range le ruban. Sous la chandelle, il déplie le dernier feuillet.',7,9,0,'FREE')),
 q('D','Nouer le ruban à son poignet. « Je vous écoute, marquis. »',go('« Plus serré. » Vous tirez doucement sur la soie. Son regard ne vous quitte pas. « Bien. À présent, asseyez-vous face à moi. Il y a une clause que vous devez lire. »',7,9,0,'FOLLOW')));
 case 2:return sc('À la chandelle','Ce qu’il a ajouté',`La pièce finit sur un baiser. Deux lignes plus bas, tous les sièges du théâtre sont censés applaudir. La salle est vide.

Entre ces deux indications, quelqu’un a écrit à l’encre rouge, d’une main qui penche à gauche. « À la première parole vraie, la salle doit se taire. »

${role('« Lisez la ligne rouge. Lentement. En me regardant. »','Il attend. Vous avez le choix du texte et du ton.','Vous lisez ensemble. Sur le dernier mot, vos voix se confondent.')}`,
 q('A','« La salle doit se taire. Et vous, que ferez-vous ? »',go('« J’aurais le droit de me taire aussi. J’espère ne pas en user. » Il ôte son gant gauche pour souligner la phrase. La main droite tient toujours la chandelle.',5,10,0,'RED',clause)),
 q('B','« Permettez que nous commencions par le baiser. »',go('« Vous avez hâte de connaître la fin », lit-il. Il vous montre la page. « Pardonnez à l’auteur ses facilités. »',8,0)),
 test('C','Incliner le feuillet à la lumière pour distinguer les deux écritures.','int',7,go('« Bien vu. J’écris mes pièces de la droite. Mes imprudences de la gauche. » La ligne rouge est encore fraîche.',6,9,0,'RED',clause),go('Une goutte de cire couvre le dernier mot. Il la décolle soigneusement de l’ongle.',1,2)),
 q('D','Proposer de rayer la clause, puisque la salle est vide.',go('« Croyez-vous ? » Une salve d’applaudissements éclate dans l’obscurité. Vous manquez renverser les deux verres.',1,-2)));
 case 3:{
 const answer=go(role('« Donnez-moi la main. » Sa bouche effleure votre poignet. « J’ai dit la main. Qui vous a permis de fermer les yeux ? » Vous les rouvrez. Son souffle se dérègle avant le vôtre.','« Le gant gauche. Avec les dents. » Il en saisit le bout entre ses lèvres, le retire lentement et le laisse tomber à vos pieds. Sa main nue reste offerte.','Il retire son gant. Vos doigts s’entrelacent. Quand il porte votre poignet à ses lèvres, vous voyez son pouce trembler contre votre peau.'),12,8,2,'LEFT',glove);
 return sc('La loge du milieu','Une main sans gant',`Le marquis vous fait voir deux dédicaces au bas de la même page. La première, impeccable, est signée « Le marquis ». L’autre ne porte qu’un « D. » maladroit.

— L’une est du personnage. L’autre est de l’homme. Une seule des deux mains porte encore une tache d’encre rouge.

Il les tient toutes deux devant vous, gainées de cuir noir.

${role('« Choisissez le gant que je dois ôter. Pour le reste, attendez mes instructions. »','« Avez-vous un premier ordre à me donner ? »','« Laquelle voulez-vous voir ? »')}`,
 q('A','Choisir la droite, celle qui tenait la plume à votre arrivée.',go('Il dégage des doigts parfaitement propres. « La main de l’écrivain. Très habile à inventer ce qui l’arrange. »',4,1)),
 q('B','« La gauche. Celle des imprudences. »',answer),
 q('C','« Je me contenterai de la signature du marquis. »',go('« Il a tant d’admirateurs. Un de plus, un de moins… » Il pose ses gants sur le rebord de la loge.',2,1)),
 test('D','Deviner au mouvement de son pouce la main tachée d’encre.','mys',7,answer,go('Votre ongle accroche la couture du gant droit. « Si je vous laissais choisir encore, vous ne pourriez plus guère vous tromper. »',3,2)));
 }
 case 4:return sc('Le parterre désert','Les mains du public',`Vous entrez dans la salle. Les applaudissements retentissent une seconde fois. Aucun visage, aucun mouchoir agité dans les loges. Un fauteuil du premier rang tressaille légèrement.

— J’ai fait construire le seul public qui ne me siffle jamais. Le malheur est qu’à présent il m’applaudit même quand je mens.

Sous le siège, un fil rouge vibre encore.`,
 q('A','Vous asseoir à la place du spectateur invisible.',go('Le bout de vos doigts reconnaît la vibration d’un ressort. Elle s’éteint avant que vous en trouviez la source.',4,3)),
 test('B','Suivre à l’oreille le bruit sec qui précède chaque salve.','int',7,go('Deux petites planchettes s’entrechoquent sous chaque siège, reliées par une corde au mécanisme de scène. « Je vous préfère à ces cent mains », murmure-t-il.',6,9,0,'WOOD',wheels),go('Vous percevez surtout, au creux de votre oreille, le rire très bas du marquis.',6,0)),
 q('C','Tirer d’un coup sec sur le fil rouge.',go('Un seul coup de claquette part sous votre pied. Le fil s’échappe dans le plancher. « Voilà qui manque un peu de mesure. »',2,-3)),
 q('D','Soulever le siège et laisser au fil tout son jeu.',go('Vous trouvez deux lames de bois qui se rejoignent comme des paumes. Vous suivez la corde rouge jusqu’à une trappe. Il en soulève lui-même l’anneau.',5,10,0,'WOOD',wheels)));
 case 5:return sc('Sous les planches','La musique sèche',`Dans une boîte de noyer tourne un cylindre à picots. Deux poignées, l’une de laiton, l’autre d’ivoire. La première porte des traces de suie. Une petite poussière de bois s’est logée autour de la seconde.

— Le soir de la première, dit-il, j’ai coupé la lumière pour dire une chose que je n’aurais jamais osé dire en plein jour. Personne n’a rien entendu. La machine faisait un bruit de tonnerre.

Il s’interrompt, contrarié d’en avoir déjà tant dit.`,
 q('A','« Ce soir, j’aimerais voir votre visage. » Examiner l’ivoire.',go('Un engrenage chargé de sciure aboutit au manche d’ivoire. Quand on le retire, le cylindre tourne à vide. Le marquis vous laisse l’essayer, sa poitrine contre votre dos.',5,10,0,'IVORY',ivory)),
 q('B','« Éteignons les lumières. Vous serez plus à votre aise. »',go('« Dans le noir je pourrais vous dire les choses les plus tendres du monde et vous ne sauriez pas si je souris. » Il s’écarte pour vous laisser passer.',4,1)),
 q('C','Lui soutirer le nom de la personne à qui il voulait parler.',go('« Si vous cherchez un rival, vous l’avez devant vous. » Il referme le couvercle.',2,-3)),
 test('D','Démêler les tringles qui montent vers les feux de la rampe.','int',8,go('Le laiton jusqu’aux lampes, l’ivoire jusqu’aux claquettes. Vous replacez chaque tringle. Il vous regarde travailler en silence.',5,10,0,'IVORY',ivory),go('Les deux tringles se croisent sous les planches. Un faible éternuement vous apprend que vous avez couvert le marquis de poussière.',3,1),f.WOOD?{bonus:1,reason:'La corde rouge'}:{}));
 case 6:return sc('Le miroir de la loge','Ce prénom-là',`Sur la tablette du miroir, une lettre est restée ouverte. Le reflet vous en montre l’écriture inclinée. La dernière ligne est déchirée après ces mots. « Je n’ai pas su vous demander de… »

${role('« Tournez-vous. Les mains sur le marbre. Regardez-moi dans la glace. » Il s’approche jusqu’à ce que vous sentiez la chaleur de son corps.','À votre invitation, il se place devant la glace, les deux mains sur le marbre. Il tient votre regard dans le reflet. « Et maintenant ? »','Vous vous placez tous deux devant la glace. Dans le reflet, vos bouches sont bien plus proches que vous ne le pensiez.')}

— Dans ce théâtre, tout le monde m’appelle marquis. Même quand j’ai depuis longtemps ôté l’habit.`,
 q('A','« Et comment vous nomment vos amours ? »',go('« Chacune à sa manière. » Il vous fait la grâce de vous épargner la liste.',6,1)),
 q('B','Lui demander la permission de finir la lettre pour lui.',go('« Vous aussi, vous voulez me souffler mon texte ? » Son sourire n’atteint pas ses yeux.',2,-3)),
 q('C','« Donatien. » Laisser le silence qui suit à l’homme de la main gauche.',go('Votre voix, en prononçant son prénom, l’a fait fermer les yeux. Sa main gauche recouvre la fin de la lettre. « Je donnerais toutes les nuits que j’ai eues pour le matin où j’aurais su dire ce mot. »',9,11,3,'DONATIEN',name)),
 test('D','Lui confier le prénom que vous ne donnez qu’à voix basse.','emp',8,go('Il le prononce tout près de votre oreille. « Donatien. Voici le mien. Et voici la seule lettre de ma vie que je n’ai pas envoyée. »',10,10,3,'DONATIEN',name),go('Il le répète comme un comédien récite une adresse. Vous ne l’avez pas encore fait sortir de son rôle.',2,3)));
 case 7:{
 const fever=go(role('« Encore un pas. Maintenant, ne bougez plus. » Il s’approche. La laine de son habit frôle vos hanches. Sa bouche s’arrête au bord de la vôtre. Vous avez le plaisir très vif de sentir que celui qui a donné l’ordre est aussi celui qui meurt d’envie de le rompre.','Vous le faites asseoir. « Les mains sur les accoudoirs. Regardez-moi. » Vous desserrez le nœud de sa cravate avec une lenteur calculée. Les doigts du marquis s’enfoncent dans le velours. Il demande la permission de se lever. Vous lui demandez pourquoi. Il vous le dit à l’oreille.','Vous défaites le nœud de sa cravate. « Et maintenant ? » Son pouce suit le bord de votre lèvre. « Maintenant, si nous nous embrassons, nous n’arriverons jamais jusqu’à la scène. » Vous restez un instant à cette distance déraisonnable.'),13,8,5,'HEAT');
 return sc('Entre deux rideaux','La distance exacte',`Il y a un endroit, entre la toile et la coulisse, où deux personnes peuvent tout juste se tenir face à face. Vous y entrez ensemble.

${role('« Faites un pas vers moi. À chacun de mes mots, un autre. À mon silence, arrêtez-vous. » Il attend votre accord.','« Il n’y a là qu’un fauteuil, murmure-t-il. Qu’allez-vous faire de moi ? » Il a défait lui-même la première agrafe de son habit.','« Je me demande, dit-il, combien de temps nous pourrions tenir ici sans nous embrasser. »')}

La chaleur de la rampe vous monte aux joues. Le marquis n’a plus la voix tout à fait aussi sûre.`,
 q('A','« Je préfère la lumière. Venez avec moi sur scène. »',go('Il vous conduit sur le plateau. Dans cette clarté, la rougeur qui descend sous son col est visible. Vous voyez enfin l’effet que vous lui faites.',8,10,5,'LIGHT')),
 q('B',role('« Oui. Et quand vous vous tairez, je veux entendre votre souffle. »','« Asseyez-vous. Il y a un nœud que je veux défaire moi-même. »','« Voyons si vous tenez parole. » Glisser un doigt sous sa cravate.'),fever),
 test('C','Lui faire dire, à voix haute, ce qu’il imagine à cet instant.','cha',8,{...fever,text:role('« Je vous imagine à ma merci. » Le ruban tremble à son poignet. « Ce qui est assez singulier, puisque c’est moi qui attends votre bon plaisir. »','« Je vous imagine retirant cette cravate, puis me laissant ici avec le désir de vous suivre. » Vous lui enlevez sa cravate. Il vous suit.','« J’imagine le premier bouton que vous allez me laisser défaire. » Vos doigts viennent se poser sur les siens. Il ne vous demande rien de plus.')},go('« J’imagine que le rideau va nous tomber sur la tête. » Vous reculez d’un pas. La corde, en effet, s’est prise dans son bouton.',3,1)),
 q('D','Lui prédire qu’il cédera avant vous.',go('« Céder est un art dont vous me supposez déjà capable. » La chaleur de son regard se retire avec lui derrière le rideau.',5,0)));
 }
 case 8:return sc('La maquette','Le trou du souffleur',`Dans une petite reproduction du théâtre, la lune est un disque de corne. Sous le plancher, un minuscule personnage de bois tient le texte du marquis. Vous pressez un ressort. Sa bouche s’ouvre.

— Mon premier métier, dit Sade. Quand un comédien oubliait sa réplique, je lui soufflais le début de la phrase. Un seul geste m’interdisait de l’aider.

Sur le pupitre de la maquette, un sillon teinté de rouge barre la page de part en part. Il a la largeur de la plume que vous convoitez.`,
 q('A','Fermer le livre du petit personnage.',go('Il continue de remuer les lèvres. « Nous apprenions aussi le texte par cœur. » Le marquis vous rend le livre.',3,2)),
 test('B','Reconstituer le signal en examinant les taches de la plume.','int',8,go('La plume se pose en travers du texte. Deux taches grenat de chaque côté de la page le confirment. « Vous pourriez bien me coûter ce rubis. »',5,9,4,'NIB',quill),go('L’encre a séché sur le bois. Un éclat de grenat vous reste sur la peau. Sade l’enlève du bout de l’ongle.',3,1)),
 q('C','Soulever la trappe et retirer le souffleur.',go('Le marquis récupère le petit bonhomme avec un soin inattendu. « Ma toute première sculpture. Le nez était déjà de cette taille. »',5,1)),
 q('D','Coucher la plume en travers du texte et attendre.',go('Il rabat d’un doigt la mâchoire du personnage. « Voilà. Même si la salle s’impatiente, il faut que l’acteur trouve seul le prochain mot. »',6,10,4,'NIB',quill)));
 case 9:{
 const silence=go('Vous sentez les dents du mécanisme quitter leur encoche. Le cylindre tourne encore. Dans la salle, pas un claquement. Toutes les flammes sont restées hautes.',5,10,0,'HUSH');
 return sc('Le jeu d’orgues','Un bruit de tonnerre',`Minuit. Le théâtre se met à battre des mains. Le marquis reprend sa place sous les feux de la rampe, à portée de votre regard. Vous êtes aux commandes.

La poignée claire et les leviers de laiton vibrent devant vous. Tout près du plafond, la corde rouge se tend.

Qu’allez-vous lui laisser pour sa dernière scène ?`,
 q('A','Dégager la poignée d’ivoire. Garder les lampes allumées.',silence,need(f.IVORY&&f.WOOD,'Retrouver les mains de bois et leur commande')),
 q('B','Abaisser les leviers de laiton pour lui donner l’obscurité.',go('La lumière tombe. Le public applaudit de plus belle. Il faut à Sade plusieurs minutes pour rallumer la rampe et à vous deux le courage de recommencer.',0,-5,0,'DARK')),
 q('C','Bloquer la corde rouge de toute votre force.',go('Les applaudissements se taisent, le temps de lâcher prise. Une seule paire de mains de bois reprend la mesure, sous le premier fauteuil.',2,2)),
 test('D','Désengager les claquettes une à une au passage du cylindre.','rus',8,silence,go('Vous manquez le dernier cran. Une mécanique obstinée continue de battre la mesure au premier rang.',1,1),f.WOOD||f.IVORY?{bonus:1,reason:'Le mécanisme repéré'}:{}));
 }
 case 10:{
 const ask=go(role('Du bout de la plume, il trace une ligne imaginaire de votre poignet au creux de votre cou. « À genoux », souffle-t-il. Vous lui dites oui. Il vous rejoint sur le tapis, à votre hauteur. Si près que, lorsque vous lui demandez de recommencer à parler, c’est contre votre bouche qu’il le fait.','« À genoux, Donatien. » Il s’agenouille avec une lenteur superbe. Vous soulevez son menton du bout de la plume. « Dites-moi ce que vous voulez. » Il répond sans détour. Vous descendez le rejoindre, le rubis serré dans la main.','Vous posez le rubis au creux de sa paume. « Je vous désire. Voilà ce que j’allais dire, moi. » Il vous rejoint sur le tapis devant la rampe. Il a encore la plume à la main lorsque sa bouche trouve la vôtre.'),14,9,5,'WANT');
 return sc('Au bord de la rampe','Le rubis',`${f.HUSH?'Le silence est si profond que vous entendez la soie glisser sur sa peau.':'Une pulsation sèche traverse encore la scène.'} Sade retire l’épingle de sa cravate et la pose sur le rebord de la scène, à côté de la plume.

— Nous voici au baiser. Il me reste ici deux lignes que je déteste.

Il vous montre le papier. « Je vous ordonne de me désirer. » Puis, de votre côté, « Je vous appartiens. »

${role('« Puis-je vous donner un tout autre ordre ? » Il paraît aussi impatient de votre réponse que vous du son de sa voix.','« Je vous écoute. Quelle phrase me proposez-vous de jouer ? »','« Avons-nous besoin du texte ? »')}`,
 q('A','Réciter sa dernière réplique avec toute la conviction possible.',go('Il vous applaudit lentement. « C’était parfait. » Rien n’est plus froid que le compliment d’un auteur satisfait.',4,0)),
 q('B','« Je veux que cette dernière scène se passe debout, les yeux dans les yeux. »',go('« Moi aussi. » Le marquis vous rejoint. Vous lui faites le même aveu à voix basse. Quelque chose dans son visage s’ouvre à vous.',10,11,5,'WANT')),
 q('C',role('« Oui, si j’en ai envie. Et je vous dirai moi-même ce que je désire. »','« À genoux, si vous le voulez. Ensuite, parlez en votre nom. »','« J’ai une réplique à moi. Approchez. »'),ask),
 test('D','Remplacer les deux répliques par une question à son oreille.','aud',8,{...ask,text:'« Qu’attendez-vous que je fasse, exactement ? » Il vous répond point par point, sans quitter vos yeux. Pour la première fois, vous le voyez rougir du plaisir de se confier.'},go('Votre question est brillante. Il la note au crayon. Vous venez de lui fournir une réplique de plus.',4,0)));
 }
 case 11:{
 const triumph={...go('Il hésite. Une seconde. Cinq. Dix. La main gauche s’ouvre et le dernier feuillet glisse sur les planches. La salle se tait. « J’ai oublié. » Il s’étonne de sa propre voix. « J’ai oublié ce que je voulais que vous me disiez. »',8,12,0,'OFFBOOK'),win:true};
 const miss=go(f.HUSH?'Il aperçoit la dernière ligne. La phrase lui revient et il la prononce à merveille. Le marquis a gagné son pari. Donatien paraît en éprouver fort peu de joie.':'Un claquement, un second. Juste de quoi lui rendre le rythme. Le marquis retrouve son texte. Il salue la salle vide avec une courtoisie désespérée.',2,2);
 return sc('Le dernier acte','Une phrase en suspens',`À la place du souffleur, la feuille tombe sous vos yeux. Vous y lisez enfin la phrase biffée au début de la soirée.

« Depuis trois semaines je dors fort mal. Et si je vous demandais de… »

${role('Il lève son poignet au ruban écarlate. « Soufflez-moi la fin. » Mais son regard vous supplie presque de lui désobéir.','Il regarde la soie à votre poignet. « Donnez-moi la fin de la phrase. Je vous obéirai. »','Il se tourne vers vous. « Avez-vous la fin de la phrase ? »')}

Il cherche ses mots. La plume est à portée de votre main.`,
 q('A','« Rester ? » Lui donner le mot qui manque.',go('Il répète le mot après vous. « Vous voyez ? Vous me connaissez déjà. » Vous avez sauvé sa mémoire. Il vous en coûte la plume.',5,4,0,'WORD',wait)),
 q('B','Coucher la plume en travers de la phrase. Soutenir son regard.',f.HUSH&&f.RED?triumph:miss,need(f.NIB,'Le signal du souffleur')),
 q('C','Rabattre le rideau sur la dernière phrase.',go('La foule de bois s’est tue. Derrière le rideau, il prononce seul et sans effort la réplique que vous espériez lui faire oublier.',3,2)),
 test('D','Retenir son regard jusqu’à ce qu’il lâche le feuillet.','mys',8,f.HUSH&&f.RED?triumph:miss,miss,f.DONATIEN?{bonus:1,reason:'Le prénom dans la glace'}:{}));
 }
 case 12:{
 const draw=go('Il écrit « Restez ». Sa plume hésite au-dessus du point. D’un trait, il le transforme en point d’interrogation. « Vous pourriez me dire non. Je crois que c’est cela qui me tenait éveillé. »',9,12,6,'STAY',wait);
 return sc('Dans la loge','La ponctuation',`${f.FREE?'Vous quittez le théâtre côte à côte.':'Le rideau tombe. Le ruban retourne dans sa boîte et les ordres prennent fin.'} Par la fenêtre ouverte monte une odeur de thym. ${has(5)?'Le col du marquis s’est défait. Le clair de lune glisse dans l’échancrure du linge. ':''}Il vous surprend à le regarder dans la glace.

— Je pourrais dire « Je vous désire » devant trois cents personnes et souper ensuite de fort bon appétit. Il y a pourtant une chose que je n’arrive pas à vous demander.

${f.WORD?'Vous connaissez le mot. Il ne vous l’a pas encore dit de lui-même.':'Vous lui tendez le dernier feuillet. Il le retourne du côté blanc.'}`,
 q('A','« Dites-le comme vous l’auriez dit sur scène. »',go('Il prend une belle inspiration. Vous entendez distinctement les trois coups imaginaires. Le papier reste blanc.',5,0)),
 test('B','Glisser votre main ouverte sous la sienne et patienter.','emp',8,{...draw,text:'De son index il trace six lettres dans votre paume. Restez. Vous repliez les doigts sur ce mot si chaud. « Pourriez-vous ? » demande-t-il enfin.'},go('Il effleure les lignes de votre main. « Vous avez un voyage en perspective. » Sa plaisanterie lui coûte un peu.',4,3),f.WORD?{bonus:1,reason:'Le mot retrouvé'}:{}),
 q('C','« J’aime bien vos insomnies. Elles vous rendent inventif. »',go('Il vous détaille le programme des six prochaines nuits. Vous avez le souffle court avant la fin de la seconde. La page reste blanche.',11,1)),
 q('D','« Que m’écririez-vous de la main gauche ? »',draw));
 }
 case 13:{
 const yes=go('« Demain, au réveil, j’aimerais encore vous embrasser. » Il laisse la plume rouler sur le bureau. Vous avez le temps de voir son sourire avant de sentir ses lèvres. Vous oubliez ensuite tout à fait de compter les baisers.',10,11,5,'MORNING');
 return sc('Près du feu','Une heure de plus',`Le marquis a fait porter deux tasses de chocolat dans sa bibliothèque. La pendule sonne quatre heures. Il ouvre la petite porte vitrée, avance la grande aiguille d’un tour et se tourne vers vous.

— Voilà. Il est cinq heures. ${f.STAY?'Vous m’avez accordé une heure de plus.':'Nous avons gagné une heure.'}

${has(5)?'Il a quitté son habit. À la lueur du feu, vous suivez sous la batiste le mouvement de son souffle. Il vous tend la main.':'Il vous offre le fauteuil près de la cheminée.'}

— Comment auriez-vous voulu la passer ?`,
 q('A','« Tout contre vous. Sans nous presser. Et demain encore, si vous le voulez. »',{...yes,text:'Il remet la pendule à l’heure. « Alors prenons-la tout entière. » Il s’étend près de vous. À mesure que le feu baisse, vous sentez son cœur ralentir contre votre joue.'}),
 q('B','« À deviser en amis. J’aimerais en rester là. »',go('« Du chocolat et de la mauvaise poésie, dans ce cas. » Il va chercher un recueil de ses œuvres de jeunesse et se montre un critique impitoyable.',0,9,0,'DISTANCE')),
 q('C','« En vous embrassant. Mais j’ai une condition pour demain. »',yes),
 q('D','« Faites-moi rougir. Vous avez une heure. »',go('Il regarde la pendule. « Trois minutes. » C’est méconnaître votre sang-froid. Vous tenez presque quatre minutes. Il vous avoue qu’il lui en aurait fallu à peine deux.',13,1,5)));
 }
 case 14:{
 const close=!f.DISTANCE&&has(5)&&r.a>=62&&r.c>=50;
 const love=close&&has(3)&&has(6)&&f.MORNING&&f.WANT&&r.a>=75&&r.c>=75;
 const rare=love&&r.won&&[1,2,4].every(has)&&f.LEFT&&f.RED&&f.NIB&&r.a>=90&&r.c>=87;
 const finish=(end,endTitle,text,epilogue,privateText)=>({end,endTitle,text,epilogue,...(privateText?{privateText}:{})});
 const part=finish(1,'La dernière réplique','Il vous aide à remettre votre manteau. « Vous êtes à l’heure, cette fois. » En quittant la cour, vous le voyez encore dans l’embrasure de la porte.','Un soir, on joue sa pièce à Avignon. Au moment où le héros tend le manteau, vous êtes la seule personne de la salle à savoir pourquoi il garde une manche entre les doigts.');
 const friend=finish(2,'Deux plumes','« Je vous confierai les rôles que je ne sais pas écrire. » Il prend la place du souffleur et attend que vous commenciez.','Le vendredi, vous recevez un acte. Le lundi, il vous revient de le mettre en pièces. Une amitié singulière et fort gaie naît de cette correspondance. Vos meilleures lettres commencent par « Cher ami, quelle horreur ».');
 const night=finish(3,'Le temps volé','« Une heure à nous, donc. » Il dépose la clef de la pendule dans votre paume. « Je doute que nous en ayons assez. »','Vous partez à midi. À chacune de vos visites en Provence, vous retrouvez dans le vestibule du théâtre une pendule arrêtée à quatre heures. Il la fait remonter le lendemain de votre départ.','Il vous a demandé de lui fermer les yeux d’une main. De l’autre, vous défaites lentement les boutons de sa chemise. « Et maintenant ? » Vous lui répondez en posant un baiser au creux de son cou.\n\nPour quelqu’un qui a si fort à cœur de garder la mesure, il perd bien vite le rythme de sa respiration.');
 const bond=finish(4,'À demain, Donatien','Il vous donne la plume. « Pour que vous me répondiez. » Vous trempez la pointe dans l’encrier et écrivez deux mots au creux de sa main. « À demain. »','Dans chacun de ses livres, il glisse désormais un feuillet blanc. Vous y trouvez parfois un lieu, parfois une heure. Le plus souvent, un dessin malhabile de la main gauche. Deux tasses qui fument, côte à côte.','Sa chemise entrouverte sent le feu de bois. Vous suivez du bout du doigt le trajet d’une goutte d’encre sur sa poitrine. Il en reste à peine une trace quand sa bouche retrouve la vôtre.\n\n« Encore », dit-il. Et, après un silence qui vous plaît infiniment, « s’il vous plaît ».');
 const game=f.FREE?'Vous laissez le ruban dans sa boîte. Donatien a sur la lèvre une trace de chocolat. Vous lui demandez la permission de la lui enlever. Il vous tend sa serviette. Vous la laissez tomber.':f.DIRECT?'« Encore un ordre ? » demande-t-il en vous tendant le ruban. Vous le nouez à votre poignet. « Gardez les mains derrière le dos. Je veux savoir à quel moment vous me demanderez de vous laisser me toucher. »':'« Voulez-vous encore jouer ? » Pour toute réponse vous renouez le ruban à son poignet. « Fermez les yeux. » Un bouton de sa chemise cède sous vos doigts. « Je n’ai rien dit de vos mains », ajoute-t-il, la voix soudain moins assurée.';
 const best=finish(5,'Trois semaines et une nuit','Vous retournez la feuille et signez à côté de lui. « Je voulais vous offrir la plume, dit-il. Vous avez eu le mauvais goût de la gagner. » Il vous embrasse en riant. « Permettez-moi de vous offrir autre chose. »','Trois semaines plus tard, la salle est comble. Avant le lever du rideau, il vous glisse une lettre. Une seule phrase, de sa main gauche.\n\n« Depuis trois semaines je dors admirablement mal. »\n\nDans votre loge, vous éclatez de rire. Sur scène, le marquis de Sade oublie sa première réplique.',game+'\n\nSa robe de chambre glisse d’une épaule. À chaque respiration, le feu dessine une ombre nouvelle sous les plis de sa chemise ouverte. Vous sentez son cœur cogner contre votre paume. Quand vous vous embrassez enfin, la plume de rubis roule sur le tapis avec un petit bruit sec. Aucun de vous ne s’en aperçoit.\n\nAu premier rayon de soleil, sa main cherche la vôtre sous le drap. « Restez ? » Cette fois vous avez toute la journée pour lui répondre.');
 const soft=r.c>=35?{...friend,text:'« C’est un bien beau rôle. Pour l’instant, puis-je vous proposer celui de complice ? » Il vous présente son manuscrit et un crayon.'}:part;
 const body=`Une première lueur dore les fauteuils du théâtre. ${r.won?'Sade vous remet la plume de rubis, comme promis.':'Sade fait tourner entre ses doigts la plume du pari.'} Vous voici de nouveau devant le premier feuillet.

${f.DISTANCE?'« Nous avons bien ri de mes vers. Essayons maintenant votre prose. »':'« La suite est à vous. » Il se penche par-dessus votre épaule. « Et je vous jure que, cette fois, je n’ai aucune idée de ce que vous allez écrire. »'}`;
 const leave=q('C','Refermer le manuscrit. « Adieu, marquis. »',part);
 const pals=q('E','« Un ami me manque pour écrire cette pièce à quatre mains. »',friend);
 if(f.DISTANCE)return sc('Au petit jour','La suite',body,q('A','« Acte deux. Deux amis se disputent une plume. »',friend),q('B','« Commençons par tuer le critique. »',friend),leave,q('D','Lui proposer un échange de lettres.',friend),pals);
 return sc('Au petit jour','La suite',body,
 q('A','« Depuis trois semaines je dors fort mal, moi aussi. Essayons à deux. »',rare?best:love?bond:soft),
 q('B','« Demain, chez moi. Apportez du chocolat. »',love?bond:soft),leave,
 q('D','« Encore une heure dans vos bras. Ensuite, chacun sa route. »',close?night:soft),pals);
 }
 default:throw Error('Acte inconnu au théâtre du marquis.');
 }
}
