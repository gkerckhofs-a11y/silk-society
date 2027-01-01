// The same choices and saved flags are used in both languages.
const book69H=(()=>{
const t=lang48;
const returns=[
'',
t('Vous aviez quitté les Hauts sur une jument grise, le dos de Heathcliff pour tout adieu. Il faut croire que cet adieu lui a déplu. Il vient de faire huit milles dans la neige pour vous attendre devant une auberge.','You left the Heights on a grey mare. All you saw of Heathcliff by way of farewell was his back. He must have disliked that goodbye. He has ridden eight miles through snow to wait outside an inn for you.'),
t('Des quatre pages de sa lettre, deux lignes concernent la jument qui ne mange plus. Vous avez apporté des pommes. Et, pour les trois pages et demie consacrées à votre talent en selle, une réponse assez vexante.','Two lines of his four-page letter concern a mare that will not eat. You brought apples. For the three and a half pages devoted to your horsemanship, you brought a rather cutting reply.'),
t('Une heure. Vous vous étiez accordé une heure dans la chambre d’en face et vous aviez repris la route au chant du coq. Vous avez gardé un brin de paille de cette nuit. En le voyant devant l’auberge, vous découvrez qu’il serait plus facile de garder le coq.','One hour. You allowed yourselves one hour in the room across the landing and left at cockcrow. You kept a wisp of straw from that night. Seeing him outside the inn, you suspect it would have been easier to keep the rooster.'),
t('Depuis votre première course à la barrière basse, chacun accuse l’autre de partir trop tôt. Pour vous donner une leçon, Heathcliff a fixé le rendez-vous de ce soir à huit heures. Il est sept heures dix. Vous voilà tous les deux.','Ever since that first race at the low gate, each of you has accused the other of starting early. To teach you a lesson, Heathcliff arranged to meet you at eight tonight. It is ten past seven. You are both here.'),
t('Au quatrième mois de vos journées volées, Heathcliff s’est mis à fermer la porte de la grange une heure chaque soir. Vous avez résisté à la tentation de regarder par le trou de la serrure. La première semaine. Les suivantes, il y avait un bouchon.','Four months into your stolen days together, Heathcliff began locking the barn for an hour every evening. You resisted the urge to peer through the keyhole. For the first week. After that, there was a cork in it.')
];
const secrets=t([
'À la foire, j’avais de quoi pousser l’enchère de vingt guinées. J’ai laissé filer la grise pour avoir une raison de vous revoir.',
'Je ne sais jamais quoi faire de mes mains dans un bal. En général je prends deux verres. Personne n’invite un homme qui boit pour deux.',
'Ruth me payait un penny pour tourner ses pages. Elle jouait de mémoire. J’ai mis un an à m’en apercevoir.',
'Les soirs où je ne pouvais pas rentrer aux Hauts, je dormais sous cette estrade. J’ai appris toutes les danses par les pieds des autres.',
'Depuis un mois je valse dans ma grange avec une selle. Elle a votre tour de taille. À une boucle près.',
'Un soir, j’ai entendu votre rire de l’autre côté du mur. J’ai tenu ma main contre la pierre jusqu’à ce qu’elle soit chaude.',
'Je connais le bruit que font vos pas quand vous avez décidé de m’embrasser. C’est le seul moment où vous hésitez dans un escalier.'
],[
'At the fair I could have gone twenty guineas higher. I let you have the grey for an excuse to see you again.',
'I never know what to do with my hands at a ball. Usually I take two glasses. Nobody asks a man drinking for two to dance.',
'Ruth paid me a penny to turn her pages. She played from memory. It took me a year to notice.',
'On nights I could not go home to the Heights I slept under this platform. I learnt every dance through other people’s feet.',
'For a month I have waltzed in my barn with a saddle. It has your waist. Give or take a buckle.',
'Once I heard you laugh on the other side of a wall. I held my hand to the stone until it grew warm.',
'I know the sound of your steps when you mean to kiss me. It is the only time you hesitate on a staircase.'
]);
function chapter(r){
 const f=r.f, c=(label,text,key,lock)=>({label,text,key,lock});
 const sc=(title,body,...choices)=>({pic:15+r.i,title,body,choices:choices.filter(Boolean)});
 switch(r.i){
 case 0:return sc(t('La grise se souvient','The grey remembers'),returns[r.origin]+'\n\n'+t(`La grise reconnaît la poche où il cache le sucre. Heathcliff la laisse fouiller dans son manteau. Pendant un instant, la neige prend dans ses cheveux sans qu’il songe à la secouer.

« J’ai une faveur à vous demander. Ce soir, si vous tenez un tant soit peu à moi, ne levez pas la main. »

À travers la vitre de l’auberge, un homme essaie un marteau sur le comptoir. Vous connaissez ce bruit. La dernière fois, il vous a coûté un cheval.`,`The grey knows which pocket holds the sugar. Heathcliff lets her rummage in his coat. For a moment snow gathers in his hair and he makes no move to brush it away.

“I need a favour. Tonight, if you care for me at all, do not raise your hand.”

Through the inn window a man tests a gavel on the bar. You know that sound. Last time it cost you a horse.`),
 c(t('Lever les deux mains.','Raise both hands.'),t('Il vous prend par les coudes pour vous aider à descendre. « Je vois déjà ce que vaut votre parole. » Vous lui rappelez que vous n’avez encore rien promis.','He catches your elbows to help you down. “So much for your word.” You remind him that you have promised nothing.'),'bold'),
 c(t('« Avouez que vous regrettez de me l’avoir laissée. »','“Admit you regret letting me have her.”'),t('« Elle mord, elle triche et elle me ruine en sucre. » Il y a dans son sourire un aveu qui tarde à venir. Vous attendez.','“She bites, she cheats and she costs me a fortune in sugar.” There is a confession somewhere in that smile. You wait.'),'mare',1));
 case 1:return sc(t('La vente à la bougie','A sale by candle'),t(`La crue a emporté le petit pont de pierre. Pour le rebâtir, chacun au village offre ce qu’il sait faire. La sage-femme propose une leçon de boxe. Le pasteur, un dimanche sans sermon. Ce dernier lot dépasse déjà les dix livres.

On enfonce une épingle dans le flanc d’une chandelle. Quand la cire fond, l’épingle tombe dans une soucoupe. La dernière offre l’emporte.

Près du marteau, une branche de bruyère tient pliée la fiche du treizième lot. Une écriture que vous reconnaissez a ajouté trois mots au bas du papier.`,`The flood took the little stone bridge. To rebuild it, everyone in the village is offering a skill. The midwife offers a boxing lesson. The parson offers a Sunday without a sermon. The latter is already past ten pounds.

A pin is stuck into the side of a candle. When the wax melts it falls into a saucer. The last bid wins.

Beside the gavel a sprig of heather holds down the folded card for lot thirteen. In a hand you recognise, three words have been added at the foot.`),
 c(t('Glisser la bruyère à votre boutonnière.','Slip the heather into your buttonhole.'),t('La fiche s’ouvre. « Première valse de M. Heathcliff. Le gagnant désignera son partenaire. » De sa main, au-dessous, « À ses risques. »','The card unfolds. “Mr Heathcliff’s first waltz. The winner shall choose his partner.” In his hand underneath, “At own risk.”'),'sprig'),
 c(t('Lire à haute voix, par-dessus son épaule.','Read aloud over his shoulder.'),t('« Première valse de M. Heathcliff. Le gagnant désignera son partenaire. À ses risques. » Au dernier mot, une vieille dame vous passe le bras en écharpe avec sa serviette.','“Mr Heathcliff’s first waltz. The winner shall choose his partner. At own risk.” At the last word an old lady fashions a sling for your arm out of her napkin.'),'read'));
 case 2:return sc(t('Deux verres','Two glasses'),t(`« Vous dansez ?

— Jusque-là, j’avais réussi à m’en dispenser. »

Il parle contre votre oreille pour couvrir le tumulte. À chaque fin de phrase, son souffle déplace une mèche sur votre tempe. Il pourrait s’écarter depuis que le pasteur s’est rassis. Il reste.

Dans le miroir du comptoir, vous le voyez prendre deux verres pleins. Vous tendez la main. Il boit une gorgée dans chacun.`,`“You dance?”

“Until now I have managed to avoid it.”

He speaks against your ear over the din. Each breath stirs a lock of hair at your temple. He could draw away now that the parson has sat down. He stays.

In the mirror behind the bar, you see him pick up two full glasses. You hold out a hand. He takes a sip from each.`),
 c(t('« De quoi vous protégez-vous ? »','“What are you hiding from?”'),t('Vous lui prenez un verre. Il regarde sa main vide et la pose à plat sur le comptoir, tout près de la vôtre.','You take one glass. He looks at his empty hand and lays it flat on the bar, very close to yours.'),'glasses',2),
 c(t('Boire à l’endroit où ses lèvres se sont posées.','Drink where his lips have been.'),t('Il regarde votre bouche. Vous reposez le verre. Il le tourne avec application jusqu’à retrouver exactement la même place.','He watches your mouth. You set the glass down. With great care he turns it until he finds precisely the same spot.'),'lip'));
 case 3:return sc(t('Le penny de Ruth','Ruth’s penny'),t(`La vieille dame près du feu a posé sur ses genoux un étui de violon cabossé. Elle vous fait signe. Heathcliff vient de monter sur l’estrade avec l’air d’un homme conduit au gibet.

« Ruth Bell. J’ai joué à toutes les noces de cette paroisse. Même aux deux miennes. Parlez-moi de face, voulez-vous ? J’entends très mal depuis la fièvre. »

Elle vous montre un penny. « Toute ma fortune pour acheter le meilleur danseur du Yorkshire. »

Vous regardez Heathcliff qui vient de se prendre le pied dans le tapis. Ruth aussi. « Je n’ai pas dit le plus élégant. »`,`The old lady by the fire has a battered violin case across her knees. She beckons. Heathcliff has mounted the platform like a man going to the gallows.

“Ruth Bell. I have played every wedding in this parish. Even my own two. Face me when you speak, will you? I hear very little since the fever.”

She shows you a penny. “My entire fortune to buy the best dancer in Yorkshire.”

Heathcliff has just tripped on the rug. Ruth sees it too. “I didn’t say the most elegant.”`),
 c(t('Lui demander qui elle veut faire danser.','Ask whom she intends to send out.'),t('« Vous avez de bons souliers ? » Elle vous fait lever un pied. « Ça ira. Le reste est affaire de caractère. »','“Have you decent shoes?” She has you lift a foot. “They’ll do. The rest is a matter of character.”'),'shoes'),
 c(t('Proposer de compléter sa mise.','Offer to add to her bid.'),t('Elle refuse. « Un penny, c’est le prix convenu avec ce grand idiot il y a trente ans. Avec les intérêts, c’est lui qui me doit de l’argent. »','She declines. “A penny is what I agreed with that great fool thirty years ago. With interest, he owes me money.”'),'debt'));
 case 4:return sc(t('Adjugé !','Sold!'),t(`« Qui m’offre un penny ? » demande le commissaire.

Ruth lève sa pièce. Quarante mains se baissent avec une discipline de régiment. On a donc prévenu tout le monde. Tout le monde sauf un voyageur de Leeds qui, du fond de la salle, offre une couronne.

« Je veux le voir valser avec mon bouc ! »

Les rires partent. Ruth serre sa pièce. La tête de l’épingle penche dangereusement. Sur l’estrade, Heathcliff cherche votre regard.`,`“Who will give me a penny?” calls the auctioneer.

Ruth lifts her coin. Forty hands fall with military precision. Everyone has been warned. Everyone except a traveller from Leeds who offers a crown from the back.

“I want to see him waltz with my goat!”

Laughter breaks out. Ruth grips her coin. The pin tilts perilously. On the platform Heathcliff looks for you.`),
 c(t('Garder les mains baissées. « Le bouc est-il consentant ? »','Keep your hands down. “Has the goat agreed?”'),t('Le pasteur réclame deux témoins. Le voyageur, beau joueur, retire sa mise et la donne au pont. Tintement de métal. Ruth gagne pour un penny. Heathcliff vous adresse la plus belle révérence de la soirée.','The parson demands two witnesses. Sporting in defeat, the traveller withdraws his bid and donates it to the bridge. A metallic chime. Ruth wins for a penny. Heathcliff gives you the finest bow of the evening.'),'ruth'),
 c(t('Lever la main. « Deux couronnes. Je laisse le choix à Ruth. »','Raise your hand. “Two crowns. Ruth shall choose.”'),t('L’épingle tombe. La salle applaudit. Vous payez avec la bourse que vous destiniez au pont. Ruth vous tend son penny en échange du billet. « Maintenant vous travaillez pour moi. »','The pin falls. The room applauds. You pay from the purse you had set aside for the bridge. Ruth gives you her penny for the ticket. “Now you work for me.”'),'bid'));
 case 5:return sc(t('Sous l’escalier','Under the stairs'),(f.ruth?t('Ruth glisse son reçu dans son corsage. « On n’a pas tous les jours un homme de cette taille dans sa poche. »','Ruth slips her receipt into her bodice. “One doesn’t get a man that size in one’s pocket every day.”'):t('Heathcliff vous rejoint. « Je vous demande une seule chose… » Ruth lui coupe la parole. « Et heureusement qu’on ne vous écoute pas. »','Heathcliff catches up with you. “I ask you for one thing…” Ruth cuts in. “Thank heavens nobody listens to you.”'))+'\n\n'+t(`Elle lui tend son archet et sort un cahier de musique rafistolé avec de la ficelle.

« À minuit je mène la dernière valse de cette maison. Demain, le nouveau propriétaire en fait un entrepôt de laine. Je veux les sentir danser, tous autant qu’ils sont. Et pour ouvrir le bal, je vous veux tous les deux. »

Il reçoit l’archet entre ses mains comme s’il pesait le poids d’un enfant.`,`She hands him her bow and produces a music book held together with twine.

“At midnight I’ll lead the last waltz this house will ever see. Tomorrow the new owner turns it into a wool store. I want to feel them dance, every last one. And I want you two to open the ball.”

He cradles the bow as if it weighed as much as a child.`),
 c(t('« Vous tourniez déjà ses pages autrefois ? »','“Did you turn her pages once?”'),t('Dans les marges, un petit garçon a dessiné cent façons de pendre le pasteur. Heathcliff reconnaît de très bonne grâce les quatre-vingt-dix-neuf premières.','In the margins a little boy has drawn a hundred ways to hang the parson. Heathcliff readily admits to the first ninety-nine.'),'pages',3),
 c(t('Demander une répétition à huis clos.','Ask for a private rehearsal.'),t('Ruth décroche une clef du mur. « Un tour de serrure suffit. Deux, et ça jase. » Vous entendez distinctement Heathcliff essayer la clef deux fois.','Ruth takes a key off the wall. “One turn is enough. Two and they’ll talk.” You distinctly hear Heathcliff try the key twice.'),'key'));
 case 6:return sc(t('Le silence du parquet','A silent floor'),t(`Ruth a retiré ses chaussures. Assise sur l’estrade, elle pose les pieds sur une lame claire, ferme les yeux et vous demande de traverser la salle.

Vos talons claquent. Dans le lustre, une pendeloque de verre tinte à chaque pas.

« Quand vous voudrez », dit Ruth.

Heathcliff recommence, de tout son poids. Elle attend encore. Il s’accroupit devant elle pour qu’elle voie ses lèvres.

« Ils ont déjà commencé les travaux ? »

Elle ouvre les yeux. Lentement, elle remet ses chaussures.`,`Ruth has taken off her shoes. Seated on the platform, she rests her feet on a pale board, closes her eyes and asks you to cross the room.

Your heels ring. A glass drop in the chandelier chimes with each step.

“Whenever you’re ready,” says Ruth.

Heathcliff tries again with all his weight. She waits. He crouches so she can see his lips.

“Have they started the alterations already?”

She opens her eyes. Slowly she puts her shoes back on.`),
 c(t('Examiner la lame claire.','Inspect the pale board.'),t('Il y a de la sciure fraîche entre les clous. Une ligne bien droite coupe le parquet devant l’estrade. Vous en suivez le tracé du bout de l’ongle.','Fresh sawdust between the nails. A straight line cuts across the boards in front of the platform. You trace it with a fingernail.'),'saw'),
 c(t('Proposer que Ruth joue au milieu des danseurs.','Suggest Ruth play among the dancers.'),t('Elle vous montre une cicatrice au sourcil. « La dernière fois, la boucle d’un soulier. Et il paraît que la valse se danse les pieds au sol. » Elle veut son estrade.','She shows you a scar in her eyebrow. “Last time, a shoe buckle. And they say you waltz with your feet on the ground.” She wants her platform.'),'scar'));
 case 7:return sc(t('À hauteur de joue','Cheek to the boards'),t(`Heathcliff s’allonge sur le parquet. Sa joue contre le bois, il vous tend une main.

« Sautez.

— Sur quoi ?

— De préférence sur un endroit où je ne suis pas. »

À votre réception il lève un doigt. Encore. Un pas à gauche. Un autre. Son doigt se baisse à la limite de l’estrade. Vous vous agenouillez près de lui. Il a le regard lointain de quelqu’un qui vient de reconnaître une voix.`,`Heathcliff lies down on the floor. Cheek to the wood, he holds out a hand.

“Jump.”

“On what?”

“Preferably a spot I am not occupying.”

When you land he raises a finger. Again. One step left. Another. His finger drops at the edge of the platform. You kneel by him. He has the faraway look of someone who has just recognised a voice.`),
 c(t('Vous étendre à côté de lui et écouter.','Lie down beside him and listen.'),t('Ruth marque trois temps du talon. Il ne vous parvient rien. Tout contre vous, les lèvres de Heathcliff comptent quand même. Vous demandez depuis quand il connaît cette musique.','Ruth beats three with her heel. Nothing reaches you. Beside you Heathcliff’s lips count all the same. You ask how long he has known the music.'),'under',4),
 c(t('Lui souffler que sa chemise prend la poussière.','Whisper that his shirt is gathering dust.'),t('« À quel endroit ? » Vous époussetez son épaule. « Et là ? » Vous descendez jusqu’au coude. Il vous montre son cœur. Ruth tousse avec une ponctualité admirable.','“Where?” You brush his shoulder. “And here?” You go down to his elbow. He points to his heart. Ruth coughs with exquisite timing.'),'dust'));
 case 8:return sc(t('La mesure boiteuse','A limping measure'),t(`Ruth cale le violon sous son menton. La mélodie part si vite que vous manquez son premier sourire. À la fin du refrain, elle suspend son archet une fraction de seconde de trop.

« Vous avez cru que j’avais fini ? Tous les ans, au moins trois couples se rentrent dedans à cet endroit. Je compte bien réussir quatre ce soir. »

Elle vous joue le passage une seconde fois. Heathcliff fredonne la partie de basse, terriblement faux. Au moment du silence, il inspire. Le morceau repart exactement sur son souffle.`,`Ruth tucks the fiddle under her chin. The tune takes off so fast you miss her first smile. At the end of the refrain, she holds her bow still a fraction too long.

“Thought I was finished? Every year at least three couples collide there. I’m hoping for four tonight.”

She plays the passage again. Heathcliff hums the bass, horribly flat. In the silence he draws breath. The tune starts up exactly on his breath.`),
 c(t('Apprendre ce silence par cœur.','Learn the silence by heart.'),t('Un, deux, trois. Un, deux… le temps de dire son nom. À la troisième tentative, vous dites « Heathcliff » à voix haute. Sa voix déraille sur une note déjà fort compromise.','One, two, three. One, two… time enough to say his name. On the third try you say “Heathcliff” aloud. His voice breaks on an already precarious note.'),'breath'),
 c(t('Demander à Ruth un signe de l’archet.','Ask Ruth for a cue with her bow.'),t('« Regardez mon coude gauche. Le droit ment effrontément. » Elle vous fait la démonstration. Derrière elle, Heathcliff manque son entrée et lui tire la langue.','“Watch my left elbow. The right is a shameless liar.” She demonstrates. Behind her Heathcliff misses his cue and sticks his tongue out.'),'bow'));
 case 9:return sc(t('La place de votre main','Where your hand belongs'),t(`« Accordez-moi au moins un essai avant que je vous expose au ridicule. »

Il s’incline. Vous avancez. Vous vous heurtez au premier temps. Au deuxième, son bras vous rattrape à la taille. Au troisième, vous avez oublié qui menait.

« Votre main est trop basse », dites-vous.

Il la remonte d’un pouce. Sous l’étoffe, la chaleur reste à l’endroit précis qu’il vient de quitter.

« Et maintenant ? »`,`“Allow me one attempt before I expose you to public ridicule.”

He bows. You step forward. You collide on the first beat. On the second his arm catches your waist. By the third you have forgotten who was leading.

“Your hand is too low,” you tell him.

He lifts it an inch. Through the cloth the warmth lingers exactly where his hand has just been.

“And now?”`),
 c(t('« Maintenant elle est trop haute. »','“Now it’s too high.”'),t('Il rit sans bruit. « Vous pourriez me montrer. » Vous guidez sa main. Le pouce s’immobilise dans le creux de votre taille. Vous faites un tour complet sans une faute.','He laughs silently. “You could show me.” You guide his hand. His thumb settles in the hollow of your waist. You make a complete turn without a mistake.'),'waist'),
 c(t('« À mon tour de mener. »','“My turn to lead.”'),t('À votre surprise il se laisse conduire. Il a besoin de fermer les yeux pour y parvenir. Vous découvrez un petit pli de concentration entre ses sourcils. Vous aimeriez l’effacer du pouce.','To your surprise he lets you lead. He has to close his eyes to manage it. A small crease of concentration appears between his brows. You want to smooth it with your thumb.'),'lead'));
 case 10:return sc(t('La rivale','The rival'),(f.waist?t('« Vous avez trouvé la place exacte du premier coup », remarquez-vous.','“You found exactly the right spot at the first attempt,” you observe.'):t('« Vous avez l’habitude de danser les yeux fermés ? »','“Do you usually dance with your eyes shut?”'))+'\n\n'+t(`« D’ordinaire ma partenaire se tient plus tranquille et sent le savon de sellerie. »

Il comprend une seconde trop tard ce qu’il vient de dire. Un rire le prend par surprise. Le premier bouton de son gilet, déjà soumis à rude épreuve, saute et tombe dans votre décolleté. Du moins, c’est ce que Heathcliff croit jusqu’à ce que vous ouvriez la main.

« Rendez-le-moi.

— Le renseignement d’abord. »`,`“Usually my partner stands still and smells of saddle soap.”

A second too late he hears what he has just said. Laughter takes him by surprise. The top button of his waistcoat, already under strain, springs off and slips down your neckline. At least that is what Heathcliff believes until you open your hand.

“Give it back.”

“Information first.”`),
 c(t('« Son nom ? Et depuis combien de temps ? »','“Her name? And for how long?”'),t('« Elle appartient à la grise. » Vous exigez les détails. Il fait mine d’aller consulter Ruth sur la légalité de cet interrogatoire.','“She belongs to the grey.” You insist on details. He makes a show of going to consult Ruth on the legality of this interrogation.'),'saddle',5),
 c(t('Proposer de lui recoudre le bouton, tout de suite.','Offer to sew the button on right now.'),t('« Enlevez le gilet. » Il obéit. « La chemise aussi ? » L’aiguille s’arrête en l’air. Une fossette se creuse sur sa joue. Il a pris goût au jeu.','“Take off the waistcoat.” He obeys. “The shirt as well?” Your needle stops in midair. A dimple deepens in his cheek. He has acquired a taste for the game.'),'sew'));
 case 11:return sc(t('La preuve par l’eau','Proof by water'),t(`En reculant, Heathcliff renverse le gobelet de Ruth. Sur le parquet, l’eau s’étale en une mince flaque d’or. Votre pied bat la mesure. De petites rides courent sur l’eau jusqu’au bord de l’estrade.

De l’autre côté du trait de scie, une goutte reste parfaitement ronde.

« Lundi, les hommes du marchand ont séparé l’estrade du plancher pour pouvoir la sortir demain », dit Ruth. « Il reste une heure. Qu’est-ce que vous avez sous la main ? »`,`Stepping back, Heathcliff knocks over Ruth’s cup. Water spreads in a thin pool of gold. Your foot beats time. Little ripples run across the water to the edge of the platform.

Beyond the saw cut a drop remains perfectly round.

“On Monday the wool merchant’s men cut the platform free so they could take it out tomorrow,” says Ruth. “One hour left. What have you got to hand?”`),
 c(t('Placer le gobelet à cheval sur la fente.','Set the cup across the cut.'),t('Vous frappez le sol. Le gobelet danse. Ruth, le doigt sur le bord, vous fait recommencer. « Encore ! » L’idée vous vient à tous les trois en même temps.','You stamp. The cup dances. Ruth, finger on its rim, makes you do it again. “Again!” The same idea comes to all three of you at once.'),'cup'),
 c(t('Demander ses bottes à Heathcliff.','Ask Heathcliff for his boots.'),t('Vous glissez une semelle rigide sous le pied de Ruth, le talon sur l’estrade et la pointe sur le parquet. Elle ferme les yeux et compte vos trois pas. Heathcliff en chaussettes vous fait une révérence.','You slip a stiff sole beneath Ruth’s foot, heel on the platform and toe on the floor. Eyes shut, she counts your three steps. Heathcliff bows in his stockings.'),'boots'));
 case 12:return sc(t('Un pont pour une personne','A bridge for one'),(f.saw?t('La ligne que vous aviez suivie de l’ongle court d’un mur à l’autre.','The line you traced with your nail runs from wall to wall.'):t('À la lanterne, le trait de scie est large comme un doigt.','By lantern light the saw cut looks a finger wide.'))+'\n\n'+t(`Ruth retrousse ses jupes et vous entraîne sous l’estrade. Il manque une planche assez longue pour relier les deux côtés, une extrémité sur le parquet, l’autre sous les pieds de la musicienne.

Au fond, à côté d’une couverture roulée, une rangée de traits monte le long d’un montant. Au dernier, à hauteur d’épaule, une date et la lettre H.

« On cherchait à savoir quand il serait assez grand pour travailler à la mine », dit Ruth.

Heathcliff baisse la lanterne.`,`Ruth gathers her skirts and leads you under the platform. You need a board long enough to span the gap, one end on the dance floor, the other under the musician’s feet.

At the back, beside a rolled blanket, a row of marks climbs a post. By the last, shoulder high, a date and the letter H.

“We were trying to see when he would be tall enough to work down the pit,” Ruth says.

Heathcliff lowers the lantern.`),
 c(t('« Et à quel âge avez-vous cessé de grandir ? »','“And when did you stop growing?”'),t('« À douze ans, d’après Ruth. » Elle vous montre les petits trous des clous. Chaque semaine, elle remontait d’un pouce le trait qui indiquait la taille requise.','“At twelve, according to Ruth.” She shows you the tiny nail holes. Every week she moved the mark for the required height an inch higher.'),'marks'),
 c(t('Rendre la lanterne à Ruth et lui laisser le choix de raconter.','Hand the lantern to Ruth and let him choose whether to speak.'),t('« Elle leur a dit que j’avais le vertige. » Il tourne la tête vers vous. « À la mine, imaginez. Et ils l’ont crue. » Ruth secoue ses jupes. « Des imbéciles. »','“She told them I was afraid of heights.” He turns to you. “Down a mine, imagine. And they believed her.” Ruth shakes out her skirts. “Fools.”'),'pit'));
 case 13:return sc(t('Dans la cour blanche','The white yard'),(f.boots?t('Il a remis ses bottes à l’envers. Vous attendez la troisième enjambée pour le lui dire.','He has his boots on the wrong feet. You wait until his third stride to tell him.'):t('Le gobelet cabossé dépasse de sa poche. « Pour les expériences », explique-t-il.','The dented cup sticks out of his pocket. “For experiments,” he explains.'))+'\n\n'+t(`La sage-femme vous prête le banc de sa carriole. Heathcliff le dégage et s’arrête au milieu de la cour. Par la fenêtre éclairée vous voyez Ruth rire avec le pasteur.

« Je voulais lui offrir une dernière danse ici. Elle a dit qu’elle ne jouerait qu’à une condition. »

Vous attendez la suite. Il ne vous regarde toujours pas.

« Que j’invite la personne dont je lui parle depuis la foire. »`,`The midwife lends you the bench from her cart. Heathcliff lifts it out and stops in the yard. Through the bright window you see Ruth laughing with the parson.

“I wanted to give her one last dance here. She said she would only play on one condition.”

You wait. He is still looking away.

“That I ask the person I’ve been talking about since the fair.”`),
 c(t('« Dites-moi une chose que vous lui avez racontée. »','“Tell me one thing you told her.”'),t('Il dépose le banc. Cette fois, quand il vient jusqu’à vous, il vous laisse le temps de le voir rougir.','He puts the bench down. This time as he comes towards you he gives you time to see him blush.'),'wall',6),
 c(t('« Elle vous a donc fait vendre ce que vous pouviez demander ? »','“She made you auction what you could have asked for?”'),t('« Le pont avait besoin d’argent. Moi, d’un peu de courage. » Il se penche. Un flocon fond sur votre lèvre. À voir son visage vous jureriez qu’il l’envie.','“The bridge needed money. I needed courage.” He bends close. A snowflake melts on your lip. From his face you could swear he envies it.'),'snow'));
 case 14:return sc(t('Quarante paires de pieds','Forty pairs of feet'),(f.ruth?t('Ruth brandit le billet du lot treize. « J’ai acheté une valse. J’exige un orchestre. »','Ruth waves the ticket for lot thirteen. “I bought a waltz. I demand an orchestra.”'):t('« Vous avez payé le bal », vous rappelle Ruth. « À vous de choisir les musiciens. » Vous désignez du doigt chaque personne de la salle.','“You paid for this ball,” Ruth reminds you. “You choose the musicians.” You point to every person in the room.'))+'\n\n'+t(`L’aubergiste a calé le banc à plat entre les deux planchers. Ruth, en bas de laine, y pose les pieds. La salle forme un grand cercle. Vous demandez trois coups de talon.

Le premier est magnifique. Le deuxième ressemble à une armoire qui descend l’escalier. Au troisième, le lustre s’éteint à moitié.

Ruth lève son archet. « Moins fort. Je ne suis pas sourde à ce point. »`,`The innkeeper has wedged the bench flat across the gap. Ruth rests her stockinged feet on it. The room makes a great circle. You call for three stamps.

The first is magnificent. The second sounds like a wardrobe coming downstairs. By the third half the chandelier has gone out.

Ruth lifts her bow. “A little softer. I’m not that deaf.”`),
 c(t('Confier la basse au voyageur de Leeds.','Give the bass part to the man from Leeds.'),t('Il se révèle excellent. Son bouc, attaché dehors, aussi. Le pasteur ajoute deux shillings pour que l’un des deux se taise.','He proves excellent. So does his goat, tethered outside. The parson contributes two shillings for one of them to stop.'),'goat'),
 c(t('Demander à Heathcliff le premier temps.','Ask Heathcliff for the first beat.'),t('Il frappe le bois. Un seul coup profond auquel Ruth répond aussitôt. Vous imaginez le petit garçon, sous ses pieds, qui savait déjà ce qui allait suivre.','He strikes the wood. One deep beat and Ruth answers instantly. You picture the little boy under her feet who already knew what came next.'),'beat'));
 case 15:return sc(t('Le temps de dire son nom','Time to say his name'),t(`Au deuxième tour, vous cessez de compter. Sa main se fait plus légère dans votre dos. La pièce tourne autour d’un point très fixe, l’endroit où sa mâchoire effleure votre tempe.

Vous avez tout juste le temps de voir le commissaire se précipiter vers le pasteur. Voici le silence du refrain.

Heathcliff s’arrête net. La musique doit repartir dans un souffle.` ,`On the second turn you stop counting. His hand grows lighter against your back. The room turns around one very still point, the place where his jaw brushes your temple.

You have just time to see the auctioneer hurtling towards the parson. Here comes the silence in the refrain.

Heathcliff stops dead. The music will start again in a breath.`),
 c(f.breath?t('Dire « Heathcliff » dans le silence.','Say “Heathcliff” in the silence.'):t('Suivre le coude gauche de Ruth.','Watch Ruth’s left elbow.'),t('Vous repartez ensemble. Derrière vous, quatre couples se télescopent. Ruth est obligée de finir son morceau debout, tant elle rit. La dernière note s’éteint. Personne n’a l’idée d’applaudir avant d’avoir tapé des pieds.','You start together. Four couples collide behind you. Ruth has to stand to finish, she is laughing so much. When the last note dies nobody thinks of clapping before they have stamped their feet.'),'time'),
 c(t('Prolonger le silence pour rester dans ses bras.','Linger in the silence to stay in his arms.'),t('« Tant pis pour le tempo », souffle-t-il. Le pasteur vous rentre dans le dos. Ruth a ses quatre couples. Vous avez, très brièvement, la bouche de Heathcliff contre votre cou.','“To hell with the tempo,” he whispers. The parson ploughs into you. Ruth has her four couples. You have, very briefly, Heathcliff’s mouth against your neck.'),'linger'));
 case 16:return sc(t('Une danse de trop','One dance too many'),(f.linger?t('Il garde un pied en suspens au-dessus du parquet. « Cette fois, c’est vous qui donnez le départ. » Vous le faites attendre. Il sourit.\n\n','He holds one foot just above the floorboards. “This time you give the cue.” You make him wait. He smiles.\n\n'):'')+(f.time?t('Vous êtes encore au milieu de la piste quand la dernière bougie s’éteint.','You are still in the middle of the floor when the last candle goes out.'):t('Le pasteur s’excuse pour votre dos. Heathcliff ne s’excuse de rien.','The parson apologises for your back. Heathcliff apologises for nothing.'))+'\n\n'+t(`À la lueur des lampes du corridor, Heathcliff vous raccompagne jusqu’à l’escalier. Une marche. Deux. Vous voilà exactement à la même hauteur que lui.

« J’ai une autre faveur à vous demander. »

Vous lui montrez vos deux mains sagement baissées. Il en prend une, la retourne et pose sa bouche à l’intérieur de votre poignet. Il s’y attarde juste assez pour que votre pouls vous trahisse.

« Celle-ci, j’aimerais que vous la leviez. »`,`By the corridor lamps Heathcliff walks you to the stairs. One step. Two. You are exactly level with him.

“I have another favour to ask.”

You show him both hands obediently lowered. He takes one, turns it over and presses his mouth to the inside of your wrist. He stays just long enough for your pulse to give you away.

“This one I’d like you to raise.”`),
 c(t('Glisser vos doigts dans ses cheveux et l’embrasser.','Slide your fingers into his hair and kiss him.'),t('Il se laisse attirer. Sa bouche est fraîche de neige, son cou brûlant sous vos doigts. Au moment de reprendre haleine, il murmure « Je le savais. » Vous exigez de savoir comment.','He lets you draw him in. His lips are cool from the snow, his neck hot under your fingers. As he catches his breath he whispers, “I knew.” You demand to know how.'),'kiss',7),
 c(t('Poser la main sur sa joue. « Qu’alliez-vous me demander ? »','Rest a hand on his cheek. “What were you about to ask?”'),t('« Que vous me laissiez vous revoir. J’avais préparé une phrase plus longue. » Vous lui demandez où il en a perdu la moitié. « À la deuxième marche. »','“That you let me see you again. I had a longer speech ready.” You ask where he lost half of it. “On the second step.”'),'cheek',7),
 c(t('Lui offrir le bras pour redescendre.','Offer him your arm to go downstairs.'),t('Il accepte sans vous presser de questions. En bas, Ruth dort déjà sur son étui. Vous lui trouvez ensemble un châle.','He accepts without pressing you. Downstairs Ruth is already asleep on her case. Together you find her a shawl.'),'quiet'));
 case 17:{
 const together=f.wall&&(f.kiss||f.cheek),rare=together&&r.locks.length===7&&f.time;
 return sc(t('La mise de demain','Tomorrow’s bid'),(f.sprig?t('La bruyère à votre boutonnière a laissé un petit nuage mauve sur son gilet.','The heather in your buttonhole has left a little purple cloud on his waistcoat.'):t('Le commissaire a oublié son marteau sur le rebord de la fenêtre.','The auctioneer has left his gavel on the windowsill.'))+'\n\n'+t(`Ruth a glissé sous la corde du violon la dernière fiche de la vente. Au recto, vous reconnaissez le lot treize. Au dos, une ligne vierge.

« On a de quoi payer les pierres du pont », dit Heathcliff. « Il nous manque de quoi payer la main-d’œuvre. »

Il vous tend le crayon. Ses doigts ont encore un peu de résine.

« Qu’est-ce qu’on offre, vous et moi ? »`,`Ruth has slipped the last card of the sale under a violin string. On the front you recognise lot thirteen. On the back, a blank line.

“We can pay for the stones now,” Heathcliff says. “Still have to pay for the work.”

He offers you a pencil. There is still a little rosin on his fingers.

“What shall we offer, you and I?”`),
 {label:t('Une course jusqu’à la Grange, puis nos chemins se séparent.','A race to the Grange, then our paths part.'),end:1},
 {label:t('Une leçon de danse pour les pieds gauches du comté. Entre amis.','A dance lesson for every left foot in the county. As friends.'),end:2},
 !f.quiet&&{label:t('« Mon cheval pour une journée. Je garde cette nuit pour vous. »','“My horse for a day. I’m keeping tonight for you.”'),end:3},
 together&&{label:t('« Tous nos dimanches, sauf le premier. Celui-là est à nous. »','“All our Sundays except the first. That one is ours.”'),end:4},
 rare&&{label:t('Inscrire une adresse. « Une salle de bal aux Hauts. »','Write an address. “A ballroom at the Heights.”'),end:5})
 }
 }
}
const finales=[null,
 t(['Le prix de la course',`Vous vendez le droit de parier sur la course. La sage-femme mise sur vous. Heathcliff aussi.

Au petit matin vous franchissez la barrière avec une longueur d’avance. Il vous rejoint au pas, tire de sa poche la moitié de ses gains et les met dans votre main.

« Pour le pont ?

— Pour le retour. Le péage risque d’être exorbitant. »

Au croisement, cette fois, il reste face à vous jusqu’à ce que la route tourne.`],['The stakes',`You sell the right to bet on the race. The midwife backs you. So does Heathcliff.

At daybreak you clear the gate a length ahead. He walks his horse up to yours, takes half his winnings from his pocket and puts them in your hand.

“For the bridge?”

“For the return journey. The toll may be exorbitant.”

At the crossroads this time he faces you until the road bends.`]),
 t(['Le pied gauche du pasteur',`Votre première leçon a lieu dans la cuisine, entre le petit déjeuner et la vaisselle. Ruth accompagne les pas du pasteur en frappant deux cuillers l’une contre l’autre. En moins d’une heure vous lui apprenez à tourner. Le plus difficile sera de l’arrêter.

Heathcliff vous passe la dernière tartine, côté brûlé en dessous.

« Vous avez donc l’intention de me garder comme ami ?

— J’hésite encore pour le cuisinier. »`],['The parson’s left foot',`Your first lesson takes place in the kitchen between breakfast and the dishes. Ruth accompanies the parson’s steps with two spoons. In less than an hour you teach him to turn. Stopping him will take longer.

Heathcliff passes you the last piece of toast, burnt side down.

“So you mean to keep me as a friend?”

“I’m still considering the cook.”`]),
 t(['Une cravate noire',`Au matin la cravate de Heathcliff pend au dossier de la chaise. Sur la pointe des pieds, vous la prenez pour la lui rapporter. Il ouvre un œil.

« Nous avions dit une nuit », murmurez-vous.

Il tend le bras vers les rideaux et les ferme.

Vous riez assez fort pour réveiller la moitié de l’auberge. La grise, louée jusqu’au soir à la sage-femme, est déjà partie. Pour une fois, vous n’avez aucune raison de vous lever.`],['A black cravat',`In the morning Heathcliff’s cravat hangs on the back of a chair. You tiptoe over to return it. He opens one eye.

“We said one night,” you whisper.

He reaches for the curtains and draws them shut.

You laugh loudly enough to wake half the inn. The grey, on loan to the midwife until evening, is already gone. For once you have no reason to get up.`]),
 t(['Le premier dimanche',`Sept dimanches à charrier de la pierre, à servir des soupes et à tenir les comptes. Le huitième, le pont est ouvert.

Pourtant, de tous ces dimanches, c’est le premier que vous vous racontez longtemps après. La gelée blanche sur la barrière, le pain chaud enveloppé dans une chemise et, au retour, ce moment où il a pris votre main devant tout le village.

Vous vous rappelez lui avoir demandé s’il savait ce qu’il faisait.

« Depuis huit milles », avait-il répondu.`],['The first Sunday',`Seven Sundays hauling stone, serving soup and keeping accounts. On the eighth, the bridge opens.

Yet the Sunday you speak of years later is the first. Frost on the gate, hot bread wrapped in a shirt and, on the way home, the moment he took your hand in full view of the village.

You remember asking him whether he knew what he was doing.

“For the last eight miles,” he said.`]),
 t(['Tous les jeudis du monde',`La grange des Hauts a un plancher neuf. Ruth a choisi les lames une à une. À chaque bal, une part des entrées va au pont. Une autre paie les musiciens. Pour le moment, Heathcliff leur doit de l’argent chaque fois qu’il touche au violon.

Ce jeudi, après le départ des derniers invités, il joue enfin les huit premières mesures sans se tromper. Puis il pose l’archet.

« Vous vous arrêtez toujours au même endroit.

— C’est là que vous dites mon nom. »

Vous le dites. Il sourit. La grange est grande et vide et il fait encore deux pas pour la forme avant de vous prendre dans ses bras.`],['Every Thursday in the world',`The barn at the Heights has a new floor. Ruth chose each board herself. Part of every admission goes to the bridge. Another part pays the musicians. For now Heathcliff owes them money every time he picks up the violin.

This Thursday, after the last guests leave, he finally plays eight bars without a mistake. Then he puts down the bow.

“You always stop at the same place.”

“That’s where you say my name.”

You do. He smiles. The barn is vast and empty and he takes two more steps for form’s sake before gathering you in his arms.`])
];
function prive(r){
 const lead=r.f.kiss?t('« Cette fois, laissez-moi commencer. »','“This time let me start.”'):t('« J’ai très envie de vous embrasser. » Il attend votre réponse. Vous l’embrassez.','“I want very much to kiss you.” He waits for your answer. You kiss him.');
 return [t('Après la dernière mesure','After the last bar'),t('Cette nuit-là, à l’auberge…','That night, at the inn…')+'\n\n'+lead+'\n\n'+t(`La clef tourne une fois. Vous tendez la main derrière lui pour lui donner un second tour. Il se souvient du conseil de Ruth en même temps que vous.

Son rire contre votre bouche vous donne envie de recommencer. Vous tirez doucement sur le bout de sa cravate. Le nœud cède et vos doigts rencontrent la peau chaude de sa gorge. Il ferme les yeux. Tout à l’heure, toute une salle a dansé sur cette pulsation. Vous la sentez accélérer sous votre pouce.

« Plus bas ? » vous demande-t-il, la main posée à votre taille.`,`The key turns once. You reach behind him to give it a second turn. You both remember Ruth’s advice at the same instant.

His laughter against your mouth makes you want to start again. You tug gently at the end of his cravat. The knot gives way and your fingers find the warm skin of his throat. He closes his eyes. A whole room danced to this pulse tonight. You feel it quicken beneath your thumb.

“Lower?” he asks, his hand at your waist.`),
 t('« Je vais vous montrer. »','“Let me show you.”'),
 t(`Vous guidez sa paume jusqu’à votre hanche. Cette fois, il ne se trompe pas d’un pouce. Sa bouche suit le mouvement de votre tête quand vous la renversez, s’attarde sous votre oreille, descend lentement vers le creux de votre épaule.

Vous lui ouvrez la chemise. Il retient son souffle au premier contact de vos lèvres sur sa poitrine. Dans vos cheveux, ses doigts se resserrent puis se détendent. Vous sentez ses genoux céder un peu et vous l’entraînez sur le bord du lit.

« À vous de mener », dit-il.

Vous prenez tout votre temps. Dehors, le premier chariot du matin passe sur les pavés avant que vous songiez à lâcher sa main.`,`You guide his palm to your hip. This time he is not an inch out. His mouth follows as you tip your head back, lingering beneath your ear, travelling slowly down to the hollow of your shoulder.

You open his shirt. He holds his breath at the first touch of your lips on his chest. In your hair his fingers tighten, then relax. You feel his knees give a little and draw him to the edge of the bed.

“Your turn to lead,” he says.

You take all the time you like. Outside, the first cart of the morning rattles over the stones before you think of letting go of his hand.`)]
}
const mail=t(['','Vous aviez une longueur d’avance. J’en ai déclaré deux au pasteur. Il avait parié contre vous.','Le pasteur sait s’arrêter. À présent il ne sait plus repartir. Revenez.','Je vous laisse la cravate. J’irai la chercher si vous me le demandez.','J’ai réservé notre premier dimanche de mai. Ne dites rien à la grise. Elle viendrait.','Ruth réclame une augmentation. Je l’accepte à condition qu’elle nous laisse la grange après minuit.'],['','You won by a length. I told the parson it was two. He had backed against you.','The parson can stop. Now he cannot start again. Come back.','Keep the cravat. I will fetch it if you ask me to.','I have set aside our first Sunday in May. Don’t tell the grey. She would come along.','Ruth wants a raise. I agree on condition she leaves us the barn after midnight.']);
return {chapter,secrets,finales,prive,cover:39,
 hint:t(['La vente de la grise','Deux verres pleins','Le vieux cahier','Sous les planches','Sa partenaire','Une confidence à Ruth','La deuxième marche'],['The sale of the grey','Two full glasses','The old music book','Under the boards','His partner','A confidence shared with Ruth','The second step']),
 rule:t('Pour les dimanches, écoutez ce qu’il a confié à Ruth et répondez à sa demande sur le palier. Pour découvrir la cinquième fin, recueillez les sept confidences et repartez en mesure après le silence de Ruth.','For Sundays, listen to what he told Ruth and answer him on the stairs. For the fifth ending, collect all seven confidences and come back in on time after Ruth’s pause.'),
 thirdTitle:t('La diligence rouge','The Red Coach'),
 letter:r=>'<details><summary>'+t('Un billet de Heathcliff','A note from Heathcliff')+'</summary><p><i>'+mail[r.end]+'\n\nHeathcliff</i></p></details>',
 teaser:r=>t(['','Le péage a bien augmenté. On vous demande un souvenir pour passer.','La leçon du pasteur s’interrompt à l’arrivée du courrier.','Le paquet est noué avec une cravate noire identique à la vôtre.','Le premier dimanche de mai, la grise rentre seule.','Le jeudi de la Pentecôte, Ruth manque son premier bal.'],['','The toll has indeed gone up. They ask for a memory to let you cross.','The parson’s lesson stops when the mail arrives.','The parcel is tied with a black cravat identical to yours.','On the first Sunday in May the grey comes home alone.','On the Thursday of Whitsun, Ruth misses her first ball.'])[r.end]+'\n\n'+t(`La diligence rouge s’immobilise en plein milieu du pont. Le cocher vous reconnaît, soulève son chapeau et vous présente un billet pour York, déjà payé.

« Il y a erreur. Je n’ai pas réservé de place.

— Vous, non. Votre mari, oui. »

Le rideau de cuir se lève. Dans la voiture, Heathcliff est assis en face d’un inconnu qui porte à l’annulaire une bague gravée à vos initiales.

« Ah, dit Heathcliff. Vous allez enfin pouvoir nous présenter. »`,`The red coach stops in the middle of the bridge. The driver recognises you, lifts his hat and hands you a ticket to York, paid in full.

“There’s been a mistake. I haven’t booked a seat.”

“No. Your husband did.”

The leather blind rises. Inside, Heathcliff sits opposite a stranger wearing a ring engraved with your initials.

“Ah,” says Heathcliff. “At last you can introduce us.”`)
};
})();
