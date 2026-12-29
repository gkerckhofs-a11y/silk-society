'use strict';
// Une nuit sur la rue Royale. La morsure ne conditionne aucune fin.
function lazareScene(r,p){
 const i=+r.scene.slice(1),f=r.flags,has=k=>r.locks.includes(k);
 const id=n=>'Y'+String(n).padStart(2,'0');
 const sc=(timeLabel,title,body,...choices)=>({timeLabel,title,body,art:id(i),choices:choices.filter(Boolean)});
 const go=(text,a=0,c=0,k=0,key='',clue='')=>({next:id(i+1),text,a,c,locks:k?[k]:[],flags:key?[key]:[],clues:clue?[clue]:[]});
 const q=(id,label,ok,more={})=>({id,label,ok,...more});
 const test=(id,label,stat,dc,ok,fail,more={})=>q(id,label,ok,{stat,dc,fail,confidence:stat==='emp',imageTest:stat==='int',higher:stat==='aud',...more});
 const need=(v,why)=>({locked:v?false:why});
 const back='Quand on recule la petite aiguille, une voix sort de la montre. La grande ne commande que la sonnerie.';
 const bloom='Sur le pétale de Rose, deux noms et un mot. « Encore. » Il y a un an, au bal des Lucioles, Baptiste lui a demandé de l’épouser une seconde fois.';
 const cost='Chaque année, la grande horloge vole aux derniers amants qui se sont embrassés sous son cadran le souvenir de cette minute. Le cœur de Lazare en reçoit les battements.';
 const bottles='Les minutes s’accumulent dans les fioles de l’horloge. Le conduit bleu rejoint la cour. Le rouge descend vers la montre.';
 const bird='L’aile du colibri se soulève au chaud. Son bec s’engage dans la serrure. Il faut le tourner vers la fleur bleue, puis remonter le temps.';
 const loose='Détacher la chaîne avant le premier coup. La petite aiguille tournera alors librement.';
 switch(i){
 case 0:return sc('La Nouvelle-Orléans · Rue Royale','L’heure exacte',`L’homme qui vient de vous demander l’heure se tient sous une enseigne en lettres d’or.

LAZARE D’ESTANG · HORLOGER

Derrière lui, dans la vitrine, vingt-sept pendules vous donnent raison si vous décidez de rire.

— J’ai parié que je vous adresserais la parole avant que vous ne passiez ce coin de rue. J’espérais trouver mieux.

Il a des yeux d’un bleu presque blanc. Lorsqu’il sourit, une canine effleure le bord de sa lèvre. À La Nouvelle-Orléans, on dit que monsieur d’Estang a trente-cinq ans depuis le mariage de votre grand-mère. Et que son cœur ne bat qu’une minute par an, le soir du bal des Lucioles.

Le carton d’invitation est dans votre poche. C’est ce soir.`,
 q('A','« Combien avez-vous parié ? »',go('« Mes deux premières danses. » Il cherche votre nom sur un carnet qui ne contient que le vôtre.',5,2)),
 q('B','« Il vous reste trois pas pour me faire une meilleure proposition. »',go('Il fait un pas. « Soupez avec moi. » Un autre. « Dansez avec moi. » Au troisième, il s’arrête si près qu’il peut baisser la voix. « Voulez-vous sentir battre le cœur d’un vampire ? »',10,6,1,'THREE')),
 q('C','Lui indiquer la pendule la plus proche.',go('« Elle avance depuis votre arrivée. » Il rectifie l’aiguille. « Moi aussi, probablement. »',3,2)),
 test('D','« Un vampire qui rougit. Combien de temps cela dure-t-il ? »','aud',6,go('« Regardez-moi encore un peu. Nous allons le savoir. » Il ouvre la porte de sa boutique sans vous quitter des yeux.',11,5,1),go('Il vous montre le reflet de la lanterne rouge dans la vitre. « J’aurais préféré votre explication. »',4,1)));
 case 1:return sc('L’horlogerie','Soixante secondes',`Lazare pose deux doigts sur la face intérieure de votre poignet. Il vous tend le sien. Aucune pulsation. Sa peau est fraîche comme le marbre des cafés, en cette nuit de chaleur.

— À minuit, vous sentirez mon cœur battre. Une minute, comme le dit la rumeur. J’aimerais la passer avec vous.

Il vous confie sa montre d’or. Sous le verre, la grande aiguille est ornée d’une clochette. La petite porte une fleur bleue. Au dos, une serrure minuscule. Vous réparez les serrures des coffres du port. Il avait donc une seconde raison de guetter votre passage ce soir.`,
 q('A','« Le tarif de nuit est le double. »',go('« Deux minutes ? Vous me ruinez. » Il se penche pour vous montrer le mécanisme.',6,2)),
 test('B','Écouter le mécanisme en faisant lentement jouer la couronne.','int',7,go('Vous remontez d’une heure. Une voix de femme chuchote dans votre oreille. « Encore. » Lazare devient très pâle.',5,10,0,'REVERSE',back),go('La sonnerie tinte. Vous sursautez. Il vous rattrape par la taille avant que vous ne heurtiez une pendule de prix.',5,1)),
 q('C','Avancer la grande aiguille jusqu’à minuit.',go('La clochette se met à tinter. « Vous avez donc aussi hâte que moi ? » Il l’arrête d’un doigt.',7,0)),
 q('D','Reculer d’une heure la petite aiguille à la fleur.',go('« Encore. » Une voix de femme, si proche que vous vous retournez. Vous êtes seuls. Lazare referme sa main sur la montre. « Vous aussi, vous l’entendez. »',4,11,0,'REVERSE',back)));
 case 2:return sc('Le marché aux fleurs','Deux fois oui',`Sur le chemin du bal, Rose, la fleuriste, épingle un magnolia au revers de Lazare, à côté d’un colibri d’émeraude.

— Vous qui savez réparer les choses, monsieur d’Estang, vous ne sauriez pas ce que j’ai répondu à mon mari l’année dernière ?

Baptiste, son époux depuis quarante ans, a tenu à la redemander en mariage sous l’horloge de la cour. Ils se rappellent la question. Après, un grand blanc. Rose tire de son livre de comptes un pétale aplati entre deux pages.`,
 q('A','« Il n’a qu’à vous le redemander ce soir. »',go('« Il le fait chaque matin. Il voudrait savoir si la réponse a changé. » Elle rit. Lazare regarde le bout de ses bottes.',4,3)),
 test('B','Retrouver sous la lampe ce que Rose a écrit sur le pétale.','mys',6,go('Deux prénoms. Rose et Baptiste. Entre les deux, le mot « Encore ». Vous tendez la fleur à Lazare. Ses doigts tremblent un peu.',4,10,0,'ROSE',bloom),go('La lumière traverse le pétale. Il a gardé son parfum, à peine son encre.',2,3)),
 q('C','« Rose, si vous nous lisiez votre réponse ? »',go('« Rose. Baptiste. Encore. » La voix est exactement celle qui ferait tourner la tête à un homme après quarante ans de mariage. Lazare achète toutes les fleurs du panier.',5,10,0,'ROSE',bloom)),
 q('D','Proposer à Lazare une fleur à glisser dans vos cheveux.',go('Il prend un temps infini pour choisir l’endroit. Rose vous explique ensuite, les yeux rieurs, qu’un magnolia n’a jamais eu besoin d’autant de soins.',10,1)));
 case 3:return sc('Le passage des calèches','À l’abri',`Un orage éclate. Vous courez sous la marquise d’une remise. La pluie ruisselle du bord de votre chapeau jusque dans le col de Lazare.

— Si je m’approche encore, dit-il, nous serons tous les deux au sec.

Il a déjà fait la moitié du chemin. Il attend. Une goutte descend lentement le long de sa tempe blonde.`,
 q('A','« Vous avez mal calculé. » L’attirer encore un peu.',go('Vous remontez son col derrière sa nuque. « Pourtant je suis au sec », souffle-t-il. Vous lui montrez la goutte, du bout des lèvres. « Ah. Là. » Il tourne la tête, juste assez pour que votre prochain baiser tombe au coin de sa bouche.',14,6,2,'RAIN')),
 q('B','Lui proposer la place sous votre chapeau.',go('Il vous le prend, le retourne et verse un bon verre d’eau sur les pavés. « Lequel de nous deux a une autre idée ? »',6,4)),
 q('C','« Gardons cette distance pour l’instant. »',go('Il recule pour vous laisser le côté sec. Vous partagez un peu de silence et la première odeur de terre mouillée de la semaine.',0,9)),
 test('D','Lui demander s’il sent le moment précis où votre pouls s’accélère.','cha',7,go('Il effleure votre gorge de deux doigts. « Maintenant. » Vous secouez la tête. Vous avancez les lèvres à un souffle des siennes. « Maintenant. » Il capitule.',13,5,2,'RAIN'),go('« Au moment où l’orage a éclaté. » Vous lui assurez que le tonnerre n’y est pour rien. Il a la délicatesse de vous croire.',5,1)));
 case 4:return sc('Au bord du Mississippi','Un cœur à crédit',`Les roues d’un vapeur brassent l’eau brune. Lazare a perdu son sourire.

— Cette montre me vient de l’homme qui a fait de moi un vampire. Il m’a laissé le plaisir d’avoir un cœur. Il a oublié de m’expliquer qui paierait.

${f.REVERSE&&f.ROSE?'Vous rouvrez la montre. Même intonation. Même mot. La voix de Rose.':'Dans le boîtier, une voix répète un seul mot. « Encore. »'}

Il suit des yeux la lumière du vapeur.

— Je ne l’ai compris que le matin où Rose est entrée dans ma boutique.`,
 q('A','« Et ce soir, à qui le tour ? »',go('« À personne, si vous m’aidez. » Il vous montre la grande horloge qui domine les toits. Le bal a déjà commencé.',4,5)),
 q('B','« Qu’est-il arrivé à Rose et à Baptiste, exactement ? »',go('« Ils se sont embrassés sous le cadran, les derniers avant minuit. L’horloge a gardé leur minute. J’ai eu leurs battements. » Il vous tend la montre. « Ce soir, je voudrais la leur rendre. Et toutes les autres. »',5,13,3,'TRUTH',cost)),
 q('C','« Vous n’y êtes pour rien. »',go('« J’en suis moins sûr que vous. » Sa main cherche sa montre par habitude. C’est vous qui l’avez.',2,1)),
 test('D','Lui demander ce qu’il a fait de la minute de l’année dernière.','emp',7,go('« J’ai couru du fleuve à la maison pour entendre mon cœur galoper. Et ce sont deux autres personnes qui avaient perdu le souvenir de leur baiser. » Il vous raconte la suite sans rien omettre.',7,12,3,'TRUTH',cost),go('Il regarde le fleuve. « J’en ai profité. » Il ne vous dit rien de plus.',3,3)));
 case 5:return sc('L’envers du cadran','Le battement de trop',`Au-dessus du bal, dans la pièce qui abrite le mécanisme de l’horloge, l’air sent le cuivre chaud. Une mince chaîne d’or pend au plafond. Lazare y accroche sa montre pour vous montrer ce qu’elle fait.

Un battement de pendule. Un battement dans le boîtier. Sous votre pouce la petite aiguille résiste, comme la clef d’une porte dont on aurait poussé le verrou de l’intérieur.

— Si je laisse la montre en bas, personne ne perdra son baiser. Mais je ne pourrai rien rendre.`,
 q('A','Retirer le battant de la cloche.',go('Le silence est parfait. Pourtant le boîtier palpite toujours dans votre main. Vous remettez le battant à sa place.',1,4)),
 test('B','Examiner la tension des maillons à la lueur de sa lampe.','int',7,go('La chaîne actionne une petite dent d’arrêt. Vous montrez à Lazare comment la libérer. Il s’émerveille assez imprudemment de votre habileté avec les attaches.',7,8,0,'CHAIN',loose),go('Le reflet chatoyant de l’or vous empêche de distinguer le jeu des maillons.',1,2),p.access==='monocle'?{bonus:1,reason:'Monocle'}:{}),
 q('C','Décrocher la montre. Éprouver la petite aiguille une seconde fois.',go('Libre. La chaîne sert de verrou. « Avant le premier coup, vous me détacherez », dit Lazare. Puis il ajoute, après un regard amusé, « Enfin, ma montre. »',6,10,0,'CHAIN',loose)),
 q('D','« Portiez-vous cette chaîne le soir où vous êtes mort ? »',go('« J’avais une cravate verte et une excellente opinion de moi-même. » Il écarte son col. « Seule la cravate a souffert. »',9,2)));
 case 6:return sc('La galerie des heures','Une bouche contre le verre',`Il écarte une portière. Des centaines de fioles luisent dans des rangées de velours vert. À l’intérieur de chacune, une luciole d’or bat des ailes.

Lazare en cueille une et la tient contre votre oreille. Un éclat de rire de femme. Le froissement d’une jupe. Puis, sans que vous sachiez tout à fait comment, le bruit infiniment indiscret d’un baiser.

— Voilà où cette machine garde les minutes qu’elle vole aux amoureux. Mon plus vieux pensionnaire a connu les premiers pavés de cette rue.

Deux tubes de verre courent au-dessus des fioles, un bleu et un rouge.`,
 q('A','Écouter le plus ancien des baisers.',go('On renverse une chaise. Puis une autre. « Ils venaient de se rencontrer », précise Lazare d’un air rêveur.',8,1)),
 q('B','Lui demander laquelle est à lui.',go('« Je n’ai jamais embrassé personne sous ce cadran. » Il vous observe par-dessus le flacon. « Une prudence qui date de quelques siècles et me pèse depuis une petite heure. »',9,4)),
 test('C','Suivre le mouvement de l’air dans les deux conduits.','mys',7,go('Le parfum des magnolias entre par le bleu. Dans le rouge, le souffle du balancier fait frémir la chaîne de la montre. Vous dessinez le circuit dans la poussière.',6,10,4,'TUBES',bottles),go('Votre souffle couvre le verre de buée. Deux petites cornes apparaissent dans votre reflet. Lazare a le doigt encore posé sur la vitre.',4,3)),
 q('D','Confier la lampe à Lazare et suivre les tubes jusqu’au mur.',go('Le rouge aboutit à la chaîne. Le bleu s’ouvre sur le balcon. Vous écartez le lierre. La cour apparaît à vos pieds, pleine de jupons et de lumières.',5,11,4,'TUBES',bottles)));
 case 7:return sc('Au balcon','Le goût du magnolia',`La pluie a cessé. Lazare se penche au-dessus de votre épaule pour regarder la cour. En bas, les musiciens accordent leurs instruments. Dans la vitre vous ne voyez que votre propre visage, les paupières à demi closes.

— Je ne voudrais pas vous laisser croire que je suis occupé à admirer la vue.

${f.RAIN?'Vous retrouvez au bord de sa bouche le pli qu’y a laissé votre premier baiser.':'Il s’appuie à la balustrade. De la main gauche, il vous laisse toute la place de passer.'}

— Ce que vous avez entendu dans la fiole… Est-ce que cela vous a donné la même idée qu’à moi ?`,
 q('A','« J’aimerais rester ici un peu. Donnez-moi la main. »',go('Il glisse ses doigts entre les vôtres. La musique part trop vite. Vous vous mettez d’accord sur un rythme plus lent, pouce contre pouce.',7,11,5,'SLOW')),
 q('B','« Vérifions. Ici, à l’abri du cadran. »',go('« Ici ? » Il effleure votre joue. Vous secouez la tête. « Ici ? » Sa bouche frôle votre cou. Vous lui prenez le visage entre les mains. Quand vos lèvres se trouvent enfin, son dos rencontre le volet avec un bruit qui fait lever les yeux de tout l’orchestre.',15,7,5,'KISS')),
 q('C','« Pour ce soir, j’aimerais m’en tenir à votre amitié. »',go('« Voilà qui me donne le droit de vous demander un service entre amis. » Il vous tend un mouchoir. « J’ai du vert-de-gris sur le nez, n’est-ce pas ? » Vous lui enlevez une tache minuscule.',0,10,0,'PALS')),
 test('D','Lui proposer un baiser aussi discret que possible.','rus',7,go('Vous tirez le volet. La bouche de Lazare a un goût de sel. Il vous embrasse une seconde fois, beaucoup moins discrètement.',14,7,5,'KISS'),go('Une corde lâche et le store remonte d’un coup. Rose, en bas, vous adresse les deux pouces levés. Vous vous cachez l’un derrière l’autre.',5,5)));
 case 8:return sc('L’établi','La clef vivante',`Le colibri de la boutonnière de Lazare est tombé sur l’établi. Vous reconnaissez au bout de son bec trois petites encoches. Chacune correspond à une gorge de la serrure de la montre.

L’oiseau entre parfaitement. Impossible de tourner. Une de ses ailes repose contre le bord du boîtier.

— J’ai usé trois pinces sur cette satanée bestiole.

Vous tâtez le métal. Il est aussi froid que les doigts de son propriétaire.`,
 q('A','Réchauffer le colibri dans le creux de vos mains.',go('L’aile se soulève, découvrant une fleur d’émail bleu. À l’intérieur du couvercle, un oiseau gravé vole à reculons. « En deux minutes, dit Lazare, vous venez de me rendre trois pinces et vingt ans de ma vie. »',6,10,0,'BIRD',bird)),
 q('B','Tirer doucement sur l’aile avec la quatrième pince.',go('L’oiseau garde son secret. À votre grand soulagement, la quatrième pince survit.',2,2)),
 test('C','Chercher le ressort sous le plumage d’émail.','int',7,go('Au contact prolongé de votre paume, le ressort se détend. L’aile découvre une fleur bleue. Au revers, le dessin d’un colibri vole à reculons.',6,9,0,'BIRD',bird),go('Lazare a laissé de minuscules traces de pince sur le dos de l’oiseau. Le reste est parfaitement lisse.',1,4)),
 q('D','« Vous avez vraiment fabriqué cette chose ? »',go('« Je fabrique des coucous. Ils ont la courtoisie de dire l’heure et de rentrer chez eux. » Vous le faites rire en imitant le plus proche.',6,4)));
 case 9:{
 const turn=go('Vous tournez l’oiseau vers la fleur bleue. Un déclic. La première fiole s’éclaire. « Encore », murmure Rose dans la pièce déserte. Sa minute est tout près de retrouver le chemin de la cour.',6,10,0,'BLUE','Le colibri a ouvert le retour vers la cour. Il reste à libérer la petite aiguille.');
 return sc('Onze heures trois quarts','Choisir une rive',`Deux fleurs encadrent la serrure. L’une rouge, l’autre bleue. Une seule peut recevoir le bec du colibri. Lazare pointe du doigt le cylindre de verre.

— Si vous envoyez ces minutes dans ma montre, mon cœur battra aussi longtemps qu’il restera une seule luciole. J’avais dix-sept raisons de me taire sur ce point.

— Et la dix-huitième ?

${f.PALS?'« Je voulais que vous en sachiez assez pour me dissuader de le faire. »':'« Je vous ai vu regarder ma bouche. »'}`,
 q('A','« À vous de choisir. » Lui rendre la montre.',go('Il ferme le couvercle. « J’ai déjà profité de ce que je ne comprenais pas. Je ne le referai pas les yeux ouverts. » Il met sa montre à l’abri.',3,5)),
 q('B','Diriger le bec vers la fleur rouge.',go('Une goutte d’or remonte vers la montre. Lazare retire la clef avant qu’elle ne l’atteigne. « Dans ce sens-là, c’est moi qui prends tout. »',5,-3)),
 q('C','Faire pivoter le colibri vers le conduit de la cour.',turn,need(f.BIRD&&f.TUBES,'L’aile du colibri et le trajet des fioles')),
 test('D','Trouver, au parfum de la pluie, le chemin du retour.','mys',8,turn,go('Les deux fleurs sentent la même huile fine. Lazare fourre la montre dans sa poche. « Il faudra trouver une autre soirée pour essayer. »',2,2),f.BIRD||f.TUBES?{bonus:1,reason:'Le circuit de l’horloge'}:{}));
 }
 case 10:return sc('Sur le toit','Une danse à crédit',`Les invités ont gagné la cour. Dans quelques minutes, chaque couple ira s’embrasser au pied de la grande horloge. Lazare a fait fermer le passage par deux fauteuils et une contrebasse. Il vous tend la main.

— J’ai un petit problème avec les valses. J’ai toujours compté les temps sur le cœur de la personne que je tiens. ${has(5)?'Le vôtre va beaucoup trop vite pour les musiciens.':'Le vôtre a l’air de préférer la polka.'}

Derrière les tuiles le Mississippi brille comme une lame.`,
 q('A','« Nous pourrions bien en garder une. Une toute petite minute. »',go('Il cherche parmi les danseurs. « Laquelle ? » Vous renoncez à choisir.',6,-2)),
 q('B','Lui montrer comment compter sur ses doigts.',go('Il est excellent élève. Il fait même le tour de la cheminée sans vous marcher sur les pieds.',4,6)),
 test('C','Lui apprendre à suivre le mouvement de vos épaules, les yeux fermés.','cha',7,go('Il vous suit d’abord de très près, puis s’arrête. « Je voudrais recommencer demain. Vous aussi ? » Vous reprenez depuis le début pour lui donner votre réponse.',11,8,0,'DANCE'),go('La girouette vous coiffe d’un coq en fer-blanc. Lazare vous en débarrasse en riant.',4,2)),
 q('D','« Essayons sans compter. Vous me suivez ? »',go(f.PALS?'Vous inventez une danse à cinq temps. La contrebasse ne s’en remettra pas.':'Sa main se pose au creux de vos reins. Il se trompe dès le premier tour. Au deuxième, vous comprenez qu’il le fait exprès, pour le plaisir de vous rattraper. Au troisième, vous oubliez de rétablir la distance.',12,9,0,'DANCE')));
 case 11:{
 const freed={...go('Le son monte de la cour comme un grand froissement d’ailes. Par centaines, les lucioles jaillissent du tube bleu. L’une d’elles se pose sur les lèvres de Rose. « Encore ! » crie Baptiste, et sa femme l’embrasse sous une pluie d’étincelles. Les autres lumières partent à la recherche de leurs amants. Certaines filent bien au-delà du fleuve.',8,12,0,'HOME'),win:true};
 const safe=go('Lazare décroche la montre juste à temps et l’enferme dans son poing. La minute passe. Les fioles restent pleines, mais aucune ne s’allume de plus. « Je vais avoir besoin de vous une autre nuit. »',3,5);
 return sc('Minuit','Un seul tour',`Lazare raccroche la montre à la chaîne pour l’aligner sur le cadran. La pointe de la petite aiguille arrive au sommet de sa course.

${f.BLUE?'Dans la galerie, des ailes battent déjà contre le verre.':'Le colibri n’a pas encore ouvert la voie. Vous avez le temps d’un dernier essai.'}

À travers un interstice vous apercevez Rose et Baptiste, tendrement enlacés contre la contrebasse. Le marteau se lève. Lazare vous regarde.`,
 q('A','Décrocher la montre et attendre que passe la minute.',safe),
 q('B','Libérer la chaîne. Reculer la petite aiguille d’un tour.',freed,need(f.CHAIN&&f.REVERSE&&f.BLUE,'Le verrou, l’aiguille et le retour vers la cour')),
 q('C','Laisser Lazare emporter la montre loin du cadran.',{...safe,text:'Lazare dévale l’escalier. Quand il revient, la montre est dans sa poche, les fioles fermées. Personne n’a perdu de baiser cette nuit. Il vous confie l’oiseau. « Je vous garde une place à l’établi. »'} ),
 test('D','Faire jouer d’un seul geste la chaîne, l’oiseau et la couronne.','rus',8,freed,safe,f.BLUE?{bonus:1,reason:'La voie est ouverte'}:{}));
 }
 case 12:{
 if(f.PALS)return sc('Le balcon désert','Une affaire de famille',`Rose monte à l’étage, précédée par tout un panier de magnolias. ${r.won?'Elle vous embrasse sur les deux joues. « Il a pleuré exactement comme la première fois. »':'Elle vous assure que Baptiste vient de lui poser la question pour la quarantième fois. Elle a dit oui, par acquit de conscience.'}

« Qui s’occupera de remonter cette maudite horloge ? »`,
 q('A','Inscrire votre nom et celui de Lazare.',go('Rose vous confie le double de la clef. Lazare proteste pour le principe.',0,11,6)),
 q('B','Demander à Rose de choisir les horaires.',go('« Pas avant midi. » Lazare obtient un aménagement pour cause de décès ancien.',0,8)),
 q('C','« J’ai un associé qui ne dort jamais la nuit. »',go('Lazare pose la main sur le cœur et salue jusqu’à terre.',2,9)),
 q('D','Proposer de la convertir en nichoir.',go('« Pour les oiseaux de nuit ? » demande Lazare.',0,6)));
 const vow=go('Vous lui prenez la main. « Vous me manquez déjà », dit-il enfin. Il a prononcé la phrase les yeux baissés. « C’est ridicule. Vous êtes encore là. » Vous remontez doucement son menton. Sa bouche vient chercher la vôtre.',10,14,6,'STAY');
 return sc('Sur le balcon','Une minute ordinaire',`${r.won?'Une dernière luciole s’éloigne au-dessus des toits.':'En bas, les musiciens rangent leurs archets.'} Lazare prend appui sur la balustrade. Vous cherchez à son poignet la pulsation promise. Rien.

— Je me figurais qu’en retrouvant un pouls je saurais quoi vous dire.

Il tourne la main dans la vôtre. ${has(5)?'La fenêtre éclaire le creux de sa gorge. Vous voyez combien il lui en coûte de défaire ses doigts des vôtres.':'Un peu de poudre d’or est restée sur son pouce.'}

— Ce qui me fait peur, c’est la soixante et unième seconde. Celle où vous n’avez plus aucune raison de rester.`,
 q('A','Attendre une minute entière, sa main dans la vôtre. « Et maintenant ? »',vow),
 q('B','« Une autre année, peut-être. »',go('« Oui. Une autre année. » Il regarde les pavés sécher. Pour la première fois de la soirée vous n’arrivez plus à le faire sourire.',1,2)),
 test('C','Lui confier ce qui vous ferait, vous, redouter l’aube.','emp',7,{...vow,text:'« J’ai peur de repasser demain dans votre rue et que vous ne me demandiez plus l’heure. » Il pose son front contre le vôtre. « Je vais avoir besoin d’une montre beaucoup moins fiable. »'},go('Le mot que vous cherchez se dérobe. Il enveloppe votre main des deux siennes. « Je connais cette difficulté. »',4,6)),
 q('D','« Essayez toujours de me faire changer d’avis. »',go('« Je pourrais vous faire perdre une heure. Deux, en me donnant un peu de mal. » Ses lèvres s’attardent au creux de votre poignet. Il garde ses autres raisons pour lui.',12,1)));
 }
 case 13:{
 if(f.PALS)return sc('Au petit salon','Les affaires reprennent','Lazare a dessiné l’enseigne d’une maison qui ferait à la fois les montres et les serrures. Vous remarquez qu’il vous a attribué une excellente place.',...['Garder les initiales enlacées.','Choisir le colibri pour emblème.','Suggérer un coucou pour la vitrine.','Réserver un coin de la boutique à Rose.'].map((s,j)=>q('ABCD'[j],s,go('Vous passez le reste de la nuit à faire et défaire des plans. La boutique possède à présent trois vitrines et un jardin d’hiver.',0,7))));
 const yes=(text,key)=>go(text,12,10,5,key);
 return sc('Derrière les persiennes','La pointe d’une dent',`Le vent du fleuve gonfle les rideaux. ${has(5)?'Lazare s’est débarrassé de son gilet. Chaque fois que la brise tend le lin contre son ventre, vous perdez un mot de la conversation. Il s’en aperçoit et reprend très obligeamment depuis le début.':'Lazare ouvre tout grand la porte du balcon.'}

— On vous a peut-être dit qu’il suffisait que je vous embrasse pour que vous deveniez comme moi. Si c’était vrai, la rue Royale aurait de sérieux problèmes de voisinage.

Il rit. La petite pointe blanche reparaît.

— Un baiser et une morsure sont deux plaisirs bien différents. Le second demande qu’on le choisisse. Le premier aussi, d’ailleurs.`,
 q('A','« J’aimerais essayer la morsure, ici, au poignet. Une seule fois. »',yes('« Dites-moi quand. » Vous faites courir votre poignet sur sa joue jusqu’à ses lèvres. « Maintenant. » Une pointe de feu, très brève. Il se retire au premier frisson. Le reste de la nuit vous pourrez encore sentir, à cet endroit précis, la fraîcheur du baiser qu’il y a déposé ensuite.','BITE')),
 q('B','« Je voudrais en rester à une amitié. »',go('« Entendu. » Il va chercher deux verres de limonade et vous livre enfin le nom de la personne qui, ce soir, avait misé sur sa timidité. Rose, évidemment.',0,8,0,'PALS')),
 q('C','« Pas de morsure. Et pour le baiser, laissez-moi commencer. »',yes('Il vous laisse tout le temps d’approcher. Vous frôlez sa lèvre du pouce. La pointe de sa dent se cache dans un sourire. Quand vous l’embrassez, sa main se referme sur le rideau et toute une rangée d’anneaux file le long de la tringle.','SILK')),
 q('D','« Tenez-moi un peu dans vos bras. Pour le reste, nous verrons. »',yes('Il vous ouvre les bras. Sa joue se pose contre votre tempe. Des pas sur le trottoir, un cheval qui s’ébroue, la main de Lazare qui décrit des cercles entre vos épaules. Tout devient précieux.','GENTLE')));
 }
 case 14:{
 const close=!f.PALS&&has(5)&&r.a>=54&&r.c>=38;
 const love=close&&has(3)&&has(6)&&f.DANCE&&r.a>=72&&r.c>=67;
 const rare=love&&r.won&&[1,2,4].every(has)&&f.ROSE&&f.BIRD&&f.BLUE&&r.a>=85&&r.c>=80;
 const finish=(end,endTitle,text,epilogue,privateText)=>({end,endTitle,text,epilogue,...(privateText?{privateText}:{})});
 const part=finish(1,'La bonne heure','Vous posez la montre au milieu des autres. Lazare vous raccompagne sous la marquise et vous indique l’heure exacte.','Le lendemain soir, vous repassez devant la vitrine. Pour la première fois depuis que vous habitez la ville, les vingt-sept pendules donnent la même heure.');
 const friend=finish(2,'La boutique des insomniaques','« Vous travaillez de jour, je prends la nuit. Et nous partageons le petit déjeuner. » Lazare a déjà sorti l’encrier.','Le seul commerce de la rue Royale où faire ouvrir un coffre à trois heures du matin devient vite une adresse recherchée. Curieusement, les demandes sont plus nombreuses les soirs où Lazare tient le comptoir.');
 const touch=f.BITE?'Il vous demande votre poignet. Vous le lui donnez. Cette fois ce sont vos lèvres qui se posent sur sa peau, exactement au même endroit.':f.GENTLE?'Il vous tient longtemps contre lui. C’est vous qui demandez, d’un doigt sur sa joue, qu’il tourne la tête pour un baiser.':'Il sourit. « J’ai beaucoup aimé votre façon de commencer. » Vous reprenez donc depuis le début.';
 const night=finish(3,'Tant que le café est chaud','Il retourne la pancarte de la boutique. « Je ne sais pas à quelle heure nous ouvrirons. » Vous posez la main sur la sienne. « À la prochaine pluie. »','Vous quittez l’horlogerie sous une averse tiède. Depuis ce matin-là, vous avez toujours dans votre atelier une place pour une pendule en panne quand le ciel se couvre.',touch+'\n\nEn reculant, Lazare rencontre un fauteuil de velours. Il s’y laisse tomber et vous entraîne sur ses genoux. Vous vous penchez pour l’embrasser, un genou de chaque côté de ses hanches. « C’est le fauteuil qui grince », murmure-t-il. Vous lui demandez très doucement de vous en donner la preuve.');
 const bond=finish(4,'Les soirs de fermeture','« Demain, dès le premier réverbère. » Il accroche le colibri à votre col. À la chaleur de votre peau, la petite aile s’ouvre.','Vous vous retrouvez tous les soirs devant la boutique. À la troisième semaine, Rose installe pour vous un banc sous le magnolia. À la quatrième, elle le tourne discrètement vers le mur.','Le magnolia qu’il tenait à la main s’effeuille quand vous le prenez par la taille. Un pétale a glissé dans l’ouverture de sa chemise. « Je vais le chercher ? » Il acquiesce.\n\nVous l’entendez inspirer au moment où vos doigts atteignent le creux de sa poitrine. « Il me semblait que vous n’aviez pas besoin de respirer. »\n\n« Moi aussi. »');
 const best=finish(5,'La soixante et unième seconde','Vous posez la montre à plat sur le comptoir et l’arrêtez. « Voilà. À présent nous avons tout le temps. » Il vous épingle le colibri. Son aile vous chatouille la gorge. « Bon sang, dit Lazare. Je crois que je suis jaloux d’un oiseau. »','Au bal suivant, Lazare vous conduit sous la grande horloge. Le premier coup de minuit sonne. Il vous embrasse. Au dernier, Rose vous demande ce que vous faites encore là.\n\n« Nous vérifions quelque chose. »\n\nVous vous souvenez de chaque seconde. Surtout de celle qui vient après.',touch+'\n\nLe jour trace une fine rayure d’or en travers de sa chemise ouverte. Vous la suivez des lèvres. Lazare tend le bras au-dessus de vous pour fermer le volet. « Un instant », dites-vous. La lumière descend le long de son ventre à mesure qu’il se penche. Sa main manque le loquet.\n\nQuand il le trouve enfin, vous êtes à l’abri du jour, le front contre sa poitrine. Sous votre joue, un coup sourd. Vous relevez la tête.\n\n« Je sais », souffle-t-il.\n\nUn deuxième.');
 const soft=r.c>=36?{...friend,text:'« J’aimerais vous revoir à mon établi. Vous me manquez déjà, mais j’ai besoin de vous connaître encore un peu. » Il vous propose de faire équipe.'}:part;
 const leave=q('C','Lui rendre sa montre et quitter la rue Royale.',part);
 const pals=q('E','Lui proposer de partager un atelier, entre amis.',friend);
 const body=`Le boulanger d’en face ouvre sa porte. Les premières odeurs de café à la chicorée montent de la rue. Lazare, de retour à son comptoir, a remis sa veste. ${r.won?'Dans la vitrine, une fiole vide contient à présent un pétale de magnolia.':'Sur l’établi, vous avez laissé une place pour la montre à réparer.'}

${f.PALS?'« Que diriez-vous de louer la boutique à côté de la mienne ? »':'« Supposons que vous passiez ici demain. J’aurai trois pas pour vous parler. Qu’est-ce que vous aimeriez que je vous demande ? »'}`;
 if(f.PALS)return sc('Les volets clos','Une adresse',body,q('A','« Une porte entre les deux ateliers, alors. »',friend),q('B','« Partageons déjà les frais du café. »',friend),leave,q('D','Négocier un bail pour la semaine.',friend),pals);
 return sc('Les volets clos','Trois pas',body,
 q('A','« Demandez-moi l’heure. J’aimerais vous rencontrer tous les jours. »',rare?best:love?bond:soft),
 q('B','« Si je suis libre demain soir. Et je vous dirai oui. »',love?bond:soft),leave,
 q('D','« Ce matin, je vous veux pour moi. Demain, nous serons libres. »',close?night:soft),pals);
 }
 default:throw Error('Heure inconnue dans la boutique de Lazare.');
 }
}
