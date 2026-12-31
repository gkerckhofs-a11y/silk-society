// Les Nuits de Blackwood · II. The auction buys a witness and a face.
const episode60={series:'blackwood',episode:2,count:3,price:120,
 name:'Lord Arthur Blackwood',short:'Arthur',gender:'men',place:'Venise',setting:'Un bal à l’opéra',
 portrait:'600',shelf:'sagas',gift:'renard',grade:'Intermédiaire',difficulty:'3/5',title:'Le Bal des alibis',
 hint:'À Venise, on vend des alibis aux enchères. Ce soir, c’est vous qui servez d’alibi à un voleur. Arthur en a la preuve.',
 quote:'J’aurais dû vous demander de m’accompagner à l’opéra. Je vous aurais au moins évité la compagnie de ce monsieur.',
 note:'Nell vous a proposé de dessiner les costumes du carnaval. Quand la caisse de son atelier disparaît, votre coup de crayon et les talents de graveur d’Arthur valent mieux que tous les témoins de Venise.'};
function venetie60(r,p){
 const i=+r.scene.slice(1),f=r.flags,has=k=>r.locks.includes(k);
 const prior=r.prior60||prior60(p)||{},ending=prior.ending||0;
 const id=n=>'6'+String(n).padStart(2,'0');
 const sc=(timeLabel,title,lines,...choices)=>({timeLabel,title,body:lines.filter(Boolean).join('\n\n'),art:i===14&&!r.won?'6fail':id(i),choices});
 const go=(text,a=0,c=0,k=0,key='',clue='')=>({next:id(i+1),text,a,c,locks:k?[k]:[],flags:key?key.split(' '):[],clues:clue?[clue]:[]});
 const q=(id,label,ok)=>({id,label,ok});
 const test=(id,label,stat,dc,ok,fail)=>({id,label,stat,dc,ok,fail,confidence:stat==='emp',imageTest:stat==='int',higher:stat==='aud'});
 const ruby='Sur le quai, le voleur portait un rubis fendu. La pierre de Vale est fendue aussi.';
 const star='La vedette de la vente garde sa doublure dans une loge jusqu’au salut du ténor.';
 const white='Au salut du ténor, les masques tombent. Les invités des loges peuvent ensuite sortir par le fond.';
 const reverse='Les comédiens lisent la carte imprimée. Sur le papier, la main du valet pointe à l’opposé de celle du cuivre.';
 const lion='La doublure de Vale attend dans la loge du Lion, à droite quand on regarde la salle depuis la scène.';
 const cue='Le ténor gardera les bras ouverts pour retenir le public. À vous de diriger la lumière pendant son salut.';
 switch(i){
 case 0:return sc('Venise · Quai des verriers','Deux places pour un renard',[
 '« Je vous ai gardé une place dans ma gondole. Hélas, nous sommes trois. »',
 'Lord Arthur Blackwood écarte un pan de sa cape. Un masque de renard doublé de velours occupe la moitié du coussin. Vous reconnaîtriez entre mille le masque qu’il portait à Londres.',
 'À Londres, vous avez sauvé la plaque de cuivre de Nell Reed et de ses cinq associées. Nell vous a proposé de dessiner les costumes du carnaval pour leur prochain album. Vous avez fait vos malles le jour même.',
 prior.quay?'La grille d’Agatha vous a donné l’adresse de ce quai. Arthur, le graveur de l’atelier, vous montre le valet de pique imprimé à l’envers dans le catalogue de Londres. « Il nous invite au bal. »':'Le valet de pique à l’envers qui terminait votre catalogue de Londres figure sur l’invitation au bal de ce soir. Arthur, le graveur de l’atelier, a fait le voyage pour retrouver celui qui l’a gravé.',
 ['Arthur pousse le renard du bout du doigt. « Il ne sait pas nager. »',
 'Sur la vitre du fiacre qui vous emportait loin de lui, vous aviez tracé un renard. Arthur en a dessiné un sur chacune de vos lettres. Toujours sous la pluie.',
 'Votre ami a fait peindre le banc en vert. La couleur exacte du septième tabouret de l’atelier.',
 'Après votre unique nuit ensemble, vous aviez convenu de ne rien vous promettre. Arthur a déjà manqué trois gondoles pour tenir cette promesse en personne.',
 'Vous lui aviez accordé un dimanche matin sur deux. « À Venise, m’a-t-on assuré, la semaine en compte trois. »',
 'Il a épinglé à la banquette son dessin de vos deux chaises vides. Les pieds se touchent. Vos genoux aussi, dès que vous prenez place.'][ending]
 ],
 q('A','Poser le renard sur vos genoux. « Qu’il se tienne bien. »',go('« Il a reçu la même éducation que moi. » Le renard glisse aussitôt contre vous. « C’est bien ce que je craignais. »',10,7,1,'FOX')),
 q('B','« Dans ce cas, je vais tenir la rame. »',go('Au troisième tour sur place, vous passez la rame à Arthur. Le gondolier applaudit depuis son coussin. Arthur a très bonne mine à l’arrivée.',5,4)),
 test('C','Obtenir du gondolier qu’il adresse tous ses compliments au renard.','cha',6,go('Le renard a les plus beaux yeux du Grand Canal. « Vous voyez, murmure Arthur, que je ne suis pas seul à le penser. » Il vous regarde.',11,7,1,'FOX'),go('Vous n’obtenez qu’un prix de groupe. Arthur paie pour trois.',3,3)));
 case 1:return sc('Le débarcadère de l’opéra','Une malle de trop',[
 'Sur le quai, Nell Reed vous hèle au milieu des porteurs. Elle brandit une petite clé verte. « Quelqu’un a vu le coffre qui va avec ? »',
 'Le caissier du théâtre vient de payer aux six graveuses le prix de leurs décors. Pendant l’ouverture de l’opéra, un homme en masque blanc a arraché le coffre à Nell. Elle l’a vu le glisser dans une malle qu’on hissait à bord du paquebot de Trieste.',
 prior.late?'« Encore un quai », murmure Arthur. À Londres, c’était sur le quai que vous aviez sauvé le cuivre de justesse.':'',
 'Un brigadier du port a retenu le navire jusqu’à la fin du spectacle. « Il y a quatre cents malles à bord. Quel passager dois-je faire fouiller ? »'
 ],
 test('A','Reconstituer la course du voleur parmi les porteurs.','rus',6,go('Le porteur du bout de la file se rappelle un rubis fendu à la main du voleur. « Un peu de ce rouge dans mes poches, et j’en aurais fini avec les malles. »',5,10,0,'RUBY',ruby),go('Un porteur vous confie une cage à perroquet. Vous mettez deux bonnes minutes à la lui rendre.',2,2)),
 q('B','Dessiner les malles dont Nell se souvient.',go('Vous avez neuf dessins de malles noires. « On ne pourrait pas obliger les voyageurs à avoir un peu de goût ? » demande Nell.',2,4)),
 q('C','« Montrez-moi comment il vous a pris la clé. »',go('« Il m’a pris le coffre. J’avais la clé dans la main. Sa bague m’a griffée ici. » Nell vous dessine un rubis fendu en deux.',6,9,0,'RUBY',ruby)));
 case 2:return sc('Le foyer · Premier entracte','Le nom sur la liste',[
 'Le brigadier déplie la liste des passagers. Arthur pose l’ongle sur un nom. Silas Vale, le trésorier qui a tenté de détourner la plaque de cuivre à Londres.',
 prior.known===true?'À Londres, les preuves réunies par Nell ont fait révoquer Vale. « Je me demandais ce qu’il avait fait de tout ce temps libre », dit-elle.':prior.known===false?'Après la vente de Londres, Vale s’est enfui à Venise avec ses livres de comptes. « Je voudrais voir sous quelle rubrique il nous a rangées », dit Nell.':'À Londres, Silas Vale a tenté de livrer le cuivre de Nell à une société secrète, la Confrérie des Ombres. Le valet de pique est leur marque.',
 'Le même valet de pique orne la porte des ventes réservées aux membres de la Confrérie des Ombres. Pour entrer, deux masques, une invitation et un nom d’emprunt. Arthur sèche sur le nom.'
 ],
 q('A','« Lord et compagnie. »',go('« À votre service », dit Arthur. Le portier vous place au rang des fournisseurs.',4,3)),
 q('B','« L’Hirondelle. Nous avons chacun une aile. »',go('Arthur dessine une aile dans la marge du registre. Vous la complétez. « Nell va me réclamer un droit d’auteur. » Il vous laisse son crayon.',10,9,2,'WING')),
 test('C','Inventer une lignée de renards vénitiens et lui en faire jouer le dernier descendant.','mys',6,go('Arthur s’incline avec tant de grâce que le portier vous annonce à toute la salle. « Au moins, vous ne m’avez pas fait chanter. »',11,9,2,'FOX'),go('Le portier veut connaître votre blason. Arthur improvise un canard sur un coussin. On vous fait entrer par la cuisine.',2,3)));
 case 3:return sc('La salle des ventes','Votre prix',[
 '« Deux cents ducats pour un alibi. Deux cent dix ? »',
 'Sous un masque de corbeau, le commissaire-priseur déroule une liste. « Nous garantissons que l’acquéreur a passé toute la durée de l’opéra dans une loge, en compagnie d’un témoin de premier ordre. »',
 'Il prononce votre nom. Arthur cesse de sourire.',
 'Un masque blanc lève la main. « Adjugé à monsieur Silas Vale ! »'
 ],
 test('A','Glisser au crieur que votre témoignage vaut le double. Lui faire détailler la prestation.','cha',6,go('« Deux comédiens depuis l’ouverture, une loge jusqu’au salut du ténor. On en fait déjà beaucoup pour ce prix ! »',6,9,0,'EXTRA',star),go('Il vous réclame sa commission. Arthur l’entraîne dans une discussion sur le cours du ducat.',3,2)),
 q('B','« Qui a pris ma place pendant l’ouverture ? » Retourner le programme.',go('Au verso, le tarif des figurants. Pour chaque lot, une doublure et un faux témoin, en place dès l’ouverture. Les noms des deux personnes qu’ils incarnent sont annoncés après la vente.',6,10,0,'EXTRA',star)),
 q('C','« Deux cents ducats ? Arthur, vous m’auriez laissé partir à ce prix ? »',go('« Jamais. J’aurais vendu ma tante. » Il consulte le catalogue. « À la rigueur, le cheval de ma tante. »',9,3)));
 case 4:return sc('La baignoire · Au ras du parterre','La place de trop',[
 'La voix du maître de bal porte jusqu’aux galeries. « Nos invités de Londres, monsieur Vale et sa compagnie ! » Sur trois balcons, trois couples masqués en blanc saluent à tour de rôle. Votre nom soulève des applaudissements.',
 '« Voilà pourquoi on achète un alibi après le vol », dit Arthur. « On choisit sa loge parmi les figurants qui étaient déjà là. »',
 'Un spectateur se retourne vers vous. « Les gens de Londres ? Je les ai vus dès la première note. » Arthur serre le crayon si fort que le bois se fend.'
 ],
 q('A','« Levons-nous pour saluer aussi. »',go('Vos voisins applaudissent poliment. Ils sont ravis de votre imitation. Arthur s’incline avec vous.',5,3)),
 test('B','Reconnaître le geste qui le trahit quand son poignet le fait souffrir.','emp',6,go('Vous lui présentez votre paume ouverte. Il y pose le poignet droit, la cicatrice contre votre peau. La crispation cède.',10,11,3,'WRIST'),go('Vous saisissez le crayon. Il retient un cri. « Laissez-moi d’abord desserrer les doigts. »',2,2)),
 q('C','« Puis-je vous prendre la main ? Vous déciderez quand la reprendre. »',go(prior.gesture?'« Comme à Londres ? » Il ouvre sa main blessée et pose vos doigts entre les siens. Cette fois, son pouce commence une valse.':'« J’accepte. Mais je vous préviens, le spectacle est très long. » Un doigt après l’autre, il déplie sa main droite dans la vôtre.',10,11,3,'WRIST')));
 case 5:return sc('Sous le lustre','Vale en personne',[
 'Nell arrive avec le brigadier. Face à eux, un homme retire son masque blanc. C’est Vale. À sa main, un rubis fendu.',
 f.RUBY?'Nell vous montre la griffure sur sa main. « C’est cette bague. »':'« C’est sa bague qui m’a griffée », dit Nell. Vale présente ses excuses pour la bousculade sur le quai.',
 'Vous démentez aussitôt votre prétendue soirée avec lui. « Quelle déception, dit Vale. Demandez aux trois cents personnes qui nous ont vus ensemble. »',
 'Le brigadier garde Vale près de lui. « Montrez-moi deux Vale en même temps, devant tous ces témoins, et j’ouvre sa malle. Faites vite. Au dernier salut, le bateau part. »'
 ],
 q('A','« Conduisez ce monsieur au bord de la scène pour le salut. Je m’occupe de l’autre. »',go('Le brigadier vous désigne une place près de la rampe. Vale remet son masque. Son sourire commence à en dépasser.',5,9,0,'FRONT')),
 q('B','« Offrez-lui un verre. Il a besoin de couleurs. »',go('Vale choisit du champagne. Le brigadier l’emmène au comptoir, tout près de la scène.',4,3)),
 test('C','Faire croire à Vale que sa doublure réclame un supplément.','mys',7,go('« Pour un salut ? Qu’il me le demande lui-même ! » Il veut descendre au pied de la scène. Le brigadier l’y accompagne.',8,7,0,'FRONT'),go('« Les bons artistes coûtent cher. » Il compte deux ducats que vous laissez tomber dans le chapeau du brigadier.',3,3)));
 case 6:return sc('Dans les cintres','Ce qui descend du ciel',[
 'Arthur a peint les décors avec Nell. Il connaît le chemin des cintres, cette forêt de cordages qui tient en l’air un jardin, une ville et deux petits nuages.',
 'Un machiniste dirige une lanterne de poursuite sur la scène. Dans le cercle de lumière, on pourrait compter les boutons de la veste du ténor.',
 '« Si nous savions quelle loge éclairer… » Arthur lève le bras pour vous protéger du passage d’un nuage. Sa manche s’accroche. Le nuage prend le large avec sa manchette.'
 ],
 q('A','« Nous allons avoir une pluie de boutons. »',go('« De nacre. Ma tante y tenait. » Une couturière vous appelle de son atelier.',6,3)),
 q('B','« Que vous manque-t-il pour signer ce ciel ? »',go('« Une hirondelle. » Il vous prête son fusain. Deux traits sur le nuage, le premier de lui, le second de vous. De l’atelier voisin, on vous réclame la manche déchirée.',9,9,4,'SKY')),
 test('C','Rattraper la manchette sur le nuage en vol.','aud',6,go('Vous la tenez ! Sur l’envers du nuage, de minuscules bateaux. « Les soirs où vous me manquez, je prépare des voyages. » Une couturière vous fait signe d’approcher.',11,8,4,'BOATS'),go('Une pluie de nacre s’abat sur le ténor. On vous convoque à la couture.',3,2)));
 case 7:return sc('L’atelier des masques','La moitié d’un visage',[
 'Une vieille dame vous accueille au milieu de douze visages de papier mâché. « Vous pourriez attendre la fin du spectacle pour lui enlever sa chemise. » Arthur rougit jusque derrière les oreilles.',
 'En recousant la manche, elle vous montre le masque de rechange de Vale. « Les figurants changent de loge à chaque entracte. Un valet de pique leur indique où se placer pour le dernier acte. »',
 '« Et pour le salut ? » La couturière coupe le fil avec les dents.'
 ],
 test('A','La faire parler en démêlant ses fils de soie.','cha',6,go('« Au salut, on tombe le masque. Au deuxième, on file par le fond. J’ai eu ma loge aussi, vous savez. » Elle vous ouvre le passage vers la presse.',5,9,0,'BOW',white),go('Vous faites un nœud. Elle vous indique la porte du graveur avec ses ciseaux.',3,2)),
 q('B','« Où imprime-t-on les cartes ? »',go('Elle indique une porte verte. Un galet roule sous la presse derrière la cloison.',3,5)),
 q('C','Essayer le masque et saluer la couturière.',go('« Plus bas. Et au premier salut, vous ôtez le masque ! Au deuxième, sortez par le fond. » Elle rit et vous montre le cabinet du graveur.',7,8,0,'BOW',white)));
 case 8:return sc('Derrière la porte verte','Un baiser de théâtre',[
 'Le graveur passe dans le couloir. Arthur vous attire derrière le battant. Sa bouche est tout près de la vôtre. Son souffle garde un parfum de thé fumé.',
 '« J’ai appris à faire semblant d’embrasser, dit-il tout bas. La salle entière s’y laisse prendre. »',
 'Le bruit des pas s’éloigne. « À vous de choisir. »'
 ],
 q('A','« J’aime trop notre amitié. Apprenez-moi plutôt à saluer. »',go('Il vous donne le bras. « D’abord saluer son partenaire. Puis le public, s’il en reste. » Il vous offre son plus beau salut.',2,11,0,'PALS')),
 q('B','« Il n’y a plus de public. » Lui offrir un vrai baiser.',go('« Tant mieux. J’ai le trac. » Quand vos lèvres le frôlent, il se tait enfin. Vous sentez contre vous le fou rire qui le secoue. « Recommençons. Je crois que je vais y arriver. » La seconde fois, il ne rit plus.',14,9,5,'KISS')),
 q('C','« Une répétition maintenant. La première après le spectacle, si vous voulez. »',go('Son pouce se glisse entre vos lèvres et les siennes. Il dépose un baiser sur sa propre peau. « Je vous engage pour toute la saison. »',10,8,0,'LATER')));
 case 9:return sc('Le cabinet du graveur','Le valet de Vale',[
 'Dans le cabinet, la presse est encore tiède. Trois enveloppes ouvertes, trois noms d’acheteurs. Arthur dégage la dernière plaque encrée. « Regardez ce qu’il a gravé dans la marge. »',
 'Un V, un rubis fendu. Au centre, le valet de pique pointe un doigt impérieux vers le bord du cuivre.',
 prior.torn?'Arthur vous demande la permission de dessiner votre main à côté de la sienne. Depuis le portrait déchiré, il demande toujours.':'Sur son carnet, Arthur commence à dessiner vos deux mains. « Il est temps de vérifier si vous savez graver. Inversons les rôles. À vous de me donner une leçon. »'
 ],
 q('A','Poser sa main encrée sur une page. Comparer les deux pouces.',go('« Mon pouce a changé de côté ! » Il vous adresse un regard ravi de mauvais élève. Sur la carte imprimée, le valet aussi changera de direction.',8,9,0,'PROOF',reverse)),
 test('B','Lire les initiales à l’envers sur les cuivres pour retrouver celui de Vale.','int',6,go('Vous déchiffrez « S. V. ». Sur le papier les lettres se redresseront, et la main du valet pointera dans l’autre sens.',7,9,0,'PROOF',reverse),go('Vous vous épuisez sur un M qui se révèle être un petit papillon. Arthur lui fait deux antennes.',3,3)),
 q('C','« Un graveur ferait mieux de ne pas se ronger les ongles. »',go('Arthur examine le bout de ses doigts. « On a le droit de s’en prendre aux crayons ? »',5,3)));
 case 10:return sc('La petite presse','De quel côté ?',[
 'Depuis la scène, vous voyez trois loges. À gauche, la Lune. Au milieu, la Lyre. À droite, le Lion.',
 'Sur le cuivre marqué du rubis, le valet désigne la gauche. La doublure de Vale, elle, a reçu la carte imprimée.',
 f.PROOF?'Arthur vous tend sa paume tachée d’encre. « Alors, professeur ? »':'« Nous avons juste le temps de faire un tirage. » Arthur attend votre décision, une feuille entre les mains.'
 ],
 q('A','« La Lune. À gauche comme sur le cuivre. »',go('Vous inscrivez un croissant sur votre manchette. Arthur regarde encore une fois le cuivre, puis la feuille.',2,3,0,'MOON')),
 q('B','« La Lyre. On entendra mieux le ténor. »',go('Vous tracez quelques cordes sur votre manchette. Le ténor, que vous entendez reprendre son souffle à deux étages de là, n’a guère besoin de cet avantage.',3,2,0,'LYRE')),
 q('C','« Le Lion. Sur le papier, le valet désigne la droite. »',go('Arthur dessine un lion sur votre manchette. Le fauve a les mêmes boucles que lui. « C’est tout ce que je sais faire comme fauve. »',7,10,0,'LION',lion)));
 case 11:return sc('Le couloir des loges','Deux saluts',[
 'Nell vous rejoint en courant. « L’un de vous s’est-il engagé à épouser le machiniste ? » Arthur secoue la tête. « Dans ce cas, pourquoi me prête-t-il sa lanterne ? »',
 'Le ténor attaque son dernier air. Les portes des loges n’ont pas de poignées du côté du couloir. Derrière les portes, les figurants rangent leurs affaires.',
 f.BOW?'Vous revoyez le geste de la couturière. Au premier salut, les masques tombent. Au deuxième, les loges se vident.':'Un ordre claque. « Au premier salut, les masques ! Au deuxième, tout le monde dehors ! »'
 ],
 test('A','Reconnaître à son ombre le valet qui ouvre les portes.','int',7,go('Vous lui faites porter un billet au ténor. « Ne saluez pas deux fois trop vite. On vous aime. » Il revient avec un cœur et une tache de sauce.',7,8,0,'NOTE',white),go('C’est une ombre peinte sur le mur. Arthur signe discrètement au bas du rideau.',3,2)),
 q('B','« Nell, faites-moi une ombre sur le rideau dès que Vale sera en place. »',go(prior.agreement?'« L’Hirondelle ? » Nell croise les pouces et bat des ailes sur la toile. Les deux associés se comprennent au premier geste.':'Nell croise les pouces et bat des ailes sur la toile. « Vous reconnaîtrez l’Hirondelle ? » Arthur lui cède sa place devant la lanterne.',7,9,0,'SHADOW',white)),
 q('C','« Ne vous tracassez pas pour le machiniste. Je lui enverrai des fleurs. »',go('« Prenez des violettes. Il est libre le lundi. » Nell vous pousse vers la scène.',4,3)));
 case 12:return sc('Dans la coulisse','Le dernier air',[
 'Le ténor s’écroule dans les bras de son rival. Il meurt à la perfection, puis se relève pour venir boire un verre d’eau dans la coulisse.',
 '« Lequel de vous veut que je prolonge mon agonie ? »',
 f.FRONT?'Le brigadier tient déjà Vale au bord de la scène, bien en vue. Reste à empêcher le ténor de saluer deux fois de suite.':'Le brigadier amène Vale près de la rampe. Il vous faut quelques secondes entre les deux saluts pour éclairer la loge.'
 ],
 q('A','« Au premier salut, ouvrez grand les bras. Je veux vous dessiner ainsi. »',go('« De profil, si possible. » Il ouvre les bras. Les murs de la coulisse l’obligent à sortir sur scène pour achever le geste.',8,10,0,'SIGNAL',cue)),
 q('B','« Le public a hâte de vous revoir. »',go('« Moi aussi. » Le ténor vide son verre et repart au pas de charge. La première salve d’applaudissements vous assourdit.',3,2)),
 test('C','Imiter l’envol de son grand rival pour le piquer au vif.','cha',f.NOTE?5:7,go('« Ce petit geste de moineau ? Vous allez voir l’aigle. » Il promet de tenir la pose aussi longtemps que vous le souhaitez.',8,9,0,'SIGNAL',cue),go('« Adorable. » Il vous salue deux fois en une seconde pour vous montrer son propre style.',3,3)));
 case 13:{
 const win=(text,flag)=>({...go(text,9,11,0,flag),win:true});
 const stop=go(f.LION?'La lumière rejoint le Lion au deuxième salut. Il n’y a déjà plus personne. Dans le port, un sifflet déchire la nuit.':'Vous éclairez un couple qui se sourit, absolument ravi. « Le Lion ! » crie Arthur. Le temps de déplacer la lanterne, le Lion est désert.',1,1,0,'EMPTY');
 const aim=f.LION?'Diriger la lumière sur le Lion au premier salut.':f.LYRE?'Diriger la lumière sur la Lyre au premier salut.':'Diriger la lumière sur la Lune au premier salut.';
 return sc('La scène · Le premier salut','Que la lumière soit',[
 f.SHADOW?'Une hirondelle immense paraît sur le rideau. Près de la rampe, Vale vient d’ôter son masque. La main droite d’Arthur se pose sur la vôtre pour régler la lanterne.':'Arthur vous désigne Vale. Le brigadier l’oblige à ôter son masque au bord de la scène. Vous prenez la lanterne.',
 f.SIGNAL?'Les masques tombent. Le ténor ouvre les bras. Le public attend. Trois loges dans le noir, une seule à éclairer.':'Les masques tombent. Le ténor salue à toute allure. Si seulement on pouvait le forcer à s’arrêter !',
 'Du balcon de droite, une voix vous appelle par votre nom. Exactement la voix de Vale.'
 ],
 q('A','Attendre le deuxième salut pour éclairer toute la salle.',go('Au deuxième salut, la salle entière découvre trois loges vides. Vale réclame son manteau. Un sifflet retentit dans le port.',1,1,0,'EMPTY')),
 test('B','Interrompre le salut en criant « Bravo, monsieur Vale ! » vers la droite. Éclairer le balcon qui répond.','aud',f.SHADOW?6:7,win('Le ténor se retourne, offensé. « Qu’a-t-il fait de si beau, ce Vale ? » Votre lumière cueille au Lion un deuxième Vale debout, la main sur le cœur. Le premier tente de se cacher derrière le brigadier.','BRAVO'),go('« Pas avant le deuxième salut ! » hurle le souffleur en saisissant votre poignet. Quand vous parvenez à vous dégager, les trois loges sont vides.',1,1,0,'EMPTY')),
 q('C',aim,f.LION&&f.SIGNAL?win('Le pinceau de lumière frappe le Lion. Un deuxième Silas Vale vous salue. Même nez, même menton, même sourire. Celui qui se tient au pied de la scène vient de perdre le sien.','BEAM'):stop));
 }
 case 14:return sc('Retour sur le quai',r.won?'La clef verte':'Un sillage dans la brume',[
 r.won?'Le brigadier fait descendre la malle de Vale. Sous douze faux cols, un coffre vert. Nell tourne la clé. Les six enveloppes de paie y sont encore.':'La cheminée du paquebot disparaît dans la brume. Un mousse rapporte le coffre de Nell, repêché sous la passerelle. Pas une pièce à l’intérieur.',
 r.won?'Au bras du brigadier, le vrai Vale exige des excuses de son imitateur. « Pour le nez, je veux bien », répond l’autre.':'« J’enverrai une dépêche à Trieste », promet le brigadier. Nell range sa clé. « En attendant, il va me falloir vendre beaucoup de dessins. »',
 r.won?'Sur la première page de votre carnet, Arthur a dessiné l’autre couple, celui de la loge. Votre doublure porte une moustache de travers. « Comment appellerons-nous notre album ? »':'Sur la première page de votre carnet, Arthur a dessiné le ténor debout au milieu d’une nuée de renards. « Comment appellerons-nous notre album ? »'
 ],
 q('A','« Six femmes et un ténor. »',go('« Vous venez de nous condamner à lui verser une part des bénéfices », soupire Nell.',4,3)),
 q('B','« Venise à quatre mains. » Lui offrir la page de gauche.',go('Il étale sa main sur la page blanche. « Vous dessineriez celle qui me manque ? » Le gant droit est resté roulé au fond de sa poche.',9,10,0,'HANDS')),
 q('C','« Le deuxième salut. »',go('« Le premier suffira », tranche Nell. Elle va négocier le tirage avec le directeur du théâtre.',5,4)));
 case 15:return sc('L’atelier du peintre de décors','La main droite',[
 'Arthur vous reconduit au théâtre. Une mer peinte sèche dans l’atelier. Deux tabourets, un godet, une feuille pour chacun.',
 f.HANDS?'Il pose sa main droite sur votre feuille, paume en l’air. Une longue cicatrice traverse le poignet.':'Sur sa feuille, il trace sa main droite de mémoire. Sur la vôtre, la vraie. Une longue cicatrice traverse le poignet.',
 '« Le jour de l’accident, j’ai cru que je ne dessinerais plus. J’ai appris de la main gauche. La droite, je sais très bien la dessiner aussi. Regardez. »',
 'Il vous montre ses études. Toutes les mains ont cinq doigts parfaits. Dans la vôtre, son annulaire reste plié.'
 ],
 q('A','Tracer les cinq doigts comme il les a dessinés.',go('« Il y a de la place dans le tiroir pour un autre. » Il y dépose le dessin, sans le signer.',3,3)),
 test('B','Trouver le geste qu’il fait sans y penser et qui mérite un portrait.','emp',6,go('Au creux de son annulaire, un bout de fusain qu’il garde pour vous. « C’est une poche très commode. » Il regarde votre dessin. « C’est moi. »',11,11,6,'REAL'),go('Il n’a jamais eu les mains aussi sages. « J’ai peur de gâcher la pose. » Vous dessinez son profil.',3,3)),
 q('C','« J’aimerais dessiner cette main, telle qu’elle est. Vous voulez bien ? »',go('Il acquiesce. Au premier trait, il retient son souffle. Au dernier, il vous demande le fusain. Sous la main au doigt replié, il signe en toutes lettres. Arthur Blackwood.',11,13,6,'REAL')));
 case 16:return sc('La barque de carton','Un voyage de six pas',[
 'L’atelier donne sur une mer de toile. Dans une barque de carton, Arthur vous offre la place du capitaine. Quand il tire sur une corde, les palais défilent derrière vous.',
 f.LATER?'« La première, si vous le voulez toujours. » Vous lui prenez le visage entre vos mains. Son pouce reste bien sagement sur le bord de la barque. Sa bouche, enfin, rencontre la vôtre.':f.PALS?'« J’avais promis une leçon de salut. » La barque tangue au moment où il se penche. Il salue vos genoux avec beaucoup de dignité.':'« J’ai beau savoir que nous avons six pas à faire pour aller d’ici au bout du monde, je trouve le temps long. » Son genou se pose contre le vôtre.',
 f.SKY?'Sur le dernier nuage, votre hirondelle à deux mains. « Où allons-nous, capitaine ? »':'Sur la dernière toile, un tout petit bateau s’en va vers l’horizon. « Où allons-nous, capitaine ? »'
 ],
 q('A','« Arrêtons-nous ici. » L’inviter à venir s’asseoir à vos côtés.',go(f.PALS?'Vous restez côte à côte à inventer des noms d’îles. La dernière s’appelle Dimanche.':'Arthur lâche la corde. La mer remonte d’un coup. Vous éclatez de rire contre son épaule. « J’ai attendu toute la nuit que vous me disiez de rester. »',11,11,f.LATER?5:0,'STAY')),
 q('B','« Jusqu’à Londres, sans escale. »',go('« Excellente idée. Le café sera chaud à l’arrivée. » Il tire d’un coup sec. Vous accostez dans un verger de Sicile.',6,6,f.LATER?5:0,'HOME')),
 q('C','« À terre. J’ai le mal de mer. »',go('Il s’immobilise, un pied sur le plancher. « J’osais à peine vous le dire. Moi aussi. »',5,4,f.LATER?5:0,'LAND')));
 case 17:{
 const finish=(end,endTitle,text,dawn,privateText,choice)=>({end,endTitle,text,privateText,caseWon:!!r.won,flags:[choice],
 epilogue:[dawn,
 r.won?'Avant de quitter Venise, Nell vous apporte un paquet trouvé sous les faux cols de Vale. Une boîte à musique, surmontée d’un petit renard de bois.':'De Trieste, un seul mot du brigadier. « Disparu. » Nell vous envoie le premier exemplaire de l’album. La vente des dessins a payé le voyage de retour des six graveuses.',
 r.won?'Le renard prend un crayon et dessine une main droite à l’annulaire replié. Au poignet, la cicatrice d’Arthur. « C’est impossible, murmure-t-il. C’est le jouet que mon père m’a donné pour mes huit ans. »':'',
 r.won?'Dans le socle, deux billets pour le théâtre mécanique du Prater, à Vienne.':'',
 r.won&&end===1?'Arthur vous envoie le second billet. « J’ai besoin de votre œil pour reconnaître la main qui a fait ce dessin. Une dernière mission pour l’atelier ? » Vous lui répondez par le premier courrier. « D’accord. Deux chambres. »':'',
 r.won?'Une semaine plus tard, sur le quai de la gare de Vienne, Arthur vous montre l’affiche du spectacle.':'',
 r.won?'« Ce soir seulement. La mort de lord Arthur Blackwood. En présence du modèle. »':''
 ].filter(Boolean).join('\n\n')});
 const part=finish(1,'Chacun sa rive','« À chacun sa rive, alors. » Il paie le café. Vous lui rendez le crayon. Il le range sans un mot.','Votre gondole croise la sienne à l’angle du palais. Cette fois, le renard voyage seul sur le coussin.',undefined,'SHORES');
 const friend=finish(2,'Le huitième tabouret','« Tope là. » Vous vous serrez la main par-dessus les tasses. Le garçon vous apporte une serviette pour le café renversé.','Arthur fait livrer un tabouret vert à votre adresse, le huitième de la série. « Pour que votre ami ait aussi une place chez vous. »',undefined,'STOOL');
 const night=finish(3,'Le jour se lève tard','« Une heure à nous ? » Il tire sa montre. « Dans ce cas, je vais cesser de la regarder. » Il la confie au garçon.','À votre retour, le garçon a posé la montre sous une tasse. Il vous affirme que le soleil n’est pas encore levé. Le Grand Canal étincelle.','À l’étage, derrière les persiennes closes, Arthur vous demande de lui retirer son masque. Le ruban résiste. « Mes mains tremblent », avouez-vous. Il pose les siennes sur vos hanches. « Les miennes aussi. »\n\nVous l’embrassez d’abord à travers le velours, là où se creuse sa joue. Quand le nœud cède, il renverse la tête et vous laisse gagner sa gorge. Le masque tombe entre vous. Aucun de vous ne se baisse pour le ramasser.','WATCH');
 const bond=finish(4,'La semaine entière','« Du lundi au samedi compris ? » Vous lui rappelez qu’il a oublié le dimanche. « Le dimanche, je ne me lève pas. » Il vous adresse un sourire qui vaut invitation.','Il laisse le double de sa clé dans votre poche. Un petit renard pend à l’anneau.','Dans sa chambre, il tire le rideau à moitié. « J’aimerais vous voir. » Vous lui faites signe de laisser entrer le jour. Du bout des doigts, vous suivez sur son torse les lignes que dessine la lumière entre les lames du store. Sa respiration change.\n\n« Vous avez oublié un trait. » Il porte votre main sur son cœur. Vous sentez contre vos lèvres, quand il vous embrasse, le sourire qu’il avait au café.','KEY');
 const best=finish(5,'La main qui reste','Il cherche un mot, puis un autre. « Permettez. J’ai toujours été meilleur avec ça. » Il retourne le menu et se met à dessiner.','Au dos du menu, vos deux mains entrelacées. L’annulaire replié retient votre petit doigt. Au-dessous, cinq mots de la main gauche. « Ne le retirez pas encore. »','À la porte de sa chambre, Arthur vous demande si vous désirez rester. Pour toute réponse vous dénouez sa cravate et le ramenez à vous par les deux bouts de soie. Son rire se perd dans votre bouche.\n\nIl passe sa main droite dans vos cheveux. Cette fois, lorsque ses doigts se crispent, vous savez pourquoi. « Plus doucement ? » murmure-t-il. Vous lui glissez à l’oreille votre préférence. Il s’applique à la suivre à la lettre.','MENU');
 const heat=!f.PALS&&has(5)&&r.a>=52&&r.c>=40;
 const love=heat&&has(3)&&has(6)&&r.a>=70&&r.c>=64;
 const rare=love&&r.won&&[1,2,4].every(has)&&f.STAY&&r.a>=86&&r.c>=82&&!r.aid34?.used;
 const other=r.c>=35?{...friend,text:'« Le dimanche, si vous voulez. En amis. » Il guette votre réponse. Vous lui tendez la main par-dessus les tasses. À deux, vous trouvez le moyen de renverser les cafés.'}:{...part,text:'Arthur replie la serviette, bord contre bord. « Si je vous disais oui, je vous laisserais espérer quelque chose que je ne ressens pas. » Il vous rend votre crayon. Vous lui laissez le dessin.'};
 const body=[
 'Au premier café ouvert, vous commandez deux croissants. Arthur en coupe les extrémités. Il pousse vers vous les quatre pointes et garde les milieux.',
 f.PALS?'« Un accord entre amis. À vous les pointes, à moi le reste. » Il vous tend la main.':'« À Londres, je ne sais plus avec qui je prendrai mon café. » Il pose son couteau. « Vous voyez quelqu’un pour ce rôle ? »'
 ];
 if(f.PALS)return sc('Le café · À l’aube','Le partage',body,q('A','« Marché conclu. Chez moi la prochaine fois. »',friend),q('B','« Gardons le souvenir de Venise. » Reprendre votre route.',part));
 return sc('Le café · À l’aube','Les quatre pointes',body,
 q('A','« Moi. Mais promettez de me laisser tenir votre main, même les matins où elle tremble. »',rare?best:love?bond:other),
 q('B','« J’aimerais essayer. Tous les matins de la semaine. »',love?bond:other),
 q('C','« Je me souviendrai de ce café. Pour Londres, nos chemins se séparent. »',part),
 q('D','« Londres est si loin. Je peux vous offrir une heure à deux avant le lever du soleil. »',heat?night:other),
 q('E','« Une amitié comme la nôtre mérite bien un café chaque dimanche. »',friend));
 }
 default:throw Error('Tableau inconnu à Venise.');
 }
}
function reaction60(r,art){
 if(r.id!=='6')return art;
 const k=r.feedback?.src;
 if(k==='613'&&r.won)return '6double';
 return art
}

// The player is still in the café when they choose an ending. Only after
// the optional private scene do Nell's parcel and the trip to Vienna appear.
function farewell60(end,write,illustrate,translate){
 if(!end.caseWon)return write(end.epilogue);
 const lines=end.epilogue.split('\n\n');
 return lines.map((p,i)=>{
  const image=i===1 ? illustrate('6secret',translate('Le renard de bois de la boîte à musique','The music box’s wooden fox'),'wide arrival60')
   :i===lines.length-2 ? illustrate('6flight',translate('Arthur sur le quai de la gare à Vienne','Arthur on the platform in Vienna'),'wide arrival60'):'';
  return write(p)+image
 }).join('')
}
