'use strict';
const STATS={cha:'Charme',int:'Intelligence',aud:'Audace',rus:'Ruse',emp:'Empathie',mys:'Mystère'};
const keys=Object.keys(STATS);
const houses={
 Valrose:['Tout commence par un regard.',{cha:2,emp:1},'Parfum de rose de Damas','+1 en tête-à-tête intime'],
 Vesper:['Chaque secret a son prix.',{rus:2,int:1},'Clé d’or','Ouvre certains coffres et tiroirs'],
 Montclair:['La fortune aime ceux qui osent.',{aud:2,cha:1},'Chevalière du lion','+1 en Audace face à un rang supérieur'],
 Bellamy:['L’esprit précède le désir.',{int:2,rus:1},'Lunette de cristal','Examinez les indices comme avec un monocle'],
 Clairval:['Les cœurs s’ouvrent à qui sait écouter.',{emp:2,mys:1},'Médaillon de nacre','Une relance gratuite pour une confidence'],
 Ravenshade:['La vertu a ses secrets.',{mys:2,aud:1},'Perle noire de Venise','+1 en Mystère après minuit']
};
const profiles=[
 ['Libertin','Je faisais rire la table d’honneur.',{cha:3,aud:2,mys:1}],
 ['Énigmatique','J’attendais qu’on vienne à moi.',{mys:3,rus:2,int:1}],
 ['Romantique','Je tenais compagnie à qui restait seul.',{emp:3,cha:2,int:1}],
 ['Stratège','Je cherchais qui avait placé les invités.',{int:3,rus:2,emp:1}],
 ['Tentateur','J’invitais la personne qu’on m’interdisait.',{cha:2,mys:2,aud:2}],
 ['Équilibré','Je changeais de tactique à chaque danse.',{cha:1,int:1,aud:1,rus:1,emp:1,mys:1}]
];
const locks=['Curiosité','Passion','Confiance','Secret','Désir','Vulnérabilité','Abandon'];
const arcana=['La Tour','Le Diable','La Lune','La Justice','L’Étoile','L’Impératrice','Le Soleil','Le Monde'];
const endings=['','Séparation','Complicité','Nuit de passion','Amour','Amour exceptionnel'];
const forbiddenEnds=['','La fuite','La morsure fatale','Une nuit au château','L’amour d’un immortel','L’éternité à ses côtés'];
const labelsFor=id=>id==='D'?forbiddenEnds:endings;
const canMeetC=p=>!!p.runs.C||storyIds.some(id=>p.earned[id+'heart']);
const storyIds=['E','B','D','C','M','H','G','S','R','N','J','K','L','P','V','F','X','Y','T','O','A'];
const stories={
 A:{"name":"Adèle Baptiste","short":"Adèle","gender":"women","place":"La Nouvelle-Orléans","setting":"Le théâtre des Trois-Arches","portrait":"A00","shelf":"legends","gift":"gardenia","difficulty":"2/5","grade":"Accessible","title":"La loge aux gardénias","hint":"Adèle remplit une salle entière chaque soir. Pour son premier matin de congé, elle aimerait remplir la chaise en face d’elle.","quote":"On me réclame toujours une chanson de plus. Vous pourriez, pour changer, me demander ce que je prends au petit déjeuner.","note":"La Nouvelle-Orléans. Vous dessinez pour le journal du soir. Adèle Baptiste, 32 ans, chanteuse à la voix de velours, voudrait que vous rendiez vos deux places de première. Elle compte bien vous garder dans les coulisses."},
 O:{"name":"Othello","short":"Othello","gender":"men","place":"Venise","setting":"Le carnaval et les verreries de Murano","portrait":"O00","shelf":"legends","gift":"leone","difficulty":"3/5","grade":"Intermédiaire","title":"La gondole sans ombre","hint":"Vous avez dix minutes pour découper le profil du général. Il en emploie neuf à vous regarder de face.","quote":"Je vous offre mon profil gauche. Pour le droit, il faudra venir me voir dimanche. Je joue la lune dans une comédie.","note":"Une rencontre librement inspirée de l’Othello de William Shakespeare. À Venise, vous découpez des silhouettes au bal du carnaval. Un faux général donne un ordre aux bateliers de Murano. Le vrai, 39 ans, vous propose de le suivre en gondole."},
 T:{"name":"Le capitaine Nemo","short":"Nemo","gender":"men","place":"Océan Indien","setting":"À bord du Nautilus","portrait":"T00","shelf":"legends","gift":"sextant","difficulty":"4/5","grade":"Difficile","title":"Le phare englouti","hint":"Nemo a promis de vous ramener à terre au lever du jour. Il vous reste une nuit pour lui donner envie de descendre à quai avec vous.","quote":"J’ai fait trois fois le tour du monde. Pour les six pas qui me séparent de votre porte, j’ai dû m’y reprendre à quatre fois.","note":"Vous restaurez les lentilles des phares. Au large des côtes de l’Inde, un feu brille encore sous les eaux. Nemo, 43 ans, vous propose une plongée à deux. Dans le grand salon du Nautilus, un couvert vous attend depuis trois escales."},
 Y:{name:'Lazare d’Estang',short:'Lazare',gender:'men',place:'La Nouvelle-Orléans',setting:'L’horlogerie de la rue Royale',portrait:'Y00',shelf:'forbidden',gift:'hummingbird',difficulty:'4/5',grade:'Difficile',title:'La minute volée',
  hint:'Une fois par an, le cœur de ce vampire bat pendant une minute. Cette nuit, il aimerait la passer avec vous.',
  quote:'J’ai soixante secondes de cœur par an. Je crains de les passer toutes à regarder votre bouche.',
  note:'La Nouvelle-Orléans, par une nuit de bal. Lazare d’Estang, horloger vampire au visage de trente-cinq ans, vous propose un rendez-vous sous la grande horloge. La morsure est facultative. Vous pouvez gagner son cœur sans lui offrir votre sang.'},
 X:{name:'Le marquis de Sade',short:'Sade',gender:'men',place:'Provence',setting:'Le théâtre privé du marquis',portrait:'X00',shelf:'forbidden',gift:'quillruby',difficulty:'4/5',grade:'Difficile',title:'La clause écarlate',
  hint:'Le marquis prétend avoir prévu chacune de vos réponses. Une nuit pour lui faire oublier son texte.',
  quote:'Je vais vous donner un ordre. Le plaisir que je prendrai à vous voir me désobéir m’inquiète déjà.',
  note:'Fiction libertine entre adultes. Dans son théâtre privé, le marquis vous propose un jeu de domination consenti. Vous pouvez commander, lui laisser la main ou jouer sans ordres. « Assez » met fin au jeu de pouvoir sans compromettre la conquête.'},
 F:{name:'Louise',short:'Louise',gender:'women',place:'Spa',setting:'Le Grand Hôtel',portrait:'F00',shelf:'legends',gift:'lilacsprig',difficulty:'1/5',grade:'Facile',title:'La chambre aux cent étoiles',
  hint:'Louise vous confie la clef d’une chambre qui ne figure sur aucun plan du Grand Hôtel.',
  quote:'J’ai une chambre libre pour cette nuit. Un seul défaut, je n’ai pas encore réussi à lui mettre un plafond.',
  note:'Louise, 28 ans, femme de chambre au Grand Hôtel, rêve de tenir sa propre pension. Pour sa première nuit sur les toits de Spa, c’est vous qu’elle invite à la rejoindre après son service.'},
 V:{name:'Le lieutenant Adrien de Valsay',short:'Adrien',gender:'men',place:'Spa',setting:'Le bal des hussards',portrait:'V00',shelf:'legends',gift:'cornflower',difficulty:'1/5',grade:'Facile',title:'Le gant du lieutenant',
  hint:'Pour vous aborder, ce bel officier vous rapporte un gant que vous auriez perdu. Vous portez déjà les deux.',
  quote:'J’avais préparé trois façons de vous aborder. Vous venez d’assister à la meilleure.',
  note:'Adrien de Valsay, 31 ans, lieutenant de hussards, a déjà un faible pour vous. Un sourire, une taquinerie ou un peu de franchise suffisent pour faire le premier pas. Vous aurez plusieurs occasions de vous rattraper.'},
 L:{name:'Leyla',short:'Leyla',gender:'women',place:'Bosphore',setting:'Le harem des Deux Rives',portrait:'L00',shelf:'legends',gift:'attar',difficulty:'2/5',grade:'Accessible',title:'Les délices du harem',
  hint:'Parmi cent poignets parfumés, Leyla prétend reconnaître le vôtre les yeux fermés. Osez la prendre au mot.',
  quote:'Donnez-moi votre poignet. L’autre. Celui-ci, vous l’avez préparé pour moi.',
  note:'Leyla, 32 ans, courtisane et parfumeuse, a parié qu’à minuit les dames du harem ouvriraient leurs ombrelles sous un ciel sans nuages. Vous avez une soirée pour inventer avec elle le parfum de la pluie.'},
 P:{name:'Le capitaine Gabriel Sorel',short:'Gabriel',gender:'men',place:'Caraïbes',setting:'À bord de L’Indocile',portrait:'P00',shelf:'legends',gift:'seaglass',difficulty:'2/5',grade:'Accessible',title:'Le dernier baiser du pirate',
  hint:'Vous êtes sa captive. Sur votre affiche, il est condamné à mort. Il a surtout des objections sur son portrait.',
  quote:'Vous m’avez fait pendre sur toutes les affiches de Sainte-Luce. J’espère au moins que vous m’avez réservé une bonne place.',
  note:'Vous incarnez une peintre de décors de 29 ans, captive du capitaine pirate Gabriel Sorel, 35 ans. Vous serez libre au prochain port. D’ici là, lequel de vous deux fera le premier pas ?'},
 K:{name:'Le sultan Nadir',short:'Nadir',gender:'men',place:'Bosphore',setting:'Le palais des Deux Rives',portrait:'K00',shelf:'legends',gift:'opallamp',difficulty:'3/5',grade:'Intermédiaire',title:'Les lanternes du Bosphore',
  hint:'Tout le palais s’incline à son passage. Vous seul connaissez le prix qu’il paierait pour une traversée incognito.',
  quote:'J’ai deux cents invités, un palais illuminé et une seule envie. Voulez-vous m’aider à manquer ma propre fête ?',
  note:'Nadir, 36 ans, règne sur un royaume imaginaire du Bosphore. Sa fête condamne les gens du port à passer la nuit sur la mauvaise rive. Qui prendra le risque de le lui dire ?'},
 J:{name:'Lord Julian Ash',short:'Julian',gender:'men',place:'Londres',setting:'Concert chez Lord Wycliffe',portrait:'J00',shelf:'books',gift:'tuningkey',difficulty:'4/5',grade:'Difficile',title:'La valse à quatre mains',
  hint:'Julian vous a réservé la dernière valse. Au premier tour de piste, il vous demande de la lui voler.',
  quote:'Si je vous marche sur le pied, faites un scandale. J’ai grand besoin que tout le monde se tourne de notre côté.',
  note:'Ce soir, une valse sera vendue aux enchères sous le seul nom de Julian Ash. Le compositeur sourd compte sur vous pour retrouver le nom qui manque avant que le marteau tombe.'},
 R:{name:'La marquise de Merteuil',short:'Madame de Merteuil',gender:'women',place:'Paris',setting:'Salon de la marquise',portrait:'R00',shelf:'legends',gift:'sealring',difficulty:'5/5',grade:'Expert',expert:true,title:'La lettre de trop',
  hint:'La marquise rêvait d’une heure avec vous. À en croire le billet qui circule au bal, elle l’a payée dix louis.',
  quote:'Venez ce soir. J’ai dit de vous un bien fou. Vous aurez à peine le temps de me démentir.',
  note:'Un billet truqué vous compromet tous les deux. Vous avez le temps d’un bal pour en empêcher l’impression. Madame de Merteuil, 38 ans, se souviendra en public de ce que vous lui aurez promis en privé. Intrigue originale inspirée des Liaisons dangereuses de Choderlos de Laclos.'},
 N:{name:'Lady Noor Grey',short:'Noor',gender:'women',place:'Londres',setting:'Le palais royal',portrait:'N00',shelf:'books',gift:'pocketcompass',difficulty:'2/5',grade:'Accessible',title:'L’île sans nom',
  hint:'Noor connaît le nom de chaque récif. Ce soir, elle trace quatre syllabes sur votre poignet. Les retiendrez-vous ?',
  quote:'Demain, je montrerai cette carte à la reine. Ce soir, j’aimerais que vous soyez la seule personne à savoir ce qui lui manque.',
  note:'Sur la carte de Lady Noor Grey, une île attend son nom. De ce choix dépendent sa prochaine expédition et la promesse qu’elle a faite à la femme qui lui a montré le passage.'},
 S:{name:'Esmeralda',short:'Esmeralda',gender:'women',place:'Paris',setting:'24 ans · Bal des Fous',portrait:'S00',shelf:'legends',gift:'tambourine',difficulty:'3/5',grade:'Intermédiaire',title:'Le deuxième nom',
  hint:'Tout Paris croit savoir pour qui bat son cœur. Saurez-vous faire mentir tout Paris ?',
  quote:'Ce soir, au bal des Fous, venez au premier rang. Vous y verrez une chèvre qui sait écrire et un capitaine qui ne sait pas lire entre les lignes. — Esmeralda',
  note:'Demain, vous partez pour Rouen. Ce soir, tout Paris attend qu’Esmeralda embrasse le capitaine. Alors pourquoi vous a-t-elle réservé le premier rang ? Une adaptation libre de Notre-Dame de Paris, de Victor Hugo.'},
 M:{name:'Edmond Dantès',short:'Edmond',gender:'men',place:'Marseille',setting:'À la table du comte',portrait:'M00',shelf:'legends',gift:'skiff',difficulty:'4/5',grade:'Difficile',title:'Le Prix d’un dimanche',
  hint:'Il vous offre cent mille francs pour une montre brisée. Et si vous lui demandiez un dimanche à deux ?',
  quote:'J’aimerais recevoir à souper la personne qui a mis en vente la montre de mon père. Je vous prie d’apporter la montre. Je fournirai le reste.',
  note:'Une aventure originale librement inspirée du Comte de Monte-Cristo d’Alexandre Dumas. Captivité, deuil et vengeance.'},
 H:{name:'Heathcliff',short:'Heathcliff',gender:'men',place:'Yorkshire',setting:'Les Hauts de Hurlevent',portrait:'H00',shelf:'legends',gift:'heather',difficulty:'3/5',grade:'Intermédiaire',title:'La Chambre au levant',
  hint:'Faites-le rire deux fois et il vous devra une journée. Que ferez-vous du reste de la nuit ?',
  quote:'À qui dormira après moi dans la chambre au levant. Je vous invite à passer une nuit dans mon lit. Si vous entendez frapper deux coups, je vous en prie, rendez sa liberté au prisonnier avant le lever du soleil.',
  note:'Fiction librement inspirée des Hauts de Hurlevent d’Emily Brontë. Deuil et phénomènes troublants.'},
 G:{name:'Giacomo Casanova',short:'Casanova',gender:'men',place:'Venise',setting:'Bal masqué privé',portrait:'G00',shelf:'legends',gift:'die',difficulty:'5/5',grade:'Expert',expert:true,title:'Le Pari de Venise',
  hint:'Au bal, les paris sont ouverts. Qui dira « Restez » en premier, Casanova ou vous ?',
  quote:'Je vous réserve une place à ma table ce soir, au bal masqué. Giacomo Casanova prétend n’avoir jamais perdu. J’aimerais beaucoup vous voir lui donner tort. — La comtesse Ottavia',
  note:'Chez la comtesse Ottavia, les dés ne suffisent pas à conquérir Casanova. Les indices du carnet vous aideront à comprendre ce qui lui plaît.'},
 C:{name:'Lady Cécilia Vale',short:'Cécilia',gender:'women',place:'Londres',setting:'Soir de première',portrait:'C00',difficulty:'3/5',grade:'Intermédiaire',title:'La Cinquième Note',hint:'Elle vous réserve sa loge pour la première de son opéra. Pour lui plaire, il faudra peut-être empêcher le rideau de se lever.',quote:'Il paraît que vous savez écouter. Ce bruit court depuis votre dernière conquête. Ce soir, j’ai besoin que vous entendiez un silence. Venez sans fleurs.',note:'Deuil et secret de famille. Sept serrures, cinq fins. Invitation gratuite.'},
 D:{shelf:'forbidden',name:'Le comte Dracula',short:'Dracula',gender:'men',place:'Carpates',setting:'Nuit du solstice',portrait:'D00',difficulty:'4/5',grade:'Difficile',title:'Le Livre des absents',hint:'À l’aube, le château vous prendra un souvenir. Risquerez-vous d’oublier votre premier baiser ?',quote:'Je vous prie de venir avant le jour. Apportez le livre. Et surtout, ne lui donnez rien à lire de vous.',note:'Librement inspiré du roman de Bram Stoker. Sang, deuil et danger mortel. À 75 de soif, un dernier rapprochement peut être fatal.'},
 E:{name:'Lady Eleanor Ravenscroft',short:'Eleanor',difficulty:'4/5',grade:'Difficile',title:'La Veuve de minuit · Notre étoile',gender:'women',place:'Londres',setting:'La réception de Lady Eleanor',portrait:'E01',hint:'Lady Eleanor vous ouvre les portes de sa réception. Saurez-vous l’attirer loin des regards, sous les étoiles ?',quote:'J’ai entendu parler de vous. Suffisamment pour être intriguée. Peut-être regretterai-je de vous avoir convié à ma réception de vendredi prochain. J’espère sincèrement que ce sera le cas.',note:'Deuil, manipulation et danger armé.'},
 B:{name:'Lord Arthur Blackwood',short:'Arthur',difficulty:'3/5',grade:'Intermédiaire',title:'Les Nuits de Blackwood · La seconde épreuve',gender:'men',place:'Londres',setting:'Vente masquée',portrait:'B01',hint:'Sous son masque de renard, Arthur guette votre regard. Oserez-vous lui proposer de vous éclipser à deux ?',quote:'On me dit que vous avez l’œil pour les détails. Venez jeudi à neuf heures. Je porterai un masque de renard. Si nous nous ennuyons, je vous montrerai par quelle fenêtre sortir.',note:'Chantage, blessure et imposture.'}
};
function storyOwner(id,full=false){
 const name=full?stories[id].name:stories[id].short;
 if(name.startsWith('La '))return 'de la '+name.slice(3);
 if(name.startsWith('Le '))return 'du '+name.slice(3);
 return (/^[AEÉIOUY]/.test(name)?'d’':'de ')+name;
}
const storyShelf=id=>stories[id]?.shelf||'books';
const packs=[['La Tentation',40,'0,99'],['Le Caprice',130,'2,99'],['Le Désir',250,'4,99'],['La Passion',550,'9,99'],['La Déraison',1200,'19,99'],['La Fortune',3500,'49,99']];
const fashion={
 city:['Ville',1],sage:['Promenade',1],blue:['Réception',1],bronze:['Réception',1],ivy:['Réception',1],
 ivory:['Bal',1],velvet:['Bal',1],lilac:['Bal',1],scarlet:['Bal',1],frost:['Bal',1],
 amethyst:['Grande cour',3],regalia:['Sacre',5]
};
const goods={
 gardenia:["Le gardénia d’Adèle",0,"access",{"cha":1,"emp":1},"Une broche d’émail blanc sur une tige d’or. Sous le dernier pétale, Adèle a fait graver une tasse minuscule."],
 leone:["Le lion ailé de Murano",0,"access",{"rus":1,"cha":1},"Un petit lion de verre rouge monté en broche. Près d’une flamme, il déploie sur le mur deux immenses ailes."],
 sextant:["Le sextant de Nemo",0,"access",{"int":1,"mys":1},"Un sextant miniature en laiton. Dans le petit miroir, on peut faire descendre les étoiles jusque sur le toit de votre atelier."],
 hummingbird:['Le colibri d’émeraude',0,'access',{mys:1,cha:1},'Une épingle en or émaillé de vert. À la chaleur de votre main, sa minuscule aile se soulève.'],
 quillruby:['La plume de rubis',0,'access',{rus:1,aud:1},'Une plume grenat dont la monture d’or porte un rubis. En travers du dernier feuillet, elle fait taire le souffleur.'],
 lilacsprig:['Le brin de lilas',0,'access',{cha:1,mys:1},'Une branche de lilas en émail mauve et or. Louise en a fait l’enseigne du plus petit hôtel de Spa.'],
 cornflower:['Le bleuet d’or',0,'access',{cha:1,emp:1},'Une épingle en émail bleu montée sur une tige d’or. Adrien la portait sur son dolman le jour de la photographie.'],
 attar:['Le flacon de Leyla',0,'scent',{mys:1,cha:1},'Dans le verre couleur de grenade, une goutte du parfum que Leyla réserve à vos rendez-vous.'],
 seaglass:['Le verre de mer',0,'jewel',{aud:1,cha:1},'Un éclat de verre bleu poli par la mer. Gabriel a noué le cordon lui-même.'],
 opallamp:['La lanterne d’opaline',0,'access',{mys:1,emp:1},'Le feu couleur de lait que Nadir suspendait à l’avant du caïque. Le laiton garde la chaleur de vos mains.'],
 tuningkey:['La clef d’accord de Julian',0,'access',{cha:1,int:1},'Une clef de piano nouée d’un ruban rouge. Julian a gardé l’autre bout.'],
 sealring:['Le sceau de cornaline',0,'jewel',{rus:1,mys:1},'La bague de Madame de Merteuil. L’empreinte vous appartient désormais.'],
 pocketcompass:['La boussole de poche',0,'access',{int:1,emp:1},'Le présent de Lady Noor Grey. Le laiton porte encore la marque de son pouce.'],
 tambourine:['Le tambourin d’Esmeralda',0,'access',{cha:1,aud:1},'Le souvenir d’une danse à Paris. Son ruban peut vous être utile à l’Opéra.'],
 skiff:['Le bateau d’argent',0,'access',{emp:1,mys:1},'Le petit bateau d’Edmond. Il peut aussi vous servir aux Hauts de Hurlevent.'],
 heather:['La branche de bruyère',0,'access',{aud:1,emp:1},'Un brin des landes du Yorkshire à emporter jusqu’à Venise.'],
 die:['Le dé de nacre',0,'access',{cha:1,rus:1},'Un souvenir du bal masqué de la comtesse Ottavia.'],
 nightingale:['Rossignol de Cécilia',0,'access',{cha:1,emp:1},'Le petit oiseau qui attend votre réponse.'],
 city:['Gris de Londres',0,'wear',{},'Laine grise et lin blanc. Votre première tenue, offerte par votre Maison.'],
 sage:['Sauge de Hyde Park',25,'wear',{emp:1},'Un ruban vert tendre, pour les longues conversations à l’ombre des ormes.'],
 amethyst:['Améthyste de la Cour',110,'wear',{mys:2,cha:1},'Des pierres violettes et des rinceaux d’or sur une soie couleur de vin.'],
 regalia:['Le Sacre de soie',160,'wear',{cha:2,aud:1,emp:1},'L’hermine encadre des roses en fil d’or. Chaque perle honore une promesse tenue.'],
 cameo:['Portrait du comte',0,'access',{mys:1,emp:1},'Deux regards peints sur ivoire. Le second n’apparaît que la nuit.'],
 ivy:['Le Lierre d’émeraude',55,'wear',{rus:1,int:1},'Dans les feuilles brodées, un fil d’or dessine le plan des couloirs de service.'],
 lilac:['Violettes de Bath',60,'wear',{emp:2},'Des perles cousues à la main par les sœurs de la maison Bell. Chaque cliente leur confie un secret.'],
 bronze:['Braise de minuit',55,'wear',{aud:1,rus:1},'Le cuivre ne se révèle qu’à la lueur des bougies. De loin, on vous croit en deuil.'],
 frost:['Le Givre de Greenwich',60,'wear',{int:2},'Le ciel du solstice est brodé au fil d’argent. Une étoile manque volontairement à l’appel.'],
 ruby:['Bague du défi',25,'access',{aud:1},'On tourne le rubis vers la paume pour accepter un défi.'],
 fan:['Éventail de confidence',25,'access',{emp:1},'Derrière les plis d’ivoire, deux personnes peuvent se parler à l’abri des regards.'],
 sapphire:['Saphir de la marquise',45,'access',{cha:1,int:1},'La marquise portait cette broche lors de ses célèbres joutes verbales.'],
 compass:['Boussole du fugitif',45,'access',{rus:1,aud:1},'Une gravure au dos indique le chemin du débarcadère privé.'],
 domino:['Loup d’améthyste',45,'access',{mys:1,rus:1},'Un masque de soie couleur d’orage, porté au dernier bal clandestin de Soho.'],
 amber:['Ambre et tabac',45,'access',{cha:1,mys:1},'Une goutte au poignet laisse un sillage de miel sombre et de fumée.'],
 opera:['Jumelles de Drury Lane',45,'access',{int:1,emp:1},'Le meilleur spectacle se joue parfois dans les loges d’en face.'],
 silk:['Mouchoir de Grenat',45,'access',{aud:1,emp:1},'Un carré de soie marqué de deux initiales. À qui oserez-vous le rendre ?'],
 blue:['Bleu nuit brodé d’argent',55,'wear',{cha:1,emp:1}],velvet:['Velours noir',60,'wear',{mys:2}],ivory:['Soie ivoire',60,'wear',{cha:2}],scarlet:['Écarlate de Saint-James',60,'wear',{aud:2}],
 monocle:['Monocle d’écaille',25,'access',{int:1},'Permet un examen minutieux.'],gloves:['Gants en cuir',25,'access',{cha:1}],watch:['Montre à secret',25,'access',{rus:1}],scarf:['Foulard au santal',25,'access',{mys:1}],
 map:['Carte céleste de 1784',15,'bag',{},'Une carte annotée. +1 à son examen astronomique.','E'],roses:['Douze roses rouges',10,'bag',{},'À offrir, si le moment s’y prête.','E'],
 print:['Le Pont sous la neige',15,'bag',{},'Une épreuve d’artiste, vendue sans signature.','B'],paper:['Papier de Chine',5,'bag',{},'Assez fin pour relever une empreinte dans les récits d’Arthur et de Dracula.'],
 tarot:['Tarot vénitien',35,'bag',{},'Une relance gratuite par aventure.'],
 register:['Registre des Ombres',0,'proof',{},'Une preuve conservée pour les prochaines aventures.'],
 ribbon:['Ruban d’Eleanor',0,'access',{cha:1},'+1 Empathie lors d’une confidence.'],renard:['Renard d’argent',0,'access',{},'+1 Intelligence pour examiner une image.']
};
// Nom, niveau, prix et talents du catalogue de Bond Street.
const collections24=[
 ['wear','Brume de Brighton|Équipage de Windsor|Églantine|Deuil de Whitby|Pêche de mai|Paon des Indes|Lune de Bristol|Rose de sang',
 [1,1,1,1,2,2,2,2],['int','aud','cha','mys','cha emp','rus cha','int mys','mys aud']],
 ['wear','Soleil de cuivre|Cerf de Sherwood|Psyché|Corbeaux de la Tour|Reine des roses|Palais de glace|Dragon de l’Est|Apothéose',
 [3,3,4,4,5,6,7,8],['aud aud cha','rus rus emp','emp emp int','mys mys rus','cha cha emp mys','int int mys rus','aud aud rus rus mys','cha cha emp emp int aud']],
 ['jewel','Croissant de lune|Rivière d’émeraudes|Collier de rubis|Corbeau d’onyx|Étoile du matin|Laurier d’argent|Perles de la duchesse|Diadème d’azur|Couronne de minuit|Joyaux du sacre|Perles de pluie|Quartz rose|Sceau du lion|Scarabée du Nil|Solitaire bleu',
 [1,2,3,4,6,1,2,4,6,8,1,1,2,3,5],['mys','emp','aud cha','mys int','cha cha int','int','cha','int emp','mys mys rus','cha emp aud int','emp','cha','aud','rus int','int int cha']],
 ['access','Masque de l’oiseau noir|Bal de Venise|Éventail de jade|Dentelle écarlate|Gants de la mariée|Bottes du relais|Haut-de-forme|Capeline de violettes|Canne du lion|Ombrelle de nuit',
 [2,3,2,4,1,1,2,3,6,5],['mys','rus mys','emp','aud cha','emp','aud','int','cha mys','aud int rus','mys emp int']],
 ['scent','Rosée de juin|Cédrat de Sicile|Lavande du soir|Menthe sauvage|Écume salée|Poivre de Java|Iris poudré|Encre nocturne|Miel impérial|Grenade interdite|Jardin de jade|Encens noir|Givre blanc|Bleu abyssal|Orchidée de soie|Sillage solaire',
 [1,1,1,1,2,2,2,2,3,3,4,4,5,6,7,8],['cha','int','emp','rus','aud','aud','cha','mys','cha emp','aud mys','int emp','mys rus','int int','rus rus','mys cha emp','aud cha int']]
];
const levels24={};
collections24.forEach(([type,names,levels,stats],group)=>{
 names.split('|').forEach((name,i)=>{
  const k='line'+group+'x'+i,level=levels[i],bonus={};
  for(const key of stats[i].split(' '))bonus[key]=(bonus[key]||0)+1;
  const price=(type==='wear'?[0,25,70,105,130,165,200,250,320]:[0,20,35,55,75,95,115,145,185])[level];
  levels24[k]=level;
  if(type==='wear')fashion[k]=[['','Ville','Soirée','Grande cour','Gala','Sacre','Royauté','Empire','Légende'][level],level];
  goods[k]=[name,price,type,bonus,{wear:'Une seule acquisition pour les deux coupes.',access:'À porter avec un bijou et un parfum.',jewel:'Une pièce de joaillerie à porter en plus de votre accessoire.',scent:'Flacon permanent. Un seul parfum porté à la fois.'}[type]]
 })
});
const requiredLevel=k=>fashion[k]?.[1]||levels24[k]||1;

