'use strict';
window.Season=(()=>{
const day=86400000,now=()=>Math.floor(Date.parse(daily())/day);
const date=d=>new Date(d*day).toLocaleDateString(window.SilkLanguage?.locale()||'fr-BE',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
const letters={
 A:[["Un portrait de profil","Un dessin à la mine de plomb accompagne la lettre. « J’ai essayé de vous dessiner de mémoire. Quelque chose cloche du côté de la bouche. Comment corriger cela ? »","« Je tiendrai la pose. Dites-moi comment placer les lèvres. »","« Passez le pouce dessus. Juste là. »","Adèle tourne votre visage vers la fenêtre. « Comme ça. Surtout ne bougez plus. » C’est elle qui se penche. Vous tenez la pose jusqu’au moment où vous sentez son rire sur vos lèvres.","Elle sonne à votre porte avec le bout du pouce tout noir. Vous lui prenez la main pour l’essuyer. Trop tard. Vos deux bouches portent la même petite tache."],["La tournée des beignets","« J’ai fait des beignets ce matin. Il en reste un tout petit, beaucoup trop sucré. Je vous le garde. À quelle adresse ? »","« À la cinquième marche. Je serai là avant vous. »","« Au journal. Demandez à voir la personne qui dessine si mal les fossettes. »","Elle y est déjà, pieds nus, le sachet vide. « J’ai une excuse excellente. » Elle vous laisse goûter le sucre au coin de sa bouche. Vous n’en demandiez pas davantage.","Le rédacteur vous trouve à l’imprimerie en train d’épousseter le décolleté d’Adèle du bout des doigts. « Le sucre, explique-t-elle, c’est terrible pour vos machines. » Il repart chercher une brosse. Il prend tout son temps."],["Les deux côtés du lit","« Les persiennes grincent. Chaque fois que je me lève pour vous laisser dormir un peu, c’est la maison entière qui se réveille. J’ai deux solutions. Vous préférez laquelle ? »","« La plus paresseuse. »","« Celle qui vous fait sourire en écrivant. »","Vous ouvrez les yeux en plein midi. Sa joue a laissé une marque rose au creux de votre bras. « Voilà, chuchote Adèle. J’ai décidé de ne plus me lever avant vous. » Vous refermez les yeux.","En rentrant, vous découvrez que le lit a changé de place. Il faut maintenant passer par-dessus vous pour atteindre les persiennes. Adèle vient de s’apercevoir qu’elle a oublié de les fermer."]],
 O:[["Un billet de faveur","Sur une bande de papier noir, Othello a découpé deux sièges de théâtre. « Voici votre place pour dimanche. Vous remarquerez que je me suis permis d’ôter quelque chose. »","« La cloison entre nos loges ? »","« L’accoudoir qui séparait nos deux sièges ? »","« Mieux. » Le dimanche venu, il pousse la cloison coulissante et découvre une table dressée pour deux. « Le souper de famille. J’en ai obtenu la dispense. »","Il vous présente une minuscule pièce de bois. « Agata a promis de le remettre à la fin de la soirée. » Votre bras glisse sous le sien. La promesse d’Agata vous paraît bien imprudente."],["Le secret de la fossette","« Votre portrait de moi a un grave défaut. La fossette n’apparaît que d’un côté. Faut-il que je vienne poser une nouvelle fois ? »","« Venez avec votre sourire et sans votre uniforme. »","« Demandez à votre barbier de me prêter sa glace. »","Il arrive en chemise, un peu essoufflé. « Je viens de croiser mon colonel. Il s’inquiète de savoir où j’ai bien pu perdre mon cheval. » Vous faites apparaître la seconde fossette en glissant les doigts dans ses cheveux.","Le barbier vous prête sa loge entière. Othello a commandé deux cafés. Vous en oubliez le vôtre en découvrant dans la glace le regard qu’il pose sur vous quand il croit que personne ne le voit."],["Une fenêtre sur le pont","La lettre s’ouvre sur le dessin d’une maison. « La loggia donne sur l’eau. La chambre a une fenêtre si basse qu’il suffit, pour regarder passer les bateaux, de tourner la tête sur l’oreiller. Où mettrons-nous votre table de travail ? »","« À la fenêtre. J’aime voir qui rentre. »","« Sur la loggia. Pour que vous veniez m’y distraire. »","Le soir du déménagement, un coup de sifflet vous fait lever les yeux. Othello est en bas, son dernier carton dans les bras. Sur le couvercle, vous lisez « Lune, étoiles et autres objets fragiles ».","Il accroche une lanterne rouge à la loggia. Au premier soir, vous y glissez un découpage tout neuf. Sur la façade d’en face, deux silhouettes se rejoignent et une fenêtre s’ouvre sur des applaudissements."]],
 T:[["Une avarie à tribord","« Mon maître d’hôtel refuse de me servir des oranges. Selon lui, on vous a réservé le meilleur côté du banc et je suis incapable de respecter la consigne. Pourriez-vous lui donner tort ? »","« Je me chargerai de vous tenir à votre place. »","« Faisons porter le banc chez moi. »","À votre arrivée, Nemo s’est assis tout au bout. Vous vous placez devant lui, les mains sur ses épaules. « La consigne autorise-t-elle à se lever pour un baiser ? » Vous lui montrez comment s’y prendre sans bouger.","Le maître d’hôtel livre le banc, une corbeille de fruits et le capitaine. Il repart avec le banc. Vous avez un fauteuil assez large pour vous deux, à condition de vous y tenir très près."],["Une leçon de danse","« Le menuisier du bord vient de réparer la chaise de ma sœur. Il m’assure que je peux désormais lui faire faire trois tours de salon sans perdre un pied. À qui feriez-vous l’honneur du quatrième ? »","« À vous. J’apporte mes souliers les plus solides. »","« À la chaise. Je vous trouve bien sûr de vous. »","Le quatrième tour vous porte jusqu’à l’orgue. Il lève la main juste à temps et ne laisse échapper qu’une note. « Vous voyez ? Je fais des progrès. » Vous abaissez doucement son bras sur votre taille. Toute l’octave y passe.","Nemo suit la danse avec la plus grande attention. Lorsque vous lui rendez la chaise, il la range dans le couloir et ferme la porte. « J’ai fait promettre à mon cavalier de nous laisser le reste de la soirée. »"],["La plus petite des étoiles","Dans le pli de la lettre, un minuscule plan du ciel. « Regardez dans le miroir du sextant à la tombée du jour. Une étoile nouvelle se lève au ras de la jetée. Quel nom lui donnerons-nous ? »","« La Retrouvée. »","« Celle qui s’impatiente. »","Vous trouvez Nemo une lanterne à la main. Le nom lui plaît tant qu’il le fait peindre le lendemain sur la poupe du canot qui le ramène à terre. Vous lisez ces lettres de loin, bien avant de pouvoir distinguer son visage.","Une lumière court sur la jetée, dévale l’escalier, disparaît sous vos fenêtres. On frappe à votre porte. « J’ai pensé qu’elle se trouverait mieux ici. » Vous aidez Nemo à suspendre la lanterne au-dessus de votre lit."]],
 Y:[
 ['Une panne singulière','« Le colibri fonctionne-t-il encore ? J’ai épinglé son jumeau à mon gilet. Il bat de l’aile chaque fois que vous passez dans la rue. Or, depuis une heure, il s’agite sans arrêt. Où êtes-vous ? »','« Sur le balcon, juste au-dessus de vous. »','« De l’autre côté du comptoir. Levez les yeux. »','Lazare monte l’escalier quatre à quatre. Il a oublié sa loupe à l’œil. « Vous voyez quelque chose ? » Il se penche au creux de votre cou. « Une petite tache de rousseur que j’avais manquée. »','Il lève les yeux. Dans sa hâte de vous rejoindre, il oublie que la petite porte du comptoir s’ouvre vers lui. Vous faites le tour. Vous n’avez jamais embrassé un vampire aussi vexé.'],
 ['Le bouton de magnolia','Un pétale blanc parfume la lettre. « Rose m’a vendu une fleur si lourde qu’elle a emporté le bouton de ma chemise. Je me demande où vous épingleriez la prochaine. »','« À minuit, sous le grand arbre de la cour. »','« Gardez le bouton. Je viendrai le chercher. »','Sous les branches basses, vous glissez une fleur à sa boutonnière. « Trop haut. » Vous descendez d’un bouton. Son sourire vous donne à penser que la nuit sera longue.','Il vous reçoit les bras en croix. « Fouillez, je vous en prie. » Vous trouvez le bouton du premier coup. Vous attendez la troisième tentative pour le lui dire.'],
 ['La clef de la rue Royale','Une petite clef tombe de l’enveloppe. « Le dernier vapeur siffle sur le Mississippi. J’ai fermé la boutique et laissé une lampe à la fenêtre. Aurez-vous besoin que je vous montre comment tourne la serrure ? »','« Un quart de tour à gauche. Je connais la maison. »','« J’aime assez vous voir m’ouvrir. »','La clef tourne. Dans le vestibule, à côté de son chapeau, un crochet neuf vous attend. C’est une bien petite chose. Vous restez un long moment à la regarder, le dos contre sa poitrine, ses deux mains autour des vôtres.','Vous le trouvez sur le seuil. « J’avais préparé un discours. » Il vous tend un morceau de papier plié en quatre. Vous y lisez « Rentrez chez vous ». Une flèche en dessous vous indique l’intérieur de sa maison.']
 ],
 X:[
 ['Le silence après vous','« J’ai fait ôter toutes les pendules de mon cabinet. Je voulais éprouver combien de temps je peux rester sans penser à votre bouche. Vous plairait-il de connaître le résultat ? »','« Inutile. Vous avez oublié votre montre chez moi. »','« Essayons encore. Je passerai tenir la montre. »','La réponse tient dans une enveloppe minuscule. « De propos délibéré. » Vous trouvez le marquis sur le perron avant d’avoir pu la replier.','Les aiguilles indiquent dix heures moins sept quand vous entrez. Vous ne saurez jamais si elles ont atteint la demie. Vous aviez tous deux mieux à faire de vos mains.'],
 ['La loge du fond','« Le théâtre reste fermé ce soir. J’ai pourtant fait ouvrir la loge du fond, celle dont le velours garde si bien la chaleur. Quelle lumière voulez-vous ? »','« Une seule bougie, derrière vous. »','« La lune. Ouvrez la fenêtre. »','Dans la glace, sa bouche est tout près de votre nuque. « La flamme vous gêne ? » Vous lui demandez de ne surtout pas bouger.','La brise soulève les rideaux et le parfum des orangers entre dans la loge. De là, on peut voir le chemin qui monte au château. Il vous avoue qu’il y guette votre arrivée chaque soir.'],
 ['Une page à deux','« On réclame de moi un roman en six volumes. Je m’en suis tiré avec une seule feuille. Elle commence par votre prénom. Comment voulez-vous que je la termine ? »','« Par le vôtre, tout simplement. »','« Laissez-moi la moitié de la page. »','Son prénom apparaît, tracé d’une main moins assurée que d’ordinaire. Puis, en marge et en tout petits caractères, cette phrase. « Ne la donnez pas à l’imprimeur. C’est la seule que j’aie écrite pour vous. »','Vous lui rendez le feuillet plié en quatre. Il le lit, tire le verrou de son écritoire et range la plume. « Cette fin me plaît beaucoup. Je vous propose de la vérifier sur-le-champ. »']
 ],
 F:[
 ['Un client exigeant','« On réclame le café au lit. La chambre n’a plus de lit depuis dimanche, et c’est moi qui réclame le café. Que proposez-vous ? »','« Mon oreiller et deux tasses. »','« Un pique-nique au soleil, derrière la galerie. »','Louise arrive chargée de viennoiseries. Elle a aussi pris son oreiller. « Il me semblait plus sage d’apporter le mien. » Le vôtre lui plaît pourtant bien davantage.','À midi, une corbeille vous attend sur l’herbe. En guise de nappe, un grand drap blanc. « Parfaitement repassé », précise Louise en s’y allongeant.'],
 ['La nuit de mercredi','« Mercredi, j’ai congé. J’hésite entre faire les comptes de ma future pension ou vous donner rendez-vous dans la lingerie. »','« Apportez les comptes à la lingerie. »','« J’ai un livre de comptes et deux fauteuils au jardin. »','Entre les piles de serviettes, vous essayez de compter les taies. Louise vous embrasse à dix. Au bout d’une heure, vous en êtes encore à neuf.','Au jardin, vous découvrez que Louise a dessiné sa pension sur la première page. Il y a un petit atelier juste à côté. Elle vous regarde découvrir votre nom au-dessus de la porte.'],
 ['La suite du ciel','« Il me faut un joli nom pour la chambre du dernier étage. On y voit les étoiles depuis le lit. On peut aussi y voir quelqu’un de tout près. »','« La suite du ciel. »','« Appelons-la simplement la nôtre. »','À la nuit tombée, Louise accroche votre enseigne à la porte. Puis, sans se retourner, elle vous prend la main. « Pour la suite, je voudrais qu’on ferme les yeux. »','Deux clefs vous attendent sur le rebord de la fenêtre. Elle vous en tend une. « Et maintenant, essayez de me convaincre qu’il nous en faut deux. »']
 ],
 V:[
 ['La visite du jeudi','« Je me présente chez vous jeudi. Dois-je frapper une fois pour un salut, deux fois pour un café, ou trois fois pour un baiser ? »','« Je ne ferme plus la porte le jeudi. »','« Trois fois. Et si je ne réponds pas, insistez. »','Adrien reste sur le seuil. « C’est tout de même dommage. Je m’étais exercé à frapper. » Il frappe trois fois sur sa propre poitrine. Vous sentez contre votre joue la quatrième, la cinquième, la sixième.','Il frappe trois fois. Vous ouvrez. Il vous embrasse. Avant de vous laisser lui offrir le café, il repasse de l’autre côté et recommence.'],
 ['Une réclamation','« Praline a renversé mon écritoire. Je crois qu’elle me reproche de vous avoir accaparé tout le dimanche. Que dois-je lui dire ? »','« Que je viendrai la chercher seule. »','« Qu’elle nous attende à la grille avec la voiture. »','La jument vous attend à la grille. À la selle est attaché un billet. « Si votre promenade passe devant le kiosque, j’y serai par le plus grand des hasards. »','Praline vous promène à travers les bois. Adrien prétend ne plus trouver le chemin du retour. Il s’obstine à tenir les rênes d’une main. L’autre est sous votre châle, autour de la vôtre.'],
 ['La bonne main','Un paquet contient un seul gant blanc, accompagné de ces mots. « Je crains que vous n’ayez encore perdu quelque chose. »','« Oui. La main qui va dedans. »','« Passez le reprendre. Cette fois, je serai de bonne foi. »','Une main nue se pose sur la vôtre. « Celle-ci ? » L’autre se glisse à votre taille. « Ou celle-là ? » Vous lui prouvez qu’il serait bien dommage de les séparer.','Il arrive avec une boîte vide pour le gant. Quand il repart, vous découvrez sur votre table son mouchoir, sa montre et ses deux manchettes. Voilà de quoi le faire revenir jusqu’à dimanche.']
 ],
 L:[
 ['Le fond du paquet','Un grain de sésame tombe du pli. « Le boulanger a secoué le papier avant de me donner mon pain. Il a fallu lui expliquer que vous me gardiez toujours ce qui reste au fond. Vendredi, de quoi vous chargerez-vous ? »','« Du pain. Je surveillerai le boulanger. »','« Du papier. J’ai deux mots à y écrire. »','Au bord du Bosphore, Leyla déplie le paquet. Le boulanger a glissé dans un coin une poignée de sésame. « Voilà qui va me prendre la matinée. Vous restez ? »','Elle lit « Plus près » et rapproche sa chaise. Sous le dernier grain de sésame, vous avez écrit tout petit « Encore ».'],
 ['À l’aveugle','« Dans l’atelier, il y a cent flacons et un bandeau de soie. Ce soir, j’aimerais savoir combien de temps il me faut pour reconnaître votre poignet. Me laisserez-vous choisir le parfum ? »','« Oui. Et moi, je nouerai le bandeau. »','« Ce soir, c’est moi qui vous reconnaîtrai. »','Vous venez à peine de faire le nœud qu’elle a déjà porté votre poignet à ses lèvres. « La prochaine fois, essayez de ne pas rire en me touchant les cheveux. »','Les yeux bandés, vous sentez la pluie sur une pierre chaude. Vous tendez la main. « Un peu à gauche », murmure Leyla. « Là, vous alliez embrasser le flacon. »'],
 ['Une éclaircie','« Beau temps sur les deux rives. Le jardinier m’assure que nous n’aurons pas une goutte de pluie vendredi. Quel prétexte trouverons-nous pour nous serrer sur le banc du jardin ? »','« J’ai oublié mon ombrelle. »','« Laissez donc le jardinier s’en charger. »','Leyla se glisse contre vous à l’ombre d’une feuille de figuier. « Heureusement que j’ai oublié la mienne aussi. » Le soleil tourne. Vous restez.','Le vendredi, au premier baiser, les jets d’eau se croisent au-dessus du banc. Vous cherchez le jardinier du regard. Leyla a la main sur le robinet.']
 ],
 P:[
 ['Une arme redoutable','« Inès a trouvé un septième pinceau au fond de ma botte. Je vous somme de venir le reprendre. » Une minuscule étoile bleue décore la lettre.','« Capitaine, vous avez déjà fait usage de mon arme. »','« Gardez-le. Faites-moi votre portrait. »','« J’avoue. Et j’ai promis de ne le rendre qu’après vous avoir décroché la lune. » Le lendemain, vous recevez un petit croissant jaune. Il y a du bleu sur les bords.','Le portrait arrive roulé dans une carte marine. Gabriel s’est peint de dos. « Je me rappelle fort bien que vous hésitiez. »'],
 ['Une erreur de mesure','« J’ai compté de nouveau. De la scène à la loge, il y a quatre pas pour moi. Combien pour vous ? »','« Cinq, si vous avez la patience d’attendre. »','« Deux, si vous faites l’autre moitié du chemin. »','Vous faites durer le cinquième. Gabriel vous attend, le dos au rideau. « Je crois que vous avez oublié quelque chose. » Vous revenez sur vos pas. « On reprend ? »','Vous vous retrouvez nez à nez entre deux portants. Il y a tout juste la place pour la question. Pour la réponse, il faut lui enlever son chapeau.'],
 ['Le fauteuil bleu','Un billet de théâtre déchiré en deux. « Ninon prétend que je lui dois le prix de deux places. Nous n’avons pourtant occupé qu’un fauteuil. Que dois-je lui dire ? »','« Payez la seconde et gardez-la vide. »','« Dites-lui qu’on lui doit aussi le spectacle. »','Le lendemain, le siège voisin est réservé à votre chapeau. Gabriel vous fait une place sur ses genoux. Une plume dépasse du trou laissé par le poignard.','Ninon ajoute à l’affiche une scène après le rideau. Vous vous retournez vers la salle vide. Du fauteuil bleu monte un sifflet admiratif. Vous descendez les marches pour aller saluer votre public.']
 ],
 K:[
 ['La pendule des jardins','« Mon chambellan a fait réparer la pendule des jardins. Il me jure qu’elle ne perdra plus jamais un quart d’heure. Dites-moi, avez-vous l’heure ? »','« Non. »','« Il est l’heure de prendre le bac. »','Au bout de l’allée, Nadir vous accueille avec un sourire de conspirateur. Un quart d’heure plus tard, la grande aiguille n’a pas bougé. Le balancier dépasse de sa poche.','À l’embarcadère, Sema vous tend deux billets. « Il a pris le premier bac ce matin. Voilà déjà trois fois qu’il fait la traversée en vous attendant. »'],
 ['Le défi du port','« La table du fond est libre ce soir chez le pêcheur. J’ai dit que vous étiez de taille à me battre au lancer d’arêtes. Le patron a sorti sa plus petite tasse. Quel sera l’enjeu ? »','« Le perdant ramènera l’autre à la rame. »','« Le vainqueur aura droit à un baiser. »','Nadir rate la tasse de deux bonnes coudées. Sur le Bosphore, il retrousse ses manches et saisit les avirons. « J’avais très envie de vous ramener. »','L’arête tombe au milieu de la tasse. Le sultan se lève sous les acclamations. À votre oreille, tout bas, il demande si vous voudriez bien lui accorder une revanche.'],
 ['La lanterne d’opaline','« Ce soir, on allumera cent lanternes aux fenêtres du palais. Devinez laquelle j’allumerai de ma main. »','« Aucune. Vous êtes déjà en chemin. »','« Celle de votre chambre. J’apporte la mienne. »','Trois coups à votre porte. « J’avais pourtant pris la précaution de partir avant mon billet. » Sur le seuil, Nadir ouvre une figue en deux. « Cette fois, les deux moitiés sont pour vous. »','Aux fenêtres de ses appartements, vos lanternes se touchent. Au plafond, leurs reflets se confondent. Nadir vous regarde. « Et maintenant ? » Vous soufflez votre flamme. Il souffle la sienne.']
 ],
 J:[
 ['La première leçon','« Pour la prochaine danse, j’ai besoin d’un signal qui n’ait de sens que pour nous. Réfléchissez bien, la duchesse a de bons yeux. »','Effleurer sa manche de l’auriculaire.','Toucher le coin de votre bouche.','Le soir venu, Julian retrousse sa manche. Vous venez de lui découvrir une façon très particulière de réclamer une seconde leçon.','La duchesse vous fait apporter un verre d’eau. Julian rit si fort que le premier violon manque son entrée.'],
 ['Une clef de trop','« Avec votre clef, le piano est parfaitement accordé. Il faudra trouver une autre excuse pour passer le jeudi à la maison. »','« Je viendrai désaccorder une note. »','« Je viendrai sans excuse. »','Il a détaché les étiquettes des cordes. « Prenez votre temps. La nuit est à nous. »','Il vous ouvre le mercredi. « Pour demain, c’est entendu. Et aujourd’hui ? »'],
 ['La dernière portée','Un feuillet plié en quatre. « Je viens de vous dédier une danse. Il me manque un titre. »','L’appeler Encore une minute.','Lui répondre du bout des doigts.','L’orchestre joue votre minute trois fois de suite. Dans le creux de votre main, Julian demande la quatrième.','Sur le programme du bal, à la place du titre, il a fait graver deux mains qui se cherchent.']
 ],
 R:[
 ['Le portrait flatteur','« Au souper, on m’a demandé si je vous aimais. J’ai dit que vous aviez une écriture épouvantable. On m’a crue. J’en suis presque vexée. »','« Je viendrai prendre une leçon. »','Lui répondre de votre plus belle écriture.','« Ma première règle est de ne jamais laisser de témoin. Entrez par le jardin. »','« Vous allez me faire passer pour une menteuse. Continuez. »'],
 ['La part du feu','« Il m’est arrivé une chose fâcheuse. En brûlant votre dernier billet, j’en ai appris chaque mot par cœur. Quel remède préconisez-vous ? »','Proposer un autre billet, plus long.','« Trois jours sans m’écrire. »','Une voiture s’arrête sous vos fenêtres. « Dictez, dit-elle en poussant la porte. J’ai peur de manquer une virgule. »','Elle tient trois jours. Le quatrième, vous recevez le récit, heure par heure, des trois premiers.'],
 ['Le revers du sceau','« Tous les billets que je vous adresse portent mes armes. Voici une lettre où j’aimerais mettre mon nom. Où dois-je signer ? »','Dans la marge, tout près du mien.','Lui demander de vous le dire tout bas.','Deux noms serrés dans la marge. Au milieu, tout le papier qu’il vous reste à remplir ensemble.','Vous sentez ses lèvres contre votre oreille. « Je vais le répéter. Je crois que vous avez fermé les yeux au mauvais moment. »']
 ],
 N:[
 ['La rue introuvable','« Ma nouvelle carte de Londres présente un défaut. Qu’importe le chemin que je prends, il finit devant votre porte. »','Tracer le chemin jusqu’à la cuisine.','« Venez vérifier sur place. »','Le boulanger vous livre deux brioches et un relevé méticuleux des miettes qui mènent à la chambre de Noor.','Elle attend sur le palier, carnet ouvert. « Il me reste à mesurer la distance entre votre bouche et la mienne. »'],
 ['Une faute de gravure','« L’imprimeur a oublié un point sur ma carte de l’île. J’ai pris une loupe pour le trouver. J’y ai vu, très distinctement, la marque de votre pouce. »','Lui proposer un tirage à quatre mains.','« Quel nom donne-t-on à cette île ? »','Vous découvrez au matin une épreuve où vos empreintes se rejoignent dans le bleu de la mer.','« Je vous laisse baptiser votre pouce. Vous permettez que je me charge du reste de la main ? »'],
 ['Par temps couvert','« Nous avons perdu le soleil depuis trois jours. Mon second criait à la catastrophe. Je lui ai dit qu’on pouvait fort bien partir à deux sans savoir où l’on va. »','Lui envoyer le cap de votre prochaine promenade.','Lui renvoyer une carte blanche.','Au premier tournant, elle empoche la boussole et vous prend le bras. « D’ici, je connais un détour. »','Le lendemain vous partez ensemble. À chaque halte vous ajoutez un trait. Le soir, le dessin ressemble à deux personnes qui dansent.']
 ],

 S:[
 ['La mauvaise élève','« Je me suis assise pour vous écrire. Djali a mangé le coin de la feuille. Vous devez donc vous contenter d’une lettre à trois coins. Que puis-je y mettre ? »','Un lieu, une heure, un baiser.','Trois baisers. Je trouverai le chemin.','« Le pont. Au soleil couchant. Pour le dernier coin, vous aurez à vous déplacer. »','Vous la trouvez sur le pont. « Vous en avez de la chance, dit-elle. J’avais acheté du papier tout rond. »'],
 ['Une leçon particulière','« J’ai promis au meilleur danseur de Paris une leçon ce soir. Il s’est décommandé. Avez-vous gardé vos deux pieds gauches ? »','« Oui, mais l’un des deux progresse. »','« Je vous en prête un. »','Elle dessine deux souliers en marge. Un petit cœur au bout du plus maladroit.','« Marché conclu. Nous pourrons enfin tourner dans le même sens. »'],
 ['Le dernier morceau','« Les musiciens rangent leurs instruments. Il me reste une pièce pour leur demander un dernier morceau. Que voulez-vous entendre ? »','L’air de notre première danse.','Le bruit de nos pas sur le pont.','À la troisième mesure, elle vous marche sur le pied. Vous entendez son rire près de votre oreille. « Je tenais à ce que tout soit pareil. »','Elle achète deux pommes avec la pièce. Une chèvre vous rejoint à mi-chemin. Il faudra partager.']
 ],
 M:[
 ['Un retard volontaire','« Sur la montre de mon père, j’arrivais toujours à l’heure. Sur toutes les autres, j’avais quatre minutes de retard. J’ai acheté une pendule pour le salon. Bérard, à qui j’ai demandé de la régler, exige votre avis. »','La faire retarder de quatre minutes.','La mettre à l’heure et venir en avance.','« Très bien. Je pourrai enfin vous attendre sans avoir à l’avouer. »','« Je viendrai donc cinq minutes plus tôt. Vous ne gagnerez pas si facilement. »'],
 ['Le bateau sans nom','Un esquif d’argent se cache dans les plis de la lettre. « Je viens de perdre une régate contre la cuisinière. Il me faut un nom terrible pour mon prochain navire. »','L’appeler Le Citron.','Proposer Le Sous-lieutenant du beurre.','« Elle vient de me demander si je le voulais avec mes huîtres. »','« Le nouveau sous-lieutenant a sombré dans la soupière. Il est mort en héros. »'],
 ['Ce dimanche','« La table est mise. Les domestiques ont congé. Je sais encore faire du café, je crois. Qu’apporterez-vous ? »','Du pain encore chaud.','Un autre bateau.','Il ouvre lui-même, les manches roulées. « Cette fois, laissez-moi le temps de beurrer votre pain. »','Dans le bassin, deux bouées jaunes vous attendent. « Toute la journée, s’il le faut. »']
 ],
 H:[
 ['La barrière basse','« J’ai fait réparer le loquet. Vous n’aurez plus à descendre de cheval. Comme vous allez prétendre que j’avais hâte de vous revoir, je tiens à préciser que c’était pour la jument. »','Signer la réponse du nom de la jument.','Demander s’il a réparé le chemin aussi.','« Madame, je vous attendrai près de la barrière avec deux pommes. Vous pouvez amener qui vous voulez. »','« Il reste trois ornières. Je vous en laisse le choix. »'],
 ['Une chose fragile','Un carré de papier brun contient des pétales de bruyère. « Tout s’est écrasé dans ma poche. Les autres sont encore sur la lande. »','Presser les pétales dans un livre.','Lui donner rendez-vous sur la lande.','Il vous envoie le lendemain un volume entier, dont il a coupé toutes les pages. « Vous aurez de la place. »','Vous le trouvez à genoux dans les herbes. « Je les compte. J’en suis à neuf pour vous et une pour moi. »'],
 ['Au lever du jour','« J’ai regardé le soleil entrer par la fenêtre ce matin. Pour une fois, j’ai eu envie de réveiller quelqu’un. »','Lui prêter un peu de votre sommeil.','Proposer une course avant le déjeuner.','Au matin vous trouvez sa main, immobile, à deux doigts de la vôtre. « J’ai attendu que vous ouvriez les yeux. »','Il a sellé les deux chevaux. « Si je gagne, demain on fait la grasse matinée. »']
 ],
 G:[
 ['Un mot de trop','« J’ai écrit trois pages et les ai brûlées. Il me reste un mot. Devinez lequel. » Il y a de la cendre sur le papier.','Proposer « Revenez ».','Lui rendre une feuille blanche.','« C’était “quand”. Mais j’aime assez votre version. »','« Vous me battez d’un mot. J’enrage. »'],
 ['Le masque oublié','« Un masque attend sur ma cheminée. Je n’ai pas encore décidé si je vous le rendrais en personne, ou si j’aurais le plaisir de vous le voir réclamer. »','Lui écrire le nom d’un pont.','Glisser un second masque dans le paquet.','Vous le trouvez sur le pont avant l’heure, sans masque. « Je voulais être certain que vous me reconnaîtriez. »','« Voilà donc deux bonnes raisons de venir me voir. »'],
 ['Le dernier pari','« Jeudi, huit heures, chez moi. Je vous offre le chocolat si vous passez une heure à mes côtés sans parler de séduction. »','Le mettre au défi d’en faire autant.','Mettre la vaisselle en jeu.','Vous passez deux heures à discuter des règles. Sur la nappe, sa main a rejoint la vôtre.','Au fond de l’évier, deux tasses à l’envers. « J’ai triché, dit-il. Je voulais vous revoir jeudi prochain. »']
 ],
 C:[
 ['Le billet plié','« J’ai trouvé votre bouton dans la tirelire de mon neveu. Que donnez-vous pour sa rançon ? »','Une leçon de sifflet.','Mon autre bouton.','« Il siffle depuis cinq heures du matin. »','« Vous avez ruiné mon dernier argument pour vous faire revenir. »'],
 ['Une répétition','« On réclame une nouvelle fin. J’en ai écrit deux. Où vous placer pour guetter votre réaction ? »','À côté du souffleur.','Dans notre loge.','« Le souffleur vous trouve trop bavard. »','« J’y ai laissé les rideaux fermés. »'],
 ['La dédicace','« Il reste une ligne en bas de la page. »','Y dessiner un oiseau.','La laisser vide.','Elle ajoute une main ouverte sous le dessin.','Elle y dépose un baiser en guise de signature.']
 ],
 D:[
 ['Le thé du dimanche','« La théière a survécu. Le tapis, beaucoup moins. Dois-je persévérer ? » Une auréole brune marque la lettre.','Proposer de lui apprendre.','Lui envoyer du chocolat.','« Apportez une deuxième tasse. »','« Vous avez de bien meilleures idées que mon majordome. »'],
 ['Une portée vide','« Je me souviens de la mélodie de ma sœur. Il manque encore une mesure. »','Écrire trois notes nouvelles.','Laisser un silence.','« Voilà donc le son de votre voix lorsque vous écrivez. »','« Si je laisse ce silence, j’entends son rire. »'],
 ['La septième fenêtre','Derrière la vitre, le comte attend que vous choisissiez le lieu du prochain rendez-vous.','Londres, un dimanche de pluie.','Le balcon, à la première neige.','Il arrive avec un parapluie immense et une minuscule théière.','Une seconde empreinte rejoint la vôtre dans la neige.']],

 E:[
 ['L’encre sur les doigts','Voilà trois jours que je me promets de ne pas vous écrire. Comme vous pouvez le constater, ma volonté est déplorable. Ce matin, en ouvrant mon atlas, j’ai trouvé un cheveu entre les pages du Cygne. Je refuse de vérifier s’il est à moi.','Gardez-le. Je viendrai réclamer le livre.','Je vous envoie le mien, pour comparaison.','Elle a souligné le mot « viendrai » deux fois.','Une boucle noire arrive par retour du courrier.'],
 ['La porte de service','Je n’ai jamais eu peur de la nuit. En revanche, j’ai une sainte terreur du petit déjeuner à deux. À minuit, on peut tout promettre. À huit heures, il faut savoir quoi dire au-dessus d’un œuf à la coque. Demain, quelle heure choisiriez-vous ?','Huit heures. J’apporte le café.','Minuit. Apportez deux œufs.','À huit heures, elle vous ouvre en robe de chambre. Son rire chasse la dernière gêne.','Elle a dressé une table sur le toit. Deux coquetiers d’argent vous attendent.'],
 ['Un astre sans nom','Eleanor glisse votre main sous le drap qui protège sa lunette. Dans le bois du trépied, deux initiales viennent d’être gravées. « Pour une fois, j’aimerais que vous décidiez de ce que le monde saura de nous. »','Inviter nos proches à observer le ciel.','Garder nos initiales pour nous.','Le lendemain, une invitation signée de vos deux noms fait le tour de Londres.','Elle tourne la lunette vers le mur et vient vous embrasser. « Enfin quelque chose qui nous appartient. »']
 ],
 B:[
 ['Un portrait impossible','J’ai dessiné votre visage de mémoire. Trois fois. Sur la quatrième feuille je n’ai tracé que la courbe de votre épaule et, pour une raison que je préfère taire, c’est la seule que j’ai gardée. Puis-je vous revoir ?','Je poserai. À vous de choisir la lumière.','À mon tour de tenir le crayon.','Il vous réserve le fauteuil près de la fenêtre.','Un étui de fusains arrive, accompagné de ce mot. « Soyez sans pitié. »'],
 ['La cicatrice','Vous me demandiez pourquoi mes portraits s’arrêtent au poignet. Depuis ma blessure, ma main tremble au repos. Je sais encore mentir avec un pinceau. Avec votre main dans la mienne, ce sera plus difficile.','Lui proposer un dessin à quatre mains.','L’inviter à danser sans gants.','Vos doigts guident les siens. Il dessine une maison penchée et, devant elle, deux silhouettes.','Arthur manque un pas. Vous en manquez deux, exprès. Il se met à rire.'],
 ['Le vernissage','Une toile sous un voile de soie. Deux mains entrelacées, une cicatrice blanche. « La galerie veut connaître le nom de mon modèle. Je leur ai dit que je vous poserais la question. » Son pouce effleure votre paume.','Signer à côté d’Arthur.','Choisir ensemble un pseudonyme.','Sous vos deux signatures encore humides, il inscrit « Notre première œuvre ».','La critique acclame un mystérieux peintre nommé Renard. Vous partagez son premier cachet et le dernier fiacre.']
 ]};
const news=[
 ['Une loge pour deux','Le billet porte la date de demain. Le théâtre a brûlé hier.','Inspecter le filigrane','Accuser le placeur','Le papier vient du théâtre de poche de la reine. Vous trouvez la vraie scène.'],
 ['Les mains bleues','La duchesse accuse son valet d’avoir volé un saphir. Son gant sent la violette et déteint sur le vôtre.','Fouiller le valet','Mouiller le gant','Du sucre teinté. La pierre était une confiserie depuis le début.'],
 ['La septième mesure','Le pianiste répète la même fausse note chaque fois que la porte s’ouvre.','Observer le seuil','Changer la partition','Le groom compte les signaux. Vous interceptez le billet dans sa manche.'],
 ['La cire pâle','Une lettre prétend venir de Rome ce matin. La cire du sceau est encore molle.','Chercher le messager italien','Regarder près du feu','Un cachet romain chauffe dans les braises du salon.'],
 ['La valse des masques','Deux renards identiques. Arthur vous a confié que sa main tremblait au repos.','Regarder leurs pieds','Offrir deux coupes','Un seul verre tinte. Arthur vous fait un clin d’œil.'],
 ['Le miroir voilé','La prétendue veuve recouvre un seul miroir. Derrière le cadre, du vent.','Soulever la tenture','Présenter ses condoléances','Un corridor mène à la chambre du défunt, en excellente santé.'],
 ['Le cygne','Un oiseau en papier flotte dans la fontaine. Ses ailes se couvrent de lettres à mesure qu’il coule.','Le sécher','Humidifier le bec','Une adresse apparaît sous vos yeux.'],
 ['La fausse aube','On prétend avoir vu le soleil par la fenêtre ouest au petit matin.','Vérifier l’orientation','Chercher le cocher','Le témoin a confondu le reflet d’un incendie avec le jour.'],
 ['Le fil rouge','Un bouton manque au manteau du duc. Un fil écarlate dépasse du coffre fermé.','Essayer la clé du duc','Suivre le fil','Le coffre dissimule une sonnette. Vous évitez le piège.'],
 ['Le parfum du mensonge','Lady March prétend revenir du jardin sous une pluie battante. Ses souliers de satin sont secs.','Montrer ses souliers','Chercher un parapluie','Elle avoue avoir passé la soirée au tripot.'],
 ['Le carton blanc','Une invitation vierge se couvre de taches brunes près de la lampe.','L’approcher doucement de la chaleur','La tremper dans l’eau','Un message au citron révèle un rendez-vous.'],
 ['La montre arrêtée','Le témoin jure avoir entendu la montre sonner. Elle n’a aucun mécanisme de sonnerie.','Remonter le ressort','Demander une démonstration','Le témoin se rétracte devant la reine.'],
 ['Le dernier toast','Tous lèvent leur verre. Le serviteur a changé deux fois celui de la reine.','Interrompre le toast','Boire le premier','Le serviteur avoue avoir dissimulé une bague dans la coupe.']];
// Rencontres V0.29, conservées en lecture seule pour les anciens albums.
const dates=[
 ['Lady Iris Vale','Valrose',
  'Au palais, la botaniste Lady Iris Vale glisse une pensée fanée dans un livre. « Les fleurs de bal ont toutes la même histoire. Et les vôtres ? »',
  'Lui offrir la rose de votre boutonnière','Lui ouvrir votre herbier',
  'Entre deux pages, Iris reconnaît la violette blanche de son enfance. Elle vous entraîne au fond du parc.',
  'La serre doit être démolie demain. « Il nous reste une nuit. Qu’emporteriez-vous d’ici ? »',
  'Des graines pour un autre printemps','Le portrait du propriétaire',
  'Le matin où la première violette blanche fleurit à votre fenêtre, vous trouvez Iris sur le perron. « Vous voyez, murmure-t-elle, j’ai tenu tout un hiver pour vous laisser le plaisir de me l’offrir. »'],
 ['Lord Julian Ash','Bellamy',
  'Au bal, le compositeur Lord Julian Ash pose la paume sur le piano. Il est sourd. « Les invités crient pour me parler. Je préfère ce que vous faites de vos mains. »',
  'Battre un rythme sur le bois','Faire signe au ténor de venir',
  'Julian vous répond. Deux coups brefs, un long. C’est le signal que vous convenez de garder pour vous deux.',
  'À la dernière valse, un rideau vous sépare. Sa main repose encore sur le piano. Comment lui dire que vous êtes là ?',
  'Trois coups égaux','Deux coups brefs, un long',
  'Il vous rejoint derrière le rideau et guide vos doigts sur son cœur. Vous reconnaissez le rythme.'],
 ['Lady Noor Grey','Vesper',
  'Lady Noor Grey, cartographe, présentera demain sa carte à la reine. Une île reste sans nom. « Mon père voulait lui donner le sien. Moi, j’aimerais entendre ceux qui y vivent. »',
  'Proposer le nom de la reine','Lui demander comment les habitants nomment leur île',
  'Noor trace quatre syllabes sur votre poignet. « Si je vacille, soufflez-les-moi. »',
  'L’éditeur offre de payer le voyage si l’île porte le nom de la reine. « Et ses habitants, comment l’appellent-ils ? » demande la souveraine. Noor vous cherche du regard.',
  'Lire les quatre syllabes','Accepter le marché',
  'Sur la première carte imprimée, les quatre syllabes ont trouvé leur place. Au dos, Noor a ajouté de sa main « J’ai retenu une cabine pour deux. »']
];
// Une énigme par mois. Le carnet garde les découvertes de la tentative en cours.
const balls=[
 {
  title:'Les violettes de verre',pic:'iris',gift:'La violette sous verre',
  premise:'Un saphir a disparu pendant le quadrille. Lady Iris retient le commissaire. Vous avez le temps d’une danse pour le retrouver.',
  scenes:[
   ['Un vol dans la serre',
    'La dernière figure du quadrille disperse les couples dans les allées de la serre. Au bras de la duchesse, un bracelet d’or bâille comme une petite bouche vide. Le grand saphir manque.\n« Le jardinier m’a frôlée, dit-elle. Faites fermer les portes. »\nLady Iris vous tend la main. « Je vais danser avec le commissaire. Cela devrait vous procurer cinq minutes. Peut-être six, s’il est aussi maladroit que l’an dernier. »',
    ['Demander au jardinier de vider ses poches.','Présenter vos compliments au bijoutier et regarder le bracelet.'],1,
    'Le jardinier retourne ses poches. Du terreau, une pomme et deux billets doux qui ne regardent personne. Il rougit jusqu’aux oreilles.',
    'La griffe qui retenait la pierre est tordue vers l’extérieur. Un fil de soie vert y est resté pris. Le bijoutier vous le dépose dans la paume.', 'Un fil de soie verte pend à la griffe tordue du bracelet.'],
   ['Le chemin de la duchesse',
    'Le jardinier porte du drap vert. Les tentures sont vertes aussi, comme les rubans des bouquets de violettes offerts aux dames. Une couronne de fleurs en cristal pend au-dessus de la piste. Autant chercher une feuille dans un arbre. À qui demanderiez-vous de refaire le dernier tour ?',
    ['Au cavalier qui a fait passer la duchesse sous son bras.','Au maître de danse qui connaît toutes les figures.'],0,
    'Son cavalier lève votre main. Votre poignet accroche son bouquet. « Voilà pourquoi j’ai dû changer de boutonnière ! » Sur le revers, deux trous d’épingle sont encore visibles.',
    'Le maître de danse vous conte l’origine du quadrille. Quand il en arrive à la troisième figure, le couple a déjà changé de place.', 'Au dernier tour, le bracelet a accroché une boutonnière.'],
   ['Deux bouquets pour un homme',
    'Une demoiselle distribue les derniers bouquets. Elle en a refait un pour le cavalier de la duchesse. « Quel dommage, dit-elle. Le premier était si joli. Une petite main toute blanche est venue le chercher. »\nSur la table, un registre et une corbeille de chutes. Des ciseaux d’argent sont ouverts sur une boucle de soie.',
    ['Chercher des initiales dans le registre.','Approcher les rubans de la lampe.'],1,
    'Le registre indique combien de violettes il faut pour garnir une couronne. Il y en faut un nombre étonnant.',
    'Un ruban vert est déchiré sur toute sa largeur. Un poids rond a creusé l’étoffe. Le bord porte une trace régulière de poudre de riz.', 'Un gant poudré a laissé sa marque sur le ruban du bouquet déchiré.'],
   ['La main blanche',
    'Au-dessus de vous, les fleurs de cristal bougent. Une femme gantée de blanc se hisse sur un tabouret. Elle pose un bouquet fané parmi les fleurs de verre. En la reconnaissant, le jardinier soupire. « Ma sœur ! Elle s’imagine encore que cela porte bonheur. »',
    ['Lui demander ce que pèse son vœu.','Rappeler le commissaire pour la faire descendre.'],0,
    'Elle éclate de rire. « Plus lourd que d’habitude ! J’ai senti quelque chose rouler entre les tiges. » Elle vous indique la violette de verre qui lui sert de cachette.',
    'Le commissaire se dégage avec peine des bras d’Iris. Le tabouret se vide. Il vous reste le temps d’un seul geste.', 'La sœur du jardinier a glissé un bouquet trop lourd dans la couronne suspendue.'],
   ['La dernière mesure',
    'La duchesse se tourne vers vous. « Alors ? Où est ma pierre ? » Iris tient encore le commissaire par un pan de sa redingote.',
    ['Dans le tablier du jardinier.','Dans la nouvelle boutonnière du cavalier.','Dans les violettes de verre, au-dessus du bal.'],2]
  ],
  hint:'Reprenez la figure avec le cavalier. Qu’est-il advenu du premier bouquet ?',
  ending:'Un mouvement de la perche du jardinier, et les violettes pleuvent sur la piste. Vous rattrapez le saphir dans un verre de champagne. La duchesse bredouille une excuse.\n« Mon vœu ! » s’écrie la jeune femme descendue du tabouret. Elle avait demandé qu’on laissât son frère tranquille. Pour une fois, la serre entière applaudit le jardinier.\nAu matin, vous recevez une violette pressée entre deux lames de verre. Iris a joint le nom du cavalier qui voudrait bien vous faire répéter la dernière figure.'
 },
 {
  title:'Le bal des patineurs',pic:'print',gift:'Le portrait sous la neige',
  premise:'Deux tableaux identiques concourent pour le prix de la reine. La signature de l’un des peintres est de trop.',
  scenes:[
   ['Deux hivers',
    'À l’entrée du bal, on a tendu des draps blancs de part et d’autre du grand escalier. Les draps tombent. Les invités éclatent de rire. De chaque côté, le même paysage de neige. Le même monsieur qui perd son chapeau au milieu des patineurs. Les deux tableaux sont signés, l’un par une jeune femme, l’autre par un peintre de la Cour.\n« Le prix devait payer un an de loyer », souffle la jeune femme. Le peintre exige déjà son expulsion.',
    ['Examiner les deux tableaux de très près.','Demander lequel des deux est arrivé le premier.'],0,
    'Le peintre est arrivé huit jours plus tôt. Il a fait placer sa toile dans une caisse fermée. Impossible de savoir ce qu’elle contenait.',
    'Un flocon du tableau de droite se soulève. C’est une miette de pain. Sur la toile du peintre de la Cour, la même miette a été soigneusement peinte en blanc.', 'Le peintre de la Cour a reproduit une miette de pain restée collée à l’autre toile.'],
   ['Le reflet',
    'Entre les deux toiles, un garçon s’essuie les mains sur sa veste. « C’est mon frère, dit la jeune femme. Laissez-le tranquille. » Il fixe obstinément la glace de la rivière. En bas du cadre, un patineur tend une orange à son reflet.',
    ['Vérifier la couleur du fruit à la lumière du lustre.','Compter les silhouettes dans le reflet.'],1,
    'Les deux oranges sont d’un jaune délicat. Vous gagnez les félicitations du maître des cuisines, grand amateur de fruits.',
    'On aperçoit dans la glace une deuxième main qui saisit le fruit. Pourtant, sur la berge, le patineur est seul. La jeune femme s’est placée devant le cadre.', 'Dans la glace, une main sans propriétaire prend l’orange.'],
   ['Un bâton de craie',
    'Le frère dessine à la craie sur la manche de sa veste. Quand vous vous approchez, il efface son dessin. « J’avais promis de ne rien dire. Elle a besoin de ce prix. » Dans le salon, le peintre de la Cour a commencé un discours sur l’honnêteté.',
    ['Tendre le dos de votre carnet de bal au dessinateur.','Questionner les invités sur les habitudes du peintre.'],0,
    'Il dessine l’homme qui perd son chapeau, puis une fillette croquant une orange. « Ma sœur peint l’hiver. Je lui envoie des gens pour qu’elle ne s’y ennuie pas. »',
    'Vous apprenez qu’il ne peint jamais le dimanche et qu’il s’endort au dessert. Deux choses que la reine paraît savoir déjà.', 'Le frère dessine les personnages des paysages de sa sœur.'],
   ['Le règlement',
    '« Un seul gagnant », répète le maître des fêtes en poussant du pied un cadre vide. Derrière la doublure du cadre dépasse un coin de papier gris. La jeune femme murmure à son frère qu’il aurait dû tout jeter.',
    ['Négocier un second prix pour les débutants.','Déplier le papier gris devant le maître des fêtes.'],1,
    'La reine a déjà décidé du montant. Le maître des fêtes voudrait vous faire danser une valse pour vous le faire oublier.',
    'Au dos du premier croquis, deux signatures. Tout en bas, les mots « Notre tableau est resté deux nuits chez le peintre de la Cour ». La fillette à l’orange y est encore.', 'Le croquis porte les deux signatures. Le peintre de la Cour a vu le tableau avant le bal.'],
   ['Le prix de la reine',
    'On vous tend l’enveloppe. « Un seul gagnant, dites-vous. Je crois qu’un seul foyer suffira. » Le maître des fêtes tient sa plume en l’air. Quels noms faut-il inscrire ?',
    ['Celui de la jeune femme seule.','Ceux de la jeune femme et de son frère.','Celui du peintre de la Cour.'],1]
  ],
  hint:'Que manque-t-il dans le reflet ? Si vous trouvez le premier croquis, retournez-le.',
  ending:'« Pourquoi avoir effacé la petite fille ? » demande la reine. La jeune femme baisse les yeux. « Mon frère lui avait donné vos traits. Elle mangeait fort salement. »\nLa souveraine prend une orange sur le buffet. Elle la croque à même la peau, fait la grimace et déclare la ressemblance parfaite. Le peintre de la Cour en profite pour filer.\nLe frère vous a laissé un dessin. Vous voilà sous la neige, en train de rattraper un chapeau au vol.'
 },
 {
  title:'Le bal des deux minuits',pic:'masquerade',gift:'La clef de la treizième heure',
  premise:'Minuit sonne deux fois. Entre les deux, une bague de fiançailles s’est volatilisée. Retrouvez-la avant la levée des masques.',
  scenes:[
   ['Le douzième coup',
    'Le premier minuit vient de sonner. Dans le noir, comme le veut la coutume, chaque convive a déposé son masque sur la table. Le comte en a profité pour tendre à sa fiancée une bague de rubis. En rallumant les bougies, on découvre un écrin vide. Et voilà que minuit recommence.\n« Fermez les portes ! » ordonne le comte. Sous la nappe, un petit bruit sec vous répond.',
    ['Faire fouiller les poches des convives.','Regarder sous la table avant qu’on la déplace.'],1,
    'On trouve un sucre d’orge, une liste de dettes et trois billets adressés à la même dame. Pas de rubis.',
    'La bague a imprimé un cercle dans la cire molle d’une bougie renversée. Une rayure s’en éloigne droit vers le calendrier mécanique qui orne la table.', 'Le rubis a roulé vers le calendrier mécanique.'],
   ['Les deux voix du temps',
    'À travers la verrière vous apercevez l’horloge de la tour. Ses cloches font trembler les verres. Le premier minuit était plus discret. Personne n’a vu l’horlogère depuis le souper. Sa fille, un masque d’hirondelle au coude, tient le registre des commandes.',
    ['Chercher qui a loué une sonnerie de poche.','Comparer les montres de tous les invités.'],0,
    'Une commande de la fiancée. « Douze coups sur un timbre d’argent, à onze heures cinquante-cinq. » L’instrument emprunté est dissimulé sous le masque de l’hirondelle.',
    'Trois minutes séparent la montre la plus en avance de la dernière. La vôtre a le mauvais goût d’être arrêtée.', 'La fiancée avait commandé un faux minuit cinq minutes avant le vrai.'],
   ['Un calendrier capricieux',
    'Le calendrier déroule des scènes de la vie à deux. À minuit, un petit marié en porcelaine sort de sa maison et offre un anneau à sa belle. Ce soir, la porte est restée à demi ouverte. « Il a dû prendre froid », suggère la fiancée.',
    ['Examiner les gonds de la petite porte.','Éclairer la main du marié avec un bougeoir.'],1,
    'Sur les gonds, une goutte d’huile toute fraîche. La porte pivote sans effort. Vous alliez le dire quand le comte se met à crier.',
    'Un minuscule crochet brille au bout du bras. Une fibre rouge y pend, du même velours que celui de l’écrin vide.', 'Le crochet de l’automate porte une fibre de l’écrin.'],
   ['Le vœu de l’hirondelle',
    'La fiancée et la fille de l’horlogère ont gagné la terrasse. « Tant que le petit monsieur ne bougera pas, le grand me laissera tranquille », murmure la première. Vous sentez une clef glisser entre vos doigts. « Avez-vous le moyen de lui faire perdre encore un peu de temps ? »',
    ['Essayer la clef dans le socle du calendrier.','Retarder la grande horloge du salon.'],0,
    'Le socle s’entrouvre. Le marié a bien saisi la bague. Trop grosse pour sa main, elle l’a fait basculer dans le mécanisme. Vous refermez sans bruit.',
    'Le comte vous montre sa montre avec insistance. Maintenant que la tour a sonné, personne n’écoute plus l’horloge du salon.', 'Le poids de la bague a fait basculer le marié dans le socle.'],
   ['La levée des masques',
    'La fiancée s’avance. « Avant toute chose, j’ai une réponse à vous donner. » Le comte réclame son rubis. Tous les regards se tournent vers vous. Qui le retient encore ?',
    ['Le petit marié en porcelaine.','La fille de l’horlogère, sous son masque.','La fiancée, dans sa poche.'],0]
  ],
  hint:'Cherchez un témoin qui ne puisse pas parler. Quel poids le petit mécanisme peut-il porter ?',
  ending:'« Ce monsieur garde l’anneau, dites-vous. Je crois qu’il attend une réponse. » Vous soulevez la petite maison de porcelaine.\n« Non », dit la fiancée. Le comte tend la main et vous lui rendez son bijou. La salle retient son souffle. Puis la jeune femme prend le bras de l’hirondelle. « J’avais demandé cinq minutes de courage. Il m’en a fallu quatre. »\nAu vestiaire, un paquet vous attend. Une petite clef et ces mots de l’horlogère. « Pour la prochaine fois que vous voudrez arrêter le temps. »'
 }
];
const paths=[[1,0],[0,1],[1,0]];
let lab=null,offset=0,board={},notice='';
function state(p){return p.season??={start:now(),mail:{},days:{},weeks:{},dates:{},balls:{},cups:{},points:{}}}
const today=()=>now()+offset;
function period(){
 const d=today(),v=new Date(d*day),m=v.getUTCFullYear()*12+v.getUTCMonth();
 return {d,m,q:Math.floor(m/3),w:Math.floor((d+3)/7)}
}
function track(p){
 const s=state(p);
 for(const id of storyIds)if(p.earned[id+'heart']&&!s.mail[id])s.mail[id]={at:today()+3,answers:[]};
}
const portraits=['iris','julian','noor'];
const ballMonth=m=>new Date(Date.UTC(Math.floor(m/12),m%12,1)).toLocaleDateString(window.SilkLanguage?.locale()||'fr-BE',{month:'long',year:'numeric',timeZone:'UTC'});
const ballFor=m=>balls[m%balls.length];
const cluesFound=(a,picks)=>picks.slice(0,a.scenes.length-1).filter((choice,j)=>a.scenes[j][3]===choice).length;
// La consultation du menu ne crée ni partie ni courrier.
function overview(p,{m,d}=period()){
 const s=p?.season,a=ballFor(m),x=s?.balls?.[m];
 const due=Object.values(s?.mail||{}).filter(f=>f.answers.length<3&&d>=f.at).length;
 return {due,ballTitle:a.title,ballPic:a.pic,ballTotal:a.scenes.length,ballStep:x?.picks.length||0,
  ballWon:!!x?.won,ballPaid:!!(x?.won||s?.dates?.[m]?.won),ballGift:a.gift,ballPremise:a.premise};
}
function dueLabel(n){return n===1?'1 lettre à ouvrir':n+' lettres à ouvrir'}
function banner(p){const n=overview(p).due;return btn('season:home',ico('mail')+' <span><b>Le courrier de la Cour</b><small>'+(n?dueLabel(n):'Bal du mois · Oracle · Gazette')+'</small></span>','courrier')}
function score(p,v){const q=period().q,s=state(p);s.points[q]=(s.points[q]||0)+v}
function results(p,q){
 const totals=Object.fromEntries(Object.keys(houses).map(k=>[k,0]));
 for(const row of Object.values(board[q]||{}))if(row.id!==p.member&&row.house in totals)totals[row.house]+=row.points;
 totals[p.house]+=state(p).points[q]||0;
 return Object.entries(totals).sort((a,b)=>b[1]-a[1])
}
const syncing=new WeakSet();
async function refresh(p){
 if(lab||!p.member)return;
 const q=period().q,points=state(p).points[q]||0;
 // Pendant la synchronisation, un second clic ne renvoie pas le même score.
 if(syncing.has(p))return;
 syncing.add(p);
 try{
  const res=await window.Society.cup(p,q,points);
  if(!lab&&p===data.p){board=res;notice='Classement actualisé.'}
 }catch{if(!lab&&p===data.p)notice='Synchronisation indisponible. Réessayez en ligne.'}
 finally{
  syncing.delete(p);
  if(!lab&&p===data.p){
   if(q!==period().q||points!==(state(p).points[q]||0))refresh(p);
   else if(data.page==='season')render(true);
  }
 }
}
function inviteCard(info){
 const action=info.ballWon?'Relire le dénouement':info.ballStep?'Poursuivre le bal · '+(info.ballStep+1)+'/'+info.ballTotal:'Entrer au bal';
 return '<article class="invite28">'+art(info.ballPic,'','inviteFace28')+
  '<div><div class="kicker">Bal du mois</div><h2>'+info.ballTitle+'</h2><b>Enquête gratuite · 5 choix · 5 min</b></div>'+
  '<p>'+(info.ballWon?'Souvenir obtenu · '+info.ballGift:info.ballPremise)+'</p>'+
  main('season:date',action)+'</article>';
}
function lettersPanel(s,d){
 const ready=[],upcoming=[],archive=[];let next;
 const souvenirs={A:"Les deux côtés du lit",O:"Une fenêtre sur le pont",T:"La plus petite des étoiles",Y:'La clef de la rue Royale',X:'Une page à deux',F:'La suite du ciel',V:'La bonne main',L:'Une éclaircie',P:'Le fauteuil bleu',K:'La lanterne d’opaline',R:'Le revers du sceau',N:'Par temps couvert',J:'La dernière portée',D:'Une valse à deux',E:'Les initiales',B:'Notre première œuvre',C:'La dédicace',M:'Le café du dimanche',H:'Au lever du jour',G:'Le souper du pari',S:'Le dernier morceau'};
 const active=storyIds.filter(id=>s.mail[id]).sort((a,b)=>s.mail[a].at-s.mail[b].at);
 for(const id of active){
  const f=s.mail[id],n=f.answers.length,story=stories[id];
  if(n<3&&f.at<=d){
   ready.push(btn('season:read:'+id,art(story.portrait,'')+'<span><small>'+story.name+' · Lettre '+(n+1)+'/3</small><b>'+letters[id][n][0]+'</b></span>'+ico('mail'),'envelope28'));
  }else if(n<3){
   next??=f.at;upcoming.push('<div class="split"><span>'+story.name+'</span><span>'+date(f.at)+'</span></div>');
  }
  if(n){
   archive.push('<article><h3>'+story.name+'</h3>'+f.answers.map((b,j)=>{
    const l=letters[id][j];
    return '<details><summary>'+l[0]+'</summary>'+txt(l[1])+para(l[2+b])+para(l[4+b])+'</details>'
   }).join('')+(n===3?'<p>Souvenir · '+souvenirs[id]+'</p>':'')+'</article>');
  }
 }
 return '<section class="letters28"><h2>'+(ready.length?dueLabel(ready.length):'Correspondances')+'</h2>'+
  ready.join('')+(!active.length?'<p>Trois jours après avoir conquis un cœur dans une grande aventure, vous recevrez sa première lettre.</p>':'')+
  (upcoming.length?'<details><summary>Prochaine lettre le '+date(next)+'</summary>'+upcoming.join('')+'</details>':'')+
  (archive.length?'<details><summary>Relire mes lettres</summary>'+archive.join('')+'</details>':'')+'</section>';
}
function summary(p){
 const s=state(p),stamp=period(),{d,w,q}=stamp,t=s.days[d],list=results(p,q);
 let html=(lab?'':btn('library','<span aria-hidden="true">‹</span> Retour à l’accueil','postBack28'))+title(date(d),'Le courrier de la Cour');
 if(lab)html+='<div class="box">Répétition · aucune sauvegarde'+[1,3,4,7,31].map(n=>small('season:skip:'+n,'+'+n+' jours')).join('')+small('season:next','Trimestre suivant')+main('season:exit','Retour à ma partie')+'</div>';
 html+=inviteCard(overview(p,stamp))+lettersPanel(s,d);
 html+='<article class="oracle28">'+art(t==null?'tarot':'t'+t,'')+'<div><div class="kicker">Oracle du jour</div>'+(t==null?small('season:draw','Tirer une carte · +2 perles'): '<h3>'+arcana[t]+'</h3><p>'+['Rebâtissez une alliance.','Osez une indiscrétion.','Doutez des apparences.','Écoutez les deux versions.','Suivez une promesse.','Invitez la première personne venue.','Préférez un aveu au silence.','Terminez ce que vous avez commencé.'][t]+' · +2 perles</p>')+'</div></article>';
 html+='<h2>Gazette du lundi</h2>'+small('season:week',news[w%13][0]+(s.weeks[w]!=null?' · Relire':' · Enquêter'));
 if(Object.keys(s.weeks).length)html+='<details><summary>Archives de la Gazette</summary>'+Object.entries(s.weeks).reverse().map(([key,b])=>{const l=news[key%13];return '<h3>'+l[0]+'</h3>'+para(l[1])+para('Votre choix · '+l[2+b])+para(l[4])}).join('')+'</details>';
 if(!lab&&p.member)html+=small('soc:letter','Inviter une amie à la Cour');
 html+='<section class="cup28"><h2>Coupe des Maisons</h2><p>Trimestre '+(q%4+1)+' · Votre contribution '+(s.points[q]||0)+' pts</p>'+list.map(([k,v])=>'<div class="split"><span>'+k+'</span><b>'+v+'</b></div>').join('')+'<small>Chronique résolue +5 · Lettre +5 · Bal résolu +20</small>';
 if(!lab)html+=p.member?small('season:sync','Actualiser les scores')+'<small role="status">'+notice+'</small>':'<p>Rejoignez la Cour pour partager votre score trimestriel.</p>';
 if(s.points[q-1]&&(lab||p.member))html+=main('season:cup','Cérémonie du trimestre précédent');
 for(const [k,v] of Object.entries(s.cups))html+='<p>✦ '+esc(v)+'</p>';
 html+='</section>';
 if(!lab)html+='<details><summary>Essayer la saison en accéléré</summary><p>Copie temporaire avec deux cœurs conquis. Aucun gain ne sera conservé.</p>'+small('season:lab','Ouvrir la répétition')+'</details>';
 return '<section class="inner narrow post28">'+html+'</section>'
}
function collection(p){
 const s=state(p);
 const count=storyIds.filter(id=>p.earned[id+'heart']).length;
 const cards=storyIds.map(id=>{
  const r=p.runs[id],heart=p.earned[id+'heart'],mail=s.mail[id],n=mail?.answers.length||0;
  const note=id==='C'&&!canMeetC(p)?'Après un premier cœur dans une grande aventure':heart?(n===3?'Correspondance complète':n+' / 3 lettres · '+(mail&&mail.at<=today()?'Une lettre vous attend':mail?'Prochaine lettre le '+date(mail.at):'Courrier à venir')):r?.end?'Dernière fin · '+labelsFor(id)[r.end.end]:r?r.locks.length+' / 7 serrures':'Sept serrures à découvrir';
  return medal(stories[id].portrait,stories[id].name,heart,note,
   (heart?small('season:home','Voir le courrier'):'')+
   (r?small('resume:'+id,r.end?'Retrouver ma fin':'Poursuivre'):small('invite:'+id,'Voir l’invitation'))+
   (r?.end?small('restart:'+id,'Rejouer'):''))
 }).join('');
 // Les mini-rencontres acquises en V0.29 restent lisibles. Elles ne donnent pas de septième serrure.
 const memories=Object.values(s.dates||{}),legacy=[];
 for(const [i,t] of dates.entries()){
  const won=memories.some(x=>x.i===i&&x.won);
  if(!won&&!memories.some(x=>x.i===i&&x.step===1))continue;
  legacy.push('<article class="medal">'+art(portraits[i],'')+'<div><small>'+(won?'♥ Cœur de saison':'Premier rendez-vous')+'</small><h3>'+t[0]+'</h3></div><footer>'+small('season:memory:'+i,'Relire le souvenir')+'</footer></article>');
 }
 const keepsakes=Object.entries(s.balls||{}).filter(([,x])=>x.won).sort(([a],[b])=>b-a).map(([m])=>{
  const a=ballFor(+m);
  return btn('season:keepsake:'+m,art(a.pic,'')+'<span><small>'+ballMonth(+m)+'</small><b>'+a.gift+'</b></span>'+ico('next'),'envelope28');
 }).join('');
 return '<div class="album"><h2>Mon album · '+count+' / '+storyIds.length+'</h2><p>Une fin d’amour ouvre la septième serrure. Chaque personne compte une seule fois.</p>'+cards+
  (keepsakes?'<h2>Souvenirs des bals</h2>'+keepsakes:'')+
  (legacy.length?'<h2>Souvenirs des anciennes saisons</h2><p>Vos premières rencontres sont conservées ici, en dehors des grandes conquêtes.</p>'+legacy.join(''):'')+'</div>'
}
function medal(pic,name,won,note,actions){
 return '<article class="medal '+(won?'won':'')+'">'+art(pic,name)+'<div><small>'+(won?'♥ Cœur conquis':'À conquérir')+'</small><h3>'+name+'</h3><p>'+note+'</p></div><footer>'+actions+'</footer></article>'
}
function action(k,v,stamp){
 const p=lab||data.p,s=state(p),{d,m,w,q}=period(),a=ballFor(m);
 function commit(sync=false,stay=true){modal.close();if(!lab){persist();if(sync)refresh(p)}render(stay)}
 function finish(name,t){commit(true);pop(name,txt(t)+main('close','Refermer'))}
 const stampFor=type=>type==='dance'?m+'-'+(s.balls?.[m]?.attempt||0)+'-'+(s.balls?.[m]?.picks.length||0):type==='answer'?String(w):String(s.mail[type]?.answers.length);
 if(stamp!==undefined&&stamp!==stampFor(k)){
   if(k==='dance'&&stamp.startsWith(m+'-'))return; // Double clic sur la réponse précédente.
   modal.close();render(true);return toast('Cette invitation a changé. Ouvrez-la à nouveau pour continuer.')
 }
 function choices(type,items){return items.map((x,j)=>small('season:'+type+':'+j+':'+stampFor(type),esc(x))).join('')}
 if(k==='home'){data.page='season';track(p);commit(true,false);return}
 if(k==='lab'){lab=JSON.parse(JSON.stringify(p));lab.season=undefined;lab.earned.Eheart=lab.earned.Bheart=true;board={};track(lab);render();return}
 if(k==='skip'&&lab){offset+=+v;render(true);return}
 if(k==='next'&&lab){offset+=Math.floor(Date.UTC(Math.floor((q+1)/4),((q+1)%4)*3,1)/day)-d;render(true);return}
 if(k==='exit'){lab=null;offset=0;render();refresh(data.p);return}
 if(k==='sync'){refresh(p);return}
 if(k==='draw'&&s.days[d]==null){s.days[d]=card()+3;pay(p,2,'Oracle du jour');return commit()}
 if(k==='read'||storyIds.includes(k)){
 const id=k==='read'?v:k,f=s.mail[id];if(!f||f.at>d||f.answers.length>=3)return;
 const n=f.answers.length,L=letters[id][n];
 if(k==='read')return pop(L[0],art(stories[id].portrait,'','wide')+(n?'<em>'+esc(letters[id][n-1][4+f.answers[n-1]])+'</em>':'')+txt(L[1])+choices(id,L.slice(2,4)));
 f.answers.push(+v);f.at=d+[4,7,0][n];score(p,5);
 if(n===2)p.tokens++;
 return finish(stories[id].short,L[4+Number(v)]+(n===2?'\nUn jeton de tarot rejoint votre écrin.':''))
 }
 if(k==='week'||k==='answer'){
 const j=w%13,l=news[j],correct=[0,1,0,1,1,0,1,0,1,0,0,1,0][j];
 if(k==='answer'&&s.weeks[w]==null){s.weeks[w]=+v;if(+v===correct){score(p,5);pay(p,5,'La Gazette')}commit(+v===correct)}
 return pop(l[0],txt(l[1])+(s.weeks[w]==null?choices('answer',l.slice(2,4)):txt((s.weeks[w]===correct?'Résolu · +5 perles':'La piste vous échappe.')+'\n'+l[4])+main('close','Fermer')))
 }
 if(k==='memory'){
  const j=+v,t=dates[j],old=Object.values(s.dates||{}).filter(x=>x.i===j);
  if(!t||!old.some(x=>x.won||x.step===1))return;
  const fragments=[t[2],t[3+paths[j][0]],t[5]];
  if(old.some(x=>x.won))fragments.push(t[6],t[7+paths[j][1]],t[9]);
  return pop(t[0],art(portraits[j],t[0],'detail')+fragments.map(x=>txt(x)).join('')+main('close','Refermer'))
 }
 if(k==='keepsake'){
  if(!s.balls?.[v]?.won)return;
  const t=ballFor(+v);
  return pop(t.gift,'<div class="kicker">'+ballMonth(+v)+'</div><h3>'+t.title+'</h3>'+txt(t.ending)+main('close','Refermer'))
 }
 if(k==='date'||k==='dance'){
  const x=s.balls?.[m]||{picks:[],attempt:0},picks=x.picks;
  const dialog=(label,content)=>pop(a.title,'<div class="date28"><div class="dateHeading28">'+art(a.pic,'','dateFace28')+'<div><div class="kicker">Bal du mois · '+ballMonth(m)+'</div><h3>'+label+'</h3></div></div>'+content+'</div>');
  const close=()=>main('close',data.page==='library'&&data.shelf!=='hearts'?'Retour à l’accueil':'Refermer');
  const prior=!!s.dates?.[m]?.won;
  const rewards=prior?'Les perles et les points de ce mois ont déjà été reçus.':'+20 perles et +20 points pour votre Maison';
  let awarded=false;
  if(k==='dance'){
   const index=picks.length;
   if(x.won||stamp===undefined||!a.scenes[index]?.[2].some((_,j)=>String(j)===v))return;
   (s.balls??={})[m]=x;
   picks.push(+v);
   if(picks.length===a.scenes.length){
    const solved=+v===a.scenes[index][3],found=cluesFound(a,picks);
    if(!solved||found<3){
     s.balls[m]={picks:[],attempt:x.attempt+1};
     commit();
     return dialog('La piste se referme',txt((solved?'Votre intuition était juste. Avec '+found+' indice'+(found===1?'':'s')+', vous n’avez pas pu convaincre la salle.':'La salle se tait. Une voix vous contredit et le bal reprend. Le mystère reste entier.')+'\n'+a.hint)+main('season:date','Réessayer gratuitement')+back('close','Une autre fois'))
    }
    awarded=x.won=true;
    if(!prior){score(p,20);pay(p,20,a.title)}
   }
   commit(awarded&&!prior);
  }
  if(x.won)return dialog('Énigme résolue',txt(a.ending)+'<div class="ballGift30"><small>Souvenir du bal</small><strong>'+a.gift+'</strong><p>'+(awarded?rewards:'Récompense déjà reçue ce mois-ci.')+'</p></div>'+close());
  const step=picks.length,scene=a.scenes[step],prev=a.scenes[step-1];
  const clues=picks.map((choice,j)=>a.scenes[j][3]===choice?'<li>'+a.scenes[j][6]+'</li>':'').join('');
  const recap=step?'<aside class="ballClue30">'+(picks[step-1]===prev[3]?'<b>Indice recueilli</b>':'<b>Fausse piste</b>')+para(prev[4+picks[step-1]])+'</aside>':'';
  const notes=clues?'<details class="ballNotes30"'+(step===a.scenes.length-1?' open':'')+'><summary>Mon carnet du bal · '+cluesFound(a,picks)+'/4</summary><ul>'+clues+'</ul></details>':'';
  const opening='<p class="goal28">Enquête gratuite · 5 min. Réunissez au moins trois indices et donnez la bonne réponse au dernier tour.</p>';
  return dialog((step+1)+' / '+a.scenes.length+' · '+scene[0],(step?recap:opening)+txt(scene[1])+notes+choices('dance',scene[2])+
   (!step?'<p class="prize28">Souvenir du bal · '+a.gift+'<br>'+rewards+'</p>':'')+back('close','Reprendre plus tard'))
 }
 if(k==='cup'&&s.points[q-1]){
 if(!lab&&(!p.member||!board[q-1]))return toast('Rejoignez la Cour et actualisez le classement.');
 const list=results(p,q-1),names=list.filter(r=>r[1]===list[0][1]).map(r=>r[0]),won=names.includes(p.house);
 if(!s.cups[q-1]){s.cups[q-1]=Math.floor((q-1)/4)+' · T'+((q-1)%4+1)+' · '+names.join(' et ')+' · '+list[0][1]+' pts';pay(p,won?30:10,'Cérémonie des Maisons');commit()}
 return pop('Le bal des lauréats',art(names[0],'','detail')+txt('La reine se lève. Les six bannières s’inclinent. La salle acclame '+names.join(' et ')+'.\n'+(won?'Votre Maison remporte la coupe. 30 perles.':'Distinction de participation · 10 perles.'))+main('close','Saluer la Cour'))
 }
}
return {collection,action,track,overview,banner,view:p=>summary(lab||p),testing:()=>!!lab};
})();

