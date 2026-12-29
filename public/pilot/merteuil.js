'use strict';
// La lettre de trop. Les deux déclarations sont conservées dans la partie, séparément des indices du carnet.
function merteuilScene(r,p){
 const i=Number(r.scene.slice(1)),f=r.flags,has=n=>r.locks.includes(n);
 const id=n=>'R'+String(n).padStart(2,'0');
 const sc=(timeLabel,title,body,...choices)=>({timeLabel,title,body,art:id(i),choices:choices.filter(Boolean)});
 const go=(text,a=0,c=0,key=0,flags=[],clues=[])=>({next:id(i+1),text,a,c,locks:key?[key]:[],flags,clues});
 const q=(id,label,ok,more={})=>({id,label,ok,...more});
 const test=(id,label,stat,dc,ok,fail,more={})=>q(id,label,ok,{stat,dc,fail,confidence:stat==='emp',imageTest:stat==='int',...more});
 const need=(v,why)=>({locked:v?false:why});
 const copies='Devant les douze, j’ai promis de ne réclamer que les exemplaires. Je renonce au nom du coupable.';
 const name='Devant les douze, j’ai demandé le nom du coupable. Rien d’autre, même en secret.';
 const dare='À Merteuil seule, j’ai promis de dire que notre seconde valse était un défi.';
 const want='À Merteuil seule, j’ai promis de dire que j’avais envie d’une seconde valse avec elle.';
 const edge='Une petite pointe de papier dépasse sous le mot « dix ». Approcher le feuillet de la lumière.';
 const debt='Une harpe en filigrane. Le haut du billet est une quittance que Vassy conserve pour prouver qu’il a payé sa dette.';
 const secret='Elle aime les lettres qui ne demandent aucune réponse. Elle en a écrit une seule. Elle la porte sur elle.';
 const sound='Pour demander à passer de l’autre côté du paravent, deux coups. Un seul en réponse vaut invitation.';
 const principle=f.COPIES?'les douze exemplaires':f.NAME?'un nom':f.DUEL?'un duel':'mes excuses';
 const dance=f.DARE?'un défi':f.WANT?'une envie':'une distraction';
 switch(i){
 case 0:return sc('Paris · Hôtel de Merteuil','Votre prix',`Au milieu du bal, Madame de Merteuil vous entraîne à l’écart. Elle vous tend la copie d’un billet qui porte votre nom et sa signature.

« Je donnerais cher pour une heure avec vous. »
« Dix louis y ont suffi. »

— La première phrase, je vous l’ai écrite cet après-midi. La seconde est aussi de ma main. Mais je ne les ai jamais écrites sur le même billet.

Un éclat de rire traverse la porte du petit salon.

— Derrière cette porte, douze de mes invités s’imaginent que j’ai acheté vos faveurs pour dix louis. Si ce billet arrive ce soir chez l’imprimeur, demain tout Paris connaîtra votre tarif.

Du bout de son gant noir, elle couvre la seconde ligne. Ses lèvres frôlent votre oreille.

— Que diriez-vous de nous venger ensemble ? Quant à cette heure avec vous… je la désire toujours.`,
 q('A','« Quelle somme allez-vous offrir pour étouffer le scandale ? »',go('« La vôtre me ruinerait déjà. » Elle vous ouvre la porte du petit salon.',0,-3)),
 q('B','« Et vous, madame, que me coûterait une heure avec vous ? »',go('Sa bouche s’entrouvre. Pour un instant délicieux, elle n’a rien préparé. « La première, vous l’avez. Nous discuterons de la seconde. »',12,4,1,['HOUR'])),
 q('C','« Qui a eu l’audace de vous traiter ainsi ? »',go('« La personne à qui nous devons ce prix dérisoire. » Elle glisse le billet dans votre poche.',2,6)),
 test('D','Lui vendre une minute de votre temps aux enchères, à voix basse.','cha',7,go('Elle surenchérit trois fois contre elle-même. La minute passe. « Voilà qui est fâcheux. Il va me falloir l’heure entière. »',15,4,1,['HOUR']),go('Elle pousse les enchères jusqu’au silence. Vous trouvez la minute longue.',0,2)));
 case 1:return sc('Le petit salon','Les douze',`À la tête de la table, un homme grisonnant en gilet lilas. Vassy, président du Cercle du dernier mot. Chacun des douze lecteurs tient une copie de votre billet.

« Mon jeu, vous glisse Merteuil. On écrivait un aveu derrière le paravent. Les autres lui inventaient une suite. À la fin, on brûlait tout. »

Vassy a eu l’idée d’imprimer les meilleurs morceaux. Depuis, on va jusqu’à voler de vraies lettres. « Mon billet, lui, a disparu du courrier de cet après-midi. »

Le président dépose l’original sous une plaque de verre. « Vous pouvez exiger une réparation. Une seule. Qu’inscrit-on au registre ? »

La marquise vous tend sa plume. « Ils oublient tout ce qu’on signe ici. Moi, j’ai une assez bonne mémoire. »`,
 q('A','« Le nom de la personne qui a fabriqué ce billet. Rien de plus. »',go('On prend note. « Même si je le porte ? » demande Merteuil. Vous soutenez son regard.',6,6,0,['NAME'],[name])),
 q('B','Exiger que Vassy vous rende personnellement raison.',go('Vassy vous propose le choix des armes. La marquise suggère l’orthographe. Le duel tombe à l’eau.',4,0,0,['DUEL'])),
 q('C','Demander des excuses publiques à la marquise.',go('« Toutes mes excuses. Je vous croyais plus cher. » Personne ne vous regarde avant d’avoir fini de rire.',0,-4,0,['APOLOGY'])),
 q('D','« Les douze exemplaires. Le nom de qui a fait cela m’indiffère. »',go('Douze mains resserrent leur prise sur douze feuilles. Merteuil vous adresse un petit signe de tête.',4,8,0,['COPIES'],[copies])));
 case 2:return sc('Derrière les hérons d’or','Le jeu du paravent',`Une voix traverse la soie tendue entre deux montants de laque.

— Règle de la maison. Si vous devinez ce que je fais, vous pouvez demander à me rejoindre. Frappez deux coups. Si j’en donne un en retour, passez.

L’ombre de la marquise lève les mains. Un froissement, un petit bruit sec. Deux épingles roulent sur le parquet. Sa coiffure, elle, n’a pas bougé.`,
 q('A','« Vous vous déshabillez. » Passer derrière le paravent.',go('Vous la trouvez occupée à dépingler la traîne de sa robe pour la danse. « Je croyais que vous saviez compter jusqu’à deux. »',0,-7)),
 test('B','Déduire son geste de la hauteur à laquelle tombe le pli. Frapper deux coups.','int',7,go('« Vous relevez votre traîne. » Un coup vous répond. « Au prochain tour, vous devinerez ce que je remonte avec les dents. »',12,8,2,['SCREEN'],[sound]),go('Vous pariez sur une manche. « Perdu. » Elle vous rejoint d’elle-même, sa traîne sur le bras.',2,2)),
 q('C','« Vous vous préparez à danser. » Frapper deux coups et attendre.',go('Un coup. Vous la rejoignez. La soie s’arrondit contre votre épaule. « Je viens de vous faire demander la permission d’entrer dans un endroit où il n’y a pas de porte. » Elle a l’air absolument ravie.',13,5,2,['SCREEN'],[sound])),
 q('D','« Vous préparez un piège. » Lui envoyer vos compliments.',go('« Toujours. Vous auriez pu risquer une réponse plus précise. » Elle ramasse ses épingles.',4,3)));
 case 3:return sc('Le secrétaire à cylindre','Deux écritures identiques',`La marquise a fait apporter la plaque de verre. Sous la lampe, la pente des lettres, l’encre et les petites boucles des deux « s » ont exactement le même air de famille.

Elle presse sa bague de cornaline dans la cire et compare son cachet avec celui du billet. Même abeille, même aile ébréchée.

— Si je n’étais pas moi, je me croirais coupable. Dites-moi, que regarderiez-vous si je sortais de cette pièce ?`,
 q('A','« Le bord du papier. Vous m’empêchez de voir avec votre coude. »',go('Elle se décale d’un pouce. Sous le mot « dix », la marge accroche le reflet de la lampe. Merteuil a cessé de sourire. « Je vais vous faire donner la clef du cabinet des lettres. »',3,10,0,['EDGE'],[edge])),
 q('B','Chercher une hésitation dans les boucles de la signature.',go('« Vous en trouverez une sur le M. À cet instant précis, je me demandais si je devais signer. »',0,-2)),
 q('C','« La porte. J’attendrais que vous reveniez. »',go('« Je connais cette phrase. » Elle approche ses lèvres de votre oreille. « Je la dis mieux. »',9,0)),
 test('D','Prélever au bout d’une épingle ce qui brille dans la marge.','rus',7,go('Une pellicule de gomme sèche se détache du bord. « À peine une heure que je vous connais et déjà vous fouillez dans ma correspondance. »',6,10,0,['EDGE'],[edge]),go('L’épingle dérape sur le verre. De l’autre côté de la porte, une voix demande si tout va bien.',0,1)));
 case 4:return sc('Le bal masqué','La seconde valse',`« Chez moi, danser deux fois avec quelqu’un est une déclaration. C’est pourquoi je réserve la seconde valse aux maris des femmes qui m’ennuient. »

Elle vous prend le bras. « Ce soir, j’ai envie de vous l’offrir. Au jeu du paravent, tout à l’heure, quelqu’un vous en demandera la raison. »

Le masque noir s’abaisse.

— J’aimerais entendre de votre bouche, ici, ce que vous direz tout haut. Que puis-je attendre de vous ?`,
 q('A','« Je vous laisserai tout décider. »',go('« Déjà ? » Elle vous met son masque dans la main. « Vous pouvez au moins me tenir ceci. »',1,1)),
 q('B','« Je leur dirai que c’était un défi. Reste à savoir qui l’a lancé. »',go('« Nous verrons qui de nous deux le relèvera. » Le bout de sa chaussure vient toucher le vôtre.',8,5,0,['DARE'],[dare])),
 q('C','« Que j’en avais envie. Je veux voir ce que ça fait de le dire devant eux. »',go('« Répétez, que je m’habitue au son. » Vous répétez. À la troisième fois, elle a fermé les yeux.',9,4,0,['WANT'],[want])),
 q('D','« Je dirai que vous avez dû me supplier. »',go('« J’en serais fort capable. Pour quelqu’un de discret. » Son masque remonte.',3,-5)));
 case 5:return sc('Sous les lustres','La mesure de trop',`La première valse vous a servi à reconnaître son pas. À la seconde, la salle s’écarte.

— On parie que vous ne me ferez jamais perdre la mesure, murmure-t-elle.

Elle tourne à merveille. Au passage sous le lustre, la dentelle de son corsage dessine une ombre fine sur le galbe d’un sein. Votre pied hésite. Elle sourit. Lorsque la musique s’interrompt avant la reprise, vous sentez ses doigts marquer encore trois temps dans votre paume. Ils recommencent.`,
 q('A','La faire tourner de plus en plus vite.',go('C’est vous qui finissez contre le pupitre du premier violon. « Je suis sensible à ce que vous venez de sacrifier pour me distraire. »',3,1)),
 q('B','« Que gagne-t-on ? »',go('« Vous aimez donc tellement qu’on mette un prix à tout ? » La musique reprend.',0,0)),
 test('C','Lui confier à l’oreille le détail précis qui vous fait perdre la mesure.','aud',7,go('Vos lèvres effleurent le velours de son masque. Elle rit. L’orchestre est déjà reparti quand vous bouclez votre dernier tour.',15,5,0,['BEAT']),go('Vous élevez la voix juste au moment où le violon se tait. Le couple voisin vous remercie pour la confidence.',3,-2),{higher:true}),
 q('D','Répondre du bout des doigts, un temps plus tard. La laisser vous rattraper.',go('Elle essaie deux fois de vous prendre de vitesse. La troisième, vos doigts se nouent. Vous venez de manquer ensemble huit mesures entières.',12,5,0,['BEAT'])),
 p.owned.includes('die')&&q('E','Lui glisser le dé de Casanova. « Les temps se tirent au sort. »',go('La marquise jette un coup d’œil sous son gant. « Cinq. » Vous dansez une valse à cinq temps. « Voilà qui devrait faire enrager ce cher Giacomo. »',12,6,0,['BEAT']),{hint:'Souvenir de Casanova · conservé'}));
 case 6:{
 function bargain(kept,request){
  if(kept)return go('« C’est bien ce qui figure au registre. » Vassy s’incline. Dans la glace, les yeux de Merteuil se posent sur les vôtres. La clef du cabinet glisse dans votre paume.',4,13,3,['KEPT'],['Ma parole devant le Cercle a résisté à l’offre de Vassy.']);
  return go(`« Tout à l’heure, vous vouliez ${principle}. À présent, ${request}. » Merteuil est derrière vous. « C’est cher payé pour apprendre ce que vaut votre signature. » Elle ouvre elle-même le cabinet.`,0,-16,0,['LIE'],['J’ai manqué à ma parole devant Vassy. Merteuil était là.']);
 }
 return sc('La galerie des glaces','Le prix du silence',`Vassy vous tire à l’écart. Dans la glace, juste au-dessus de son épaule, vous distinguez le reflet d’un chignon auburn.

— Ce registre est une formalité. Dites ce que vous désirez réellement. Je m’en charge pour demain, à condition que l’affaire reste entre nous.

Il vous tend la main.`,
 q('A','« Faites-moi rapporter les douze exemplaires. »',bargain(f.COPIES,'les douze feuilles')),
 q('B','« Une lettre d’excuses signée de vous suffira. »',bargain(false,'sa signature')),
 q('C','« Écrivez le nom du faussaire sur votre carte. »',bargain(f.NAME,'le nom du faussaire')),
 q('D','Lui serrer la main sans rien promettre.',go('« Une poignée de main pour toute fortune. » La marquise attend le départ de Vassy pour vous ouvrir le cabinet.',4,4)));
 }
 case 7:{
 const found=go('Deux papiers superposés. Dans celui du bas, une harpe en filigrane à laquelle manque la moitié des cordes. « Mon papier de musique ! J’avais écrit sur un reste de partition pour donner quittance à Vassy. Dix louis pour le rachat de ses lettres à une actrice. Il a gardé le reçu. »',5,12,4,['HARP'],[debt]);
 return sc('Le cabinet des lettres','Ce que la flamme traverse',`Le président a chez la marquise la jouissance exclusive de ce cabinet où, le jeudi, il tient les comptes du Cercle.

Elle soulève la plaque de verre. « J’ai passé six ans à former cette écriture. Je la voulais assez négligée pour donner de moi l’idée d’une femme heureuse. »

Elle vous confie le billet. Il reste un doigt de bougie.`,
 q('A','Éclairer les deux lignes de biais pour comparer la pression de la plume.',go('La seconde est plus appuyée. « J’écris volontiers couchée. Tout dépend de la fermeté de l’oreiller. » Elle vous regarde imaginer la scène.',7,3)),
 q('B','Placer la flamme derrière la petite pointe de papier.',found,need(f.EDGE,'Un détail dans la marge')),
 q('C','« Vous vouliez en donner l’idée à qui ? »',go('« Les premiers temps, à mon mari. Puis, je suppose, à moi-même. » La mèche tombe dans la cire.',4,9)),
 test('D','Retrouver les marques de la papeterie par transparence.','int',7,found,go('Vous distinguez une ligne courbe. La bougie s’éteint avant que vous en deviniez la suite.',0,2)));
 }
 case 8:return sc('L’alcôve','Un travers de doigt',`Les domestiques cherchent du feu. La lueur des appliques passe tout juste entre les rideaux. Un éventail fermé vient se placer sous votre menton.

— C’est la première fois que je vous vois de si près, murmure Merteuil. L’idée que vous me plaisez davantage dans le noir me désole un peu pour vous.

Elle se rapproche. Vous respirez ensemble le même peu d’air chaud entre les rideaux. Il reste entre vos lèvres l’épaisseur de l’éventail.`,
 q('A','Écarter l’éventail d’un geste vif.',go('Il s’ouvre avec fracas. Les domestiques reviennent à la hâte avec six bougies. « Vous voyez ? Déjà, vous me plaisez moins. »',4,-4)),
 test('B','Lui décrire à voix basse ce que vous espérez qu’elle fera de sa bouche.','mys',7,go('« Vous avez omis un détail. » Elle ôte l’éventail et vous mordille la lèvre avant de vous embrasser. « Celui-là. »',16,4,5,['KISS']),go('« Avec un programme si chargé, nous ne serons jamais de retour pour le souper. » Elle vous donne un baiser sur la joue.',5,0)),
 q('C','Poser un baiser sur l’ivoire. Lui laisser le soin de le déplacer.',go('Elle roule l’ivoire sur votre bouche, puis sur la sienne. « Quelle perte en chemin. » Elle prend votre nuque. Le second baiser vous arrive tout entier.',14,6,5,['KISS'])),
 q('D','Lui offrir le bras pour retourner dans la lumière.',go('Elle accepte. Sa main se pose sur votre manche avec une douceur qui vous surprend.',1,9)));
 case 9:{
 const proof=go('Une quittance à laquelle manque la dernière ligne. « J’ai racheté vos lettres à Mlle Louise Marly comme convenu. » La déchirure épouse le bord de la bande collée sur votre billet. La marquise reprend les deux morceaux. « Je reconnais sa façon d’arracher. Il plie toujours le papier vers lui. »',1,9,0,['PROOF'],['Sous le verre, rapprocher les deux bords. La déchirure vaut preuve sans livrer le nom de l’actrice.']);
 return sc('À la table du président','Les trois enveloppes',`Le couvert du président a été mis à part. Près d’une sonnette en argent, son domestique a disposé trois grandes enveloppes où il range les papiers de son maître.

« Les comptes de Vassy. Nous avons le temps d’en ouvrir une, le temps que je sache combien de bouteilles il veut faire monter. »

Merteuil agite la sonnette. Son regard sur vous, elle sourit au valet qui accourt.`,
 q('A','Soulever le rabat des « Dettes acquittées ».',f.HARP?proof:go('Des reçus de fournisseurs, des loyers, les comptes d’une actrice. Il faudrait savoir ce que vous cherchez. Vous refermez l’enveloppe.',2,2)),
 q('B','Feuilleter « Le dernier mot ».',go('Parmi les tarifs d’impression, une vieille feuille de cotisations. Au premier rang des souscripteurs, la marquise elle-même. Vous la lui passez. « J’ai fait pire. »',2,5,0,['LIST'])),
 q('C','Examiner « Affaires de cœur ».',go('Rien que des recettes de cuisine, dont une pour les cœurs d’artichaut. Vous en glissez la copie à Merteuil. Elle la garde.',6,2)),
 test('D','Guetter le premier mouvement du valet lorsque vous approchez la main des papiers.','rus',8,proof,go('Le valet distribue le champagne avec la parfaite indifférence d’un homme que Vassy paie mieux que vous.',0,2),{bonus:f.HARP?2:0,reason:'Quittance identifiée'}));
 }
 case 10:{
 function answer(kept,said){
  if(kept)return go(f.WANT?'« Quelle effronterie », dit la voix. Sous le paravent, une chaussure touche la vôtre. Deux fois.':'« Le défi tient toujours. » Le rire, cette fois, est celui de Merteuil. « Vous avez tenu parole. Venez donc voir ce que ça rapporte. »',10,12,0,['TRUE'],['J’ai dit au salon ce que j’avais annoncé à Merteuil seul à seul.']);
  return go(`Les lecteurs applaudissent. Elle vous rejoint. « ${f.WANT||f.DARE?'Entre nous, c’était '+dance+'. Devant eux, '+said+'.':'Vous m’avez laissé le choix, puis vous avez choisi à ma place.'} Il vous suffit donc d’un peu de public pour changer le texte. »`,0,-16,0,['MASK']);
 }
 return sc('Le second tour','Tout haut',`Les douze lecteurs prennent place en demi-cercle. L’ombre d’une femme se dessine sur les hérons du paravent. La voix pourrait être celle de n’importe laquelle des invitées.

— Nous avons eu la joie de vous voir valser deux fois avec notre hôtesse. À quoi devons-nous ce privilège ?

Vassy attend, le crayon en l’air. Vous avez l’occasion de faire beaucoup d’esprit.`,
 q('A','« Au désir de Madame de Merteuil de vous rendre jaloux. »',answer(false,'une manœuvre')),
 q('B','« Un défi. On discute encore de qui l’a lancé. »',answer(f.DARE,'un défi')),
 q('C','« Pour dix louis, vous comptiez que je danserais une seule fois ? »',go('Le trait fait le tour de la salle. Merteuil fait mine de vous payer au passage. La pièce tombe entre vos pieds.',6,-8,0,['MASK'])),
 q('D','« J’en avais envie. Et je voudrais déjà la troisième. »',answer(f.WANT,'une envie')));
 }
 case 11:{
 const triumph=(text,a,c,...flags)=>({...go(text,a,c,0,flags),win:true});
 return sc('Le Cercle du dernier mot','La lecture',`Vassy remet son lorgnon pour la lecture qui doit décider de l’impression. Sa voix fléchit délicieusement sur votre prénom.

— « Je donnerais cher pour une heure avec vous. Dix louis y ont suffi. » Si personne n’a rien à ajouter…

${f.PROOF?'Dans votre main, le haut de la quittance. On y lit très clairement le nom de l’actrice et la mention de ses relations avec Vassy.':'Le porteur de l’imprimeur s’impatiente dans le vestibule. Vous n’avez aucune preuve en main.'}

Un mot de vous et le domestique retire la plaque de verre.`,
 q('A','Livrer au Cercle le nom de l’actrice et le prix des lettres de Vassy.',triumph('Vassy perd sa présidence, l’impression est annulée. On se dispute déjà le nom de l’actrice pour le prochain numéro. « Vous avez un avenir dans cette maison », dit la marquise. Elle retire sa main.',0,-24,'SOLD'),need(f.PROOF,'Le haut de la quittance')),
 q('B','Réclamer que le Cercle se prononce sur la valeur littéraire du billet.',go('Le billet est reçu par onze voix contre une. La douzième personne aurait préféré « vingt louis » pour la cadence. Le porteur s’en va avec la copie.',4,0)),
 q('C','Recouvrir les noms. Ajuster les deux bords sous le verre devant les douze.',triumph('Le dernier morceau rejoint la quittance de Vassy. Il tend le bras trop tard. Afin de sauver le secret de ses amours, il avoue avoir fait le collage et donne l’ordre de détruire les copies. La marquise vous laisse le plaisir de les compter.',4,10,'GLASS'),need(f.PROOF,'Les deux morceaux')),
 test('D','Feindre d’avoir convoqué un expert en faux et le faire annoncer.','aud',8,triumph('« Une plaisanterie de salon ! » crie Vassy, qui arrache lui-même la bande de papier. Les lecteurs font remettre les douze exemplaires au feu. Vous félicitez le valet pour son entrée.',9,4,'BLUFF'),go('« Faites entrer ce monsieur. » Le porteur attend une minute, puis s’en va. Demain, deux cents exemplaires de votre billet sortiront des presses.',0,-2),{higher:true,bonus:f.HARP?1:0,reason:'Papier reconnu'}));
 }
 case 12:return sc('Devant la cheminée','La part de la marquise',`${r.won?'Une odeur de papier brûlé se mêle au parfum des dames sur le départ.':'Demain, tout Paris saura ce que coûte une heure de votre compagnie. La marquise propose de doubler vos prix.'}

« ${f.LIST?'Vous avez vu mon nom en tête des souscriptions.':'C’est moi qui ai payé la première impression.'} J’ai fourni la première lettre aussi. Une femme qui avait eu le mauvais goût de me plaindre en société. Son amant l’a quittée dans la semaine. J’en ai ri à m’en rendre malade. »

Elle vous tend un pli intact, tiré de son corsage.

— Je lui ai écrit depuis. Cette lettre-là, je n’ai jamais réussi à la faire partir.`,
 q('A','« Si elle ne vous pardonnait jamais, voudriez-vous encore qu’elle la reçoive ? »',go('Elle reste si longtemps sans répondre que vous faites un pas vers la porte. « Oui. » Elle vous rattrape par la manche. « Cette lettre, c’est la seule où je ne demande pas de réponse. »',4,13,6,['LETTER'],[secret])),
 q('B','La rassurer. Cette femme l’avait certainement mérité.',go('« Vous dites cela pour m’absoudre ou pour me plaire ? » Elle attend un peu. « Je crains que le calcul ne soit mauvais dans les deux cas. »',0,-7)),
 q('C','Lui proposer de porter son pli sur-le-champ.',go('« Merci. » Elle vous raccompagne à la porte, puis se ravise et reprend le pli. « Cette démarche-là, il faudra que je la fasse seule. »',2,6)),
 test('D','Lui confier une cruauté que vous vous êtes longtemps racontée comme un bon mot.','emp',7,go('« Je vous plais encore ? » Ce qu’il vous coûte de lui retourner la question lui arrache un « oui » presque furieux. Elle vous dit tout bas ce qu’elle espère de la lettre. Aucune réponse.',9,10,6,['LETTER'],[secret]),go('Vous arrangez un peu la fin. « J’aimais mieux votre premier mouvement. » Elle remet le pli près de son cœur.',0,1)));
 case 13:return sc('Le jardin d’hiver','Un usage de la main gauche',`Les camélias blancs ont pris sur leurs feuilles la buée des vitres. La marquise enlève un gant avec les dents.

${f.KISS?'« J’en ai assez de voir cet éventail profiter de tout. » Elle l’abandonne sur le bord de la vasque. Son pouce, enfin nu, essuie à la commissure de vos lèvres un peu du rouge qu’elle y a laissé.':'Elle se penche au-dessus de la vasque pour rattraper une épingle.'}

— Vous avez devant vous une femme qui a fait imprimer une lettre d’amour pour le plaisir de nuire à celle qui l’avait écrite. Comment vous y prendriez-vous pour m’en écrire une ?`,
 q('A','« Je signerais d’un nom d’emprunt. »',go('« Voyez comme je vous instruis vite. » Elle vous indique le balcon, où le café vous attend.',5,0)),
 q('B','« Je vous ferais jurer de la brûler. »',go('« Surtout si elle est mauvaise. » Elle souffle un baiser sur le bout de ses doigts.',4,2)),
 q('C','« Je n’écrirais pas. »',go('« Ah… » Elle s’était débarrassée de son gant pour rien. Vous l’aidez à le remettre.',0,4)),
 q('D','Tracer dans sa paume, du bout du doigt, une phrase qui n’exige aucune réponse.',go('Elle vous fait recommencer plus lentement. Cette fois, son pouce suit le vôtre. Au dernier mot, elle referme la main. « Je la garde. »',12,9,0,['PALM']),need(f.LETTER,'Ce qu’elle attend de sa lettre')));
 case 14:{
 const trust=!f.LIE&&!f.MASK&&!f.SOLD;
 const spark=has(5)&&r.a>=55&&!f.SOLD;
 const love=trust&&has(3)&&has(5)&&has(6)&&r.locks.length>=5&&f.TRUE&&r.a>=78&&r.c>=76;
 const rare=love&&r.locks.length===6&&r.a>=92&&r.c>=90&&f.PALM&&f.GLASS&&f.BEAT;
 const hint=f.SOLD?'L’actrice avait-elle consenti à servir de pièce à conviction ?':f.LIE||!f.KEPT?'Devant Vassy, tenez-vous à ce que vous avez demandé aux douze. Le duel et les excuses sont des impasses.':!f.TRUE?'Rappelez-vous ce que vous avez promis de dire à propos de la seconde valse.':!f.GLASS?'Une pointe dans la marge, une harpe à la lumière, une dette déjà payée. Rapprochez les deux bords.':!f.KISS?'Dans la pénombre, l’ivoire a deux faces.':!f.PALM?'Que réclame-t-elle en retour de la lettre qu’elle n’a pas envoyée ?':!f.BEAT?'La valse se joue aussi du bout des doigts.':!has(1)?'Que coûterait une heure avec elle ?':!has(2)?'On peut frapper à une porte qui n’existe pas.':'Dans le jardin, vous lui avez laissé une phrase dans la main. Il lui reste à vous écrire la sienne.';
 const end=(n,endTitle,text,after,privateText)=>({end:n,endTitle,text,epilogue:after+(n<5?'\n\nÀ la relecture · '+hint:''),...(privateText?{privateText}:{})});
 const part=end(1,'Le prix du café','« Je vous dois une belle soirée. » Elle fait sonner une petite cuiller contre sa tasse. Un domestique paraît avec votre manteau.','Le lendemain, une pièce de cuivre roule d’un ourlet de votre manteau. Juste de quoi payer deux cafés. Vous en buvez un. Vous gardez la monnaie.');
 const friend=end(2,'Le comité de lecture','« J’ai besoin d’un avis sur une lettre. D’un avis féroce. Vous auriez une heure jeudi ? »','Vous corrigez pendant trois jeudis le billet le plus difficile de sa vie. Au quatrième, la destinataire vous ouvre elle-même la porte. « Vous tombez bien. J’ai besoin d’un avis féroce sur ma réponse. »');
 const night=end(3,'Une heure, montre en main','« Une heure. » Elle tourne les aiguilles de sa montre jusqu’à ce qu’elles indiquent de nouveau minuit. « Suivez-moi. »','Le soleil est haut quand vous sortez. Les pendules de toute la maison retardent de sept heures. La dernière fois que vous revoyez la marquise, de loin, au théâtre, elle consulte ostensiblement son poignet nu.','Elle vous demande de défaire son collier. Le fermoir cède tout de suite. Vous restez à sa nuque. « Rien ne presse », dites-vous. « Moi, si. » Elle se retourne, saisit votre visage entre ses mains et vous embrasse avec un empressement délicieux. Vous l’attirez à vous par la taille. Sa montre cogne contre le bois du lit. Vous l’entendez tomber sur le tapis. Personne ne songe à la ramasser.');
 const bond=end(4,'La porte de la rue du Bac','« Dix heures, jeudi. L’entrée de service donne rue du Bac. » Elle sourit à votre déception. « C’est par là que je sors. Donnez-moi votre adresse. » Elle vous passe sa bague de cornaline au doigt.','Le jeudi, elle sonne chez vous à neuf heures et demie avec deux brioches encore chaudes et un violent désir de savoir qui vous a écrit de Lyon. Vous la faites languir jusqu’au déjeuner. Elle revient le vendredi.','Elle dénoue d’une main le ruban qui retient ses cheveux. « À quoi pensez-vous ? » Vous lui dites la vérité. Vous aviez imaginé son chignon plus difficile à défaire. Elle éclate de rire contre votre bouche. « Vous comptiez y passer la nuit ? » Vous glissez les mains dans ses cheveux. Elle incline la tête pour vous offrir son cou. Du bout des lèvres, vous suivez la ligne du collier. « Toute la nuit, madame. Si cela vous convient. » Elle fait glisser le ruban entre vos doigts. « Alors recoiffez-moi. Nous allons recommencer. »');
 const star=end(5,'De votre main','Vous tendez la main gauche. Elle y trace un mot, puis deux, puis trois. Vous manquez le quatrième.\n\n« Encore. »\n\nElle recommence. Cette fois, vous lisez. « Je vous aime. Revenez. » Elle vous offre sa bague, le sceau tourné vers la paume. « Pour fermer la lettre. »','Vous apprenez à écrire à deux, en plein dîner, sous la nappe. Un matin vous vous réveillez chez elle avec une phrase entière tracée à l’encre sur l’avant-bras. « Je n’ai pas fermé l’œil, vous m’avez manqué. »\n\nVous la retrouvez dans le jardin d’hiver. « Vous étiez là, protestez-vous. J’étais là. »\n\n« Justement. Vous dormiez. Quelle perte de temps, mon amour. »','Il lui faut deux tentatives pour vous dire tout haut ce qu’elle vient d’écrire. À la seconde, elle vous prie de la regarder. Elle vous embrasse, s’interrompt pour vous dire le quatrième mot, puis vous entraîne dans sa chambre.\n\nDans la glace vous la voyez faire glisser le velours de ses épaules. Elle vous tend la main par-dessus son épaule. « Écrivez-moi ici. » Elle guide votre index au creux de ses reins.\n\nÀ la première lettre, elle ferme les yeux. À la seconde, elle s’appuie contre vous. Vous finissez le mot du bout des lèvres, dans sa nuque.\n\n« Oui », répète-t-elle. Puis, plus bas, « Voilà bien la première fois que je regrette que ce mot soit si court. »');
 const soft=f.SOLD||r.c<38?part:friend;
 return sc('Sur le balcon · À l’aube','La seconde heure',`Deux tasses. Entre les deux, la bague de cornaline. En bas, dans la rue, on décharge des cageots de poires.

${f.SOLD?'« L’actrice s’appelle Louise. Je l’aimais bien. » Elle vous sert sans vous regarder.':f.LIE?'« Vous savez, j’ai une assez bonne mémoire. Même quand je préférerais ne pas en avoir. »':f.MASK?'« Dès qu’il y a un public, vous devenez une autre personne. Laquelle vient de me rejoindre ? »':f.PALM?'Elle garde sa main gauche fermée, jusque pour verser le café.':f.HOUR?'« Il me semble que vous deviez marchander une seconde heure. »':'Elle vous sert le café. Pour la première fois de la soirée, elle a l’air de manquer de conversation.'}

— Si je vous écrivais maintenant, que me demanderiez-vous ?`,
 q('A','« Une heure encore. Nous en resterons là. »',spark?night:soft),
 q('B','Tendre votre paume. « Prenez votre temps. J’écris encore très mal. »',rare?star:love?bond:soft,need(f.PALM,'Une lettre sans encre')),
 q('C','« Rien. » La remercier pour le café et prendre congé.',part),
 q('D','« La place de votre plus sévère critique. »',soft),
 q('E','« Un rendez-vous jeudi. J’aimerais vous connaître en plein jour. »',love?bond:soft));
 }
 default:throw Error('Scène inconnue dans La lettre de trop.');
 }
}