const rankList=[['Chevalier',1,0,0],['Baron',4,35,1],['Vicomte',7,70,3],['Comte',10,120,6],['Marquis',15,200,10],['Duc',20,300,15]];
const startStats=(house,pts)=>Object.fromEntries(keys.map(k=>[k,3+(houses[house][1][k]||0)+(pts[k]||0)]));
function profile(d){
 if(!d.name.trim()||d.name.length>24||!Number.isInteger(d.face)||d.face<0||d.face>=24||!houses[d.house]||keys.some(k=>!Number.isInteger(d.points[k]??0)||(d.points[k]||0)<0||(d.points[k]||0)>3)||keys.reduce((a,k)=>a+(d.points[k]||0),0)!==6)throw Error('Profil à compléter.');
 const identity38=d.gender==='women'||d.gender==='men'?{gender:d.gender}:{};
 return {...identity38,name:d.name.trim(),house:d.house,face:d.face,base:startStats(d.house,d.points),master:{},archive24:true,owned:[],wear:null,access:null,earned:{},xp:0,level:1,points:0,tokens:0,rep:10,scandal:0,coins:100,ledger:[['Testament',100]],runs:{},archive:{E:{},B:{},D:{}},notes:{E:[],B:[],D:[]}};
}
function scene(r,p){
 switch(r.id){
  case 'E':return eleanorScene(r,p);
  case 'B':return arthurScene(r,p);
  case 'C':return ceciliaScene(r,p);
  case 'D':return draculaScene(r,p);
  case 'M':return dantesScene(r,p);
  case 'H':return heathcliffScene(r,p);
  case 'G':return casanovaScene(r,p);
  case 'S':return esmeraldaScene(r,p);
  case 'R':return merteuilScene(r,p);
  case 'N':return noorScene(r,p);
  case 'J':return julianScene(r,p);
  case 'K':return sultanScene(r,p);
  case 'L':return leylaScene(r,p);
  case 'P':return pirateScene(r,p);
  case 'V':return officierScene(r,p);
  case 'F':return louiseScene(r,p);
  case 'X':return sadeScene(r,p);
  case 'T':return nemoScene(r,p);
  case 'O':return othelloScene(r,p);
  case 'A':return adeleScene(r,p);
  case 'Y':return lazareScene(r,p);
  default:throw Error('Rencontre inconnue.');
 }
}
const rank=p=>courtRanks[thresholds.findLastIndex(n=>n<=(p.influence||0))];
const adventureRank=p=>rankList.filter(x=>p.level>=x[1]&&p.rep>=x[2]&&storyIds.filter(id=>p.earned[id+'heart']).length>=x[3]).at(-1)[0];
function startRun(p,id){
 historique35(p,p.runs[id]);
 if(id==='C'&&!canMeetC(p))throw Error('Conquérez d’abord un premier cœur.');
 const r={id,scene:id+'00',locks:[],a:0,c:0,time:null,flags:{},bag:p.owned.filter(k=>goods[k][2]==='bag'&&(!goods[k][5]||id===goods[k][5])),clues:[],history:[],spent:0,won:false};
 if(id==='D')r.thirst=20;
 p.archive[id]??={};p.notes[id]??=[];p.runs[id]=r;return r;
}
function pay(p,n,why){
 if(!Number.isInteger(n)||p.coins+n<0)throw Error('Votre solde est insuffisant.');
 p.coins+=n;p.ledger.unshift([why,n]);p.ledger.length=Math.min(120,p.ledger.length);
}
function equip(p,k){
 const slot=goods[k][2];
 if(!p.owned.includes(k)||!['access','wear','jewel','scent'].includes(slot))return;
 p[slot]=p[slot]===k?null:k;
}
function buy(p,k){
 const [title,price,type,,,id]=goods[k];
 if(p.owned.includes(k)||!price)return;
 if(p.level<requiredLevel(k))throw Error('Niveau insuffisant.');
 pay(p,-price,title);p.owned.push(k);
 if(type==='bag'){
  for(const r of Object.values(p.runs))if(!r.end&&(!id||r.id===id))r.bag.push(k);
 }else equip(p,k);
}
function nextXP(p){return 50*(p.level+1)}
function improve(p,k){if(p.points>0&&keys.includes(k)&&p.base[k]<10){p.base[k]++;p.points--}}
function skill(p,r,k,q={}){
 const b=[['Base',p.base[k]]];
 for(const item of [p.wear,p.access,p.jewel,p.scent]){
  if(item&&goods[item][3][k])b.push([goods[item][0],goods[item][3][k]]);
 }
 const mid=r&&(r.scene.slice(1,3)>=(r.id==='E'?'11':'07'));
 if(k==='mys'&&mid&&p.house==='Ravenshade')b.push(['Perle de minuit',1]);
 if(k==='aud'&&q.higher&&p.house==='Montclair'&&rankList.findIndex(a=>a[0]===adventureRank(p))<(r?.id==='E'?3:2))b.push(['Chevalière',1]);
 if(k==='int'&&q.imageTest&&p.access==='renard')b.push(['Renard',1]);
 if(k==='emp'&&q.confidence&&p.access==='ribbon')b.push(['Ruban',1]);
 if(q.bonus)b.push([q.reason||'Circonstances',q.bonus]);
 const sum=b.reduce((s,[,n])=>s+n,0),total=Math.min(10,sum);
 return {total,detail:b.map(([why,n])=>why+' '+n).join(' + ')+(sum>10?' (plafond 10)':'')};
}
function odds(total,dc){return Math.max(0,Math.min(8,5+total-dc))*12.5}
function available(r,q){return !q.locked&&(r.time===null||r.time>=(q.minutes||0))}
function card(){return (crypto.getRandomValues(new Uint8Array(1))[0]%8)-3}
function choose(p,r,id,rng=card){
 if(r.draw||r.end||r.feedback)return;
 const sc=scene(r,p),q=sc.choices.find(x=>x.id===id);
 if(!q||!available(r,q))return;
 if(q.stat){
  const {total,detail}=skill(p,r,q.stat,q),chance=odds(total,q.dc);
  if(!chance)return;
  if(chance!==100){r.draw=carte34(r,q,total,detail,chance)||{q,total,detail,chance,value:rng(),revealed:false};return;}
 }
 resolve(p,r,q,true);
}
function remedies(p,r){
 const d=r.draw;
 if(!d?.revealed||d.used||d.total+d.value>=d.q.dc)return [];
 const miss=d.q.dc-d.value-d.total, list=[];
 if(!r.nacre&&p.house==='Clairval'&&d.q.confidence)list.push(['nacre','Médaillon de nacre',0]);
 if(!r.deck&&p.owned.includes('tarot'))list.push(['deck','Tarot vénitien',0]);
 if(p.tokens)list.push(['token','Utiliser un jeton',0]);
 if(r.spent<2){
  list.push(['reroll','Retirer une carte',20]);
  if(miss<=3)list.push(['correct','Ajouter +'+miss+' · réussite garantie',10+20*miss]);
 }
 return list;
}
function settle(p,r,how,rng=card){
 const d=r.draw;if(!d?.revealed)return;
 if(how!=='accept'){
  const opt=remedies(p,r).find(x=>x[0]===how);
  if(!opt)return;
  if(opt[2]){pay(p,-opt[2],opt[1]);r.spent++}
  if(how==='token')p.tokens--;
  if(how==='deck'||how==='nacre')r[how]=true;
  d.used=how;
  if(how==='correct')d.adjust=d.q.dc-d.total-d.value;
  else{d.value=rng();d.revealed=false;}
  return;
 }
 resolve(p,r,d.q,d.total+d.value+(d.adjust||0)>=d.q.dc);
}
function resolve(p,r,q,ok){
 trace34(p,r,q);
 // La reprise donne accès au cœur, avec le texte et les gains de l’amour ordinaire.
 if(ok&&r.aid34?.used&&q.ok.end===5){
  const love=scene(r,p).choices.find(option=>option.ok.end===4);
  if(love)q={...q,ok:love.ok};
 }
 const e=ok?q.ok:q.fail, msg=[],src=r.scene,story=scene(r,p);
 function grant(tag,xp,coins,rep,desc){
  if(p.earned[r.id+tag])return;
  p.earned[r.id+tag]=true;p.xp+=xp;p.rep+=rep;pay(p,coins,desc);
  msg.push('+'+xp+' XP · +'+coins+' perles'+(rep?' · +'+rep+' réputation':''));
 }
 if(q.stat&&ok&&!p.earned[src+'skill']){
  p.earned[src+'skill']=true;
  const n=(p.master[q.stat]||0)+1;
  p.master[q.stat]=n%5;
  if(n===5&&p.base[q.stat]<10){p.base[q.stat]++;msg.push(STATS[q.stat]+' +1 permanent');}
  else msg.push(STATS[q.stat]+' · maîtrise '+p.master[q.stat]+'/5');
 }
 if(r.time!==null)r.time-=q.minutes||0;
 if('setTime'in e)r.time=e.setTime;
 if(e.consume)r.bag=r.bag.filter(k=>k!==e.consume);
 for(const key of e.flags||[])r.flags[key]=true;
 for(const clue of e.clues||[]){
  if(!r.clues.includes(clue))r.clues.unshift(clue);
  if(!p.notes[r.id].some(x=>x.text===clue))p.notes[r.id].unshift({text:clue,src,title:story.title});
 }
 for(const k of ['a','c'])r[k]=Math.max(0,Math.min(100,r[k]+(e[k]||0)));
 if(r.id==='D'&&e.soif){const old=r.thirst;r.thirst=Math.min(100,Math.max(0,old+e.soif));if(old!==r.thirst)msg.push('Soif '+(old<r.thirst?'+':'')+(r.thirst-old))}
 if(e.scandal&&!p.earned[src+'scandal']){p.earned[src+'scandal']=true;p.scandal+=e.scandal;msg.push('Scandale +'+e.scandal)}
 for(const k of e.locks||[]){
  if(!r.locks.includes(k)){r.locks.push(k);msg.push(locks[k-1]+' · serrure ouverte');grant('lock'+k,25,5,0,locks[k-1]);}
 }
 if(e.win){
  r.won=true;
  grant('win',50,0,10,'Intrigue résolue');
  if(r.id==='E'&&!p.owned.includes('register'))p.owned.push('register');
 }
 r.history.unshift({title:story.title,label:q.label,src,text:e.text});
 delete r.draw;
 if(e.end){
  if(e.end>=4){
   r.locks.push(7);grant('heart',250,120,25,'Cœur '+storyOwner(r.id));
   const item=stories[r.id].gift||({C:'nightingale',D:'cameo',E:'ribbon',B:'renard'})[r.id];
   if(!p.owned.includes(item)){p.owned.push(item);msg.push(goods[item][0]+' rejoint votre écrin.')}
  }
  if(Object.keys(p.archive[r.id]).length&&!p.archive[r.id][e.end])grant('alternate'+e.end,50,0,0,'Nouvelle fin');
  r.end=e; p.archive[r.id][e.end]=e;
 }
 advanceLevels(p,msg);
 if(!e.end)r.scene=e.next;
 r.feedback={src,art:story.art||src,title:story.title,text:e.text,ok,test:!!q.stat,msg,clues:e.clues||[],a:e.a,c:e.c};
}

