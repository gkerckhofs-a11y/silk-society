'use strict';
// Silk Society — La Chambre au levant
function heathcliffScene(r,p){
 const i=+r.scene.slice(1), f=r.flags, has=n=>r.locks.includes(n);
 const id=n=>'H'+String(n).padStart(2,'0');
 const sc=(timeLabel,title,body,...choices)=>({timeLabel,title,body,art:id(i),choices:choices.filter(Boolean)});
 const go=(text,a=0,c=0,key=0,flags=[],clues=[],next=i+1)=>({next:id(next),text,a,c,locks:key?[key]:[],flags,clues});
 const q=(id,label,ok,more={})=>({id,label,ok,...more});
 const test=(id,label,stat,dc,ok,fail,more={})=>q(id,label,ok,{stat,dc,fail,confidence:stat==='emp',imageTest:stat==='int',...more});
 const free=(cond,why)=>({locked:cond?false:why});
 const yarn='Une tresse de crins noirs passe sous le rebord de la fenêtre.';
 const gallop='Sur la lande, il laisse quatre longueurs d’avance. Il déteste qu’on les lui rende.';
 const signal='Deux coups pour « Tu dors ? ». Un seul en retour pour « Pas encore ».';
 const invitation='Catherine demande à la prochaine personne qui occupera sa chambre de rendre sa liberté au prisonnier avant le lever du soleil.';
 const toy='Le petit cheval de bois porte une bride rouge. Le mors actionne sa tête par un levier.';
 const wager='Si vous parvenez à le faire rire deux fois, il vous doit une journée de son temps.';
 const warmth=f.KISS?'Le souvenir du baiser vous revient à la seconde où son regard descend vers votre bouche.':f.NEAR?'Il reste entre vos paumes un peu de la chaleur de sa nuque.':'Sa voix a perdu le ton de défi qu’il prenait avec vous à l’auberge.';
 switch(i){
 case 0:return sc('Yorkshire · Quatre heures','La mauvaise adresse',`Une main saisit la bride de votre cheval à la sortie de l’auberge.

Vous reconnaissez l’homme qui vous a disputé la jument grise à la foire, mardi dernier. Il avait poussé les enchères très au-delà du raisonnable, avant de se retirer sur cette remarque de votre part : « Pour ce prix-là, j’espère qu’elle sait aussi faire vos comptes. »

La jument est à vous. Vous n’avez jamais su le nom de l’homme. Vous pourriez pourtant dessiner de mémoire la courbe de sa bouche. Elle a failli vous coûter vingt guinées de plus.

— Heathcliff, dit-il. Vous avez reçu une lettre de Catherine Earnshaw ce matin. La chambre dont elle vous parle est chez moi.

Le papier craque dans votre poche. Cette inconnue vous invite à passer la nuit dans son lit. Si vous entendez frapper deux coups, vous devez libérer un prisonnier avant l’aube.

— Comment le savez-vous ?

— Je vous l’ai envoyée.

Il lâche la bride. Au-dessus du toit de l’auberge, le ciel est couleur d’étain.

— Elle est morte depuis dix-sept ans.`,
 q('A','« Dix-sept ans. La poste de ce pays est épouvantable. »',go('Il a un bref rire de gorge. « Faites-moi rire une seconde fois et je vous donne une journée entière de mon temps. » Vous exigez un témoin. Il désigne la jument.',12,4,1,['BET'],[wager])),
 q('B','« Et vous avez dû perdre un fameux pari pour accepter de faire le facteur. »',go('Son rire surprend la jument. Il lui caresse le chanfrein. « Je vais en faire un autre. Si vous arrivez à me faire rire deux fois dans la même journée, la prochaine vous appartient. Voilà déjà un rire. »',14,4,1,['BET'],[wager])),
 test('C','Faire pivoter la jument pour l’obliger à dire pourquoi il vous a choisi.','aud',6,go('« Mardi, quand j’ai enchéri, vous m’avez regardé comme on regarde un imbécile. Je vais avoir besoin de ce regard ce soir. »',10,7,1),go('La jument lui présente docilement son autre flanc. « Le dressage est en supplément. »',2,1)));
 case 1:return sc('Sous le porche','Une promesse de morte',`Vous ressortez la lettre de votre poche. L’enveloppe extérieure porte le nom de votre Maison. À l’intérieur, un billet jauni, une branche de bruyère sèche et un ruban couleur de prune.

« À qui dormira après moi dans la chambre au levant.

Je vous invite à passer une nuit dans mon lit. Si vous entendez frapper deux coups, je vous en prie, rendez sa liberté au prisonnier avant le lever du soleil. J’aurais dû le faire moi-même.

Catherine Earnshaw. »

« On a trouvé ce billet en réparant le lit, explique Heathcliff. Depuis trois nuits, on frappe. J’ai fait fouiller la maison de la cave au toit. Demain, au premier jour, les hommes viendront démonter la chambre. Ce soir, j’aimerais que quelqu’un d’autre écoute. »

« Mardi, vous avez été la seule personne de la foire à oser me tenir tête. Je compte sur vous pour recommencer. »`,
 q('A','« Pourquoi ne pas écouter avec moi ? »',go('« Il m’arrive d’entendre ce que je désire. Vous, vous ne la connaissez pas. » Il trace sur le revers de l’enveloppe le chemin des Hauts de Hurlevent.',6,9,0,['LISTEN'],[invitation,'Heathcliff se méfie des réponses qu’il a trop envie d’entendre.'])),
 q('B','« Et si c’était elle qui frappait ? »',go('Il saisit le pommeau de sa selle. « Alors vous lui direz que je suis ici. » Vous n’aviez encore jamais vu une main trembler de cette façon.',3,5,0,['GHOST'],[invitation])),
 q('C','Examiner le ruban à travers une lentille.',go('Des crins noirs sont pris dans le nœud. « Une cavalière ? » Il répond avec une fierté soudaine. « On n’a jamais pu lui faire prendre un chemin. »',5,5,0,['HAIR'],[invitation,'Le nœud du ruban contient quelques crins noirs.']),free(p.access==='monocle'||p.house==='Bellamy','Monocle ou lunette de Bellamy')));
 case 2:return sc('Sur la route des Hauts','Quatre longueurs',`La pluie vous rattrape à mi-pente. Un éclair révèle la maison plaquée sur la crête comme un animal qui refuse de céder du terrain.

Heathcliff ramène son grand cheval noir à votre hauteur. Il paraît avoir rajeuni de dix ans depuis que le chemin a disparu sous vos pieds.

« Quatre longueurs d’avance. Le premier à la barrière a le droit de nommer la jument. »

Il a donc remarqué que vous l’appelez encore Madame.`,
 q('A','Prendre vos quatre longueurs. Couper en biais vers la barrière.',go('Le terrain se raffermit sous les sabots de la grise. Vous touchez la barrière d’une main. Une seconde plus tard, sa botte frôle la vôtre. Penché vers vous, le souffle court, il a oublié de retenir sa mèche noire. Vous résistez à l’envie de la lui écarter du front. « Comment l’appelez-vous ? » Vous lui offrez le plaisir de ne pas savoir tout de suite.',14,6,2,['WIN'],[gallop])),
 q('B','Lui rendre son avance par politesse.',go('Il vous distance d’une bonne centaine de pas. « Madame lui va très bien », tranche-t-il devant la barrière. Il n’a pas l’air d’avoir pris beaucoup de plaisir à gagner.',1,1,0,['MADAME'],[gallop])),
 test('C','« Doublez la mise. Si je gagne, je nomme le vôtre aussi. »','aud',7,go('Vous lui prenez la course d’une courte tête. Il attend votre verdict avec une inquiétude exquise. « Pour celui-ci, Monsieur. Pour la grise, nous verrons. »',18,6,2,['WIN','SIR'],[gallop]),go('Le noir franchit la ligne une encolure devant vous. « Madame et Monsieur », décide Heathcliff. « Les voisins vont nous trouver terriblement convenables. »',6,2,0,['MADAME','SIR'],[gallop])),
 q('D','Vérifier le nord et longer le vieux muret à l’est.',go('La boussole vous évite le creux noyé sous la brume. La grise gagne. Il vous réclame le nom promis. Vous lui demandez un délai jusqu’au matin.',12,9,2,['WIN'],[gallop]),free(p.access==='compass','Boussole du fugitif')));
 case 3:return sc('Les Hauts de Hurlevent','Le gardien du seuil',`Un garçon d’écurie prend les chevaux. En ouvrant la porte du logis, Heathcliff intercepte de justesse une énorme bête grise dont les pattes s’appliquent sur votre poitrine.

— Joseph !

Un vieillard au fond de la cuisine lève la tête.

— Lequel de nous deux, monsieur ?

À vos pieds, le chien attend aussi la réponse.`,
 q('A','« Celui qui sait ouvrir une bouteille. »',go('Le vieillard disparaît dans la cave. À la façon dont le maître de maison se mord l’intérieur de la joue, vous comprenez qu’il refuse de vous accorder ce rire à si bon compte.',8,4)),
 q('B','Présenter vos respects au chien. Tendre la main au vieillard.',go('Joseph vous serre la main, très digne. « Il a donné mon nom au chien pour pouvoir me dire de me coucher. » Cette fois, Heathcliff rit pour de bon. Il vous ouvre tout grand la porte.',10,8,0,['LAUGH'])),
 q('C','« Je préférerais que vous le fassiez descendre. »',go('À votre demande, il éloigne aussitôt la bête. « Je n’aime pas davantage que vous qu’on me saute au cou sans présentation. » Il vous débarrasse de votre manteau.',4,8)));
 case 4:return sc('La grande salle','Ce que coûte une nuit',`À la chaleur du feu, la laine de vos habits commence à fumer. Heathcliff vous sert du ragoût dans une assiette fêlée. Il a gardé pour lui celle à laquelle il manque un morceau.

« J’ai quelque chose à vous demander. Si, là-haut, vous entendez une voix… »

Il casse une pomme de terre en deux avec la tranche de son couteau.

« Je veux que vous me répétiez les mots exacts. Même si vous les trouvez cruels. »

${f.BET&&f.LAUGH?'Vous lui rappelez qu’il vous doit une journée. « Oui, répond-il. J’y pensais, justement. »':'Le vent fait gonfler la toile cirée à chaque rafale sous la porte.'}`,
 q('A','« Je vous dirai ce qui pourra vous rendre la paix. »',go('« Comme le médecin qui m’a dit qu’elle n’avait pas souffert ? » Il repose son couteau. Vous finissez le repas en silence.',0,-5,0,['SOOTHE'])),
 test('B','Lui demander ce qu’il craint d’entendre et attendre sans remplir le silence.','emp',7,go('Il vous sert une seconde fois avant de répondre. « Qu’elle est heureuse. Et qu’on la laisse tranquille. » La louche reste suspendue entre vous. « Quelle pauvre créature cela fait de moi. »',8,18,3,['FEAR'],['Il redoute d’apprendre que Catherine est heureuse loin de lui.']),go('Il prend votre silence pour de la gêne. « Excusez-moi. Je ne sais plus très bien recevoir. »',2,2)),
 q('C','« Si je n’entends rien, je vous dirai aussi que je n’ai rien entendu. »',go('« Merci. » C’est à peine audible. Il échange les assiettes pour que vous puissiez prendre le dernier morceau de croûte dorée qu’il a mis de côté.',9,16,3,['TRUTH'],['Il tient à votre parole, même si vous n’avez rien à lui rapporter.'])));
 case 5:return sc('La chambre au levant','Toc. Toc.',`Heathcliff vous laisse une chandelle et descend chercher du bois. On entend encore ses pas quand vous poussez les panneaux du lit clos.

La fenêtre est si près de l’oreiller qu’en rêvant on pourrait se croire dehors.

Deux coups secs.

La flamme vacille. Une branche racle le carreau, mais les coups vous ont semblé venir de plus bas, à hauteur du sommier.

Sous la paume, dans le bois poli, une petite cuvette de la taille d’une jointure.`,
 q('A','Rendre un seul coup au creux du bois.',go('Un pas s’arrête dans l’escalier. Quand Heathcliff paraît, une bûche lui échappe. « Comment avez-vous su quoi répondre ? »',9,8,0,['ANSWER'],['Un seul coup au creux du bois. Heathcliff a reconnu la réponse.'])),
 test('B','Suivre la vibration avec le bout de la chandelle.','int',6,go('Une fente dans la boiserie. Derrière, une tresse se tend et se détend au rythme du vent. Vous appelez Heathcliff et lui montrez votre trouvaille.',3,9,0,['WIRE'],[yarn]),go('Une goutte de cire chaude vous brûle le doigt. Vous jurez assez fort pour précipiter le retour de Heathcliff.',1,0),{bonus:f.HAIR?1:0,reason:'Crins dans le ruban'}),
 q('C','Ouvrir la fenêtre et appeler Catherine.',go('Un vol de corneilles quitte le vieux chêne du jardin. Quand vous vous retournez, Heathcliff se tient dans l’embrasure de la porte, les bras pleins de bois. « Vous aussi, vous avez essayé. »',2,3)),
 p.owned.includes('skiff')&&q('D','Poser le bateau d’argent de Dantès sur le rebord pour le voir bouger.',go('Le petit bateau saute deux fois. Vous le ramassez. Sous le rebord, un fil noir tressé vibre encore. Heathcliff revient juste à temps pour le voir.',4,11,0,['WIRE'],[yarn]),{hint:'Souvenir de Marseille · conservé'}));
 case 6:return sc('Au chevet','La clé aux violettes',`« Deux coups voulaient dire : Tu dors ? Une fois, c’était : Pas encore. Quand on nous punissait, elle couchait ici et moi dans la soupente, de l’autre côté de cette cloison. »

${f.ANSWER?'Il pose un doigt dans le creux du bois où le vôtre vient de se loger.':'Il frappe une seule fois du doigt dans la petite cuvette.'}

En changeant les draps, Joseph a retrouvé un mouchoir brodé de violettes. Heathcliff en dénoue les coins. Une minuscule clé tombe sur la couverture.

« Elle fermait notre coffre dans la cabane du berger. Vous voyez la colline, là-bas ? »

Il reste une heure de jour. Par la vitre, vous voyez l’orage qui s’éloigne.`,
 q('A','Rester pour inspecter les boiseries. La cabane attendra.',go('Vous dégagez le passage d’une tresse de crins. Elle traverse le mur vers le vieux chêne du jardin. Vous y descendez ensemble après la tombée du jour.',1,9,0,['WIRE','STAY'],[signal,yarn],10)),
 q('B','« Emportons la clé. Cette fois, je vous laisse quatre longueurs. »',go('Il vous abandonne la clé. « Vous marchez vite ? » Il est déjà dans l’escalier. À la dernière marche, vous le dépassez.',9,6,0,['KEY'],[signal])),
 q('C','Lui laisser la clé et lui demander de vous conduire là où il allait pour être libre.',go('Il noue le mouchoir autour de la clé et glisse le tout dans son gilet. « Vous allez abîmer vos chaussures. » Le temps de prendre une lanterne, il vous a trouvé des bottes.',5,11,0,['KEY'],[signal])));
 case 7:return sc('La lande','Le royaume des six pas',`Le vent vous plaque les vêtements contre les jambes. Il a suffi de quitter la maison pour que ce grand homme taciturne devienne un guide insupportablement bavard.

Ce talus servait de forteresse. Ces six pas de bruyère étaient un royaume. À la frontière, il fallait déclarer ce qu’on y introduisait de plus précieux.

Il vous barre le chemin d’un bras, les yeux brillants.

« Votre déclaration ? »`,
 q('A','« Un secret. J’ai peur de ce que vous me demandez d’entendre. »',go('Il abaisse la barrière. « Moi aussi. » Sa main vient tenir la vôtre sur les pierres glissantes et ne la lâche pas sur le terrain sec.',8,12,has(3)?0:3,['ADMIT'])),
 q('B','« Votre journée de demain. On me l’a donnée devant témoins. »',go('Il incline la tête. « Voilà qui vaut beaucoup plus que le royaume. Il faudra vous rendre la monnaie. » Il cueille un brin de bruyère et le passe à votre boutonnière.',16,6,has(2)?0:2,['DAY']),free(f.BET&&f.LAUGH,'Faire rire Heathcliff deux fois')),
 test('C','Le défier de fouiller vos poches sans y trouver son propre bien.','mys',6,go('Vous ouvrez la main sur un petit caillou de sa lande. « Une pierre de mon royaume ? Et dire que j’allais vous laisser passer. » Il la remplace par de la bruyère.',13,5,has(2)?0:2,['STONE']),go('« Je n’irai pas mettre les mains dans vos poches sur la foi d’une énigme. » Il vous laisse franchir la frontière.',3,0)),
 q('D','« Un peu de temps. J’aimerais en perdre avec vous. »',go('Il vous fait traverser son royaume deux fois. La seconde, vous marchez tellement lentement que le soleil a disparu lorsque vous atteignez la cabane.',10,7)));
 case 8:return sc('La cabane du berger','Le livre des lois',`La clé tourne encore. Dans le vieux coffre, un roi d’échecs décapité, deux plumes de geai et un cahier intitulé « Lois du royaume et punitions pour Joseph ».

À la dernière page, Catherine a dessiné trois choses. Une balançoire. Un cheval à bride rouge. Un rectangle traversé par deux diagonales.

« C’est la dernière chose qu’elle a dessinée ici. Après, je suis parti. Quand je suis revenu, elle était mariée. »

Il vous passe la lanterne et s’accroupit pour faire du feu. La pluie recommence à tomber.`,
 q('A','Faire tourner la page. Regarder les trois dessins de droite à gauche.',go('Le rectangle devient la fenêtre de la chambre. Du cheval à la balançoire, une ligne très fine court sous les dessins. Au revers de la page, deux petits coups de plume ont percé le museau de l’animal.',3,10,4,['PLAN'],['La fenêtre, le cheval à bride rouge et la balançoire sont reliés sur le dessin.'])),
 q('B','Lire les punitions prévues pour Joseph.',go('« Pour avoir brûlé le pouding, Joseph sera pendu par son pantalon. » Heathcliff rit à en renverser la boîte d’amadou. « On a essayé. Il était dedans. »'+(f.BET&&!f.LAUGH?' Vous levez deux doigts. Il contemple sa botte. « La jument n’a rien entendu. »':''),12,4,0,['LAUGH'],['Le dessin de Catherine associe une balançoire et un cheval à bride rouge.'])),
 test('C','Regarder la page en transparence devant la lanterne.','int',7,go('Une phrase est lisible à travers les dessins. « Avec le cheval, je pourrai l’appeler du jardin. » Il vous aide à recopier le dessin.',6,12,4,['PLAN','CALL'],['Le cheval servait à transmettre un appel depuis le jardin.']),go('Une goutte d’eau tombe du toit, en plein sur la page. Vous sauvez le cahier de justesse.',0,2)));
 case 9:return sc('Près du feu','Une seule ressemblance',`La pluie tambourine sur les dalles du toit. Heathcliff a étendu son manteau sur vos épaules. Un filet d’eau court dans son cou et se perd entre les bords de sa chemise. La toile mouillée épouse ses épaules, le relief de sa poitrine. Il approche une bûche du feu. La manche fume un peu.

« Il y a quelque chose que vous faites comme elle. »

Il s’interrompt à votre regard.

« Vous ne me laissez jamais finir mes phrases. »

Vous avez effectivement la bouche ouverte. Il en sourit. Votre main est tout près de sa nuque. Pour la première fois, vous avez envie de savoir ce qu’il ferait si vous l’y posiez.`,
 q('A','« Dites-moi quelque chose que je fais comme personne. »',go('« Vous traitez votre jument avec une politesse que vous me refusez absolument. Et vous regardez ma bouche chaque fois que je dis le mot royaume. » Il attend votre geste. Vous posez la main sur sa nuque. Il y appuie lentement tout le poids de sa tête. Puis, les lèvres contre votre poignet, il répète tout bas le mot « royaume ».',17,9,5,['NEAR'])),
 q('B','« Fermez les yeux, si cela vous aide à la revoir. »',go('Il s’écarte. « Je vous ai déjà demandé beaucoup. Je ne demanderai jamais cela. » Il vous laisse la place la plus chaude.',0,-10,0,['DOUBLE'])),
 test('C','« J’aimerais vous embrasser. Vous pouvez finir votre phrase avant. »','cha',7,go('« J’ai fini. » Il vous regarde venir. Le premier baiser a le goût de la pluie. Au second, son manteau glisse de vos épaules. Ni l’un ni l’autre ne songe à le relever.',21,6,5,['KISS']),go('Il avance la main, hésite et rabat le manteau sur vos épaules. « Je n’en suis pas encore capable. » Vous restez à côté de lui jusqu’à la fin de l’averse.',4,5)),
 q('D','Se rapprocher du feu et lui faire une place.',go('Vous vous réchauffez les mains à la même flamme. Il vous raconte la première fois qu’il a vu la mer. Vous le faites répéter, tant vous aimez l’entendre dire « l’horizon ».',6,10)));
 case 10:return sc('Dans le jardin','Le troisième passager',`${f.STAY?'La tresse vous mène au chêne qui touche presque la maison.':'Le feu éteint, vous enfermez le cahier dans le coffre et reprenez le chemin des Hauts. Au jardin, Heathcliff s’arrête devant le chêne qui touche presque la maison.'}

Une balançoire vide se balance sous la branche basse. À chacune de ses courses, quelque chose luit dans les feuilles. Le chien Joseph aboie sous la fenêtre de la chambre.

Son homonyme sort de la remise, une scie à la main.

« Si c’est le bruit qui vous gêne, je peux la décrocher aussi vite que je l’ai remise. Trois soirs qu’elle est là, trois soirs que le chien ne dort pas. »`,
 q('A','La décrocher et écouter ce qui se passe.',go('Pendant une longue minute, le silence tient. Joseph vous montre une tresse coincée dans la boucle de la corde. « J’ai dû l’attraper en la remontant. » Il détache la tresse et vous laisse l’examiner.',2,7,0,['WIRE','STILL'],[yarn,'Une fois la balançoire décrochée, le bruit cesse.'])),
 q('B','Envoyer Heathcliff dans la chambre. Donner deux élans à la balançoire, attendre, puis un seul.',go('Au deuxième étage, le battant s’ouvre. « Deux fois. Puis une. » Il vous regarde dans le clair de lune avec une expression si nue que vous avez un instant honte de votre victoire. Vous repérez un lien de crin pris dans la corde et le dégagez.',4,12,0,['WIRE','TRIAL'],[yarn,'Vos mouvements dans le jardin commandent les coups dans la chambre.'])),
 test('C','Repérer ce qui brille en grimpant dans le chêne.','aud',7,go('Un anneau de cuivre guide une tresse depuis la balançoire jusqu’au mur. Vous la détachez. En bas, Heathcliff vous tend les bras. Vous visez juste.',12,5,0,['WIRE','TRIAL','CLIMB'],[yarn,'La balançoire actionne un mécanisme caché dans le mur.']),go('La branche craque. Vous redescendez avec un accroc à la manche et l’interdiction formelle de remonter par un Joseph qui tient à son arbre.',2,2),{bonus:f.PLAN?2:0,reason:'Dessin du coffre'}));
 case 11:{
 const solve=(text)=>({...go(text,5,12,4,['FREE'],[toy,'Le mouvement de la balançoire faisait cogner le cheval. Le vieux lien de crin est défait.']),win:true});
 return sc('La chambre au levant','Le prisonnier',`${f.TRIAL&&!f.CLIMB?'Vous retrouvez Heathcliff près du lit':'Vous remontez ensemble à la chambre'}. Sous le rebord de la fenêtre, à l’endroit où le bois est usé, une planche coulisse.

Derrière elle, coincé depuis des années dans une boîte trop petite pour lui, un cheval de bois au museau écaillé.

« C’était le mien. Je l’avais taillé avec un couteau volé à la cuisine. Quand je suis parti, elle a dû le cacher ici. »

Il essaie de le soulever. La bride rouge se tend dangereusement. ${f.WIRE?'Même avec du mou du côté du jardin, un second nœud la retient au fond de la boîte.':''}

${f.PLAN?'Vous revoyez le trait de plume qui reliait le cheval à la fenêtre.':f.WIRE?'Un fil noir disparaît sous la bride.':'Une rafale secoue le vieux chêne. Le cheval incline la tête.'}`,
 q('A','Tirer le jouet d’un coup sec.',go('Une pièce casse. Le cheval est libre, un petit ressort pend à son mors. « J’aurais voulu savoir comment elle avait fait. » Il couche le jouet sur le rebord.',1,-4,0,['BROKEN'],['Une petite pièce de métal était fixée au mors.'])),
 q('B','Donner du jeu à la bride, dégager la tresse puis la tirer à la main.',solve('Au premier mouvement, le cheval salue. Au second, son museau heurte la planche. Toc. Toc. Heathcliff vous prend le fil des mains et le fait jouer une dernière fois. « Elle m’appelait du jardin. Croyez-vous qu’elle a continué après mon départ ? » Vous libérez le cheval et le lui rendez.'),free(f.WIRE||f.PLAN,'Suivre le crin ou comprendre le dessin')),
 test('C','Démonter le socle à la lumière de la bougie.','int',7,solve('Sous le socle, un levier de cuivre relie le mors à une tresse qui court vers la balançoire. Vous dégagez le mors. Le museau de bois frappe deux fois. Heathcliff sourit. « Elle avait donc trouvé comment m’appeler du jardin. »'),go('Une vis refuse de tourner. Vous replacez la planche. « Nous aurons encore la lumière du jour pour en venir à bout. »',0,4,0,['SHUT']),{bonus:p.access==='watch'?2:0,reason:'Montre à secret'}),
 q('D','Lui proposer de laisser la cache ouverte jusqu’au matin.',go('« J’ai attendu dix-sept ans. » Il laisse la planche contre le mur. « Je peux bien attendre le jour. »',2,5,0,['SHUT'])));
 }
 case 12:return sc('Aux premières gelées','Une main sur le verre',`${r.won?'Heathcliff a posé le cheval sur la table. Le vent se lève et, pour la première fois depuis trois nuits, rien ne répond.':f.BROKEN?'Le morceau de métal tourne entre ses doigts. Puis il le dépose à côté du cheval.':'Le cheval attend dans sa cache. Vous avez coincé le battant pour ne plus entendre la branche.'}

Les heures passent. Dans la cour, le garçon d’écurie commence à remuer la paille.

Trois coups sur le carreau.

Trois, cette fois. Au-dessus du lit.

Heathcliff pose la main à plat sur le verre. De l’autre côté, dans la buée, vous croiriez distinguer une main bien plus petite. Le temps de vous approcher, il n’y a plus que la sienne.

« Qu’est-ce que vous avez entendu ? »`,
 q('A','« Elle vient vous dire que vous êtes libre. »',go('Il presse le front contre le verre. « Vous ne connaissez même pas sa voix. » Vous regrettez tout à coup d’avoir voulu lui épargner le doute.',0,-10,0,['LIE'])),
 q('B','« Trois coups. J’aimerais pouvoir vous en dire davantage. »',go('« Ce qui me fait peur, reprend-il, c’est que j’ai passé l’après-midi à vouloir que vous restiez. Et que j’ai oublié de lui demander pardon. » Sa main quitte la fenêtre. Vous lui donnez la vôtre.',10,17,6,['NOW'])),
 q('C','« J’ai cru voir une main. Maintenant, j’ai peur de vous avoir donné de l’espoir. »',go('« J’en ai assez pour deux, allez. » Il vous montre l’endroit où s’est posée sa paume. « Laissez-moi espérer autre chose, cette fois. »',10,14,6,['NOW'])),
 test('D','Lui demander ce qu’il répondrait à un troisième coup.','emp',8,go('« Rentre, il fait froid. » Son rire se brise au milieu du dernier mot. Vous l’enveloppez de sa couverture. Il fait une place pour vous.',13,14,6,['NOW']),go('Il baisse la main. « Je ne sais pas. » Un long instant, il écoute encore.',2,1)));
 case 13:return sc('Sur le seuil','Deux chambres',`Heathcliff a allumé la lampe. Il quitte la chambre au levant, s’arrête sur le seuil et vous regarde.

« En face, il y a une chambre avec une serrure qui tient et des draps qui sentent le savon. Je voudrais vous y conduire. »

${warmth}

Il ajoute : « Si je vous raccompagne, dites-moi à quel endroit vous voulez que je m’arrête. Une fois là, je vous préviens, je serai fort lent à vous souhaiter bonne nuit. »`,
 q('A','« À la porte. Après, ce sera à moi de vous inviter. »',go('Il vous précède jusqu’à la porte et vous remet la lampe. Puis il recule d’un pas. Vous découvrez le plaisir extraordinaire de lui faire franchir ce pas simplement en prononçant son nom.',13,12,5,['INVITE'])),
 q('B','« Restez sur le palier. J’aimerais un baiser avant de décider. »',go('« Oui. » Sa main remonte le long de votre joue. Vous sentez son souffle, puis sa bouche. Il obéit si exactement à votre souhait qu’en reculant vous vous retrouvez à lui tenir le col.',18,6,5,['INVITE'])),
 q('C','« À la cuisine. J’ai faim et je compte sur vous pour le pain grillé. »',go('Il descend devant vous. Deux tranches brûlent avant qu’il comprenne comment régler la grille. « Si cette maison a encore des secrets, Joseph les connaît tous. »',7,12,0,['TOAST'])),
 q('D','« Ici. J’aimerais finir la nuit sans compagnie. »',go('Il vous remet la lampe. Quand vous descendez au lever du jour, on a fait sécher vos bottes et brosser votre manteau.',0,6,0,['ALONE'])));
 case 14:{
 const love=has(3)&&has(5)&&has(6)&&r.a>=70&&r.c>=60&&!f.LIE&&!f.DOUBLE;
 const rare=love&&r.locks.length===6&&r.a>=90&&r.c>=75&&r.won&&f.BET&&f.LAUGH;
 const end=(end,endTitle,text,epilogue,privateText)=>({end,endTitle,text,epilogue,...(privateText?{privateText}:{})});
 const part=end(1,'Le chemin de la Grange','« Je vous souhaite bon voyage. » Il selle lui-même la grise. Quand vous passez la barrière, il a déjà tourné le dos.','À l’auberge, le garçon vous demande si les Hauts sont hantés. Vous lui répondez que certains vivants y font beaucoup plus de bruit que les morts.');
 const friend=end(2,'Deux chevaux de front','« Je vous accompagnerai jusqu’au croisement. » Il le dépasse de trois bons milles.','L’hiver suivant, quand une jument de son écurie refuse de manger, c’est vous qu’il fait venir. Il envoie une lettre de quatre pages. Deux lignes concernent la jument.');
 const silk='Dans la chambre d’en face, vous lui retirez un à un les brins de paille accrochés à sa chemise. Il s’impatiente au troisième. « Il y en a encore beaucoup ? » Vous lui en montrez un que vous gardiez dans la main.\n\n« Vous trichez. »\n\nLe sourire est encore sur ses lèvres quand elles rencontrent les vôtres. Il pose votre main sur sa poitrine, là où le cœur lutte à grands coups contre la toile blanche. Vous défaites le premier bouton et, les yeux dans les siens, vous attendez qu’il vous demande le suivant.';
 const night=end(3,'Avant que le coq chante','« Rien que cette heure. » Il pose la lampe sur la table de chevet. Vous fermez la porte vous-même.','Vous partez dès le lever du soleil. De la poche de votre manteau tombe un très long brin de paille. Vous le glissez dans la lettre de Catherine.',silk);
 const bond=end(4,'La barrière basse','« Demain. À quatre heures. Et vous n’aurez que deux longueurs d’avance. » Il glisse un brin de bruyère dans votre main et referme vos doigts dessus.', 'Demain, il est à la barrière dès trois heures. Vous le savez avec certitude parce que vous y êtes depuis deux heures et demie.',f.INVITE?'Vous lui ouvrez la porte. Une boucle encore humide lui tombe sur l’œil. Quand vous l’écartez, il tourne la tête pour embrasser votre paume. « Je sais ce que vous faites. » Vous relevez le menton. « Et que fais-je ? »\n\n« Vous prenez de l’avance. »\n\nVous reculez de deux pas dans la chambre, la main tendue vers lui. Il la prend. Le baiser qui suit vous apprend à quelle vitesse Heathcliff est capable de vous rattraper.':undefined);
 const star=end(5,'Un jour à nous','Il vous regarde comme si vous veniez de lui proposer quelque chose d’effroyable. « Une journée entière ? »\n\n« J’ai un témoin. Une jument grise. »\n\nSon rire vous parvient avant ses bras. « Alors il va falloir que je trouve un moyen de vous faire rire aussi. Je veux celle d’après. »', 'Trois mois plus tard, il pleut dans la chambre au levant. Vous faites venir un couvreur. Il trouve près de la gouttière une longue branche fourchue qui heurte le carreau par grand vent.\n\n« Combien de coups ? » demande le couvreur.\n\n« Trois », répondez-vous ensemble.\n\nVous ne saurez jamais pourquoi vous avez ri si longtemps. Il vous reste encore de la bruyère, pressée entre les pages du livre des lois.',f.INVITE?'À votre invitation, il entre enfin. Il garde une main à plat contre la porte, tout près de votre joue. Sous la chemise entrouverte, vous voyez son ventre se creuser à chaque souffle. « Est-ce que vous avez encore peur ? »\n\n« Oui. Que vous ne me demandiez qu’un jour. »\n\nVous l’attirez contre vous. Vos doigts trouvent le creux de ses reins sous la toile chaude. Il frémit si fort que le loquet tremble derrière vous. Quand vous desserrez les bras, il vous retient d’un mot, à l’oreille.\n\n« Demain. »\n\nVous réclamez le surlendemain, puis le jour qui suit. Au cinquième baiser, il vous offre tout l’été.':undefined);
 return sc('Aux premières lueurs','La journée qui vient',`${f.TOAST?'Assis à la table de la cuisine, il partage avec vous la seule tranche qui ait survécu.':f.ALONE?'Vous le retrouvez dans la cour. Il n’a pas dormi.':'Il attend votre décision à la porte de la chambre d’en face.'}

Le premier rayon de soleil effleure le haut du mur. Les hommes arrivent avec leurs outils. ${f.WIN?'Dans la cour, votre jument hennit. « Sa Majesté », décidez-vous enfin. « Je vais l’appeler Sa Majesté. »':''}

${r.won?'« La chambre reste, leur lance Heathcliff. J’ai un cheval à remettre sur ses pieds. »':'« Attendez-moi en bas, dit-il aux ouvriers. Ne touchez encore à rien. »'}

Il se tourne vers vous. « Et maintenant, qu’est-ce qu’on fait ? »`,
 q('A','« Je pars. Merci de m’avoir cru capable de vous aider. »',part),
 q('B','« J’aimerais une heure avec vous. Et que nous en restions là. »',f.INVITE&&r.a>=48&&r.c>=35?night:friend,free(f.INVITE,'Une invitation dans la chambre d’en face')),
 q('C','« Une autre course, demain. Sans autre enjeu que de nous revoir. »',love?bond:r.c>=32?friend:part),
 q('D','« Je réclame ma journée. Nous allons apprendre à la jument à faire vos comptes. »',rare?star:love?{...bond,text:'« Très bien. Je vous dois aujourd’hui. Pour demain, que diriez-vous d’une course ? » Il glisse un brin de bruyère dans votre main. « Quatre heures, à la barrière. »'}:{...friend,text:'« Chose promise. » Vous passez la journée aux écuries, à dresser la jument. À la tombée du soir il vous escorte bien au-delà du croisement.'},free(f.BET&&f.LAUGH,'Faire rire Heathcliff deux fois')),
 q('E','« Si elle frappait maintenant, vous me choisiriez, moi ? »',{...part,text:'« Je vous aurais choisi pour ce que vous faites quand elle frappe. Pourquoi me demandez-vous de choisir contre elle ? » '+part.text}));
 }
 }
}
