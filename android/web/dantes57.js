// Les Dimanches du comte. A single physical clue identifies the pledge and its missing half.
const episode57={series:'montecristo',episode:2,count:6,price:120,
 name:'Edmond Dantès',short:'Edmond',gender:'men',place:'Monte-Cristo',setting:'La crique des voilières',
 portrait:'700',shelf:'sagas',gift:'skiff',grade:'Difficile',difficulty:'4/5',title:'Le Treizième Dimanche',
 hint:'Son père lui promettait une sirène. Edmond préfère votre compagnie à celle de la dame de bois. Pour l’instant, elle seule sait où est caché le reçu.',
 quote:'J’avais fait préparer une chambre pour vous. Le plafond de la mienne est beaucoup plus intéressant.',
 note:'Au coucher du soleil, on vendra le navire de douze femmes qui l’ont déjà payé. Retrouvez la quittance avec Edmond. Vous pouvez sauver le bateau en restant amis.'};
function ile57(r,p){
 const i=+r.scene.slice(1),f=r.flags,has=k=>r.locks.includes(k);
 const prior=r.prior57||prior57(p)||{},ending=prior.ending||0;
 const id=n=>'7'+String(n).padStart(2,'0');
 const sc=(timeLabel,title,lines,...choices)=>({timeLabel,title,body:lines.filter(Boolean).join('\n\n'),art:i===14&&!r.won?'7rouge':id(i),choices});
 const go=(text,a=0,c=0,k=0,key='',clue='')=>({next:id(i+1),text,a,c,locks:k?[k]:[],flags:key?key.split(' '):[],clues:clue?[clue]:[]});
 const q=(id,label,ok)=>({id,label,ok});
 const test=(id,label,stat,dc,ok,fail)=>({id,label,stat,dc,ok,fail,confidence:stat==='emp',imageTest:stat==='int',higher:stat==='aud'});
 const pieces='Le talon d’Agatha porte la queue de l’hirondelle bleue. L’autre moitié, sur la quittance, doit compléter l’oiseau.';
 const eye='La première sirène avait les yeux verts. Son œil mobile regardait le large.';
 const seam='La boucle turquoise ouvre la cachette. Tirez sur le brin court, comme pour défaire une couture provisoire.';
 const limit='Avant le troisième coup, faire coïncider les deux morceaux devant le commissaire.';
 const receipt='Dans le tube de cuivre, le reçu signé de la main d’Agatha et la tête de l’hirondelle bleue.';
 switch(i){
 case 0:return sc('Monte-Cristo · Midi','À ouvrir en cas de beau temps',[
 '« Si vous froissez cette lettre, je vous préviens, je vous embrasse. »',
 'Edmond Dantès vous tend un bateau en papier. Le vent l’emporte. Vous le rattrapez de justesse. « C’était une plaisanterie, ajoute-t-il. Du moins jusqu’à votre réponse. »',
 'À Marseille, vous classez les papiers des successions. Ce matin, douze femmes qui cousent des voiles vous ont fait venir sur l’île du comte. On va vendre leur navire aux enchères ce soir. Elles jurent l’avoir payé jusqu’au dernier sou à votre grand-mère Agatha.',
 'Vous avez apporté son registre. Edmond, lui, a reçu de Marie Vial le dernier dimanche inventé par son père. Le voilà entre vos doigts.',
 ['Vous l’avez connu à Marseille, pour une histoire de montre. Il vous sourit comme si la pendule s’était arrêtée ce jour-là.',
 'Vous lui avez vendu la montre de son père. « Je dispose de plus de sept minutes, cette fois. »',
 'Depuis Marseille, une lettre entre amis chaque dimanche. Au dernier courrier, vous vous disputiez encore sur la quantité de sel à mettre dans le chocolat.',
 'Au départ de son yacht, vous aviez tracé une voile sur la buée de la vitre. Il en a dessiné une au creux de sa paume.',
 'À vos rendez-vous du dimanche, il arrive toujours quatre minutes trop tôt. Aujourd’hui, il en a pris douze.',
 'À Marseille, votre première régate a coûté la vie à une miche de pain. Une odeur de brûlé s’échappe des cuisines du yacht.'][ending]
 ],
 q('A','« Restons sérieux jusqu’à la fin de la vente. »',go('Il met sa main sur son cœur. « Je commencerai dès que vous aurez cessé de sourire. »',4,6)),
 q('B','« Est-ce que le naufrage est compris dans la menace ? »',go('Il attrape votre poignet au-dessus de l’eau et le garde une seconde de trop. « Pour un naufrage, il faudra me le demander gentiment. »',9,7,1,'WRECK')),
 test('C','Faire naviguer la lettre dans le reflet du comte.','aud',7,go('Le bateau lui effleure la bouche dans l’eau. « Très convenable. Il n’y a que les poissons pour le savoir. »',11,6,1,'WRECK'),go('Une vague vous trempe la manche. Il sauve la lettre et vous prête son mouchoir.',3,5)));
 case 1:return sc('Sur le pont','Les yeux du dimanche',[
 'En prison, Edmond ne pouvait écrire à son père. Le vieil homme demandait à Marie de lui composer les lettres que son fils aurait écrites en liberté. Douze voyages de papier. Vous lui avez épargné de payer pour ce mensonge.',
 'Cette fois, c’est un brouillon du père. « Marie, faites-le arriver à Monte-Cristo. Là, mon garçon tombera amoureux d’une sirène. Pour les yeux, je descends à l’atelier voir ce qu’il leur reste. »',
 'Edmond lève le papier au soleil. Une tache bleue paraît entre deux plis.'
 ],
 q('A','Reconnaître le tampon qu’Agatha faisait encrer à votre place, le dimanche.',go('Une queue fourchue. Agatha tamponnait une hirondelle à cheval sur le reçu et son talon avant de les séparer. L’encre fraîche a déteint sur le brouillon.',6,9,0,'STAMP',pieces)),
 q('B','« Votre père choisissait souvent vos conquêtes ? »',go('« Une fois. À huit ans. Il avait un faible pour les yeux de la boulangère. J’en avais un pour ses brioches. »',7,5,has(1)?0:1)),
 test('C','Déchiffrer les lettres imprimées à l’envers.','int',7,go('« Payé ». Un morceau de queue s’étale sous le mot. Le brouillon a servi de buvard à votre grand-mère.',5,11,0,'STAMP',pieces),go('L’écriture se perd sous le pouce d’Edmond. Un doigt de plus et il vous aurait fallu recommencer à zéro.',2,2)));
 case 2:return sc('Le débarcadère','Lucia a compté',[
 'Lucia, la patronne des voilières, a une paire de ciseaux à la ceinture. Elle s’en sert pour désigner le pavillon rouge qui flotte sur L’Hirondelle.',
 '« Le banquier Riva a racheté les vieilles créances d’Agatha. Il dit que nous n’avons jamais remboursé le prêt du bateau. Mon père avait caché le reçu à bord. Il est mort avant de nous dire où. »',
 '« À la nuit, si notre commande de voiles ne part pas pour Gênes, l’atelier ferme. Douze femmes à la porte. J’ai compté ma sœur deux fois. Elle mange pour deux. »'
 ],
 q('A','« Et vous, Lucia ? Vous vous êtes comptée ? »',go('Elle range les ciseaux. « Je m’oublie toujours. Mon père sculptait des figures de proue. Le vôtre, monsieur Dantès, nous avait apporté des yeux en verre. »',7,10,3,'CARVER')),
 q('B','Suggérer à Edmond de racheter le bateau.',go('« Bien sûr, répond Lucia. Et qui paiera le prochain homme qui nous réclamera la même dette ? » Edmond retire la main de sa poche.',1,1)),
 test('C','Demander à Lucia de vous ouvrir ses archives.','emp',6,go('« Mes archives ? C’est l’atelier où papa sculptait ses sirènes. » Elle hésite avant d’ajouter « Votre père était venu pour les yeux, monsieur Dantès. »',5,11,3,'CARVER KEY'),go('« L’atelier n’a plus de serrure. Nous n’avons plus rien à nous faire voler. »',1,3)));
 case 3:return sc('Devant L’Hirondelle','Trois coups',[
 'Un commissaire en robe de drap noir s’est installé à l’ombre du seul figuier de la crique. Le banquier Riva lui a déjà remis l’acte du prêt.',
 'Vous ouvrez le registre à la bonne page. Douze versements. Sur le talon du dernier, la queue d’une hirondelle bleue. Le reste de l’oiseau est parti avec le reçu.',
 '« Rapportez-moi le morceau qui manque avant le troisième coup de marteau. Après, le navire changera de mains. »'
 ],
 test('A','Amener Riva à trahir ce qu’il sait de la cachette.','rus',7,go('Vous parlez d’un coffre. Il ricane. « J’ai fait fouiller le bateau jusqu’aux yeux de la sirène. » Il vérifie aussitôt qui a pu l’entendre.',6,8,0,'SEARCH',pieces),go('« On m’avait dit beaucoup de bien de vous. » Le banquier ferme son carnet. « On m’aura trompé. »',1,2)),
 q('B','Confier votre talon au comte pour la traversée.',go('Il le glisse dans sa poche. « Entre mon cœur et une tranche de pain. C’est le seul endroit où je retrouve tout. »',5,8,0,'KEEP',limit)),
 q('C','Montrer au commissaire la déchirure et lui faire parapher le talon.',go('« Bien pensé. » Le paraphe interdit à Riva de prétendre, au retour, que vous avez fabriqué les deux morceaux ensemble. Edmond vous tend sa plume pour la suite.',7,9,0,'SIGNED',limit)));
 case 4:return sc('Sous le beaupré','Une dame toute neuve',[
 'À la proue de L’Hirondelle, une femme en bois peint vous regarde de ses deux grands yeux bleus. Le comte en est à son troisième compliment quand Lucia l’interrompt.',
 '« J’ai payé deux fois pour qu’on me la fasse à ma ressemblance. Vous trouvez que j’ai ce nez-là ? »'
 ],
 test('A','Retrouver sous la peinture le joint d’une cachette.','int',7,go('Le bois est d’une seule pièce. À son pied, une marque plus large inscrite dans le sel. Il y avait une autre statue.',6,8,1,'OLD'),go('Vous recevez un éclat de bleu sur la joue. Edmond vous le retire du bout du pouce.',4,3)),
 q('B','« Et le premier nez ? »',go('« Cassé à Livourne. Toute la tête est à l’atelier, avec ses yeux verts. Papa en avait fait bouger un. Il regardait le large. » Edmond descend d’un bond à vos côtés.',7,9,has(1)?0:1,'OLD',eye)),
 q('C','« J’aime mieux le vôtre, Lucia. »',go('« Moi aussi. J’ai gardé le moule à l’atelier. Venez, vous verrez la première. » Elle vous fait signe de monter à bord.',6,6)));
 case 5:return sc('Dans les cordages','Un point de trop',[
 'À bord, dans l’ombre de la voile, onze femmes cousent aussi vite qu’elles peuvent. Lucia prend place avec elles. Il vous faudra rejoindre seuls son atelier, de l’autre côté de la crique.',
 'Edmond vous montre un fil turquoise qui pend de sa manche. « Vous pourriez me dire pourquoi nous sommes attachés ensemble ? » L’autre bout est pris dans votre poignet de chemise.',
 'Lucia siffle en regardant le ciel.'
 ],
 q('A','« On vous a déjà cousu à quelqu’un ? »',go('« Non. » Il fait un pas pour vous suivre. « C’est assez commode, finalement. » Lucia coupe le fil.',8,5,2,'TIED')),
 test('B','Défaire le lien sans lui lâcher la main.','cha',7,go('Il fait glisser le brin court entre vos doigts. « Avec un peu de pratique, je crois que j’arriverai à vous garder sans le fil. »',11,8,2,'THREAD',seam),go('Le nœud serre. Lucia doit vous délivrer. Il vous reste une marque à chacun, exactement au même endroit.',4,3)),
 q('C','Prendre la leçon de couture que Lucia vous offre.',go('« Un point de bâti, comme faisait papa. On tire le brin court. » Le fil tombe. Votre bras reste contre celui d’Edmond. Lucia vous fait un clin d’œil.',9,8,2,'THREAD',seam)));
 case 6:return sc('Sur le gaillard','La troisième tasse',[
 'On vous apporte du chocolat pendant que les marins mettent la barque à l’eau. Trois tasses. Edmond en place une au bord du pont et répand quelques gouttes dans la mer.',
 '« Il avait économisé pour me rejoindre à ma première escale. J’avais honte qu’on voie ses chaussures. Je lui ai écrit de m’attendre à Marseille. »'
 ],
 q('A','Ajouter une pincée de sel à la troisième tasse.',go('« Vous vous souvenez. » Il laisse passer un instant. « J’aurais eu tant de plaisir à vous voir faire connaissance. » Il vous confie la tasse de son père.',7,12,6,'SALT')),
 q('B','Porter un toast à son père.',go('« À ses chaussures. Il y en avait toujours une qui grinçait. » C’est la première fois que vous le voyez sourire en parlant de lui aujourd’hui.',5,8,3,'SHOES')),
 test('C','Lui faire retrouver le goût de ce premier voyage.','emp',7,go('« De la peau d’orange, du café vert et du sel. » Il vous raconte le quai entier avant d’arriver aux chaussures. Cette fois, son père monte à bord.',8,12,6,'SALT'),go('Le capitaine de L’Hirondelle crie un ordre. Edmond vide la tasse par-dessus bord.',2,3)));
 case 7:return sc('La barque','Une course sans prix',[
 'La falaise plonge dans une eau si claire qu’on voit l’ombre des rames courir sur le sable. Sous une arche noire, une porte bleue. L’atelier.',
 'Une seconde barque quitte L’Hirondelle. Le banquier Riva tient la barre. Il sait où vous allez.',
 prior.play?'« Vous vous souvenez de la régate au citron ? » Edmond vous laisse choisir la route.':'« Votre avis, capitaine ? » Edmond attend votre geste.'
 ],
 q('A','Prendre la ligne droite.',go('Le vent vous ramène au milieu de la crique. Le banquier aborde le premier. Edmond rame comme si on lui offrait la mer entière à l’arrivée.',4,3)),
 test('B','Faire croire au banquier que vous visez la grande plage.','rus',7,go('Il vire. Vous glissez sous l’arche. Edmond incline sa rame devant vous comme une épée de parade.',9,10,4,'LEAD'),go('Le banquier vous salue de son chapeau. Il vous attend déjà devant la porte.',2,3)),
 q('C','Longer la falaise, à l’abri du vent.',go('Riva a beau couper au plus court, vous touchez terre avant lui. « J’aurais dû vous demander de commander ma flotte à Marseille. »',8,8,4,'LEAD')));
 case 8:return sc('L’atelier des sirènes','La dame de Livourne',[
 f.LEAD?'Vous poussez un établi contre la porte. Quelques secondes plus tard, la poignée tourne dans le vide.':'Riva vous barre le passage. Edmond lui demande à quel prix il céderait la dette. Le temps que cet homme fasse son calcul, vous vous glissez derrière lui.',
 'Parmi les copeaux, une femme aux yeux verts. La pointe de son nez a beaucoup souffert. Entre ses lèvres, le père de Lucia a gravé une phrase.',
 '« Je ne ferme l’œil que pour les marins qui rentrent. »'
 ],
 test('A','Repérer sur le bois les traces laissées par un millier de clins d’œil.','int',7,go('La paupière tournée vers la mer porte une mince ligne d’usure. Une boucle turquoise s’en échappe. Derrière le verre, du cuivre.',6,10,4,'HINGE',eye),go('Un coup de rabot ancien vous fait chercher du mauvais côté. Le soleil descend d’un cran.',1,2)),
 q('B','Suivre son regard jusqu’à la passe où rentrent les bateaux.',go('Sous la paupière tournée vers le large, une boucle turquoise. En ramenant le visage vers vous, vous entendez du métal jouer dans le bois.',7,10,4,'HINGE',eye)),
 q('C','Fouiller les copeaux sous sa tête.',go('Vous trouvez un nez de rechange, deux oreilles et un mot du sculpteur. « Pour ma fille, quand elle aura fini de grandir. »',4,5)));
 case 9:return sc('À l’abri de la porte','Un copeau dans les cheveux',[
 f.LEAD?'Riva a cessé de secouer la poignée. Vous l’entendez regagner sa barque.':'« Beaucoup trop cher. » Edmond referme la porte au nez du banquier et prend appui contre le battant.',
 'Son gilet s’ouvre sur le lin humide de sa chemise. Il a un copeau dans les cheveux. Vous le lui retirez. Vos doigts reviennent tout seuls à la même place.',
 '« J’ai le temps d’un baiser. Pour le reste de ma vie, je ne me prononcerai qu’après. »'
 ],
 q('A','« Dans ce cas, prenez votre temps. » L’embrasser.',go('Il sourit contre votre bouche. Il vous embrasse encore, plus lentement, en remontant une main le long de votre nuque. « J’ai peur de manquer d’impartialité. »',14,8,5,'KISS')),
 q('B','« J’aimerais qu’on s’écrive en amis. »',go('« Marché conclu. Première lettre dès dimanche. » Il met le copeau dans sa poche. « Je vais vous faire un marque-page. »',1,12,0,'PALS')),
 q('C','« Redemandez-le-moi ce soir. »',go('« Vous savez, j’ai une assez bonne mémoire. » Il écarte doucement votre main et reprend son souffle.',7,9,0,'LATER')));
 case 10:return sc('Sous la verrière','La paupière',[
 'À la loupe, Edmond découvre une minuscule charnière au bord de l’œil qui regarde la mer. Entre les cils pendent deux brins de fil turquoise.',
 f.THREAD?'Sur votre poignet, le point de Lucia a laissé deux petits trous.':'Un bout est assez long pour s’enrouler autour de votre petit doigt. L’autre dépasse à peine.',
 'Dehors, la cloche du premier appel à la vente.'
 ],
 q('A','Bobiner le brin long sur le petit doigt.',go('La paupière se bloque. Il faut couper les fils un à un. De précieuses minutes s’envolent.',1,2)),
 q('B','Tirer doucement sur le brin court.',go('La sirène fait un clin d’œil à Edmond. Derrière le globe de verre, un tube de cuivre tombe dans votre main. Vous avez le temps de l’examiner.',7,10,4,'FAST',seam)),
 test('C','Actionner la charnière avec la pointe de la plume.','aud',f.HINGE?6:8,go('Un déclic. Edmond rattrape le tube et le globe dans le creux d’une seule main. Vous applaudissez le marin.',9,8,4,'FAST',seam),go('Le bec casse. Vous dégagez le globe à la main. La cloche a cessé de sonner.',2,2)));
 case 11:return sc('Sur l’établi','Une aile pour la mer',[
 f.FAST?'Edmond enveloppe l’œil vert dans son mouchoir. Vous rapporterez le tout à Lucia.':'Le globe finit par céder. Edmond empoche l’œil vert et vous tend le tube de cuivre.',
 'Dans le tube, un rouleau de papier. Vous soufflez dessus pour l’aplatir. « Reçu des douze voilières le dernier versement pour L’Hirondelle. » La signature d’Agatha est intacte. Une tête d’oiseau bleu dépasse du bord.',
 'Un second feuillet, presque effacé, porte le nom de la banque Riva.'
 ],
 q('A','Ajuster les deux parties de l’hirondelle bleue.',go('Même papier, même encre. La déchirure s’ajuste au duvet près. D’un trait de crayon vous marquez le point de rencontre des deux ailes.',7,10,3,'MATCH',receipt)),
 q('B','Lire le papier du banquier.',go('« Que l’on m’apporte l’œil à Gênes. Pour le reste, traitez avec mon fils. » La signature du père de Riva. Cette famille voulait donc bien plus que le bateau.',6,6,0,'GENOA',receipt)),
 test('C','Repérer les deux moitiés d’un filigrane à la lumière.','int',f.STAMP?6:8,go('Sous l’oiseau bleu, les deux initiales du papetier se rejoignent. Vous superposez les bords pour bien montrer la déchirure.',6,12,3,'MATCH',receipt),go('Le vent vous arrache le talon. Il faut le poursuivre jusque dans les copeaux.',2,2,0,'',receipt)));
 case 12:return sc('Le retour','Le vent a tourné',[
 'La première enchère monte de la rive. Edmond attrape la corde et borde la voile de la barque. Cette fois le vent vous pousse droit vers le figuier.',
 'Un homme en noir dénoue les amarres de L’Hirondelle. Du bord, Lucia agite ses ciseaux.'
 ],
 test('A','Gagner l’escalier du quai d’un seul bond.','aud',7,go('Vous atterrissez juste devant le commissaire. Le comte arrive derrière vous en couvrant de compliments vos deux chevilles.',10,6,0,'QUICK'),go('Une botte pleine d’eau, vous grimpez enfin sur le quai. « Attention à la marche », souffle Edmond.',2,3)),
 q('B','Ordonner à l’homme de lâcher les amarres.',go('« Je les change ! » Il montre les cordages neufs à ses pieds. Au pied du figuier, le commissaire se racle la gorge.',2,4)),
 q('C','Confier la barque à Lucia et courir au figuier.',go('Lucia attrape la corde au vol. Vous remontez l’escalier, les deux mains libres. En haut, Edmond vous tend la main.',8,9,0,'QUICK')));
 case 13:{
 const yes={...go('Une aile, puis l’autre. « Soldé », lit le commissaire. Il retourne son marteau et enfonce du manche le reçu dans le registre. « Je retire le navire de la vente. »',9,11,0,'PROOF','La dette est éteinte. Les douze femmes gardent L’Hirondelle.'),win:true};
 const no=go('Le troisième coup tombe. Riva emporte l’acte de vente. Le commissaire vous rend les papiers. « Portez-les demain au tribunal de Livourne. »',1,2,0,'LATE');
 const ready=f.MATCH||f.QUICK&&(f.FAST||f.SIGNED);
 return sc('La vente','La tête et la queue',[
 'Premier coup. Riva désigne votre reçu. « Une quittance pour un autre navire. Il y a vingt Hirondelles entre ici et Gênes. »',
 ready?'Vous avez tout juste le temps de présenter les deux morceaux ensemble.':'Le talon s’est replié au fond de la poche. Vous n’aurez pas le temps de le défroisser. Il faut faire suspendre la vente.',
 'Deuxième coup. Le marteau se lève une dernière fois.'
 ],
 q('A','Faire lire à haute voix le seul reçu signé.',no),
 q('B','Former l’hirondelle entière sous le marteau.',ready?yes:no),
 test('C','Réclamer un arrêt de la vente pour vérifier les deux pièces.','rus',f.STAMP||f.LEAD?6:8,{...yes,text:'« Et si c’était vous qui aviez tort, monsieur le commissaire ? » Le marteau s’immobilise. Vous assemblez l’hirondelle. Le commissaire s’incline devant Lucia. « Votre navire, madame. »'},no));
 }
 case 14:return sc('Le quai au couchant',r.won?'Douze capitaines':'Le pavillon rouge',[
 r.won?'Lucia arrache le pavillon rouge. La plus âgée des douze escalade la vergue pour y accrocher à la place un jupon rose. Elles hissent leurs voiles pour Gênes.':'Lucia charge les voiles sur le yacht d’Edmond. Vous la prendrez à bord pour la livraison à Gênes. « Je vous dois un voyage, dit-elle. Demain, je reprends mon bateau. »',
 'Lucia vous rend l’œil de verre. « À rapporter au fils du monsieur qui nous en a fait cadeau, disait papa. Mais aujourd’hui mon capitaine, c’est vous. Je vous charge de la livraison. »',
 'Sur le pont du yacht, Edmond vous rejoint. « Quand mon père est mort, je n’ai rien reçu. Aujourd’hui on ne cesse de me remettre des choses de sa part. Qu’est-ce que j’en fais ? »'
 ],
 q('A','« Écrivez-lui. C’est à votre tour. »',go('Il met un moment à répondre. « Si je vous dicte la première phrase, vous pourriez me la commencer ? » Votre plume est déjà sortie.',7,12,6,'WRITE')),
 test('B','Lui faire raconter son père enfant, comme il l’imagine.','emp',7,go('« Il devait tricher aux bateaux. » Edmond demande du papier pour lui en faire un.',9,12,6,'BOY'),go('« À vrai dire je ne l’ai jamais connu que vieux. » Il s’assied à son bureau.',2,4)),
 q('C','« Commencez par leur trouver une place. »',go('Il ouvre un tiroir. Douze bateaux en papier y sont déjà rangés. Le treizième aura tout juste la place.',6,6)));
 case 15:return sc('Dans la cabine','La première phrase',[
 f.WRITE?'Vous tenez la plume. Edmond a demandé trois fois à changer de papier. Vous n’avez pourtant pas écrit un mot.':'Edmond a plié le treizième bateau. Il voudrait y écrire quelque chose pour son père. « Vous pourriez m’aider ? »',
 '« J’ai quelquefois signé vingt-deux condamnations à la ruine avant le déjeuner. Je me croyais assez bon pour les lettres courtes. »',
 prior.letter?'Vous avez déjà partagé une feuille chez son père, un soir de pluie. Cette fois, il vous laisse le haut de la page.':'Vous partagez la page en deux, d’un long trait de plume.'
 ],
 test('A','Retrouver la voix d’Edmond à dix-neuf ans.','emp',7,go('« Mon bon père, cette nuit, je suis sorti du fort en rêve. » Il pose ses doigts sur les vôtres. « Cette fois, je suis sorti pour de bon. »',9,11,6,'LETTER'),go('« Ce garçon écrivait bien plus mal que vous. » Il vous prend la plume des mains.',3,5)),
 q('B','Écrire un seul mot. « Capitenne ».',go('C’est la faute d’orthographe préférée de son père. Edmond s’essuie les yeux du revers du poignet. Il écrit toute la page. Pour le dernier mot, il demande votre main en renfort.',10,12,6,'LETTER')),
 q('C','« Écrivez-lui la première chose que vous voyez. »',go('Il inscrit votre prénom. Vous regardez ailleurs pour lui permettre de continuer. Vous attendez longtemps.',8,8,3,'FIRST')));
 case 16:return sc('La bibliothèque du yacht','Deux tasses',[
 'À la seconde tentative, une goutte de chocolat tombe dans la soucoupe. Vous prenez la chocolatière. « Décidément, le mousse le rate encore plus sûrement que son père. »',
 f.PALS?'« Que diriez-vous d’une association ? Vous écrivez, je navigue, nous partageons le chocolat. »':f.LATER?'« Sur l’île, vous m’avez demandé de vous reposer une question. » Il ne vous quitte pas des yeux. « Est-ce que je peux vous embrasser ? »':'« Vous savez, dit-il, je n’ai toujours pas décidé si le baiser de l’atelier compte. Nous étions pressés. »'
 ],
 q('A',f.PALS?'« Je prends la barre, vous écrivez. »':'« Restons-en là pour ce soir. »',go('Il vous passe la tasse la plus remplie. « C’est à vous de choisir le cap. »',4,8,0,'REST')),
 q('B','« Une gorgée d’abord. Vous n’avez pas mis assez de sel. »',go('Il goûte à nouveau. « Il y a tout le sel de la Méditerranée. » Vous échangez les tasses et convenez que ce n’était pas la bonne mer.',7,6)),
 q('C',f.PALS?'Sceller le marché d’une franche poignée de main.':'« Oui. Et cette fois, nous avons toute la soirée. »',go(f.PALS?'Il vous serre la main si fort que le chocolat déborde. Sur votre manche se dessine déjà le contour de la Corse.':'Vous le faites reculer doucement contre les livres. La tranche d’un atlas s’imprime dans son dos. Quand vos lèvres se séparent, vous avez oublié depuis longtemps le goût du chocolat.',10,8,f.PALS?3:5,'SEA')));
 case 17:{
 const finish=(end,endTitle,text,endLine,privateText,choice)=>({end,endTitle,text,caseWon:!!r.won,privateText,flags:[choice],
 epilogue:[endLine,
 r.won?'Vous ouvrez enfin le pli cacheté. À l’intérieur, un écrin vide et un carton d’invitation au Bal des yeux fermés, à Gênes.':'De Gênes, vous irez avec Lucia au tribunal de Livourne. Pour retrouver la piste du banquier dès ce soir, il aurait fallu faire coïncider les deux morceaux de l’hirondelle avant le troisième coup.',
 r.won?'L’œil de verre s’ajuste exactement dans le velours. Vous rabattez le couvercle à demi. Un minuscule bateau d’or apparaît au fond de l’œil vert.':'',
 r.won?'Edmond prend la loupe. Un seul mot est gravé sur la coque. « Capitenne. »':'',
 r.won?'Au dos du carton, votre nom et une consigne. « Ramenez-moi le garçon de dix-neuf ans. Pour le comte, j’ai déjà quelqu’un. »':''
 ].filter(Boolean).join('\n\n')});
 const part=finish(1,'Le courrier du lundi','Vous pliez le registre et lui rendez sa plume. « Lundi, j’ai deux inventaires. » Il demande un reçu pour le plaisir de garder votre signature.','Il va vous chercher un billet de retour. Le navire prendra des passagers à la prochaine escale.',null,'HOME');
 const pal=finish(2,'À frais partagés','Vous proposez un règlement. L’un paie le papier, l’autre les timbres. « Et le chocolat ? » « Nous mettrons cela sur les frais de navigation. »','Le premier article de votre traité d’amitié interdit au plus riche des deux d’acheter la poste.',null,'POST');
 const night=finish(3,'Le plafond','« Vous vouliez me montrer votre plafond. » Il incline la tête. « Oui, mais j’espérais qu’il ne retiendrait pas toute votre attention. »','Vous remontez sur le pont avant le jour, les souliers à la main. Aucun de vous n’a parlé du prochain dimanche.','Des oiseaux peints traversent le plafond de la cabine. Vous n’en comptez que deux avant qu’Edmond ne pose sa bouche à la naissance de votre cou. Vous défaites lentement les boutons de sa chemise. Il s’interrompt à chacun pour vous regarder. Au dernier, c’est vous qui l’attirez contre vous.','NIGHT');
 const bond=finish(4,'Les jours ordinaires','« Invitez-moi un jour où il ne vous arrive rien. » Edmond réfléchit. « Mardi, il y a de fortes chances que je m’ennuie à mourir. »','Il a rayé d’un trait le nom de ses visiteurs du mardi. Vous glissez votre prénom au milieu de la page.','Dans la cabine près de la vôtre, Edmond vous prend dans ses bras. Il prononce votre prénom contre votre bouche. Vous l’obligez à le répéter trois fois, sous prétexte que vous n’avez pas entendu. La quatrième, il comprend et se met à le murmurer tout le long de votre épaule.','TUESDAY');
 const best=finish(5,'Les miettes','Vous reprenez sa lettre. « Il manque le nom de la personne que vous avez rencontrée. » « C’est très indiscret, de la part de mon père. » Il vous tend la plume. Vous signez ensemble.','Au petit jour, vous trouvez Edmond à la cuisine. Il a de la farine sur le nez et une tartine brûlée dans chaque main. « Vous voulez vraiment faire ça tous les jours ? » Vous lui prenez des lèvres une miette de pain. « Deux fois par jour. »','Il déplie le col de votre chemise d’un doigt. « Dites-moi comment vous aimeriez que je vous embrasse. » Vous avez le temps de réfléchir. Il ne vous presse pas. Vous posez deux doigts sur la cicatrice de son épaule. « Ici. » Il se penche. Sa barbe frôle votre peau au même endroit. Vous l’entourez de vos bras. Sa dernière question, vous la sentez davantage que vous ne l’entendez. « Et demain ? »','BREAD');
 const heat=!f.PALS&&!f.REST&&has(5)&&r.a>=55&&r.c>=42;
 const love=heat&&has(3)&&has(6)&&r.a>=72&&r.c>=68;
 const rare=love&&r.won&&[1,2,4].every(has)&&f.LETTER&&f.SEA&&r.a>=86&&r.c>=81&&!r.aid34?.used;
 const other=r.c>=38?pal:part;
 const body=[
 r.won?'Sur le pont, Edmond vous montre un pli que le courrier de Gênes a déposé dans l’après-midi. « Pour vous deux », porte la cire. Vous ne l’avez pas encore ouvert.':'Sur le pont, Edmond vérifie les plis destinés au tribunal. « Je vais avoir besoin de vous à Livourne. Pour le reste, j’aimerais en avoir le cœur net avant de quitter l’île. »',
 f.REST?'« Je vous laisse la chambre près de la mienne. S’il vous reste un peu de temps pour moi demain, gardez-le-moi. »':f.PALS?'« Pourrais-je vous réserver tous vos dimanches ? Par écrit, bien entendu. »':'« J’avais fait préparer une chambre pour vous. Le plafond de la mienne est beaucoup plus intéressant. » Il regarde les premières étoiles. « J’aimerais savoir ce que vous me permettez d’espérer. »'
 ];
 if(f.PALS||f.REST)return sc('Sous les étoiles','Le prix d’un timbre',body,q('A','« Bien sûr. Mais à frais partagés. »',pal),q('B','« Les dimanches, j’aime mieux les garder. »',part));
 return sc('Sous les étoiles','Votre prochain dimanche',body,
 q('A','« J’aimerais signer avec vous la lettre à votre père. »',rare?best:love?bond:other),
 q('B','« Un autre jour. Un jour tout à nous. »',love?bond:other),
 q('C','Rentrer à Marseille dès la prochaine escale.',part),
 q('D','« Une nuit. Laissons demain à demain. »',heat?night:other),
 q('E','« Uniquement par la poste, en amis. »',pal));
 }
 default:throw Error('Tableau inconnu à Monte-Cristo.');
 }
}
function reaction57(r,art){
 if(r.id!=='7')return art;
 const k=r.feedback.src;
 if(k==='700')return '7bateau';
 if(k==='713'&&r.won)return '7preuve';
 return art
}