function advanceLevels(p,msg){
 while(p.xp>=nextXP(p)){
  p.xp-=nextXP(p);p.level++;p.points++;p.tokens++;pay(p,25,'Niveau '+p.level);
  msg.push('Niveau '+p.level+' · 1 point, 1 jeton et 25 perles');
 }
}
// Une seule reprise des fins déjà présentes dans une sauvegarde antérieure.
function creditArchive(p){
 if(p.archive24)return 0;
 p.archive24=true;
 const count=['E','B','D','C'].reduce((n,id)=>n+Math.max(0,Object.keys(p.archive[id]||{}).length-1),0);
 if(count){p.xp+=50*count;advanceLevels(p,[])}
 return count*50;
}

// Les tenues du soir accompagnent la réciprocité. Toutes les scènes restent jouables en mode discret.
function costume32(r,artwork,quiet){
 if(quiet||!r||!r.locks.includes(5))return artwork;
 const f=r.flags;
 if(f.PALS||f.FRIEND||f.DISTANCE||f.STOP||f.SOLD||f.FORGE||f.PRICE||f.BARGAIN||f.LIE||f.DOUBLE||f.SENT||f.SHOW||f.WALK)return artwork;
 if(/^[VFXYTOA](12|13)$/.test(artwork))return artwork+'soir';
 if(r.end&&!r.feedback)return artwork;
 const look={E:'E12',B:'B11',C:'C04',D:'D07',M:'M12',H:'H13',G:'G12',S:'S14',R:'R13',N:'N09',J:'J12',K:'K12',L:'L13',P:'P12'};
 if(r.id==='C'&&(r.feedback?.src||r.scene)!=='C11')return artwork;
 return artwork===look[r.id]?r.id+'soir':artwork;
}

