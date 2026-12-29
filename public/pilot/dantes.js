'use strict';
// Silk Society — Le Prix d’un dimanche. M06 et M07 sont deux pistes exclusives.
function dantesScene(r,p){
 const f=r.flags,has=k=>r.locks.includes(k),gear=k=>p.access===k;
 const id=n=>'M'+String(n).padStart(2,'0'), i=Number(r.scene.slice(1));
 const sc=(timeLabel,title,body,...choices)=>({timeLabel,title,body,art:id(i),choices:choices.filter(Boolean)});
 const go=(text,a=0,c=0,key=0,flags=[],clues=[],next=i+1)=>({next:id(next),text,a,c,locks:key?[key]:[],flags,clues});
 const q=(id,label,ok,more={})=>({id,label,ok,...more});
 const test=(id,label,stat,dc,ok,fail,more={})=>q(id,label,ok,{stat,dc,fail,confidence:stat==='emp',imageTest:stat==='int',...more});
 const free=(cond,why)=>({locked:cond?false:why});
 const bone='Le comte s’amuse à faire naviguer de minuscules bateaux. Il aime qu’on lui donne la réplique.';
 const course='Pour gagner le bassin, il faut longer le bord, même si cela paraît plus long.';
 const third='Le troisième dimanche, le prisonnier rêve qu’il commande un navire marchand.';
 const hand='La main qui a écrit le billet est celle du père de Dantès.';
 const slip='Billet caché dans la montre : « Pour la troisième, faites-le capitaine. Un marchand, de grâce. J’ai horreur des canons. »';
 const proof=f.SAMPLE||f.JOIN||f.INK;

 switch(i){
 case 0:return sc('Marseille · Samedi soir','Cent mille francs',`Le comte de Monte-Cristo a fait dresser la table pour trois.

Vous, lui, et sur la troisième chaise, posée avec d’infinies précautions sur un coussin de damas, la vieille montre de votre grand-mère.

Vous l’avez mise en vente sans même la faire réparer. Dans son invitation à souper, le comte l’appelle « la montre de mon père ».

— Cent mille francs, dit-il.

Il écrit la somme sur sa carte de visite et vous la tend. Vous attendez la suite. Il n’y en a pas.

Dans l’antichambre, un domestique vous a prévenu que Son Excellence disposait de sept minutes avant le départ de sa voiture. Il en reste six. Vous en consacrez une à beurrer votre pain.

Une petite ride se forme au coin de sa bouche. Elle améliore considérablement le portrait que vous vous étiez fait de cet homme. Il surprend votre regard sur ses lèvres et prend le temps, avant de parler, d’y passer la pointe de la langue.`,
 q('A','« Vous avez oublié de lui demander si elle voulait changer de maître. »',go('Il se penche vers le coussin et prête gravement l’oreille. « Elle dit que vous êtes hors de prix. » Il fait signe au domestique. « Qu’on dételle. »',13,4,1,['WIT'])),
 q('B','« À ce prix, me direz-vous au moins votre vrai nom ? »',go('« Cent mille francs et un nom ? Vous faites cher payer la minute. » Il congédie la voiture, mais garde son nom.',5,0)),
 test('C','Faire mine de partir avec le pain. Lui laisser la montre.','aud',6,go('Vous avez déjà la main sur le bouton de la porte quand il demande, presque inquiet : « Et si j’avais souhaité vous garder tous les deux ? » Vous reprenez votre place. La voiture repart à vide.',16,3,1,['WIT']),go('Le domestique vous ouvre la porte. Il faut revenir sur vos pas pour récupérer la montre. Le comte fait décommander sa voiture.',2,0)),
 q('D','« À qui appartenait-elle avant nous ? »',go('Il tourne le cadran vers lui. « À un homme qui avait l’habitude d’arriver deux heures en avance sur le quai. » Il fait dételer les chevaux.',4,9,1)));
 case 1:return sc('Le salon rouge','Douze dimanches',`La montre fait partie de l’héritage de votre grand-mère Agatha. En préparant la vente de ses bijoux, vous avez fait publier le nom gravé dans le couvercle. Dantès.

« Elle était à mon père », dit le comte. Entre le pouce et l’index, il tourne la couronne. L’aiguille reste obstinément immobile.

Il place douze lettres près de votre assiette. Toutes portent la signature d’Edmond Dantès. La première est datée de l’année de son arrestation.

— À cette époque, j’étais au château d’If. Je n’avais ni plume ni papier. Je n’ai écrit aucune de ces lettres.

Il soulève la dernière.

— Pendant douze dimanches, Marie Vial, qui blanchissait le linge du fort, a porté des nouvelles de moi à mon père. Et voilà ce que mon père, qui n’avait presque plus de quoi vivre, lui a donné en paiement.

Il désigne la montre. Dans les comptes d’Agatha, vous avez effectivement lu « Achetée à Marie Vial ».`,
 q('A','Lire la première et la dernière lettre.',go('Le captif demande si le géranium de la fenêtre a passé l’hiver. Onze semaines plus tard, il réclame une bouture pour sa cellule. « Il y avait donc une fenêtre ? » Le comte pose son verre. « Un trou. Fort haut. »',3,7,0,['FLOWER'],['Les lettres parlent d’un géranium que le père gardait à sa fenêtre.'])),
 test('B','Chercher une différence entre les douze signatures.','int',6,go('Le premier Edmond ferme maladroitement son D. À la troisième lettre, la main a pris de l’assurance. Vous lisez ce dimanche-là le récit d’un rêve. « Enfin capitaine, père ! Et d’un trois-mâts chargé de café. »',2,9,0,['THIRD'],[third]),go('À la onzième signature, les lettres dansent. Il rapproche un chandelier. « Vous voyez ? À force de regarder, on finit par y croire. »',0,2)),
 q('C','« Combien de fois les avez-vous lues ? »',go('Il pourrait éluder. Il ne le fait pas. « Assez pour envier à ce garçon la place qu’il prenait à table chaque dimanche. » Vous refermez les lettres. Il vous sert du vin.',10,8,0,['ENVY'],['Il envie au garçon des lettres sa place à la table de son père.'])));
 case 2:return sc('À souper','La flotte de Monte-Cristo',`Marie tient aujourd’hui la lingerie d’une compagnie maritime. À l’aube, le secrétaire du comte doit remettre au directeur de la compagnie les douze lettres et une accusation d’escroquerie.

— Marie les a signées de mon nom. J’ai reconnu son écriture sur les factures de la lingerie. Avec la montre et le livre de comptes de votre grand-mère, il n’y aura plus de doute.

Vous gardez les deux. Il ne s’en offusque pas.

Le dîner arrive. Deux domestiques apportent des huîtres, un troisième des cailles, un quatrième du raisin sous une cloche de cristal. Le cinquième, sans ciller, dépose à côté de la main droite du comte une pile de petits carrés de papier blanc.

Son Excellence en plie un sous la table. Vous apercevez une voile.`,
 q('A','Plier un second bateau et l’envoyer à l’abordage.',go('Votre proue rencontre la sienne entre le beurre et le sel. Il couche aussitôt sa coque sur le flanc. « Vous venez de couler six millions de francs de soie. Que diriez-vous d’une revanche sur l’eau ? »',11,4,0,['PLAY'],[bone])),
 q('B','Lui demander ce que le capitaine a prévu pour le dessert.',go('« Une régate. » Il l’a dit si vite que vous soupçonnez le capitaine d’avoir espéré la question. Il vous initie au pli qui donne sa quille au bateau.',8,6,0,['PLAY'],[bone])),
 q('C','« Vous achetez toujours une condamnation avant d’entendre la défense ? »',go('« Quand on m’a arrêté, personne ne s’est donné cette peine. » La pointe du bateau s’écrase entre ses doigts. Après un silence, il en plie un autre et vous propose de prendre l’air.',0,4,0,['CHALLENGE'])),
 p.owned.includes('nightingale')&&q('D','Faire chanter le rossignol de Cécilia pour donner le départ.',go('Au troisième tintement, il a déjà lancé deux bateaux sur la nappe. « Encore ! » Puis il rougit de son empressement. C’est la première fois que vous lui trouvez son âge d’avant la prison.',12,5,0,['PLAY'],[bone]),{hint:'Souvenir de Cécilia · conservé'}));
 case 3:return sc('La terrasse','La course au citron',`Deux bateaux sur le bassin de marbre. Une rondelle de citron pour bouée. Au-delà des balustres, le port de Marseille tout entier pour public.

« Un seul souffle chacun. Le premier qui touche le citron gagne le droit de poser une question. »

Penché à côté de vous, il sent le citron et le tabac blond. Vous entendez le brusque arrêt de son souffle au moment où vos joues se frôlent. Puis son regard suit une feuille qui dérive le long du bord. Au centre, les étoiles se reflètent sans trembler.

— Je vous préviens, j’ai été marin bien avant d’être riche.`,
 q('A','Viser le citron en ligne droite.',go('Votre bateau s’immobilise en eau morte. Le sien vire au ras du marbre et touche le citron. « Ma question, donc. Vous restez à Marseille combien de jours ? » Vous lui demandez s’il y a un nombre qui lui ferait plaisir. Il en laisse tomber la bouée.',9,2,0,['STAY'],[course])),
 q('B','Donner un souffle très doux vers la feuille.',go('Le courant emporte votre bateau jusqu’au citron. Il se mouille jusqu’au coude pour vérifier le résultat. « Posez-la, votre question. » Vous demandez une seconde course. Il en réclame trois.',15,7,2,['RACE'],[course,bone])),
 test('C','Parier un baiser sur la victoire de son bateau.','cha',7,go('Il guide le bateau droit au but. « Voilà qui nous donne à chacun une bonne raison de ne pas rentrer trop tôt. » Le baiser attendra.',18,3,2,['BET'],[bone]),go('« J’ai perdu le goût des enjeux dont une seule personne fixe le prix. » Il vous laisse la victoire. Elle est assez fade.',1,0)),
 q('D','Orienter la voile avec la pointe de votre boussole.',go('Votre esquif file le long du bord. Il se penche sur la boussole. « La même que la mienne, à dix-neuf ans. » En deux minutes, vous savez tout de son premier voyage et de sa pire cuite.',12,11,2,['RACE'],[course,bone]),free(gear('compass'),'Boussole du fugitif')));
 case 4:return sc('La balustrade','Un nom dans votre bouche',`${f.RACE?'À la fin de la régate, le capitaine consent à signer sa défaite sur une serviette.':f.BET?'Vous convenez de laisser le pari en suspens.':'Le comte récupère les deux petits navires.'}

Sur le quai, un vieux pilote lève sa lanterne. « Edmond ? C’est toi, petit ? »

Le comte s’est retourné avant d’avoir eu le temps de choisir son visage. Le pilote attend. Derrière vous, les portes du salon s’ouvrent. Deux messieurs en habit s’apprêtent à sortir sur la terrasse.

« À Marseille, dit votre hôte très bas, le comte de Monte-Cristo n’a jamais été petit. »`,
 q('A','Présenter « Monsieur Edmond Dantès » aux deux messieurs.',go('Il salue. Les visiteurs le dévisagent, cherchent le mot d’esprit, puis se retirent en riant. « Vous avez beaucoup de facilité à disposer du bien d’autrui. » En bas, le pilote s’éloigne.',0,-12,0,['PUBLIC'])),
 q('B','Rester près de lui sans répondre à sa place.',go('Il pose une main sur la vôtre. « Bonsoir, maître Pascal. » Puis, à votre oreille : « Vous aussi, vous pouvez m’appeler Edmond. Quand nous sommes seuls. »',8,17,3,['NAME'],['En tête-à-tête, il vous a confié le droit de l’appeler Edmond.'])),
 test('C','Renvoyer les visiteurs au salon avec une fausse nouvelle de Bourse.','rus',6,go('Les deux hommes disparaissent avec une agilité superbe. « Pascal, vieux pirate ! » crie le comte. Puis il se tourne vers vous. « Pour vous, ce sera Edmond. Et pourvu que vous ayez menti sur le coton. »',13,15,3,['NAME'],['En tête-à-tête, il vous a confié le droit de l’appeler Edmond.']),go('L’un des visiteurs importe justement du coton. Il faut subir tout un cours sur les Antilles. Le pilote est parti quand vous retrouvez enfin votre hôte.',0,2)));
 case 5:return sc('Le salon rouge','Le papier de garde',`En rentrant, vous trouvez le secrétaire occupé à faire l’inventaire des pièces. Il a même mesuré la montre.

« Son couvercle ne ferme pas bien », dit-il.

Vous pressez le ressort. Entre le mouvement et le couvercle, un minuscule bateau de papier. En le dépliant, vous découvrez un carré taillé dans un billet écrit d’une main tremblante.

« … pour la troisième, faites-le capitaine. Un marchand, de grâce. J’ai horreur des canons. »

${f.THIRD?'La troisième lettre. Le trois-mâts chargé de café. Vous saisissez le poignet du comte avant qu’il ne jette le papier.':'La troisième quoi ? Le comte tourne et retourne le petit bateau entre ses doigts.'}

Dans le métal, le poinçon de Bérard, horloger du port. Une lumière brûle encore à son étage. Plus bas, sur le quai, Marie Vial surveille le chargement du linge de nuit. Sa barque va partir. Vous avez le temps de suivre une seule piste.`,
 q('A','Monter chez l’horloger avec le billet et la montre.',go('L’horloger est à l’étage, penché sur une horloge dont le coucou refuse de sortir. Le comte vous laisse parler.',0,0,0,['SHOP'],[slip],6)),
 q('B','Rejoindre Marie avant le départ de sa barque.',go('Vous emportez la montre et le billet. Pendant que le comte descend l’escalier, vous hélez la blanchisseuse. Elle renvoie sa barque sans elle.',0,0,0,['MARIE'],[slip],7)),
 q('C','Ouvrir le double fond sur le modèle de votre montre à secret, puis rejoindre Marie.',go('Sous le cache, une dédicace. « À mon fils, le jour de son premier commandement. » Au bas, la signature du père. Dans « fils », le même f qui remonte à reculons que dans « faites ». Vous refermez les deux montres et courez au quai. Marie fait signe à sa barque de partir sans elle.',3,5,0,['MARIE','SAMPLE'],[slip,hand],7),free(gear('watch'),'Montre à secret')));
 case 6:return sc('Chez Bérard, horloger','Toutes les heures de Marseille',`Dans l’atelier, il est à la fois dix heures, dix heures et demie et midi moins le quart.

Bérard se souvient du vieux Dantès. « Sa montre retardait de quatre minutes. Il la voulait ainsi. Il prétendait que son fils arrivait toujours quatre minutes en retard. Comme ça, disait-il, je n’ai jamais à lui en vouloir. »

Le comte s’est assis sur le seul tabouret. Le vieil homme tire du rayon le registre des réparations de l’année où Dantès fut arrêté. Entre les pages, les clients ont glissé toutes sortes d’instructions.

Dans la rue, on entend la barque de Marie qui s’éloigne.`,
 test('A','Comparer le billet aux instructions signées du père.','int',7,go('« Il faut qu’elle retarde de quatre minutes. » Le f de « faites » et celui de « faut » ont la même étrange boucle à rebours. Bérard vous confie le feuillet signé. Vous redescendez au quai.',3,11,0,['SAMPLE'],[hand],8),go('Le vieux papier boit la lumière. Rien de lisible. Vous redescendez au quai avec le seul billet rond.',0,2,0,[],[],8)),
 q('B','Demander ce qu’il sait de Marie.',go('« Elle lui faisait la lecture. Le vieux riait si fort que j’entendais d’ici. » Bérard vous raccompagne. En bas, le comte demande à mi-voix : « Il riait ? »',7,8,0,['LAUGH'],['Bérard entendait le père de Dantès rire quand Marie lui lisait les lettres.'],8)),
 q('C','Grossir les jambages d’un bon de réparation signé.',go('Sous la lentille, le même f qui revient en arrière apparaît sur les deux papiers. L’horloger vous donne le bon de réparation. Vous regagnez le quai.',4,10,0,['SAMPLE'],[hand],8),free(gear('monocle')||p.house==='Bellamy','Monocle ou lunette de Bellamy')));
 case 7:return sc('Le quai des blanchisseuses','La dame aux douze lettres',`« Oui, j’ai écrit ces douze lettres. Même les fautes. Il y tenait. »

Marie Vial a des bras de débardeur et une voix de petite fille. Elle reconnaît le boîtier avant de reconnaître le fils.

— Le vieux m’a donné sa montre après le dernier dimanche. Quand il est mort, je l’ai vendue à une Anglaise. Vous étiez donc en vie, tout ce temps ?

Le comte lève la lanterne jusqu’à son propre visage.

— Vous auriez dû me le demander avant de prendre la plume.

Marie sort de son cabas un cahier de modèles tout taché de bleu. Elle le tient à deux mains, comme un bouclier.`,
 q('A','« Montrez-nous donc une faute qu’il aimait. »',go('Elle trouve « capitenne » et rit malgré elle. « Votre père disait que vous saviez conduire un trois-mâts avant de savoir l’écrire. » Le comte regarde ses bottes. « Il n’avait pas tort. » Marie vous laisse le cahier et rejoint la lingerie.',7,10,0,['SPELL'],['Le père demandait qu’on écrive « capitenne », comme Edmond enfant.'])),
 test('B','La convaincre de vous montrer la toute première page.','emp',6,go('Un carré manque à la page. Le petit bateau déplié s’y ajuste, jusqu’à la déchirure d’un angle. Au-dessus, deux mots : « Chère Marie, » Au-dessous, une signature. Dantès père. Elle vous confie le cahier avant de retourner au travail.',5,14,0,['JOIN'],[hand,'Le billet est une consigne du père à Marie pour leur troisième dimanche.']),go('« J’ai déjà donné assez de papier à cette famille. » Elle file à la lingerie avec son cahier. Le comte reste près de vous, sa lanterne à la main.',0,0)),
 q('C','« Vous saviez qu’il n’avait plus rien. Pourquoi accepter la montre ? »',go('« Pour qu’il puisse nous donner quelque chose, lui aussi. Essayez donc de dire non à un Dantès. » Elle retourne à la lingerie. Le comte souffle sur la mèche. « Sur ce point, je veux bien la croire. »',4,4,0,['GIFT'],['Marie dit que le vieil homme insistait pour faire un cadeau.'])));
 case 8:return sc('Sous les arcades','Le capitaine du dimanche',`Le secrétaire vous attend sous les arcades avec le dossier. Vous ouvrez la troisième lettre, celle du troisième dimanche.

« Mon bon père, cette nuit, je suis sorti du fort en rêve. Enfin capitenne ! Et d’un trois-mâts chargé de café. Le mousse a fait du chocolat. Entre nous, il le rate encore plus sûrement que toi. »

Sur la table, vous remettez à plat le petit papier de la montre.

« … pour la troisième, faites-le capitaine. Un marchand, de grâce. J’ai horreur des canons. »

${proof?'Vous avez de quoi prouver que le père a tenu la plume. Le comte fixe la phrase sur le chocolat.':f.SPELL?'La faute est bien là. « Capitenne ». Comme lorsqu’il était petit.':f.LAUGH?'Vous songez au rire qui traversait la cloison du vieux Bérard.':'Le comte rapproche les deux papiers, sans un mot.'}

— Vous y comprenez quelque chose, vous ?`,
 q('A','« Elle préparait ses mensonges dans les moindres détails. »',go('« Comme moi, en somme. » Il plie soigneusement les lettres. Il ne vous demande plus la montre.',0,-4,0,['ACCUSE'])),
 q('B','« Et si votre père avait commandé la suite du voyage ? »',go('Il relit, cette fois à voix haute. Au mot « chocolat », il s’arrête. « Mon père mettait du sel dans le sien. Il prétendait que c’était ainsi qu’on le buvait au Pérou. »',8,14,4,['AUTHOR'],[third,'Le père pouvait décider des aventures de son fils dans les lettres.'])),
 test('C','Chercher au verso de la lettre la trace d’une consigne pour le dimanche suivant.','int',7,go('Au crayon, d’une écriture mal assurée, on lit « Marie, la prochaine fois, du vent. » Au-dessous, le vieil homme a signé de son nom. La quatrième lettre raconte une tempête.',7,16,4,['INK','AUTHOR'],[hand,'Pour la quatrième lettre, le père a commandé du vent. Marie lui a donné une tempête.']),go('Le papier se fend au pli. Vous n’osez pas insister. Le secrétaire reprend le dossier.',0,2),{bonus:f.THIRD?1:0,reason:'Troisième lettre'}));
 case 9:return sc('Face aux îles','Quatorze ans',`Le secrétaire rapporte les lettres à l’hôtel, où vous avez laissé le livre de comptes. Vous repliez le petit papier en bateau et le rangez dans la montre.

Le comte vous emmène au bout du môle. Il vous montre un carré noir dans la lumière de la lune.

« J’ai passé quatorze ans là-bas. J’ai appris des langues, des mathématiques et la manière de reconnaître à son pas l’homme qui allait m’apporter à manger. »

Vous attendez. Il reprend.

« J’essaie de me rappeler une seule chose amusante que j’aurais pu écrire à mon père. Je n’en trouve pas. ${f.AUTHOR?'Elle en a trouvé douze.':'Et cette femme en a trouvé douze.'} »

Une barque se balance sous vos pieds. Sur l’autre rive, au dernier étage d’une petite maison, il vous désigne une fenêtre éteinte. « C’est là que je suis né. J’ai acheté tout l’immeuble pour pouvoir entrer dans cette pièce quand je veux. »

— Et vous y allez souvent ?

— Jamais.`,
 q('A','« J’aimerais voir où l’on fait le pire chocolat de Marseille. »',go('Le comte réfléchit. « Il nous faudra du sel. » Il descend dans la barque et vous tend la main.',12,9,0,['SALT'])),
 q('B','« On peut aussi rester ici. »',go('Vous restez là, épaule contre épaule, jusqu’à ce qu’un chat vienne réclamer sa place entre vous. « Maintenant, je crois que je peux y aller. Vous venez ? » Il descend dans la barque.',6,14)),
 test('C','Lui proposer un pari. Traverser avant les douze coups de minuit.','aud',7,go('« Enlevez-moi donc cet habit. J’aurai besoin de mes bras. » Lorsque vous dégagez ses épaules, il tourne la tête. Vous sentez son sourire à deux doigts du vôtre.',17,6,has(2)?0:2,['ROW']),go('« Le douzième coup vient de sonner. Vous parliez si bien… » Vous le suivez dans la barque en riant.',4,0)));
 case 10:return sc('La traversée','Les mains du marin',`${f.ROW?'Le premier coup sonne. Il ralentit aussitôt sa cadence. « Tant pis pour le pari. »':'Il plie son habit sur le banc, retrousse les manches de sa chemise et prend les avirons.'}

Quand il tire sur les avirons, le lin se tend sur sa poitrine, puis se creuse le long du ventre. À chaque coup de rame, ses genoux frôlent un peu plus les vôtres. Au quatrième, il vous regarde pour voir si vous avez remarqué. Au cinquième, vous lui épargnez la moitié du trajet.

${f.BET?'« Nous avons laissé un pari en suspens, dit-il. Si vous avez changé d’avis, le pari est nul. »':'« Nous approchons de la rive. S’il vous prenait fantaisie de me retenir, ce serait le moment. »'}

La barque tourne lentement sur elle-même.`,
 q('A','« Encore un tour. » Poser la main sur la sienne.',go('Il retourne sa paume sous la vôtre. Une vieille cicatrice la traverse. Vous la suivez du bout du doigt. Il oublie de ramer. Vous faites trois tours.',15,9,5,['TOUCH'])),
 q('B','« Puis-je vous embrasser, Edmond ? »',go('« Oui. » Sa bouche est plus chaude que sa main. Au moment où vous vous écartez, il murmure votre prénom. La barque heurte le quai avec un bruit absolument indécent.',21,6,5,['KISS']),free(f.NAME,'Il ne vous a pas confié son prénom en privé')),
 test('C','Lui voler sa place aux avirons sans faire chavirer la barque.','aud',6,go('À mi-chemin, vous vous retrouvez sur ses genoux. « C’était une manœuvre apprise en mer ? » Vous lui assurez que vous improvisez. « Alors de grâce, continuez. »',19,6,5,['TOUCH']),go('Une vague entre par-dessus le bord. Il écope avec son soulier en riant. « Nous aurions dû conserver les bateaux en papier. »',6,4)),
 q('D','Lui demander de vous mener à terre.',go('« Bien sûr. » Sur les dernières brasses, il vous apprend à rentrer l’aviron du côté du quai pour ne pas y laisser les doigts.',0,9)));
 case 11:return sc('La chambre du père','Ce qui poussait encore',`Il prend son habit et vous conduit en haut de cinq étages. Sur le dernier palier, il s’arrête pour reprendre haleine. Vous faites semblant de n’avoir rien vu. Il fait semblant de chercher la clé.

Une chaise de paille. Un pot de géranium sur l’appui de fenêtre. Une étiquette porte la date du printemps dernier. « Bouture du pied de M. Dantès. »

${f.FLOWER?'Vous reconnaissez la plante dont le prisonnier imaginaire réclamait une bouture.':'Il touche une feuille du bout de l’ongle. Une odeur poivrée emplit la chambre.'}

« Madame Vial s’asseyait là, le dimanche. On a retrouvé les lettres dans le tiroir de cette table, le jour où j’ai acheté la maison. » Il surprend votre regard. « J’ai envoyé le notaire les chercher. Moi, je suis resté sur le seuil. »

Il s’assied enfin.

« Savez-vous ce qui m’a fait le plus de mal ? Douze dimanches, et dans aucune de ces histoires je ne pousse la porte de cette chambre. Est-ce qu’il n’aurait pas pu, rien qu’une fois, me faire rentrer ? »`,
 q('A','Dire que son père le savait innocent.',go('« Je le sais. » Il lisse de la main une place vide sur la table. « Ce n’est pas à cela que je pensais. »',1,3)),
 q('B','« Il vous donnait la permission de vivre. »',go('Il garde la tête baissée. « Je voudrais bien en être capable. » Vous vous asseyez à ses pieds. Pour une fois, il vous laisse voir les larmes bien avant d’avoir trouvé les mots pour les expliquer.',7,16,6,['LIFE'])),
 q('C','« J’ai laissé quelqu’un partir en lui disant que cela m’était égal. C’était faux. »',go('« Est-ce que cette personne le sait, maintenant ? » Vous faites signe que non. « Alors allons écrire deux lettres. Même si nous n’en envoyons qu’une. »',11,13,6,['YOURLETTER'])),
 f.FLOWER&&q('D','Détacher une bouture. « Vous la lui aviez demandée. »',go('« C’était l’autre. Celui qui rêvait de café. » Il accepte pourtant la tige. Après un long silence, il ajoute : « Il me plaisait beaucoup, cet autre. »',10,17,6,['CUTTING'])));
 case 12:return sc('À la fenêtre','Sans témoin',`${f.YOURLETTER?'Vous écrivez côte à côte sur le papier du notaire. Il plie sa page et la glisse dans le tiroir. Vous gardez la vôtre.':'Vous restez longtemps auprès de lui. Le vent fait trembler la flamme, puis la souffle.'}

La pluie s’est mise à tomber. Il reçoit quelques gouttes en plein visage en tirant les volets. Vous lui tendez votre mouchoir. Il le garde un instant contre sa joue.${has(5)?' Il vous tend ensuite le coin resté sec. « Là. » Une goutte perle au bord de son col ouvert. En l’essuyant, vous sentez son cœur battre bien plus vite que dans la barque.':''}

« Que ferez-vous des cent mille francs si je renouvelle mon offre ? »

Vous le regardez. Il a de la pluie jusque dans les cils. Cet homme qui, à dîner, disposait si facilement de cent mille francs est assis sur le lit de son père et il a peur de votre réponse.`,
 q('A','« Combien m’offrirez-vous si je reste jusqu’à demain ? »',go('Il se lève et boutonne son gilet. « Vous me trouverez toujours bon payeur. » Il vous rend le mouchoir plié en quatre.',0,-12,0,['PRICE'])),
 q('B','Lui confier la montre. « Gardez-la jusqu’à ce que je vous la redemande. »',go('« Quand ? » Vous haussez les épaules. Il la met dans sa poche. « Vous prenez un risque insensé. Je pourrais avoir envie de vous revoir dès demain. »',12,10,0,['LOAN'])),
 test('C','« Les dépenser à vous faire rire. Je commence modestement. » Faire une cocotte avec son offre écrite.','cha',7,go('Il vous arrache le papier des mains. L’espace d’un instant, vous craignez de l’avoir blessé. « Les ailes, dit-il. Vous faites très mal les ailes. » Vous finissez l’oiseau ensemble.',17,7,has(2)?0:2,['PLAY']),go('Le papier se déchire. « Il faudra que j’apprenne à vous faire rire à moins de frais. » Vous le trouvez très beau dans cette lumière.',4,3)),
 q('D','« Je la garde. Le jour où vous voudrez la voir, vous saurez où me trouver. »',go('« Vous savez, j’ai beaucoup voyagé pour des motifs bien moins agréables. » Il vous laisse la montre.',10,5,0,['VISIT'])));
 case 13:{
 const solved=go('Le comte reprend sa plume. « Madame Vial, je vous ai accusée sans vous entendre. J’aimerais savoir, si vous consentez à me le dire, ce que mon père avait prévu pour le treizième dimanche. » Il signe Edmond Dantès, détruit l’accusation et confie la nouvelle lettre au secrétaire.',4,10,0,['JUSTICE'],['Le père commandait lui-même les voyages imaginaires. Marie lui a offert douze dimanches en compagnie de son fils.']);
 solved.win=true;
 const pause=go('Il retient le courrier. « Je lui demanderai demain de me raconter ses dimanches. Je lui dois au moins cela. » Le secrétaire remet les lettres dans leur coffret. Pour cette nuit, Marie est à l’abri.',2,5,0,['WAIT']);
 return sc('Le vestibule de l’hôtel','La dépêche noire',`L’averse a cessé. Vous regagnez l’hôtel par le pont, tandis qu’un garçon ramène la barque. Dans le vestibule, le secrétaire a préparé deux plis. Sous la cire rouge, un ordre de départ pour le yacht du comte. Sous la noire, l’accusation contre Marie.

« J’ai encore le temps de faire porter celui-ci », dit-il.

${proof?'Vous disposez à présent d’un écrit qui permet d’attribuer au père les instructions données à Marie.':f.SPELL?'Vous entendez à nouveau la voix de Marie prononcer « capitenne ».':f.LAUGH?'Dans votre mémoire, un homme rit derrière une cloison.':'Il vous manque un spécimen signé de l’écriture du père.'}

Le comte vous laisse le choix de produire ou de retenir le livre de comptes d’Agatha. Sans votre témoignage il renoncera à l’envoi.`,
 q('A','Joindre aux douze lettres la preuve que leur destinataire en dictait le récit.',solved,free(proof,'Une consigne de la main du père, authentifiée')),
 test('B','Reconstituer devant lui le jeu des deux complices, dimanche après dimanche.','emp',8,solved,pause,{bonus:(f.SPELL||f.LAUGH||f.AUTHOR)?2:0,reason:'Les habitudes du père'}),
 q('C','Refermer le livre de comptes. Demander qu’il écoute Marie demain.',pause),
 q('D','Attester la vente de la montre et laisser partir la dépêche noire.',go('Un coursier emporte l’accusation. Vous avez dit la vérité sur la montre. Dans l’escalier, vous entendez le comte murmurer : « C’est ainsi qu’on a fait pour moi. On a commencé par quelque chose de vrai. »',0,-20,0,['SENT'])));
 }
 case 14:{
 const love=[3,5,6].every(has)&&r.a>=70&&r.c>=60&&!f.SENT&&!f.PRICE;
 const rare=love&&r.locks.length===6&&r.a>=90&&r.c>=75&&r.won&&(f.RACE||f.PLAY||f.BET||f.ROW);
 const watch=f.LOAN?'Il sort la vieille montre et la pose entre vous.':'Vous posez la vieille montre entre vous.';
 const post=f.SENT?'Dès le lundi, le comte fait publier un démenti signé de sa main. Marie exige qu’il le lise à voix haute devant les gens qui l’ont entendue accuser. Il s’exécute.':r.won?'Une semaine plus tard, Marie répond. « Au treizième dimanche, il voulait que vous rencontriez quelqu’un. Il n’avait pas encore décidé de la couleur des yeux. »':'Le lendemain, Marie accepte un entretien. Ce qu’ils s’y disent reste entre eux.';
 const end=(n,endTitle,text,epilogue,privateText)=>({end:n,endTitle,text,epilogue:n===5?post+'\n\n'+epilogue:epilogue+'\n\n'+post,...(privateText?{privateText}:{})});
 const part=end(1,'Sept minutes','Il achète la montre, signe le chèque et remet le pli rouge au secrétaire. « Faites appareiller. » Il vous raccompagne jusqu’à la voiture. La portière se referme avec un petit bruit de montre qu’on remonte.','Dans la cabine du yacht, un domestique trouve, à côté du pain intact, sept petits bateaux bien alignés.');
 const friend=end(2,'La poste du dimanche','« Écrivez-moi une fois par semaine, si le cœur vous en dit. J’aurai peut-être le courage de vous répondre. »','Sa première lettre tient en une ligne. « Le chocolat est meilleur avec du sel. J’ai vérifié. »');
 const night=end(3,'Le premier navire','« Jusqu’au départ du premier navire. » Il vous offre son bras. Le pli rouge reste sur la table.','Vous voyez le yacht franchir la passe. Sur la vitre, vous dessinez une voile dans la buée.','Il ouvre la porte de sa chambre et vous laisse entrer. Vous tirez doucement sur le nœud de sa cravate. « Vous saviez que j’en avais envie ? » demandez-vous. « Depuis le beurre et le pain. » Il attend votre baiser. Vous le faites attendre jusqu’à ce que le dernier pli de soie vous glisse entre les doigts. Alors il vous serre contre lui, d’un seul mouvement des deux bras que vous reconnaissez pour l’avoir vu ramer. Au loin, un marin donne de la voix. Vous refermez les volets.');
 const soft='Il vous conduit dans sa chambre. Vous déboutonnez un poignet de sa chemise, puis l’autre. « Vous me direz si je vais trop vite ? » Il ferme les yeux. « Vous allez affreusement lentement. Ne changez rien. »\n\nVous remontez du bout de l’ongle le long de son bras jusqu’à ce qu’il hausse l’épaule en riant. Au premier baiser dans le creux de son cou, il perd le fil d’une phrase. Vous attendez la suite. Sa bouche vient la terminer contre la vôtre.';
 const bond=end(4,'Les quatre minutes','« Je vous attendrai ici. » Vous demandez à quelle heure. « Un peu avant vous, j’espère. » Il déchire l’ordre de départ.','Le dimanche suivant, il a quatre minutes d’avance et de la farine sur les manches. Vous goûtez le pain de son premier essai. Il faut un certain courage pour en réclamer une seconde tranche. Vous le trouvez. Sur votre assiette, il a posé un bateau en argent.',soft);
 const star=end(5,'Un dimanche à crédit','« Je n’ai rien prévu pour le dimanche », dit-il.\n\nIl contemple le pli rouge, le déchire en huit morceaux et vous en donne quatre. « Je vous préviens, j’ai une revanche à prendre. »\n\nPuis le comte de Monte-Cristo, qui a tout acheté, tout prévu, tout fait préparer, vous demande, avec une inquiétude que vous n’oublierez plus :\n\n« Est-ce que je pourrais vous plaire aussi les jours où il ne m’arrive rien ? »','Des années plus tard, lorsqu’on vous demande comment vous avez rencontré Edmond, vos récits diffèrent sur le prix de la montre, le nombre de bateaux et la personne qui a triché. Sur un point vous tombez toujours d’accord. Ce dimanche-là, le pain a brûlé.','À la fenêtre de sa chambre, Edmond a retroussé ses manches et posé deux petits bateaux sur l’eau de la cuvette. « Un seul souffle chacun. » Vous visez le creux de son cou. Son bateau ne bouge guère.\n\n« Encore un tour ? »\n\nIl hoche la tête et vous prend par la taille. Vous passez les mains sous les pans de sa chemise. Sous vos paumes, son ventre se contracte à la première caresse. Cette fois, quand il se tourne vers vous, sa bouche trouve la vôtre sans hésiter.\n\nBien plus tard, un petit craquement vous fait ouvrir les yeux. Sur l’oreiller, il plie avec le plus grand sérieux la feuille d’argent qui enveloppait votre chocolat. Il vient de vous construire un bateau.');
 return sc('Le premier dimanche','À votre guise',`Le jour se lève. Le secrétaire attend derrière la porte. Le comte a gardé le pli rouge. Il suffit d’un mot pour que le yacht appareille.

Sur la terrasse, le couvert a été remis pour deux. ${watch}

— La ferons-nous réparer ? demande le comte.

Le boulanger d’en face ouvre ses volets. Une odeur de pain chaud traverse la rue. « J’ai su mener un navire, reprend le comte. Pour le pain, il faudra m’apprendre. »

${f.SENT?'Une voiture file vers les bureaux de la compagnie. Le regard du comte la suit jusqu’au tournant.':f.NAME?'« Vous n’avez pas beaucoup usé de la permission que je vous ai donnée. » Il attend d’entendre son prénom.':'Pour la première fois depuis le dîner, il a oublié de consulter l’heure.'}`,
 q('A','« Oui. Je vous la vendrai au prix convenu. »',part),
 q('B','« Écrivons-nous. Je vous raconterai Marseille quand vous serez en mer. »',r.c>=30?friend:part),
 q('C','« Prenons encore un peu de temps, jusqu’au premier départ. Rien de plus. »',has(5)&&r.a>=55&&!f.SENT?night:part),
 q('D','« Edmond, j’aimerais vous revoir dimanche prochain. Ici, à cette table. »',love?bond:r.c>=40?friend:part,free(f.NAME,'La permission de l’appeler Edmond')),
 q('E','« Edmond, quelle heure est-il sur le bassin ? J’ai une flotte à mettre à l’eau. »',rare?star:love?bond:r.c>=40?friend:part,free(f.NAME&&has(2),'Son prénom et sa passion pour les petits bateaux')));
 }
 }
}