// Aide à la lecture V0.34. Les simulations sans interface ne créent pas de points de reprise.
const coutConseil34=20;
function aide34(r){return r.aid34??={steps:[],cards:{}}}
function amitie34(r){
 const f=r.flags;
 return !!(f.PALS||f.FRIEND||f.DISTANCE||f.STOP||r.id==='P'&&(f.WALK||f.WAIT));
}
function trace34(p,r,q){
 const m=r.aid34;
 if(!m||m.used||q.id==='Z')return;
 // La chronique et le carnet conservent leurs propres textes. Juste des longueurs ici.
 m.steps.push([r.scene,r.history.length,r.clues.length,r.a,r.c,r.time,r.locks.join(''),
  Object.keys(r.flags).filter(k=>r.flags[k]),r.won,r.thirst??null,
  p.owned.filter(k=>goods[k][2]==='bag'&&!r.bag.includes(k))]);
 if(r.draw)m.cards[r.scene]=[q.id,r.draw.value,r.draw.used||'',r.draw.adjust||0];
}
function carte34(r,q,total,detail,chance){
 const past=r.aid34?.used&&r.aid34.cards[r.scene];
 if(!past)return null;
 // Une carte déjà résolue est publique. Le correctif payé reste lié à son geste.
 return {q,total,detail,chance,value:past[1],revealed:true,replayed:true,
  ...(past[2]?{used:past[2]}:{}),adjust:q.id===past[0]?past[3]:0};
}
function repriseEtat34(p,r,row){
 const [src,n,c,a,trust,time,locks,flags,won,thirst,spentBag]=row;
 const s={id:r.id,scene:src,a,c:trust,time,locks:[...locks].map(Number),
  flags:Object.fromEntries(flags.map(x=>[x,true])),won,spent:r.spent,
  clues:r.clues.slice(r.clues.length-c),history:r.history.slice(r.history.length-n),
  bag:p.owned.filter(k=>goods[k][2]==='bag'&&(!goods[k][5]||r.id===goods[k][5])&&!spentBag.includes(k))};
 if(thirst!==null)s.thirst=thirst;
 if(r.id==='X'&&r.flags.FREE)s.flags.FREE=true;
 for(const k of ['nacre','deck','report'])if(r[k])s[k]=r[k];
 return s;
}
// Le point de reprise gratuite se recherche seulement après le dénouement.
// Départ à la scène courante. Aucun hasard, aucun effet sur le profil, aucun gain.
// Les lettres ne déterminent jamais les réponses du joueur.
const piste34={"A00":"B","A01":"C","A02":"D","A03":"A","A04":"C","A05":"B","A06":"D","A07":"A","A08":"B","A09":"C","A10":"D","A11":"B","A12":"A","A13":"D","A14":"A","O00":"C","O01":"A","O02":"D","O03":"C","O04":"B","O05":"A","O06":"D","O07":"B","O08":"A","O09":"C","O10":"B","O11":"D","O12":"C","O13":"A","O14":"A","T00":"C","T01":"A","T02":"D","T03":"B","T04":"C","T05":"A","T06":"B","T07":"D","T08":"C","T09":"B","T10":"A","T11":"B","T12":"C","T13":"D","T14":"A","E00":"E","E01":"A","E02":"A","E03":"A","E04":"B","E05":"A","E06":"A","E07":"A","E08":"A","E09":"A","E09b":"A","E10":"A","E11":"A","E12":"E","B00":"B","B01":"A","B02":"C","B03":"A","B04":"B","B05":"D","B06":"C","B07":"B","B08":"B","B09":"B","B10":"B","B11":"B","D00":"A","D01":"A","D02":"B","D03":"A","D04":"A","D05":"B","D06":"A","D07":"C","D08":"D","C00":"A","C01":"B","C02":"B","C03":"A","C04":"B","C05":"A","C07":"A","C08":"A","C09":"A","C10":"A","C11":"A","C12":"D","M00":"A","M01":"C","M02":"A","M03":"B","M04":"B","M05":"B","M07":"B","M08":"B","M09":"A","M10":"B","M11":"B","M12":"B","M13":"A","M14":"E","H00":"B","H01":"A","H02":"A","H03":"B","H04":"C","H05":"A","H06":"A","H10":"B","H11":"B","H12":"B","H13":"A","H14":"D","G00":"C","G01":"B","G02":"D","G03":"A","G04":"B","G05":"C","G06":"A","G07":"B","G08":"D","G09":"A","G10":"B","G11":"C","G12":"A","G13":"D","G14":"C","S00":"B","S01":"C","S02":"A","S03":"D","S04":"B","S05":"A","S06":"C","S07":"B","S08":"D","S09":"A","S10":"C","S11":"B","S12":"A","S13":"D","S14":"C","R00":"B","R01":"D","R02":"C","R03":"A","R04":"C","R05":"D","R06":"A","R07":"B","R08":"C","R09":"A","R10":"D","R11":"C","R12":"A","R13":"D","R14":"B","N00":"B","N01":"C","N02":"A","N03":"D","N04":"B","N05":"A","N06":"D","N07":"C","N08":"B","N09":"A","N10":"D","N11":"C","N12":"A","N13":"B","N14":"C","J00":"C","J01":"B","J02":"D","J03":"A","J04":"B","J05":"D","J06":"C","J07":"A","J08":"B","J09":"C","J10":"A","J11":"D","J12":"B","J13":"A","J14":"E","K00":"C","K01":"D","K02":"B","K03":"A","K04":"C","K05":"A","K06":"D","K07":"B","K08":"C","K09":"D","K10":"A","K11":"B","K12":"D","K13":"C","K14":"B","L00":"B","L01":"A","L02":"C","L03":"D","L04":"B","L05":"D","L06":"A","L07":"C","L08":"B","L09":"D","L10":"A","L11":"C","L12":"D","L13":"B","L14":"A","P00":"B","P01":"A","P02":"C","P03":"D","P04":"A","P05":"D","P06":"C","P07":"B","P08":"C","P09":"A","P10":"D","P11":"B","P12":"C","P13":"A","P14":"B","V00":"B","V01":"A","V02":"C","V03":"D","V04":"B","V05":"D","V06":"A","V07":"C","V08":"B","V09":"D","V10":"A","V11":"C","V12":"D","V13":"B","V14":"A","F00":"B","F01":"A","F02":"C","F03":"D","F04":"B","F05":"D","F06":"A","F07":"C","F08":"B","F09":"D","F10":"A","F11":"C","F12":"D","F13":"B","F14":"A","X00":"C","X01":"D","X02":"A","X03":"B","X04":"D","X05":"A","X06":"C","X07":"B","X08":"D","X09":"A","X10":"C","X11":"B","X12":"D","X13":"C","X14":"A","Y00":"B","Y01":"D","Y02":"C","Y03":"A","Y04":"B","Y05":"C","Y06":"D","Y07":"B","Y08":"A","Y09":"C","Y10":"D","Y11":"B","Y12":"A","Y13":"C","Y14":"A"};
function chemin34(p,r,firstDifferent=''){
 let budget=60;
 function step(t,first){
  if(--budget<0||amitie34(t))return false;
  const f=t.flags,src=t.scene,sc=scene(t,p);
  let pref=piste34[src];
  if(src==='R06'&&f.NAME&&!f.COPIES)pref='C';
  if(src==='R10'&&f.DARE)pref='B';
  if(src==='S12'&&!t.locks.includes(5))pref='D';
  if(src==='B07'&&!t.locks.includes(3))pref='D';
  const choices=sc.choices.filter(q=>q.id!=='Z'&&available(t,q)&&(!first||q.id!==firstDifferent));
  if(choices.some(q=>q.ok.end>=4&&!q.stat))return true;
  const sorted=choices.filter(q=>!q.ok.end&&q.ok.next&&q.ok.next!==src).sort((a,b)=>
   (b.id===pref)-(a.id===pref)||((b.ok.locks?.length||0)-(a.ok.locks?.length||0))||
   ((b.ok.a||0)+(b.ok.c||0)-(a.ok.a||0)-(a.ok.c||0)));
  for(const q of sorted){
   if(budget<=0)break;
   let e=q.ok;
   if(q.stat){
    const value=skill(p,t,q.stat,q).total,ch=odds(value,q.dc);
    if(!ch)continue;
    const saved=carte34(r.scene===src?r:{...t,aid34:r.aid34},q,value,'',ch);
    if(ch<100&&saved&&value+saved.value+saved.adjust<q.dc)e=q.fail;
   }
   if(!e?.next||e.next===src||e.end)continue;
   const s={...t,scene:e.next,flags:{...f},locks:[...new Set([...t.locks,...e.locks||[]])],
    won:t.won||!!e.win,bag:e.consume?t.bag.filter(k=>k!==e.consume):t.bag};
   for(const flag of e.flags||[])s.flags[flag]=true;
   for(const key of ['a','c'])s[key]=Math.max(0,Math.min(100,t[key]+(e[key]||0)));
   if(s.time!==null)s.time-=q.minutes||0;
   if('setTime'in e)s.time=e.setTime;
   if(s.id==='D')s.thirst=Math.max(0,Math.min(100,t.thirst+(e.soif||0)));
   if(step(s,false))return true;
  }
  return false;
 }
 return step(r,true);
}
// Les offres suivent les scènes effectivement lues. Les jauges, les serrures
// et les chances de dénouement ne participent jamais à leur affichage.
const prix35={C:coutConseil34,R:30,L:50};
const nature35={C:'Confidence',R:'Révélation',L:'Lettre intime'};
const variantes35={
 Y12:['Rose veut un nom. Et si vous lui en donniez deux ?','Proposez à Rose d’inscrire vos deux noms pour remonter l’horloge. Lazare protestera pour la forme. C’est une manière de prendre votre part de la nuit.'],
 F12:['À qui appartient la première page de cette histoire ?','Réservez une chambre aux initiales de la grand-mère de Louise. Elle se fera un plaisir d’en dessiner les deux lettres sur son plan.'],
 L13:['Et si vous faisiez entrer le vent dans le roman de Feride ?','Proposez de jouer la tempête. Leyla aime qu’on invente son propre rôle. Vous lui donnerez l’occasion de rire avec vous.']
};
function couple35(src,alternative=false){
 return alternative&&variantes35[src]||conseils34[src[0]]?.[src];
}
function fiche34(p,r){
 if(!r||r.end||r.draw||r.feedback||r.scene[0]!==r.id)return;
 const pair=couple35(r.scene,amitie34(r));if(!pair)return;
 const known=p.conseils34?.[r.scene]===true;
 return {pair,known,canBuy:!known};
}
function accomplie35(r){return !!r?.end&&!r.feedback&&!r.private}
function historique35(p,r){
 if(!accomplie35(r))return;
 // La dernière lecture achevée sert de contexte aux révélations. N'enregistrer
 // ni l'état sentimental ni une deuxième copie du texte de la scène.
 const trace=p.souvenirs35??={};
 for(const h of r.history){
  if(h.src[0]!==r.id||!conseils34[r.id]?.[h.src])continue;
  const alt=!!variantes35[h.src]&&['Une affaire de famille','La première enseigne','Un rôle de choix'].includes(h.title);
  trace[h.src]=[h.title,h.label,alt];
 }
}
function source35(p,r,src){
 if(!r||src[0]!==r.id||!conseils34[r.id]?.[src])return;
 const precedent=p.souvenirs35?.[src];
 const h=r.history.find(t=>t.src===src);
 const here=r.scene===src&&fiche34(p,r);
 const title=here?scene(r,p).title:h?.title||precedent?.[0]||p.titres35?.[src]||secrets35[r.id].scenes[src][0];
 // Les scènes d’amitié ont leur propre confidence, incluse dans le même achat.
 const alt=here?amitie34(r):h?['Une affaire de famille','La première enseigne','Un rôle de choix'].includes(h.title):!!precedent?.[2];
 if(!here&&!h&&!precedent&&!p.conseils34?.[src]&&!p.revelations35?.[src])return;
 return {title,alt,precedent};
}
function notice35(p,key){
 if(!p||typeof key!=='string'||!/^([CR][A-Z]\d\d|L[A-Z])$/.test(key))return;
 const kind=key[0],src=key.slice(1),id=src[0],r=p.runs[id],entry=secrets35[id];
 if(!r||r.id!==id||!entry)return;
 const item={kind,src,id,key,price:prix35[kind],name:nature35[kind]};
 if(kind==='L')return {...item,title:entry.titre,owned:p.lettres35?.[id]===true,body:entry.lettre};
 const source=source35(p,r,src);if(!source)return;
 if(kind==='C'){
  const pair=couple35(src,source.alt);
  return {...item,title:source.title,owned:p.conseils34?.[src]===true,body:pair[1],free:pair[0]};
 }
 const stored=p.revelations35?.[src];
 if(!stored&&!source.precedent)return;
 const line=entry.scenes[src];
 return {...item,title:line[0],owned:!!stored,body:line[1],at:(stored||source.precedent)[0],quote:(stored||source.precedent)[1]};
}
function obtenir35(p,key){
 const n=notice35(p,key);
 if(!n||n.owned||!Number.isInteger(p.coins)||p.coins<n.price)return false;
 pay(p,-n.price,n.name+' · '+stories[n.id].short+' · '+n.title);
 if(n.kind==='C'){
  (p.conseils34??={})[n.src]=true;
  (p.titres35??={})[n.src]=n.title;
 }else if(n.kind==='R')(p.revelations35??={})[n.src]=[n.at,n.quote];
 else (p.lettres35??={})[n.id]=true;
 return true;
}
function acheterConseil34(p,r,src){
 if(!r||r.scene!==src||p.runs[r.id]!==r||!fiche34(p,r)?.canBuy)return false;
 return obtenir35(p,'C'+src);
}
function moment35(p,r,point){
 const rows=r.history.filter(h=>conseils34[r.id]?.[h.src]);
 if(!rows.length)return;
 const found=rows.find(h=>h.src===point?.source);
 if(found)return found.src;
 // Si la bifurcation n’avait pas d’intuition, privilégier la scène précédente.
 if(point){
  const before=r.history.slice(r.history.findIndex(h=>h.src===point.source)+1);
  const scene=before.find(h=>conseils34[r.id]?.[h.src]);
  if(scene)return scene.src;
 }
 return (rows.find(h=>!p.revelations35?.[h.src])||rows[0]).src;
}

const secrets35={
 A:{"titre":"Le prix d’un rire","lettre":"J’ai mis dix ans à gagner ma première critique. Pour mon rire, il a suffi d’un dîner. « On croirait entendre la roue d’un vapeur qui repart », m’a dit le même monsieur, très content de sa trouvaille. Pendant six mois, je me suis caché la bouche dans ma serviette.\n\nPuis un soir, au bord du fleuve, une roue s’est remise en marche. Deux amoureux ont manqué leur bateau à force de s’embrasser. J’ai ri jusqu’à ce qu’on ne sache plus lequel de nous faisait trembler les vitres. Depuis, je choisis toujours une table près du quai.","scenes":{"A02":["Le jardin de l’envers","J’ai commencé à chanter derrière ce rideau. Je tournais le dos à la salle et je chantais pour un jardin plein de nœuds. Sous la doublure de la dernière fleur, Lucile a cousu la seule feuille de papier que la pluie du grand orage ait épargnée."],"A04":["Deux avis de trop","J’avais déjà préparé le discours que je comptais faire au directeur. J’y étais magnifique. Puis j’ai vu Ida poser la main sur le bras de Lucile. J’ai compris qu’en trois pages je ne leur avais pas laissé un mot à dire."],"A06":["La queue du neuf","Notre ancien caissier faisait des neuf qui traînaient jusque sur la ligne d’en dessous. J’en ai recopié des pages pour le faire enrager. Cherchez cette longue queue dans les deux registres. Vous retrouverez la même commande sous deux noms différents."],"A08":["Le premier bruit du jour","On s’imagine que je me réveille avec des trilles plein la tête. Le bruit dont je rêve est celui d’une personne qui essaye d’ouvrir les persiennes sans me réveiller. Quand on me demande ce que j’aimerais entendre au réveil, j’ai presque le courage de le dire."],"A10":["Le tirage du soir","Il y a des jours où je trouve mon visage au fond de trois voitures et d’un panier à poisson. Les gens ont tant d’usages pour un vieux journal. Dessinez-moi une table pour deux sur une page qui restera dans votre poche. Voilà une image que je voudrais garder."]}},
 O:{"titre":"Le prix du billet","lettre":"J’ai découvert votre travail sur le miroir du barbier. On y avait épinglé, entre deux tarifs, le profil de mon aide de camp. Vous lui aviez laissé le petit épi de cheveux qui fait le désespoir de sa mère. Je suis sorti avec du savon derrière les oreilles et votre adresse en poche.\n\nDepuis, je m’exerce devant la glace à me trouver un défaut que vous auriez envie de garder. Ce soir, j’ai souri en vous voyant. La fossette du menton a reparu. Je compte sur vous.","scenes":{"O03":["La feuille de papier","Je me souviens du jour où ma mère a passé sa main devant la lanterne. Le loup qui me faisait si peur a tenu tout entier sur sa paume. Depuis, j’aime savoir sur quoi tombent les ombres."],"O04":["Le barbier du général","Un homme qui me voit chaque matin une lame sous la gorge serait incapable de me garder un secret de théâtre. À Venise, les miroirs ont des oreilles."],"O06":["Le seul siège vide","J’avais prié ma tante de vous inviter dimanche. Elle m’a demandé quel nom inscrire sur le billet. J’avais celui de votre rue, le numéro de votre porte et une idée très précise de votre sourire. J’avais oublié de vous demander votre nom."],"O07":["Une leçon de lumière","Agata m’a appris le rappel sur une lampe fêlée. Elle me faisait recommencer en tournant le dos au feu. Elle lisait le signal sur mes joues."],"O10":["La tirade du pont","J’ai écrit les quatre premiers vers sur le chemin du bal. J’aurais pu écrire les quatre suivants. J’avais bien trop envie de découvrir ce que vous me feriez payer pour traverser."],"O12":["En bas de l’affiche","Il suffit de ma signature au bas d’un ordre pour déplacer cent hommes. Sur une affiche de théâtre, le même nom en lettres minuscules me donne les mains moites."]}},
 T:{"titre":"Le garçon des courses","lettre":"À Bombay, je connaissais un garçon qui, pour une pièce, courait devant les voyageurs jusqu’à la maison de leur famille. Il criait leur nom à chaque coin de rue. Quand ils arrivaient, toute la maison était aux fenêtres. Un jour je lui ai donné une pièce pour moi. Je n’avais plus de maison à lui indiquer. Il m’a regardé longtemps, puis il a détalé vers le port.\n\nEn regagnant ma barque, j’ai trouvé tout mon équipage sur la jetée. Depuis, à chaque escale, je cherche à qui confier la pièce.","scenes":{"T02":["Un océan de poche","J’ai mis six mois à reproduire cette baie en porcelaine. La première fois que le navire a roulé, une vague haute d’un pouce m’a enlevé ma maison natale. Je l’ai recollée un peu plus haut."],"T03":["La petite à l’aile fendue","Je la reconnaîtrais entre mille. Je l’ai vue grandir dans cette crique. Ce soir-là, au troisième tour, j’ai cessé de compter les raies pour compter les minutes que nous avions encore devant nous."],"T04":["Le mauvais accord","L’orgue du Nautilus compte six cent douze tuyaux. J’en ai fait démonter huit pour retrouver la suite de notes que mon coude avait tirée du clavier. Il me manque toujours le petit éclat de rire qui venait juste après."],"T07":["La main gauche","Je frappe toujours à la porte de mes hommes de la main gauche. À droite, je porte une bague. Deux petits coups de métal au milieu de la nuit suffiraient à faire lever tout le bord."],"T08":["Un pouce d’air","Devant ce verre, j’ai songé à votre atelier. Vous y souffliez sur une loupe avant de l’essuyer au bord de votre manche. Depuis mon canot, j’avais pris ce geste pour un baiser que vous m’envoyiez."],"T10":["Le paradoxe du guetteur","À l’entrée d’un port, je reconnais un visage à trois encablures. À cette distance, personne ne peut reconnaître le mien. C’est de cette avance sur les autres que j’ai fait, des années durant, ma solitude."]}},
 "E": {
  "titre": "La huitième marche",
  "lettre": "James pense que je descends toujours en retard parce que ma femme de chambre me coiffe mal. En vérité, la huitième marche de l’escalier donne sur une petite glace qui reflète le vestibule. J’y guette le visage des gens à la seconde où l’on annonce mon nom. J’ai appris là bien des choses que j’aurais préféré ignorer.\n\nCe soir, pour une fois, j’attendais sur la première marche. Je voulais sentir votre main dans la mienne avant que vous ayez eu le temps de composer votre visage.",
  "scenes": {
   "E04": [
    "Sous la verrière",
    "On m’a offert des serres entières de roses. Mon père, lui, m’avait laissé un endroit où le retrouver quand il était en mer. Sur la page blanche de mon carnet, dessinez notre étoile et faites-moi signer. Nous aurons désormais une adresse à nous."
   ],
   "E06": [
    "Le doigt du gant",
    "Je peux compter les regards que j’attire en traversant un salon. Il m’est arrivé de les compter tous et de rentrer en larmes. Si vous voulez que je cesse de lisser ce gant, dites-moi depuis quelle marche de mon escalier vous craignez de me décevoir."
   ],
   "E09": [
    "Une ligne en blanc",
    "Je sais ce que coûte chaque minute à Charles. C’est précisément pour cela que je vous ai offert celle-ci. Si nous nous sommes déjà confié nos peurs, osez me dicter votre désir de m’embrasser. Demandez ensuite à lire ma réponse. La plume est dans ma main."
   ]
  }
 },
 "B": {
  "titre": "Le revers des portraits",
  "lettre": "Retournez un de mes portraits, si jamais vous en avez un sous la main. Au dos, dans le coin inférieur, vous trouverez une petite oreille, un pli de manche ou la naissance d’une boucle. C’est le détail qui m’a fait lever la tête quand mon modèle est entré dans l’atelier. Je le garde pour moi.\n\nPour vous, j’ai déjà choisi. C’est ce petit creux qui se dessine au bord de vos lèvres une seconde avant que vous vous décidiez à rire. Il me faudra plusieurs séances.",
  "scenes": {
   "B04": [
    "Derrière la tenture",
    "Je plaisante sur la presse pour qu’on ose encore me toucher. Si vous me regardez dessiner, je trouverai bien quelque sottise à croquer. Si vous voulez ma main, demandez-moi la permission de dénouer le gant. Et laissez-moi donner le premier temps."
   ],
   "B07": [
    "Le fusain",
    "Le dessin s’arrêtait à votre bouche. Vous imaginez le peu de sang-froid qui me restait pour la finir sous votre regard. Demandez-moi plutôt la feuille telle quelle. En la glissant avec soin dans le portefeuille, vous me dites que vous tenez déjà à mon esquisse."
   ],
   "B09": [
    "Depuis avril",
    "Mon chirurgien me promet ma guérison avec une ponctualité admirable. À force, j’ai peur de le croire. Dites-moi qui vous avez reconnu lorsque je dessinais dans le vide. Quel soulagement de savoir que je peux encore faire rire quelqu’un aux dépens de ce pauvre baronnet."
   ]
  }
 },
 "D": {
  "titre": "Un carré de buée",
  "lettre": "J’ai fait retirer toutes les glaces de mes appartements. J’ai gardé celle de la petite serre, derrière les citronniers. En hiver, quand le jardinier rentre du parc, il souffle dessus pour y tracer du doigt la hauteur de la neige. Je vais voir sa marque aussitôt qu’il est sorti.\n\nIl y a des siècles que je n’ai pu ternir une glace. Si vous passiez par la serre, j’aimerais poser deux doigts dans la buée de votre souffle, juste le temps de sentir le verre tiédir.",
  "scenes": {
   "D04": [
    "Le palier",
    "Sur le fer de la porte, vous pouvez lire ce qu’on m’a fait subir. Il est bien plus difficile de vous raconter ce que j’ai laissé faire aux autres. Demandez-moi de rester, de vous en dire le danger. Je vous dois cet aveu avant tout autre."
   ],
   "D06": [
    "La distance d’un bras",
    "Un seul baiser, dites-vous. Savez-vous combien de battements de votre cœur je peux y entendre ? Si ma faim vous inquiète et que vous souhaitez vous approcher, convenons de reculer au premier changement de mon souffle. Ce sera encore une manière de nous entendre."
   ],
   "D07": [
    "À l’est des sapins",
    "J’ai autrefois prononcé un mot qui devait durer moins d’une seconde. J’en paie encore le prix. Épargnez-moi les serments éternels. Montrez-moi, si vous l’avez, la clé de cuivre qui vous permet de partir. Votre présence prend alors une valeur que quatre siècles ne sauraient lui donner."
   ]
  }
 },
 "C": {
  "titre": "Ce que cache le pupitre",
  "lettre": "Entre deux pages de la partition, j’ai glissé un petit carré de soie. À la répétition, chaque fois que la soprano arrivait à son grand aveu, j’entendais un froissement délicieux. J’ai demandé aux violons de le reproduire. Le premier violon m’a fait une scène.\n\nC’était ma manche. Je portais la main à ma gorge chaque fois que la voix descendait vers le grave. J’ai décousu un peu de la doublure pour m’en souvenir. Un jour, j’aimerais entendre mon prénom prononcé tout bas et retrouver ce même frisson.",
  "scenes": {
   "C02": [
    "Deux doigts au poignet",
    "Vous n’auriez eu qu’à élever la voix pour que le journaliste accoure. Mon père aussi sait se faire entendre à travers une cloison. Si vous voulez savoir où je vous attends, demandez-moi jusqu’où parler en mon nom. Je tiens à avoir le trac moi-même."
   ],
   "C10": [
    "L’entrée des cordes",
    "Je savais par cœur ce qui allait arriver dans la fosse. Derrière le rideau, en revanche, j’aurais donné cher pour connaître vos intentions. Si vous avez envie de m’embrasser, dites-le et laissez-moi choisir ma mesure. Je suis assez bonne musicienne pour trouver la vôtre."
   ],
   "C11": [
    "La place à gauche",
    "Quand on me dit que rien ne saurait gâcher ma soirée, il me faut sourire encore un peu. À cette heure, je suis lasse de sourire. Parlez-moi de cette tasse qui vous attend seule sur la table. Nous pourrions bien avoir la même peur."
   ]
  }
 },
 "M": {
  "titre": "Le bouton d’os",
  "lettre": "Le tailleur qui m’habille à Paris fait venir ses boutons de nacre de fort loin. Je le laisse coudre les six premiers. Pour celui du col, je conserve un affreux bouton d’os que j’avais à ma chemise de marin. Je sais le recoudre dans le noir, d’une seule main, avec les dents pour couper le fil.\n\nIl m’arrive de rêver qu’on me déboutonne lentement le col et que, tout près de ma joue, une voix amusée me demande d’où vient celui-là. Je crois que je raconterais tout.",
  "scenes": {
   "M04": [
    "Une voix du quai",
    "Pascal m’a reconnu avant que je puisse prendre l’air d’un comte. Devant deux messieurs de la meilleure société, voilà qui me rendait à peu près aussi vulnérable qu’à quinze ans. Restez à mes côtés. J’aimerais pouvoir vous offrir moi-même le prénom qu’il vient de crier."
   ],
   "M10": [
    "À la dérive",
    "J’ai fait accoster des navires dans des ports autrement difficiles. Si ma barque tourne sur elle-même, c’est que j’espère une raison de manquer le quai. Un tour de plus, demandé la main sur la mienne, et je pourrais bien oublier à quoi servent les avirons."
   ],
   "M11": [
    "La chaise de paille",
    "Mon père m’a toujours su innocent. Cette certitude ne m’a jamais rendu un dimanche auprès de lui. Aidez-moi à comprendre pourquoi, dans ses lettres, il me faisait voyager si loin de sa chambre. Aurait-il pu vouloir que je vive, même loin de lui ?"
   ],
   "M12": [
    "Quelques gouttes de pluie",
    "Quand je donne un prix à une chose, je sais comment l’obtenir. Voilà une bien triste habitude à encourager, même par plaisanterie, quand je tremble à l’idée de votre départ. Prêtez-moi la montre. Je passerai la nuit à me demander quand vous reviendrez la chercher."
   ],
   "M13": [
    "Les deux cachets",
    "J’ai connu un homme qu’un pli cacheté a privé de quatorze années. Voyez comme il est facile de l’oublier lorsqu’on tient soi-même la plume. Joignez aux lettres les instructions de mon père si vous les avez. À défaut, faites-moi écouter Marie avant de l’accuser."
   ]
  }
 },
 "G": {
  "titre": "Mon plus beau rôle",
  "lettre": "Ma mère avait une petite brosse de velours pour ôter la poudre de son habit après la représentation. Je la garde à Venise. Quand je rentre seul, je passe la brosse sur mes épaules, je salue les fauteuils et je m’accorde le luxe de manquer ma sortie.\n\nVoici mon ambition la plus extravagante. Un matin, sentir la brosse m’échapper des mains, entendre derrière moi « Vous en avez oublié là », puis attendre, le cou parfaitement immobile, que des lèvres viennent vérifier le travail.",
  "scenes": {
   "G02": [
    "Le premier rang",
    "Un clin d’œil traverse une loge et fait des heureux jusqu’au premier rang. Pour un secret à deux, c’est beaucoup de monde. Retournez votre dé. Si nous convenons que l’autre fera diversion, nous pourrons recommencer avec le premier objet venu, sous le nez de toute la ville."
   ],
   "G03": [
    "La tabatière",
    "Ramasser ma tabatière devant tout le monde, c’est offrir à l’ambassadeur une occasion de se moquer de mes mains. Parlez-lui des usages de Vienne. Il en sait assez pour nous laisser le temps de nous dire à voix basse ce que la comtesse cherche à acheter."
   ],
   "G05": [
    "Le troisième acte",
    "Six mois à chercher comment faire sortir deux hommes de deux coffres. Et vous voudriez que nous y entrions aussi ? La tentation est grande. Demandez-moi plutôt le rôle de celui qui livre le meuble. Vous aurez trouvé le seul homme que j’avais oublié dans ma propre pièce."
   ],
   "G07": [
    "Les petits caractères",
    "Il me faut des lunettes pour lire. J’en conviens volontiers entre nous, si vous voulez bien vous placer entre la porte et moi pour réclamer un coussin. Faites entrer les curieuses et il faudra que je les amuse. J’avais bien d’autres projets pour cette banquette."
   ],
   "G08": [
    "La famille du batelier",
    "À Venise, le silence d’un batelier s’achète. Sa famille, en revanche, est nombreuse. Si nous avons convenu d’un signe, retournez le coussin brodé. Je saurai occuper les fenêtres. Sinon, essayez de traiter avec le pilote du bateau de service. Il pourrait nous épargner la parade."
   ],
   "G09": [
    "La lanterne",
    "Le batelier peut vous procurer un baiser admirablement réglé. J’en connais jusqu’à la durée. Laissez donc brûler la lanterne et dites-moi que vous voulez me voir fermer les yeux. J’aurai beau m’appliquer, je ne saurai jamais à quel moment je vais céder."
   ],
   "G10": [
    "Chez Lucia",
    "J’entends déjà l’accusation. Giacomo a tout prévu, jusqu’au pont. Comme j’aimerais avoir ce talent ! Demandez à Lucia de vous raconter comment finissait ma comédie. Elle a vu ce que j’avais écrit avant que la comtesse s’en mêle. Au palais, nous en aurons besoin."
   ],
   "G11": [
    "La lune de Murano",
    "Dans un miroir, mon nez change de côté, la lune aussi, et je reste l’auteur des mêmes sottises. Sur les deux gravures que je cherche, la lune demeure à sa place. Regardez plutôt de quelle bouche part le ruban. Voilà ce que la comtesse peut intervertir."
   ],
   "G12": [
    "Le jeudi matin",
    "Faites de mes deux tasses une bonne réplique et je vous la volerai sur-le-champ. C’est ma façon la plus commode d’éviter une question qui m’embarrasse. Demandez-moi ce que je fais le jeudi entre huit heures et midi. Et, de grâce, gardez la réponse pour vous."
   ],
   "G13": [
    "Les applaudissements",
    "Qu’on célèbre votre victoire et je saurai saluer ma défaite avec grâce. J’aurais pourtant préféré jouer à deux. Si vous avez les deux images et la fin de ma pièce, montrez les gravures et soufflez-moi d’aller au bout de mon texte. Sinon, osez défier Ottavia aux dés."
   ]
  }
 },
 "H": {
  "titre": "Les cinq dernières guinées",
  "lettre": "Vous souvenez-vous de l’homme à la veste jaune qui me soufflait de m’arrêter, à la foire ? C’était mon marchand de chevaux. Il avait examiné la grise pour moi. Elle a le pied sûr et j’en avais déjà trois de sa trempe.\n\nJ’ai misé cinq guinées de plus pour vous voir mordre encore une fois le pouce de votre gant avant de lever la main. Je vous concède que c’est cher payé. Il m’arrive certains soirs de regretter de n’avoir pas poussé jusqu’à dix.",
  "scenes": {
   "H04": [
    "Le fond de l’assiette",
    "J’ai horreur qu’on choisisse pour moi ce que je peux supporter. À table, je guettais déjà sur votre visage l’air de pitié du médecin. Promettez-moi de monter écouter et de redescendre les mains vides si la maison se tait. Je vous croirai."
   ],
   "H07": [
    "La douane du roi",
    "À ma frontière, je pouvais bien vous prendre un caillou ou vous rendre la monnaie de votre audace. J’avais bien plus de mal à vous offrir ma main. Dites-moi que ce que vous risquez d’entendre vous effraie. Nous aurons alors la même chose à perdre."
   ],
   "H09": [
    "Ce que je regardais",
    "J’ai eu la sottise de parler de Catherine au moment où je me demandais si votre main allait se poser sur ma nuque. Gardez-moi les yeux ouverts. Demandez-moi de nommer une chose que vous faites comme personne. J’en avais déjà trouvé deux."
   ],
   "H12": [
    "La buée",
    "J’aurais payé cher pour qu’on me dise que Catherine me rendait ma liberté. Et dès le lendemain j’aurais détesté la bouche qui l’aurait inventé. Comptez à voix haute les coups sur la vitre. Pour le reste, ayez le courage de dire que vous l’ignorez."
   ],
   "H13": [
    "Un pas dans le couloir",
    "Je connais la longueur de ce couloir au pouce près. Ce qui me troublait, c’était le dernier pas. Indiquez-moi où poser la lampe. Si vous avez envie de me voir entrer, gardez pour vous le plaisir de prononcer mon nom depuis l’autre côté de la porte."
   ]
  }
 },
 "S": {
  "titre": "Le jupon qui sonne faux",
  "lettre": "J’ai cousu dans l’ourlet de mon jupon un grelot qui a perdu sa bille. Il vient de ma première paire de souliers de scène. Pour le retrouver parmi les autres, il faut faire tout le tour de ma taille en écoutant bien.\n\nJ’ai longtemps cru que je proposerais ce petit jeu à la personne qui danserait le mieux avec moi. À présent, si vous voulez tout savoir, je choisirais celle qui trouverait le grelot du premier coup et demanderait à faire un second tour.",
  "scenes": {
   "S07": [
    "L’ombre du fiacre",
    "À force de répéter, je connais jusqu’à l’endroit où mon cavalier posera le pouce. Ce soir-là, j’avais envie de me surprendre. Faites deux pas quand la voiture cache la lumière et attendez. Je peux très bien franchir le dernier pouce moi-même."
   ],
   "S10": [
    "La question restée en l’air",
    "Phœbus a fait rire une salle entière avec ma question. Je n’avais aucune envie de lui offrir le plaisir d’une revanche en public. Invitez-moi à la poser encore une fois, pour vos seules oreilles. J’avais surtout très envie qu’on me réponde."
   ],
   "S11": [
    "Les lettres d’or",
    "Déchirer votre billet m’aurait fait un cadeau bien encombrant. Au premier regret, combien vous devrais-je ? Montrez-moi plutôt le nom peint sur la malle. Racontez-moi l’étiquette que votre père pouvait enlever. J’aimerais savoir ce que partir vous coûte, même quand vous souriez."
   ],
   "S12": [
    "Le grand E",
    "J’ai fait exprès de signer bien gros. Une signature impressionne les gens pressés. Vous aviez pourtant rendez-vous avec moi en personne. Si vous gardez mon tambourin, prétextez un nœud récalcitrant. Si vous n’avez que le ticket, dépêchez-vous de rattraper la dame du vestiaire."
   ],
   "S13": [
    "Les derniers danseurs",
    "Avec un baiser au beau milieu du spectacle, je me retrouvais encore dans le numéro de Phœbus. Au troisième ponton, on attendait ma danse. Si vous avez appris le relais, tournez-moi le dos et passez les deux coups au rang suivant. Quelle jolie façon de me suivre !"
   ]
  }
 },
 "R": {
  "titre": "Le premier brouillon",
  "lettre": "Vous me croyez sans doute assez soigneuse pour brûler mes brouillons. Je le suis. J’ai pourtant dans ma table de nuit trois pouces de papier dont je ne sais que faire. On y lit, de ma main, « Venez de bonne heure ». J’ai biffé la suite avec une telle application que ma plume a traversé la feuille.\n\nLa suite, vous la voulez ? « Vous avez, en retirant vos gants, une façon de vous servir de vos dents que je ne puis souffrir de partager avec tout un salon. »",
  "scenes": {
   "R01": [
    "Le registre",
    "Un duel a ceci de commode que le bruit des armes couvre celui des presses. Vassy vous aurait fourni les pistolets avec plaisir. Inscrivez donc une exigence qui lui coûte. Les douze exemplaires en circulation, par exemple. Ou le nom du faussaire."
   ],
   "R03": [
    "Le coude de la marquise",
    "J’ai passé six ans à perfectionner cette écriture. Si vous croyez y lire mes hésitations, c’est que j’ai bien travaillé. Faites-moi déplacer mon coude. Une petite pointe de papier sous le mot « dix » mérite que vous lui sacrifiiez un compliment."
   ],
   "R04": [
    "La répétition",
    "Les personnes qui m’abandonnent toutes les décisions m’abandonnent aussi volontiers les conséquences. Au moment où je vous offre une seconde valse, risquez un mot dont vous répondrez devant témoins. « Défi » me divertit. « Envie » me fait fermer les yeux."
   ],
   "R06": [
    "Une affaire entre vous",
    "J’avais choisi la galerie pour ses glaces. Quel excellent endroit pour conclure un marché secret ! Reprenez ce que vous avez fait inscrire au registre. Si vous vouliez les douze copies, réclamez jusqu’à la dernière. Si vous vouliez un nom, demandez à Vassy de l’écrire sur sa carte."
   ],
   "R07": [
    "La dernière goutte de cire",
    "Vous avez beau comparer la pression des deux plumes, je peux écrire plus fort après le souper. Si vous avez repéré la petite pointe, faites passer la lumière derrière elle. À défaut, cherchez le filigrane. J’ai toujours eu un faible pour le papier à musique."
   ],
   "R08": [
    "L’ivoire",
    "Si j’avais voulu six bougies et autant de témoins, j’aurais agité la sonnette. Laissez donc cet éventail où je l’ai mis. Un baiser sur l’ivoire me donnerait une délicieuse difficulté à résoudre. Comment vous le rendre sans y perdre la moitié ?"
   ],
   "R09": [
    "Le classement de Vassy",
    "Les affaires de cœur du président se cuisinent assez bien au beurre. Ses véritables passions lui coûtent de l’argent. Si vous avez reconnu ma harpe, cherchez la quittance parmi les dettes acquittées. Sinon, observez le valet quand votre main approche des enveloppes."
   ],
   "R10": [
    "Une voix derrière la soie",
    "Sous les hérons, j’ai retenu mon souffle. Devant douze personnes, vous pouviez gagner un bel éclat de rire en sacrifiant le mot que nous avions entre nous. Gardez-le. Si vous m’avez promis un défi, même l’aveu le plus tendre arriverait fort mal à sa place."
   ],
   "R11": [
    "Le prochain numéro",
    "Le nom de l’actrice aurait fait tomber Vassy. Il aurait aussi donné aux douze de quoi imprimer tout un numéro aux dépens d’une femme absente. Si vous avez la quittance, masquez les noms et rapprochez les déchirures sous le verre. Sinon, risquez une expertise imaginaire."
   ],
   "R12": [
    "Le pli intact",
    "Qu’on m’assure que cette femme méritait son malheur et je retrouverai toutes mes bonnes raisons de le lui avoir fait. J’en ai une collection admirable. Demandez-moi plutôt si je lui écrirais encore, certaine de ne jamais obtenir son pardon. Laissez durer le silence."
   ]
  }
 },
 "N": {
  "titre": "Une côte sans nom",
  "lettre": "Sur la dernière page de chacun de mes journaux de bord, je dessine de mémoire la rive de la Tamise où j’habite. Je ne triche jamais. Au premier oubli, je pose le crayon. Une année, il ne restait guère qu’un escalier et une boutique de gants.\n\nCette nuit, j’ai essayé de dessiner votre profil selon la même règle. La ligne va du front jusqu’au petit creux au-dessus de la lèvre. À cet endroit précis, il m’a fallu poser le crayon. Vous devinez bien pourquoi.",
  "scenes": {
   "N03": [
    "Une aiguille de travers",
    "Faire réparer la boussole aurait effacé la seule preuve qu’un amiral de Sa Majesté pouvait perdre une bataille contre une huître. Gardez-la plutôt jusqu’à ce que nous ayons vu les deux plaques. J’aurai une excellente raison de vous emmener avec moi."
   ],
   "N07": [
    "Les frais de voiture",
    "Pour une fois que je laissais à quelqu’un d’autre le soin de tracer la route, j’espérais une petite folie. Le pont, je l’aurais choisi moi-même pour gagner du temps. Demandez-moi plutôt combien de tournants nous pourrions prendre en longeant les quais."
   ],
   "N09": [
    "Le second couvert",
    "Devant cette souris, vous pouviez me faire rire. J’avais plus de mal à vous dire ce qui se passe quand je tourne la clef après six mois de mer. Parlez-moi de la lampe que vous laissez allumée chez vous. Je saurai pourquoi vous le faites."
   ],
   "N11": [
    "Sous la table royale",
    "J’avais confié le nom de l’île à votre peau. Quelle imprudence si vous comptiez l’offrir à la reine sous un autre nom ! Quand mon doigt trace un trait dans votre paume, rendez-moi tout bas les quatre syllabes. Ce sera à moi de les prononcer devant la Cour."
   ],
   "N12": [
    "Trois brasses de trop",
    "Pike m’offrait la gloire et trois brasses d’eau qui n’existent pas. Ada avait tenu la sonde là où le bateau du courrier aurait touché le fond. Réclamez nos deux signatures sous le nom d’Orimara. Pour obtenir le tirage, apportez l’épreuve visée par Ada."
   ]
  }
 },
 "J": {
  "titre": "La mesure recopiée cinq fois",
  "lettre": "Je compose à peu près convenablement tant que personne ne vient se pencher par-dessus mon épaule. J’y veille avec assez de soin. Il y a cependant, dans la valse de ce soir, une mesure que Lucie a dû me faire recopier cinq fois.\n\nJe m’étais imaginé votre menton posé là, tout contre mon col, et votre main passant sous mon bras pour tourner la page. À chaque tentative, j’oubliais de laisser à votre main le temps de revenir.",
  "scenes": {
   "J01": [
    "La caisse du piano",
    "Laisser le rideau ouvert aurait mis tout le salon dans le secret. Pour que je puisse vous dire « vous me manquez » en pleine représentation, posez la main à l’autre bout du piano. Imitez les deux coups brefs et la longue pression. Attendez la mienne."
   ],
   "J05": [
    "Le tour de Lucie",
    "On me fait régulièrement l’honneur de parler à ma place. J’aurais eu bien mauvaise grâce à laisser faire la même chose à Lucie. Demandez-lui à quelles conditions elle prendrait la parole. Elle veut apporter la preuve elle-même, pour que sa fille n’ait jamais à la défendre."
   ],
   "J09": [
    "Le bout libre",
    "La clef d’accord, je pouvais la ramasser d’une main. Que croyez-vous que je comptais faire de l’autre ? Sous la nappe, laissez-moi le temps de l’avouer. Tendez votre poignet au bout libre du ruban et demandez-moi la permission de rester."
   ],
   "J11": [
    "Le troisième temps",
    "Trois temps égaux donnent le départ à tous les musiciens. Pour me faire signe derrière le rideau, reprenez notre signal sur le bois. Deux coups brefs, puis le poids de votre main. Si nous n’en avons pas convenu, essayez de retrouver le ruban sous le velours."
   ],
   "J12": [
    "La leçon de trop",
    "Je savais fort bien comment payer Lucie. J’ignorais en revanche si vous alliez me rendre ma veste et prendre congé. Au lieu de solder mes comptes, avouez-moi ce petit mensonge au sujet du froid. J’aurais volontiers sacrifié la veste pour le plaisir de le lire sur vos lèvres."
   ]
  }
 },
 "K": {
  "titre": "Le revers de ma manche",
  "lettre": "J’ai fait coudre dans ma manche gauche une petite poche dont mon tailleur a juré de taire l’usage. Il y tient exactement un noyau de cerise. Depuis des années, à chaque réception, je me promets de l’offrir à la première personne qui me donnera envie de rire en pleine cérémonie.\n\nCe soir, en rentrant, j’ai trouvé la poche vide. J’y ai glissé deux doigts. J’ai eu, l’espace d’un instant, la sensation délicieuse de refermer votre main sur la mienne une seconde fois.",
  "scenes": {
   "K04": [
    "Une place à bord",
    "Je savais à qui donner les quatre places de ma barque. Ce qui me retenait sur ces marches, c’était l’idée de laisser cinquante personnes derrière moi. Osez me dire que vos lanternes gênent le bac. Puis emmenez-moi réparer notre sottise avant que le dernier caïque s’éloigne."
   ],
   "K06": [
    "Le fond de la tasse",
    "Vous n’imaginez pas combien de gens ratent une cible pour me plaire. La marchande les reconnaît à leur façon de viser trop longtemps. Lancez votre arête de bon cœur. J’aime ce gage exquis qui me laisse le droit de refuser un baiser, même après une défaite."
   ],
   "K10": [
    "La cape de Sema",
    "J’ai failli oublier qu’à la seule vue de mon visage cent hommes lâcheraient leurs rames pour saluer. Sema m’a retenu juste à temps. Laissez-moi près de vous, sous ma cape. Si le salut de la lampe vous échappe, je ferai volontiers le détour par le vieux quai."
   ],
   "K12": [
    "Les ricochets",
    "Mon frère aussi m’avait juré qu’il agissait de son plein gré. Depuis, je me méfie des serments prononcés trop vite. Hésitez un peu devant le sacrifice d’une grasse matinée, puis demandez-moi l’heure de la partie. J’aurai tout le trajet jusqu’à la rive pour vous plaire."
   ]
  }
 },
 "L": {
  "titre": "La septième fiole",
  "lettre": "Sur la tablette de ma chambre, il y a sept fioles, une pour chaque matin. Celle du vendredi est vide. J’ai bien essayé d’y faire entrer l’odeur du pain chaud, du papier froissé, du petit pli de peau qui se creuse au poignet quand on me tend une tasse. J’obtenais une pâtisserie fort honnête.\n\nJe me suis enfin décidée à jeter mes recettes. J’attends de pouvoir, un vendredi, enfouir mon nez dans le cou de quelqu’un qui me demandera en riant si j’ai retrouvé ce qui manquait.",
  "scenes": {
   "L05": [
    "Derrière les jalousies",
    "Un café contre une histoire, quelle jolie plaisanterie. Seulement, dès que le plateau arrive, chacun se croit un droit sur mon secret. Faites donc rire ces curieux aux dépens des tuiles. J’aime pouvoir rire avec eux et savoir que nous gardons un toit pour nous deux."
   ],
   "L08": [
    "Le premier plat",
    "Vous l’avez vue, cette ombrelle que je tenais à la main en prétendant l’avoir oubliée ? Il m’a fallu toute mon assurance pour débiter une pareille sottise. Si le souper peut attendre, demandez-moi jusqu’où irait mon retard. J’aurai le plaisir de faire le premier pas."
   ],
   "L12": [
    "La seconde boucle",
    "J’avais disposé les bougies moi-même. Je savais exactement ce que valait mon profil dans cette lumière. Complimentez-le et je sais déjà quoi répondre. Avouez-moi plutôt cette petite inconvenance du pain trempé dans le café. Voilà un matin que je peux imaginer les cheveux en bataille."
   ],
   "L13": [
    "Avant la première fournée",
    "La place à côté de vous me plaît aussi pour y rire des perroquets de Feride. Si nous nous retrouvons un jour derrière le rideau de soie, épargnez-moi pourtant les devinettes. Dites-moi votre envie de m’embrasser et laissez-moi le bonheur de vous dire la mienne."
   ]
  }
 },
 "P": {
  "titre": "Le ciel plié en quatre",
  "lettre": "Il y a un an, au théâtre de Sainte-Luce, j’ai demandé qui avait peint le ciel. Ninon m’a donné votre nom et une chute de toile tachée de bleu. J’ai eu l’air assez sot pour qu’elle m’en offre une seconde.\n\nJe garde la première dans mon livre de bord, à la page d’une traversée sans histoire. J’y ai dessiné de mémoire votre main tenant un pinceau. Depuis que j’ai vu vos doigts pour de bon, j’ai repris ce dessin trois fois. Une quatrième exigerait votre présence.",
  "scenes": {
   "P04": [
    "La chaloupe à quai",
    "J’avais attendu que vos malles soient à terre et que la rue soit libre. À bord, comment aurais-je su si vous plaisantiez par prudence ? Sur le quai, vous pouviez enfin me dire votre peur et votre colère, même si ma figure vous plaisait. J’avais des excuses à vous faire."
   ],
   "P09": [
    "La distance exacte",
    "Le tour du pouce me permet d’embrasser sur scène sans effleurer une bouche. Je le connaissais déjà. Ce qui me manquait, devant cette glace, c’était une phrase que vous reconnaîtriez entre mille. Regardez-moi et demandez « On reprend ? » Je saurai alors quelle question guetter en coulisse."
   ],
   "P12": [
    "Trois nœuds manqués",
    "D’ordinaire, je fais ce nœud dans le noir, les pieds dans l’eau. Vous pouviez tenir le cordon tant que vous vouliez, j’aurais encore tremblé. Parlez-moi de ce matin où vous pourriez n’avoir personne à qui montrer le ciel que vous avez peint. Je trouverai peut-être le courage de vous demander une leçon."
   ],
   "P13": [
    "Le quatrième pas",
    "Sur les planches, j’avais appris à quel instant incliner la tête. Sous la pluie, j’avais besoin de choisir. Reprenez notre question du miroir si nous en avons une, ou demandez-moi si j’ai toujours envie de ce baiser. Et donnez-moi le temps de vous répondre."
   ]
  }
 },
 "V": {
  "titre": "La boîte à tabac",
  "lettre": "Je garde un peu de farine dans une boîte à tabac au fond de ma malle. Les dimanches où je suis de garde, j’en verse une pincée sur le dos de ma main. Fermez les yeux, soufflez doucement, et vous voilà pour une seconde dans la cuisine de ma mère.\n\nJ’ai voulu le faire ce matin. J’ai vu votre bouche s’approcher de ma main pour souffler à ma place. J’en ai mis plein mon uniforme. Mon ordonnance croit que je me poudre en secret.",
  "scenes": {
   "V02": [
    "La septième pose",
    "Dans l’album, vous trouverez six excellentes raisons de ne plus jamais me faire photographier. Je serais capable de vous en fournir une septième en regardant l’objectif. Placez-vous tout contre l’appareil et demandez-moi de vous regarder. Cinq secondes, c’est bien court quand j’oublie de poser."
   ],
   "V10": [
    "De la belle écriture",
    "Madeleine imite si bien ma signature que j’aurais moi-même hésité à jurer de mon innocence. En vous voyant près du capitaine, je brûlais de savoir avant la première mesure quelle ligne de votre carnet vous m’auriez donnée de votre plein gré. La dernière me ferait délicieusement attendre."
   ],
   "V12": [
    "La lumière sur la colline",
    "Je vous avoue que j’aime assez l’effet de cette veste. Seulement, le dimanche, je la laisse sur une chaise et j’ai les avant-bras dans la pâte. Demandez-moi ce que je fais chez moi, en m’appelant Adrien. Vous verrez combien j’ai de peine à m’arrêter d’en parler."
   ]
  }
 },
 "F": {
  "titre": "La quatrième sonnette",
  "lettre": "J’en avais emporté une quatrième. Elle est restée dans la poche de mon tablier, enveloppée dans un mouchoir pour ne pas me trahir. Si vous aviez pris votre air sérieux en me rendant la troisième, j’aurais encore eu une raison de vous revoir.\n\nCe qui m’a décidée à vous inviter, c’est un petit courant d’air chaud sur ma main, mardi, quand vous avez soufflé sur le cuivre avant de le polir. J’ai passé le reste de la journée à remonter cette manche-là.",
  "scenes": {
   "F04": [
    "Le grand L",
    "Mon nom sur une facture, je sais déjà ce que ça donne. J’ai rempli des carnets entiers pour le compte des autres. Imaginez un peu le plaisir que j’aurais à l’entendre suivi du mot « propriétaire ». Essayez tout haut, dans la cour. Tant pis pour les fenêtres ouvertes."
   ],
   "F08": [
    "Un coin de drap",
    "J’avais lâché mon coin exprès. Si vous sortez trop vite pour vous excuser, il ne me reste qu’à vous le rendre avec un sourire. Demandez-moi donc combien de temps il me faudra pour retrouver la mémoire. Sous ce drap, j’ai toute la soirée."
   ],
   "F12": [
    "Une chaise libre",
    "Dans tous mes plans de pension, j’oublie toujours de dessiner une chaise pour moi. Vous comprenez pourquoi l’éloge des chambres me remet si vite au travail ? Si je vous demande un jour de rester sans que j’aie rien à faire pour vous, essayez. Même cinq minutes."
   ]
  }
 },
 "X": {
  "titre": "La place du souffleur",
  "lettre": "J’ai fait tendre du velours sous la tablette du souffleur. Vous allez me prêter quelque raffinement coupable. La vérité est autrement embarrassante. Aux premières répétitions, je me glisse dans ce trou, le menton sur les bras, et j’écoute la personne qui répète seule sur la scène.\n\nPendant trois semaines, j’ai imaginé votre voix à cet endroit, butant sur un de mes vers, se reprenant, puis éclatant de rire. Le soir où je vous ai enfin écrit, j’avais supprimé le vers. Je regrettais déjà votre rire.",
  "scenes": {
   "X06": [
    "Le pli de la lettre",
    "Achever ma lettre à ma place aurait été d’une cruauté dont je me serais volontiers cru l’inventeur. Il me fallait la liberté d’hésiter. Dites « Donatien » devant la glace, puis regardez ce que fait ma main gauche quand vous me laissez ce silence."
   ],
   "X10": [
    "Les deux lignes",
    "Je pouvais obtenir sur commande une déclaration sublime. J’en avais payé le papier et l’encre. Quelle imprudence de vous montrer la page, alors que je brûlais d’entendre une volonté qui m’échappe ! Exigez, si tel est votre désir, que nous restions debout, les yeux dans les yeux."
   ],
   "X12": [
    "Un point d’encre",
    "Sur scène, je sais faire trembler une salle entière au moyen d’une pause. Dans la loge, je tremblais à l’idée que vous me répondiez. Demandez ce que ma main gauche oserait vous écrire. Attendez surtout que j’aie décidé de la ponctuation."
   ],
   "X13": [
    "Une heure de chocolat",
    "Vous faire rougir en une heure ? J’aurais accepté ce défi avec délices. Mais au dernier coup de la pendule, quelle raison auriez-vous eue de rester ? Glissez dans votre réponse la moindre condition pour demain. Vous me verrez prendre un soin extravagant de l’heure présente."
   ]
  }
 },
 "Y": {
  "titre": "La vingt-huitième pendule",
  "lettre": "J’en garde une sous mon établi. Son cadran est vierge et le balancier ne se met en marche que si l’on pose deux doigts sur la petite plaque de cuivre. Il bat alors au rythme de la main qui le touche. Avec la mienne, vous devinez le résultat.\n\nJe l’avais mise en vitrine avant votre passage. Je comptais vous demander de l’essayer. Puis j’ai imaginé votre main près de la mienne et toute la rue qui entendrait votre réponse. J’ai préféré vous demander l’heure.",
  "scenes": {
   "Y04": [
    "Le sillage du vapeur",
    "Au bord du fleuve, une absolution m’aurait laissé seul avec ce que j’avais fait de cette minute. Demandez-moi ce qui est arrivé à Rose et à Baptiste. Tant que vous prononcez leurs deux noms, il m’est impossible de me réfugier derrière la mécanique de ma montre."
   ],
   "Y07": [
    "Au-dessous du balcon",
    "Les musiciens s’accordaient depuis un quart d’heure et je leur en savais gré. Je craignais que la première mesure ne vous donne envie de rejoindre le bal. Si vous voulez encore attendre, demandez-moi la main. Deux pouces qui se frôlent suffisent pour donner le départ d’une valse."
   ],
   "Y10": [
    "Le tour de la cheminée",
    "Sur mes doigts, je sais compter jusqu’à l’éternité. Le difficile, pour un horloger, c’est de confier la mesure à quelqu’un d’autre. Proposez-moi de vous suivre sans compter. Au premier faux pas, j’aurai une excellente raison de vous rattraper. Au deuxième, méfiez-vous de ma bonne foi."
   ],
   "Y12": [
    "La minute suivante",
    "On me promet facilement une autre année. J’en ai vu passer assez pour savoir combien de choses s’oublient entre deux bals. Si je vous confie ma peur du silence après le dernier battement, gardez ma main dans la vôtre une minute entière. Puis demandez-moi la suite."
   ]
  }
 }
};

function retour34(p,r){
 const m=r.aid34;
 if(!m||m.used||!r.end||r.end.end>=4||r.feedback||r.private||amitie34(r))return;
 for(let i=m.steps.length-1;i>=0;i--){
  const row=m.steps[i],s=repriseEtat34(p,r,row);
  const old=r.history[r.history.length-row[1]-1];
  if(!old||old.src!==s.scene)continue;
  const sc=scene(s,p);
  const prior=sc.choices.find(q=>q.label===old.label);
  // Retrouver la dernière vraie bifurcation qui donne encore accès au cœur.
  if(chemin34(p,{...s,aid34:{...m,used:true}},prior?.id)){
   return {s,title:sc.title,old:old.label,source:s.scene};
  }
 }
}
function reprendre34(p,r,src){
 if(!r||p.runs[r.id]!==r)return false;
 const point=retour34(p,r);
 if(!point||point.source!==src)return false;
 historique35(p,r);
 const m=r.aid34;
 m.used=true;m.from=src;m.steps=[];
 for(const k of Object.keys(r))delete r[k];
 Object.assign(r,point.s,{aid34:m});
 if(r.report){
  r.report.route=r.report.route.slice(0,r.history.length);
  r.report.rating=0;r.report.replay=0;
 }
 return true;
}
function alerte34(r){
 if(!r.feedback||r.end||amitie34(r))return '';
 const src=r.feedback.src,f=r.flags;
 switch(src){
 case 'Y10':return f.DANCE?'':'« Depuis deux siècles, je sais compter. Ce que je voulais apprendre, c’était à vous suivre. » Lazare vous rend la main.';
 case 'J11':return f.BACK?'':'Julian reste un instant derrière le rideau. Il attendait le signe de votre retour.';
 case 'X10':return f.WANT?'':'Le marquis replie la page. « Je connais mon texte. J’aurais voulu entendre votre désir à vous. »';
 case 'X13':return f.MORNING?'':'Il éteint les bougies une à une. « Et quand le jour se lèvera ? »';
 case 'M12':return f.PRICE?'« J’aurais voulu qu’une fois, le prix n’entre pas en ligne de compte. » Edmond referme sa bourse.':'';
 case 'R01':return f.COPIES||f.NAME?'':'La marquise a retenu votre promesse. Songez à ce que vous pourrez vraiment obtenir en échange de votre silence.';
 case 'R04':return f.WANT||f.DARE?'':'« Voilà qui ne me dit guère ce que vous leur répondrez. » Elle attendait une promesse dont vous vous souviendriez en public.';
 case 'R06':return f.LIE?'Elle retire sa main. Votre parole vient de changer de valeur à ses yeux.':'';
 case 'R10':return f.TRUE?'':'La marquise se tait. Au milieu des applaudissements, elle a entendu la différence entre votre promesse et votre réponse.';
 case 'R11':return f.SOLD?'Du bout de son éventail, elle raye un nom sur le papier. Le vôtre ou celui de l’actrice ?':'';
 case 'G03':return f.BARGAIN?'Ottavia a votre parole. Vous lui avez promis une confidence que Giacomo croira destinée à vous seul.':'';
 case 'G07':return f.GLASSES&&f.PRIVATE?'':'Ce qu’il espérait partager à deux vient de lui échapper.';
 case 'G08':return f.OFFSTAGE?'':'Il écarte le rideau de la gondole. « Croyez-vous qu’il y ait un seul recoin de Venise où personne ne nous voie ? »';
 case 'G13':return f.CURTAIN||f.RESCUE?'':'Giacomo salue le public. Il cherche votre regard dans les coulisses.';
 default:return '';
 }
}

// Avant la réponse, une première intuition puis une précision sur la même scène.
const conseils34={
 A:{"A02":["Un dessin de broderie a deux faces. Laquelle échappe au public ?","Passez derrière le rideau et soulevez la doublure du dernier gardénia. L’atelier y a cousu son reçu."],"A04":["Tout le théâtre parle à la place de Lucile et d’Ida.","Demandez aux deux couturières ce qu’elles veulent faire du billet. Adèle attend leur réponse autant que la vôtre."],"A06":["Les noms changent d’une page à l’autre. Qu’est-ce qui se répète ?","Rapprochez les numéros du carnet de commandes et du registre des locations. La même main a inscrit le même numéro dans les deux livres."],"A08":["La ville se réveille bien avant les chanteuses. Qu’aimerait-elle entendre au réveil ?","Interrogez Adèle sur les bruits de son matin idéal. Laissez-lui le plaisir d’en inventer la suite."],"A10":["Qui verra le dessin que vous faites maintenant ?","Montrez à Adèle une page de votre carnet que le journal ne verra jamais. Dessinez-y la table de son prochain jour de congé."]},
 O:{"O03":["La silhouette est là. Qu’y a-t-il entre elle et la lampe ?","Employez votre papier blanc pour intercepter le faisceau de la lanterne. Vous pourrez emporter le portrait de cet imposteur."],"O04":["Qui regarde le miroir par-dessus votre épaule ?","Gardez le nom du comédien pour vous. Sur la buée de la glace, proposez-lui un rôle que vous pourriez tenir ensemble."],"O06":["Pourquoi un homme qui commande à tant de monde redouterait-il un si petit public ?","Laissez Othello choisir devant qui il jouera et sous quel nom. Dans cette gondole, vous êtes la première personne à qui il confie son trac."],"O07":["Les équipages reconnaîtront-ils un feu rouge isolé ?","Demandez à Agata de vous enseigner le rappel sur sa propre lampe. Deux éclats brefs, puis un long, dans cet ordre."],"O10":["Le général a laissé un silence à la fin de sa tirade. À qui le destine-t-il ?","Donnez-lui la réplique dans le rôle du pont. En lui réclamant un droit de passage, vous entrez dans sa comédie."],"O12":["À qui appartient le blanc au bas de l’affiche ?","Tendez-lui la plume. Laissez-lui le choix de son nom de scène et offrez-lui le vôtre en premier."]},
 T:{"T02":["La mer se retire. Que fait l’encre au bord de la carte ?","Laissez tomber une goutte dans la maquette de la baie. Elle vous donnera le nom de la passe où le courant porte au large."],"T03":["Un même éclat d’argent passe devant le hublot. L’avez-vous déjà vu ?","Suivez la petite raie à l’aile fendue pendant un tour entier. C’est elle qui peut vous montrer le piège du phare."],"T04":["Dans son souvenir, qui lui laissait toujours le soin de mener la danse ?","Offrez à Nemo de le faire tourner. Lui qui tient la barre toute l’année aimerait se laisser conduire le temps de quelques pas."],"T07":["Deux secousses. Que vous a-t-il promis dans l’escalier ?","Repartez tout de suite avec lui, sans exiger d’explication. La règle que Nemo a posée pour vous protège le capitaine, lui aussi."],"T08":["Une lentille pleine d’eau peut-elle garder son éclat ?","Cherchez le chapelet de bulles au-dessus de la lentille. La poche d’air vous indiquera quel levier peut libérer les raies."],"T10":["Qui pourrait bien avoir besoin que l’on vienne le chercher sur la jetée ?","Racontez-lui votre premier retour au port et ce que vous guettiez sur le quai. Vous lui laisserez le choix de vous confier le sien."]},
 E:{
  E04:['Que pourriez-vous ajouter à son ciel, à la manière de son père ?','Dessinez l’étoile dans son carnet et proposez-lui de signer avec vous. Un crayon suffit.'],
  E06:['Elle sait déjà qu’on la regarde. Dites-lui ce que vous cachez si bien.','Avouez que vous craignez de la décevoir depuis le bas de l’escalier. Elle reconnaîtra sa propre inquiétude.'],
  E09:['La plume est entre ses doigts. Y a-t-il une crainte que vous ne lui ayez pas encore avouée ?','Si vous avez déjà partagé vos craintes, tentez de lui faire écrire sa réponse à un baiser. Sinon, proposez d’écrire chacun ce que vous craignez de perdre.']
 },
 B:{
  B04:['Le nœud de son gant vous donne une excuse pour lui tendre la main.','Demandez-lui la permission de défaire le nœud et attendez son accord. Il aura tout loisir de conduire la danse.'],
  B07:['Arthur vous confie un peu de lui-même en vous montrant ce portrait.','Demandez à garder le dessin et mettez-le à l’abri dans le portefeuille. Ce geste peut encore gagner sa confiance.'],
  B09:['Vous souvenez-vous de ce que sa main savait faire sans même tenir un crayon ?','Rappelez-lui que vous avez reconnu le baronnet quand il dessinait dans le vide. Ou demandez comment l’aider quand la douleur revient.']
 },
 D:{
  D04:['Il vous offre le choix entre examiner une porte et entendre un aveu.','Demandez-lui de rester et de vous montrer ce que vous risquez. Il pourra parler, et sa soif diminuera.'],
  D06:['Avant de vous approcher, regardez sa soif. Une limite clairement posée peut vous rapprocher.','Le baiser ajoute 32 de soif. S’arrêter au premier signe de faim demande de l’empathie et réduit la soif de 10 en cas de réussite.'],
  D07:['Vous n’avez que dix minutes. Il sait trop bien combien dure un serment.','Avouez que votre propre désir vous fait peur. Si vous avez la clé de cuivre, la lui montrer en affirmant votre liberté apaise davantage sa soif.']
 },
 C:{
  C02:['Qui devrait décider de ce que le journal apprendra ce soir ?','Demandez à Cécilia jusqu’où elle souhaite vous voir aller en son nom. Elle tient à garder la parole.'],
  C10:['Derrière le rideau, vous pouvez lui laisser choisir le moment de votre entrée.','Dites-lui que vous en avez envie et laissez-la choisir l’instant. Une danse à deux, loin des regards, peut aussi vous rapprocher.'],
  C11:['Qu’auriez-vous peur de retrouver une fois le rideau tombé ?','Dites-lui que vous craignez de ne savoir que commencer, ou parlez de la tasse solitaire sur votre table.']
 },
 M:{
  M04:['Ce prénom vous plaît. Laissez-lui le plaisir de vous l’offrir.','Restez auprès de lui et laissez-le répondre aux visiteurs. Lui seul peut vous inviter à l’appeler Edmond.'],
  M10:['Le rivage peut attendre un tour de plus.','Pour vous rapprocher en douceur, demandez un autre tour en posant la main sur la sienne.'],
  M11:['Que souhaitait un père pour la vie que son fils avait encore devant lui ?','Parlez à Edmond de la permission de vivre. Vous pouvez aussi lui raconter ce départ que vous avez fait semblant de bien prendre.'],
  M12:['À quel prix donneriez-vous un prétexte de vous revoir ?','Confiez-lui la montre jusqu’à ce que vous veniez la reprendre. Un prix, même pour rire, le blesserait.'],
  M13:['La dépêche est prête. Marie a-t-elle seulement pu se défendre ?','Retenez la dépêche. Si vous ne pouvez pas joindre la preuve aux lettres, demandez à Edmond d’entendre Marie demain.']
 },
 H:{
  H04:['Pourriez-vous lui promettre la vérité, même dans une maison silencieuse ?','Engagez-vous à lui dire aussi si vous n’entendez rien. Il a besoin de pouvoir croire votre récit.'],
  H07:['Il faut un trésor pour passer la frontière. Lequel gardez-vous au fond du cœur ?','Confiez-lui que ce qu’il espère vous faire entendre vous effraie. La peur est un secret que vous pouvez partager.'],
  H09:['Au coin du feu, donnez-lui une raison de vous regarder les yeux ouverts.','Demandez ce qui vous rend unique à ses yeux. Lui proposer de revoir Catherine à travers vous risque de vous éloigner.'],
  H12:['Un bruit sur le verre ne vous a pas confié de message.','Tenez-vous aux trois coups et avouez votre incertitude. Prêter un message à Catherine trahirait sa confiance.'],
  H13:['Sur le seuil, il attend de savoir à qui reviendra le prochain pas.','Demandez-lui de vous accompagner jusqu’à la porte et réservez-vous le plaisir de l’inviter ensuite.']
 },
 G:{
  G02:['Au milieu des curieux, il vous faudra un geste que seuls vous deux comprendrez.','Retournez le dé pour convenir d’une diversion. À deux, vous pourrez plus tard détourner tous les regards.'],
  G03:['L’ambassadeur aime s’entendre parler. Pour une fois, cela pourrait vous servir.','Interrogez-le sur les usages de Vienne. Vous ménagerez un instant à Giacomo sans rien promettre à Ottavia.'],
  G05:['Le coffre a bien dû entrer sur scène. Qui vous a échappé ?','Proposez de jouer la personne qui livre le coffre. Le rôle du menuisier vous vaudra son entière attention.'],
  G07:['Il vous laisse voir un détail de sa vie qu’il dérobe aux regards des autres.','Asseyez-vous devant Giacomo pour cacher ses lunettes et réclamez un coussin par la porte entrouverte.'],
  G08:['Les passants repéreront vos armoiries de loin. Avez-vous convenu d’un signe ?','Si vous avez un pacte, retournez le coussin pour lancer la diversion. Sinon, tentez de négocier le bateau de l’imprimeur.'],
  G09:['Sous le pont, la lanterne est peut-être votre meilleure alliée.','Gardez la lumière. Dites-lui que vous aimeriez voir à quel moment il fermera les yeux.'],
  G10:['Un auteur connaît la fin qu’il a écrite. Qui d’autre pourrait vous la raconter ?','Demandez à Lucia comment s’achevait la pièce de Giacomo. Connaître sa dernière réplique pourra vous éviter de parier.'],
  G11:['Un miroir trahirait la supercherie par bien plus qu’un mot.','Trouvez les deux gravures où la lune reste du même côté. Seule la personne qui prononce la réplique doit changer.'],
  G12:['Deux tasses. À quelle heure pourriez-vous vous asseoir là, sans public ?','Intéressez-vous à ses matinées entre huit heures et midi. Gardez pour vous ce que vous apprenez, sans jamais lui donner de prix.'],
  G13:['Vous pouvez gagner la salle et perdre Giacomo. À qui laisserez-vous le dernier mot ?','Avec les deux gravures et la fin originale, montrez les images et laissez Giacomo finir sa pièce. Sinon, tentez de défier Ottavia aux dés.']
 },
 S:{
  S07:['Si vous dansiez dans l’ombre, qui choisirait l’espace entre vous ?','Faites deux pas à l’abri des regards. Laissez Esmeralda décider elle-même de la distance.'],
  S10:['Elle sait ce que vaut une plaisanterie faite à ses dépens. Offrez-lui un autre souvenir.','Proposez-lui de poser à nouveau sa question, avec la promesse qu’une seule personne pourra l’entendre.'],
  S11:['Il y a une histoire derrière le nom que vous tenez tant à laisser sur la malle.','Racontez-lui l’étiquette en papier que votre père pouvait décoller. Ce souvenir lui dira combien vous redoutez les départs.'],
  S12:['Le régisseur est pressé. À qui appartient vraiment ce qui se joue entre vous ?','Gardez ce qu’il réclame et invoquez le nœud du ruban. Esmeralda pourra vous répondre elle-même.'],
  S13:['Comment pouvez-vous l’accompagner tout en lui laissant la scène ?','Gardez le rythme depuis le bord de la piste. Si vous connaissez le relais, transmettez les deux coups au rang suivant.']
 },
 R:{
  R01:['Quelle demande pourriez-vous répéter mot pour mot si Vassy vous prenait à part ?','Réclamez les douze exemplaires ou le nom du faussaire. Retenez votre demande exacte, vous aurez à la renouveler.'],
  R03:['Vous êtes deux à regarder la signature. Où la marquise a-t-elle posé le coude ?','Demandez à voir le bord du papier. Vous pourrez ensuite examiner la marge à la lumière.'],
  R04:['Imaginez le salon entier suspendu à vos lèvres. Que pourriez-vous encore assumer ?','Dites que vous en aviez envie ou que c’était un défi. Il faudra donner la même raison devant tout le salon.'],
  R06:['Regardez dans la glace. Votre parole devant le Cercle a encore un témoin.','Si vous avez réclamé les douze copies, exigez leur retour. Si vous avez demandé un nom, demandez à Vassy de l’écrire.'],
  R07:['La cire chauffe déjà. Cherchez ce que vous verriez en tenant le papier devant la flamme.','Si vous avez repéré la petite pointe, placez la flamme derrière elle. Sinon, tentez de retrouver les marques par transparence.'],
  R08:['L’éventail peut porter un message, même fermé.','Déposez un baiser sur l’ivoire et laissez la marquise décider du trajet qu’il fera.'],
  R09:['Une lettre d’amour cache bien des choses. Où le prix de son rachat a-t-il pu être consigné ?','Soulevez le rabat des « Dettes acquittées ». Une quittance peut suffire à vous défendre sans livrer de noms.'],
  R10:['La marquise a déjà entendu votre réponse à cette question, en tête à tête.','Reprenez exactement le motif annoncé à la seconde valse. Si vous avez parlé de défi, tenez-vous au défi. Si vous aviez envie de danser, dites-le publiquement.'],
  R11:['Vous pouvez prouver ce qui s’est passé tout en protégeant les amants.','Si vous avez les deux morceaux, cachez les noms et rapprochez les bords sous le verre. Sinon, gardez le secret de l’actrice, quitte à bluffer.'],
  R12:['Que resterait-il de ses remords si le pardon lui était refusé ?','Demandez-lui si elle voudrait toujours envoyer la lettre sans espoir de pardon. Puis laissez-lui le temps de répondre.']
 },
 N:{
  N03:['Et si vous trouviez une bonne raison de garder la boussole encore un moment ?','Proposez à Noor de vous la réclamer après avoir vu les plaques. Elle pourra reprendre son enquête avec vous.'],
  N07:['Chaque virage vous donne un peu plus de temps côte à côte.','Demandez combien de tournants le cocher prendra le long des quais. Le détour est une invitation.'],
  N09:['Que souhaiteriez-vous trouver en ouvrant la porte après un long voyage ?','Dites à Noor que vous laissez une lampe allumée chez vous. Vous aimez imaginer que quelqu’un vous attend.'],
  N11:['À qui la reine a-t-elle posé la question ? Vous pouvez aider sans prendre la parole à sa place.','Laissez Noor répondre ou soufflez-lui tout bas les quatre syllabes du nom de l’île. Gardez à l’île son propre nom.'],
  N12:['Avant que la presse démarre, comptez les signatures.','Défendez la carte signée par Noor et Ada. Accepter le seul nom de Noor sur la plaque de Pike trahirait sa confiance.']
 },
 J:{
  J01:['Le bois du piano relie vos deux mains. Profitez-en pour vous inventer un langage.','Reproduisez son geste à l’autre bout du piano et attendez sa réponse. Ce signal pourra vous réunir même dans la foule.'],
  J05:['Vous avez entendu Julian. Qui manque encore à cette conversation ?','Demandez à Lucie les conditions auxquelles elle accepterait de parler. Elle pourra décider elle-même de sa part dans le récit.'],
  J09:['Un bout du ruban est encore libre. Où voudriez-vous le voir se poser ?','Tendez le poignet à Julian et demandez si vous pouvez rester encore un peu.'],
  J11:['Il faut qu’il sache que vous êtes là. Comment lui parler par le toucher ?','Si vous avez convenu d’un signal, frappez deux coups brefs et appuyez au troisième. Sinon, tentez de retrouver le ruban sous le rideau.'],
  J12:['Avez-vous encore froid, ou tenez-vous à garder un peu de lui sur vos épaules ?','Avouez à Julian que vous faites semblant d’avoir froid pour garder sa veste. Une petite vérité contre la sienne.']
 },
 K:{
  K04:['Il vous manque un compagnon pour vous rendre sur l’autre rive. Et si le sultan attendait une invitation ?','Reconnaissez que votre pont gêne le passage. Proposez à Nadir de vous accompagner chez la capitaine sans attendre demain.'],
  K06:['Quel enjeu lui donnerait envie de rester près de vous, quel que soit le résultat ?','Demandez la permission de l’embrasser, en lui laissant toute liberté de refuser même si vous gagnez.'],
  K10:['Il faut que les bateliers voient le signal. Nadir, lui, tient à son incognito.','Si vous connaissez le salut, faites deux éclats blancs puis laissez le volet ouvert. Sinon, le vieux quai vous permet de rester discrets.'],
  K12:['Pour un rendez-vous avec lui, à quelle heure accepteriez-vous de vous lever ?','Taquinez-le sur le prix d’un lever matinal, puis demandez-lui à quelle heure il joue. Vous lui laisserez le plaisir de vous inviter.']
 },
 L:{
  L05:['Sur les toits, vous aviez une drôle de vue. Que pourriez-vous en dire sans compromettre Leyla ?','Faites rire la table en parlant de la pente du toit. Leyla saura que ses secrets sont en sûreté.'],
  L08:['Avez-vous tant envie de retourner à table avant le premier plat ?','Si vous avez envie de prolonger ce tête-à-tête, demandez-lui ce qu’il faudrait pour lui faire manquer tout le souper.'],
  L12:['Essayez de l’imaginer à votre table un matin ordinaire. Que découvrirait-elle sur vous ?','Avouez-lui que vous trempez votre pain dans le café. Vous lui offrez un aperçu souriant d’un petit déjeuner à deux.'],
  L13:['L’ombrelle oubliée vous donne encore un prétexte pour vous parler à voix basse.','Si vous souhaitez l’embrasser, dites-le et demandez-lui si elle en a envie elle aussi.']
 },
 P:{
  P04:['À présent que vous êtes libre, vous pouvez lui dire deux vérités à la fois.','Si vous voulez vous confier, dites que sa beauté vous a mise en colère parce qu’il vous faisait aussi peur.'],
  P09:['Dans la glace, le regard peut poser une question. Les mots peuvent la rendre à vous deux.','Regardez Gabriel dans les yeux et demandez si vous reprenez. Cette phrase pourra vous servir loin du miroir.'],
  P12:['Que craignez-vous de ne plus pouvoir partager au lever du jour ?','Confiez-lui votre peur de n’avoir personne à qui montrer votre ciel peint. Il y trouvera peut-être sa place.'],
  P13:['Vous avez enfin le temps. Quelle question avez-vous envie de lui poser, cette fois pour de vrai ?','Si vous souhaitez ce baiser, demandez à Gabriel s’il en a toujours envie. Si vous avez votre réplique du miroir, vous pouvez aussi la reprendre.']
 },
 V:{
  V02:['L’objectif le met mal à l’aise. Sur qui pourrait-il poser les yeux ?','Restez à côté de l’objectif et invitez Adrien à vous regarder. Vous deviendrez son point de repère.'],
  V10:['Le lieutenant a déjà laissé sa signature. Quelle part de la soirée aimeriez-vous lui réserver ?','Offrez-lui une danse. Si vous préférez être seuls, proposez de sortir pour parler tous les deux.'],
  V12:['Imaginez Adrien chez lui le dimanche. Que reste-t-il à découvrir une fois les galons rangés ?','Appelez-le par son prénom et demandez-lui ce qu’il aime faire à la maison. Ou confiez-lui votre propre plaisir du dimanche.']
 },
 F:{
  F04:['Quel mot Louise aimerait-elle lire sous son nom le jour où elle ouvrira sa porte ?','Imaginez son nom en lettres d’or et faites-lui entendre le mot « propriétaire ». Vous prenez son rêve au sérieux.'],
  F08:['Ce drap vous a ménagé un peu d’intimité. À vous de choisir si le pli peut attendre.','Proposez de faire le lit à sa place en lui demandant de rester, ou invitez-la à recommencer la manœuvre à deux.'],
  F12:['Que pourriez-vous offrir à Louise sans débourser un sou ?','Proposez de rester là, sans bouger. Lui donner votre temps lui dira davantage qu’une liste des qualités de sa pension.']
 },
 X:{
  X06:['Il entend son titre à longueur de journée. Quel nom aimeriez-vous lui donner en tête à tête ?','Prononcez simplement « Donatien », puis laissez-lui le silence. Ce prénom s’adresse à l’homme derrière le marquis.'],
  X10:['Quel désir vous appartient vraiment, une fois la page refermée ?','Inventez votre propre réplique. Vous pouvez choisir de rester debout, les yeux dans les yeux. Vous gardez la main sur ce qui suit.'],
  X12:['De quelle main écrit-il les mots qu’il n’ose pas dire sur scène ?','Demandez ce qu’il vous écrirait de la main gauche. Laissez-lui le temps de choisir ses mots.'],
  X13:['Pourriez-vous lui donner rendez-vous au-delà de cette dernière heure ?','Si vous souhaitez le revoir, évoquez demain, même avec douceur et sans vous presser. Il veut savoir si ce désir survivra à la nuit.']
 },
 Y:{
  Y04:['Avant de parler de ce soir, à qui voudriez-vous rendre sa minute ?','Interrogez Lazare sur ce qui est arrivé à Rose et à Baptiste. Écoutez son récit avant de chercher à le rassurer.'],
  Y07:['À l’abri du cadran, vous avez le temps de choisir votre rythme.','Si vous préférez attendre avant un baiser, demandez-lui la main pour rester encore un peu. La tendresse peut suffire.'],
  Y10:['Vous dansez avec un horloger. Qu’aimerait-il oublier le temps d’une valse ?','Invitez-le à vous suivre sans compter. Laissez vos pas lui donner la mesure.'],
  Y12:['Où serez-vous à la soixante et unième seconde ? Vous pouvez le lui montrer.','Gardez sa main dans la vôtre une minute entière, puis demandez-lui ce qui vient maintenant. Votre présence répondra à sa peur.']
 }
};

