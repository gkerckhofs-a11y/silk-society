// Les dix visages du lys. Chapter IDs are permanent, even when titles change.
const episode52={series:'lys',episode:1,count:10,price:120,
 name:'Milady de Winter',short:'Milady',gender:'women',place:'Paris',setting:'L’atelier du passage des Panoramas',
 portrait:'W00',shelf:'sagas',gift:'Wlys',grade:'Difficile',difficulty:'4/5',
 title:'La morte a bougé',
 hint:'Sur votre méridienne, une morte vous fait un clin d’œil. À minuit, sa photo fera de votre apprentie une meurtrière.',
 quote:'J’ai une faveur à vous demander. Si je meurs à nouveau ce soir, tâchez de me trouver un meilleur profil.',
 note:'Milady de Winter, 34 ans, espionne du cardinal de Richelieu. Une aventure originale librement inspirée des Trois Mousquetaires d’Alexandre Dumas.'};
const gift52=['Le lys à charnière',0,'access',{rus:1,emp:1},'La broche de Milady s’ouvre sur un minuscule miroir. Au revers, deux mots gravés. « Sans retouche. »'];
// Only a solved case AND its closing choice open the next purchase.
// A permanent, per-episode record keeps failed replays from revoking progress.
function eligible52(p,n,series='lys'){
 const count=series==='lys'?episode52.count:series==='indocile'?episode54.count:series==='orimara'?episode55.count:0;
 if(!p||!Number.isInteger(n)||n<1||n>count)return false;
 for(let k=1;k<n;k++){
  const prior=series==='indocile'&&k===1?prior54(p):series==='orimara'&&k===1?prior55(p):p.solved52?.[series]?.[k];
  if(prior?.exposed!==true)return false
 }
 return true
}
function hasPass52(p,s=episode52){
 return eligible52(p,s.episode,s.series)&&p.episodes52?.[s.series]?.[s.episode]===true
}
function buyPass52(p,id='W'){
 const s=Object.hasOwn(stories,id)&&stories[id];
 if(!s||s.shelf!=='sagas'||!eligible52(p,s.episode,s.series))return false;
 if(hasPass52(p,s))return true;
 if(!Number.isSafeInteger(p.coins)||p.coins<s.price||!Number.isSafeInteger(s.price)||s.price<=0)return false;
 const library=p.episodes52??={},series=library[s.series]??={};
 pay(p,-s.price,s.short+' · Épisode '+s.episode+' · '+s.title);
 series[s.episode]=true;
 return true
}
// Keep the most recent complete reading, including during an unfinished replay.
// The first heart and the five archived endings stay independent of this record.
function remember52(p,r){
 const f=r.flags;
 const record={episode:1,ending:r.end.end,exposed:!!r.won,
  evidence:f.PRESS?'printer':f.GLASS?'window':'none',
  firstAlly:f.ROSE?'rose':'courier',roseNamed:!!f.BYLINE,contact:r.end.contact||null,
  portrait:f.SIGNED?'signed':f.RETURNED?'returned':'unsaved',
  promise:!!f.VOW,trust:r.c,desire:r.a,friendship:!!f.PALS||r.end.end===2};
 (p.continuity52??={}).lys=record;
 if(r.won&&r.end.contact){
  const cases=p.solved52??={};
  (cases.lys??={})[1]={...record}
 }
}
function miladyScene(r,p){
 const i=Number(r.scene.slice(1)), f=r.flags, has=n=>r.locks.includes(n);
 const id=n=>'W'+String(n).padStart(2,'0');
 const sc=(timeLabel,title,body,...choices)=>({timeLabel,title,art:i===14&&!f.PUBLIC?'W14b':id(i),body:body.filter(Boolean).join('\n\n'),choices});
 const go=(text,a=0,c=0,k=0,key='',clue='',dest=i+1)=>({next:id(dest),text,a,c,locks:k?[k]:[],flags:key?key.split(' '):[],clues:clue?[clue]:[]});
 const q=(id,label,ok)=>({id,label,ok});
 const test=(id,label,stat,dc,ok,fail)=>({id,label,stat,dc,ok,fail,confidence:stat==='emp',imageTest:stat==='int',higher:stat==='aud'});
 const reflection='Dans la vitre, la méridienne est vide. Milady a été ajoutée au portrait de Rose.';
 const signature='Un V ébréché trahit la petite presse privée de Valcour.';
 const girl='Rose a coupé un ruban de chapeau. La lame sur la photo est votre coupe-papier.';
 const clerk='Sans la plaque des dix noms, le porteur doit livrer le faux à minuit aux presses du Signal, sous votre atelier.';
 switch(i){
 case 0:return sc('Paris · Passage des Panoramas','Une cliente très immobile',[
 'La morte ouvre un œil.',
 '— Vous êtes toujours si loin des femmes que vous déshabillez du regard ?',
 'Vous manquez de lâcher le bouchon de l’objectif. Dans votre atelier de photographie, on ne vous avait encore jamais fait de l’œil depuis un lit de mort. Cette cliente a exigé que vous reproduisiez une pose au détail près, sans prendre de cliché. Elle voudrait savoir ce qu’on peut voir du fond de votre atelier.',
 'Milady de Winter se redresse sur la méridienne. Une boucle blonde glisse de son épaule. Là, sur la peau, une fleur de lys à demi effacée. Hier, un mousquetaire nommé d’Artagnan vous a offert cent francs pour un portrait de la femme qui porte cette marque.',
 '— Venez voir ce que le journal de demain dira de votre apprentie.',
 'Elle tire une photographie de son corsage. Vous reconnaissez la pose, jusqu’au pli de la robe bleu paon. Rose, votre apprentie, se penche sur le corps de Milady, une lame à la main. En dessous, une manchette du Signal. « Assassinat au passage des Panoramas ».'
 ],
 q('A','« Si je m’approche, promettez-vous de rester en vie ? »',go('« Je vous garantis un bon quart d’heure. Pour le reste, donnez-moi envie de prolonger. » Elle vous fait une place sur le velours.',10,5,1,'QUARTER')),
 test('B','Reconstituer l’angle de la prise de vue.','int',6,go('Le point de vue est celui de votre appareil. Vous baissez les yeux vers la photo. Le loquet de la fenêtre est du mauvais côté.',4,9,1,'ANGLE'),go('Vous butez contre le pied de l’appareil. Elle vous rattrape par la taille. « Une victime par soirée, je vous prie. »',4,1)),
 q('C','« Qui vous a payée pour jouer ce rôle ? »',go('« Vous avez l’esprit pratique. Gardez-le. » Elle défroisse lentement le papier.',2,3)),
 q('D','Fermer l’atelier et lui demander où est Rose.',go('« À deux rues d’ici. Elle rentre à pied. » Milady attend que vous ayez tourné la clef pour baisser la voix.',2,8,1)));
 case 1:return sc('Onze heures · La commande','Le prix du silence',[
 '— Rose sait-elle ce qu’on lui prépare ?',
 '— Elle croit avoir gâché une photographie de chapeau. Moi, j’ai reçu ceci.',
 'Milady retourne l’épreuve. Au dos, quelques mots à l’encre violette. « À minuit, remettez à mon porteur la plaque de verre qui contient les dix noms. Sinon, il livrera cette image au journal. » Une pochette vide accompagne la menace. Elle est juste à la taille d’une plaque.',
 '— Les presses sont au rez-de-chaussée. Il vous suffit de descendre bien vivante…',
 '— Et de montrer à Athos où je me cache ? Mon mari a déjà fait fouiller trois hôtels. Les neuf autres femmes ont chacune leurs raisons de disparaître.',
 'Elle cherche votre regard. « Le cardinal de Richelieu me paie pour garder leurs secrets. Ce soir, j’ai besoin de vous. Prouvez le trucage sans que personne ne me voie. »'
 ],
 q('A','« Je peux vous cacher. Pour les neuf autres, je ne promets rien. »',go('« Chacune a dit la même chose pour moi. » Elle compte neuf petits plis au bord de son gant.',4,0)),
 q('B','« Ni vos noms ni votre visage ne sortiront d’ici par ma faute. »',go('Elle vous prend le poignet et referme doucement vos doigts sur la photo. « Vous venez de vous faire dix obligées. Dont une assez pressante. »',6,10,3,'VOW')),
 test('C','L’amener à dire ce que lui coûterait un retour chez son mari.','emp',6,go('« Il garde même les lettres que je n’ai pas envoyées. » Elle paraît surprise de vous l’avoir dit. Vous vous engagez à protéger les dix noms.',5,11,3,'VOW'),go('« Une autre fois. » Vous n’insistez pas. Elle vous en remercie d’un léger signe de tête.',1,4)),
 q('D','« Je vais d’abord empêcher ce journal de paraître. »',go('Elle ébauche un sourire. « J’aimerais vous voir arrêter une rotative avec une si jolie bouche. »',9,2,2)));
 case 2:return sc('La fenêtre · Sous la pluie','Un homme qui attend',[
 'Sous la verrière du passage, un homme consulte sa montre. Sur le toit, un second homme s’accroupit derrière un boîtier noir. Un disque de cuivre y brille un instant, puis sa manche le recouvre.',
 f.ANGLE?'Vous comprenez pourquoi le loquet vous semblait à l’envers. Sur la photo, ce que vous preniez pour une seconde fenêtre est un reflet dans la vitre.':'De derrière le rideau, Milady épie l’homme à la montre. Son reflet à elle se dessine dans la vitre, juste au-dessus du velours de la méridienne.',
 '— Le porteur est en avance. Si je m’écarte de vous, on verra mon visage depuis la rue. Vous permettez ?',
 'Sa joue frôle la vôtre. Sur la photographie, derrière Rose, on distingue très bien cette même vitre.'
 ],
 test('A','Lire à l’envers le chiffre brodé sur la manche du porteur.','rus',7,go('Deux V entrelacés. « Victor Valcour », souffle Milady. « C’est un de ses domestiques. »',6,6,1,'MONO'),go('Le rideau remue. L’homme lève les yeux et vous reculez ensemble.',3,0)),
 q('B','« Restez. J’irai jusqu’à prétendre qu’il y a deux hommes. »',go('« Trois. J’aime que l’on voie grand. » Elle ne s’écarte pas, même lorsque l’homme tourne le dos.',11,3,2,'THREE')),
 q('C','Comparer la méridienne et son reflet sur la photographie.',go('On devrait voir un pan de soie bleue dans la vitre. Il n’y a que le coussin blanc, sans une ride. Milady suit votre doigt. « Voilà qui me dispense de ressusciter en public. »',5,9,4,'GLASS',reflection)),
 q('D','Abaisser le store avant de poursuivre.',go('Elle s’appuie un instant contre le chambranle. « C’est merveilleux de pouvoir se tenir droite. »',3,6,3)));
 case 3:return sc('Le secrétaire · Une carte de visite','Le nom au bas de la page',[
 'Milady abat sur votre secrétaire une carte de visite ornée du portrait de Victor Valcour. Les favoris impeccables, le regard dédaigneux. Le directeur du Signal est à son bureau, juste sous vos pieds.',
 f.MONO?'Le même monogramme que sur la manche du porteur orne le bristol.':'« Il a payé trois ans de mon loyer. Le jour où je l’ai quitté, il m’a envoyé la facture. »',
 '— Un autre agent du cardinal ?',
 '— Il me payait pour retrouver nos courrières après chaque mission. Londres, Vienne, Venise… Je croyais remettre leurs adresses à Richelieu. Valcour les revendait aux ambassades étrangères. J’ai eu le temps de mettre neuf de mes camarades à l’abri.',
 'Pour que le cardinal puisse les prévenir en cas de danger, Milady a chargé Rose de photographier la liste des refuges. « J’ai brûlé la feuille. Votre apprentie a la seule copie. » En bas, une sonnette retentit. Trois petits coups lui répondent à la porte de service. C’est la façon de frapper de Rose.'
 ],
 q('A','Faire monter le porteur avant qu’il ne voie Rose.',go('Vous tirez le cordon du concierge. Milady disparaît derrière le paravent. La sonnette se tait.',3,6,0,'COURIER')) ,
 q('B','Aller ouvrir à Rose. Le porteur attendra.',go('Dans le couloir, Rose tient un carton à chapeau tout détrempé. Vous lui glissez votre clef pour la faire entrer sans bruit.',4,8,0,'ROSE')),
 test('C','Faire croire au porteur qu’une séance de noces se termine.','cha',7,go('D’une voix de tante ravie, Milady s’écrie que la mariée est superbe. Le porteur s’excuse. Rose a le champ libre.',9,7,2,'ROSE WEDDING'),go('« Alors pourquoi ce crêpe de deuil à la porte ? » Le porteur monte déjà.',3,1,0,'COURIER')),
 q('D','« Rose d’abord. Et vous allez lui dire pour qui vous travailliez. »',go('« Vous avez raison. » Pour la première fois, elle ne cherche pas à avoir le dernier mot.',2,9,3,'ROSE TRUTH')));
 case 4:return sc('Le cabinet rouge · La plaque','Dix femmes sur verre',[
 f.ROSE?'Rose passe par la porte de service avec son carton. Dans la chambre noire, elle en fait sauter le double fond.':'Le porteur attend que vous ouvriez le verrou de la grande porte. Rose se faufile par l’entrée de service, glisse une plaque de verre dans votre main et retourne se cacher sur le palier.',
 'La plaque est froide. Sous la lampe rouge, vous distinguez dix lignes d’une écriture minuscule. À chaque ancien nom correspond une adresse nouvelle.',
 'Milady pose la main sur le verre. « J’aimerais mieux être la seule à me souvenir où elles habitent. »',
 '— Et si vous disparaissez vraiment ?',
 '— C’est bien pour cela que je suis ici.'
 ],
 q('A','Lire la dernière ligne tant qu’il en est temps.',go('Vous lisez « Anne » avant qu’elle ne cache la plaque sous sa manche. « Je viens de vous donner ma confiance. Vous en faites déjà des copies ? »',0,-7,0,'PEEK','',f.ROSE?5:6)),
 q('B','Lui remettre la plaque dans sa manche de velours.',go('« Je ne connais personne qui puisse me fouiller sans que je m’en aperçoive. » Elle semble envisager une exception.',7,4,0,'SLEEVE','',f.ROSE?5:6)),
 q('C','Sceller la plaque dans le coffre à deux clefs. Lui en donner une.',go('« Il faudra donc que nous nous revoyions. » Vous gardez l’autre clef. Elle revient tout contre vous. « Quelle effroyable imprudence. »',9,10,3,'SAFE','',f.ROSE?5:6)),
 test('D','Glisser une plaque vierge dans la pochette du maître chanteur.','rus',7,go('La vraie plaque reste au coffre, l’autre fait exactement le bon poids. « Vous avez d’autres talents dont je devrais me méfier ? »',7,7,4,'SAFE DECOY','',f.ROSE?5:6),go('La plaque vierge accroche la lumière. Milady la retire et garde l’original sous sa manche.',1,2,0,'SLEEVE','',f.ROSE?5:6)));
 case 5:return sc('La porte de service · Le carton rayé','La première commande de Rose',[
 f.ROSE?'À vingt-six ans, Rose a déjà fait poser trois ministres sans sourciller. Ce soir, elle serre son carton à s’en blanchir les doigts. Au bout du couloir, le porteur frappe encore.':'Le porteur redescend. Rose rentre enfin, les joues en feu. Elle enfonce le verrou et ouvre son carton à chapeau.',
 f.TRUTH?'Vous montrez le faux à Rose. Milady tient parole. Elle lui dit pour qui elle a longtemps recueilli des adresses. Rose ne la quitte pas des yeux. « Le Signal… C’est de là que venait le photographe. »':'Vous montrez la photographie à Rose. Elle vous l’arrache des mains. « Ce n’est pas sa gorge que j’avais sous le couteau ! Regardez la pointe. Il reste du ruban. »',
 'Cet après-midi, le photographe du Signal a loué votre appareil pour une réclame de modiste. Il a fait poser Rose avec votre coupe-papier. « Il fallait trancher le ruban d’un chapeau posé sur la méridienne. Après, il s’est enfermé dans la chambre noire. »',
 '— Il a laissé le bon de commande. Si vous le montrez au journal, je veux qu’on sache qui a reconnu le chapeau.'
 ],
 q('A','« Ce sera votre première signature, Rose. »',go('Rose signe d’une main ferme. Milady lui tient l’encrier. « Ma première signature à moi était celle d’un autre. »',3,9,3,'BYLINE',girl,f.ROSE?6:7)),
 test('B','Relever la lettre abîmée qui trahit l’origine du bon.','int',7,go('Le V de « velours » a perdu une pointe, comme sur la carte de Valcour. Rose agrafe les deux papiers ensemble et signe la preuve.',5,8,4,'PRESS BYLINE',signature,f.ROSE?6:7),go('L’encre a bavé sous la pluie. Rose sauve sa signature au crayon, au bas du bon.',1,4,0,'BYLINE',girl,f.ROSE?6:7)),
 q('C','« Réfléchissez avant de donner votre nom à la presse. »',go('Rose garde son crayon en suspens, puis glisse le bon dans votre main. « Je descendrai le dire moi-même. »',1,5,0,'',girl,f.ROSE?6:7)),
 q('D','Demander à Milady d’imiter la réclame pour la faire rire.',go('Milady coiffe le carton vide. Rose éclate de rire et s’empresse de dessiner la scène sur le bon. « Voilà ma marque. »',9,4,2,'HAT',girl,f.ROSE?6:7)));
 case 6:return sc('Le vestibule · Le porteur','Un reçu en échange',[
 f.ROSE?'Rose se retire avec son chapeau. Milady s’efface derrière la porte vitrée. Vous ouvrez à l’homme à la montre. Il vous présente son carnet de reçus et, d’un coup de canne, bloque la porte.':'Vous ouvrez à l’homme à la montre. Dans la glace de l’entrée, vous apercevez Milady, cachée derrière la porte. L’homme vous présente son carnet de reçus et, d’un coup de canne, bloque la porte.',
 '— On me paie pour vous proposer un arrangement. Vous me donnez la plaque tout de suite et je vous laisse un reçu. Il suffit de signer là.',
 'Sa moustache grise frémit. De sa poche dépasse une liasse de petites enveloppes bordées de noir. Toutes portent le même lys d’or que Milady à son corsage.',
 '— Et si je refuse de signer ?',
 '— Alors, je reviens à minuit avec la photo du meurtre. Si vous n’avez toujours rien pour moi, je la porte aux presses. Dans tous les cas, on me paie deux courses.'
 ],
 test('A','Lui faire dire quelle presse a tiré ses reçus en critiquant le papier.','rus',7,go('« La presse de monsieur Valcour n’a qu’un défaut, le V ! » Il vous laisse un reçu vierge en souvenir.',6,6,4,'PRESS',signature,f.ROSE?7:5),go('« Vous en parlerez au patron. » Il empoche le tout, goguenard.',1,0,0,'',clerk,f.ROSE?7:5)),
 q('B','« Revenez donc à minuit. Vous méritez bien vos deux courses. »',go('Il vous fait un clin d’œil et tire de la liasse une enveloppe à votre nom. « On m’avait dit d’attendre demain matin. Voilà qui m’épargne une troisième course. »',5,8,1,'CARD',clerk,f.ROSE?7:5)),
 q('C','Signer du nom de Victor Valcour.',go('Il regarde votre paraphe et se met à rire. « Il va vous détester. » De l’autre côté du verre, Milady vous applaudit sans bruit.',10,1,2,'BLUFF',clerk,f.ROSE?7:5)),
 q('D','Le renvoyer en lui promettant de descendre à minuit.',go('« Vous m’épargnez un étage. » Il indique la porte du journal avec sa canne.',2,5,0,'',clerk,f.ROSE?7:5)));
 case 7:return sc('L’appareil · Sous le drap noir','La place du modèle',[
 'La canne du porteur résonne sur les marches. Rose descend distraire les ouvriers du journal. À l’étage, la pluie cogne contre la verrière. Milady vous entraîne sous le drap noir de l’appareil.',
 'La pièce apparaît à l’envers sur le verre dépoli. Milady passe le bout du doigt sur le contour du coussin.',
 f.QUARTER?'— Mon quart d’heure est passé. Je me sens encore assez vivante.':'— Savez-vous combien de fois un homme m’a dit de ne plus bouger ?',
 'Elle fait pivoter l’objectif vers votre fauteuil.',
 '— À votre tour. Si je fais votre portrait, qu’est-ce que vous me laisseriez voir ?'
 ],
 q('A','« Rien que mes mains. Devinez ce qu’elles veulent faire. »',go('« En cet instant ? Soulever ce drap pour que je ne voie pas vos joues. » Elle a deviné juste.',9,4,2,'HANDS')),
 q('B','« Ce que voient tous mes clients. »',go('Vous prenez votre air professionnel. « Ah. C’est donc cela que j’ai payé. »',2,1)),
 q('C','« La place vide à côté de moi, depuis que je travaille ici. »',go('Elle s’assied sur l’accoudoir. « Il faudra louer un fauteuil plus large. » Son genou se cale contre le vôtre.',8,10,6,'CHAIR')),
 test('D','Soutenir son regard jusqu’à ce qu’elle oublie le déclencheur.','mys',7,go('Le drap glisse. Elle murmure un petit juron anglais. L’obturateur est encore fermé.',12,5,2,'LOOK'),go('Vous clignez des yeux. « Au moins, je sais que vous aussi, vous avez un pouls. »',4,2)));
 case 8:return sc('La cuvette de porcelaine','Un gant de moins',[
 'Il reste une demi-heure. Pour défaire le montage, il vous faut l’épreuve originale de Rose. Votre apprentie l’a laissée à sécher derrière la cuvette.',
 'Milady retire un gant de dentelle. Une bande rose lui encercle le poignet. Vous lui tendez une serviette. Elle passe à côté et prend votre main.',
 f.THREE?'— Les trois hommes à la fenêtre sont partis. Il me manque un prétexte pour rester aussi près de vous.':'— Si vous continuez à prendre soin de moi, je vais finir par en prendre l’habitude.',
 'Elle attend votre réponse.'
 ],
 q('A','« Essayons. Rien qu’une minute. » Ouvrir la main.',go('Elle y pose sa joue. La pointe de sa boucle d’oreille vous pique la paume. Vous ne bougez pas. C’est elle qui prolonge la minute.',11,8,5,'PALM')),
 q('B','« J’aimerais rester votre complice. En toute amitié. »',go('« Complices, alors. » Elle vous serre la main comme on conclut une affaire. « Je vous préviens, j’ai des amis très occupés. »',0,10,3,'PALS')),
 test('C','Lui proposer un baisemain assez solennel pour la faire rougir.','cha',7,go('Elle vous présente les doigts. À peine vos lèvres les effleurent-elles qu’elle tourne la main pour caresser votre joue. C’est vous qui rougissez.',13,5,5,'HANDKISS'),go('La serviette tombe dans la cuvette au moment de votre révérence. « Recommencez-moi cela un jour sans lessive. »',5,2)),
 q('D','« Quand Rose sera à l’abri, je vous redemanderai cette main. »',go('Elle retrousse sa manche. « Vous savez prendre rendez-vous. »',7,7,3,'LATER')));
 case 9:return sc('À la lampe · Le poignet nu','La marque du ruban',[
 'Milady regarde la trace rose sur sa peau. Sous la dentelle du gant, elle a noué un ruban. « J’y attachais mes clefs. Si quelqu’un entrait pendant mon sommeil, il fallait bien me réveiller pour me les prendre. »',
 'Elle dénoue le ruban. Un jour, une courrière lui a fait parvenir sa nouvelle adresse sous un nom d’emprunt. Milady l’a transmise à Valcour. Trois jours plus tard, la maison était vide. Sur la porte, une trace de sang.',
 '— C’était Jeanne, ma sœur cadette. Petite, elle copiait tout de moi. Même ce grain de beauté sous l’œil. Elle le dessinait à la pointe d’une épingle, avec de l’encre.',
 f.PEEK?'Elle vous voit comprendre pourquoi elle vous a caché les noms.':'La pluie faiblit. Pour la première fois depuis son arrivée, elle paraît entendre le silence.',
 '— Après Jeanne, j’ai retrouvé les neuf autres à temps. La dixième ligne sur la plaque, c’est mon adresse. S’il m’arrive quelque chose, je veux qu’on sache où chercher.'
 ],
 q('A','« Ce n’était pas votre faute. »',go('« C’était ma signature, pourtant. » Elle ramasse son gant sans le remettre.',2,0)),
 q('B','« Et vous, qui vous protège ? »',go('« J’espérais que vous me le proposeriez avant d’avoir pitié de moi. » Elle vous regarde enfin en face.',4,5,4,'TENTH')),
 q('C','« Où aimeriez-vous que je cherche Jeanne avec vous ? »',go('« Avec moi ? » Elle répète les deux mots en anglais, tout bas, puis vous confie le ruban qui liait ses clefs.',5,12,6,'JEANNE')),
 test('D','Trouver les mots pour qu’elle raconte un souvenir heureux de Jeanne.','emp',7,go('« Elle sifflait la valse quand elle avait peur. Affreusement faux. » Milady vous en apprend les trois premières notes.',8,12,6,'JEANNE WALTZ'),go('Elle secoue la tête. Vous pliez la serviette et restez près d’elle le temps qu’elle reprenne haleine.',2,5)));
 case 10:return sc('La table lumineuse','Ce que la vitre a vu',[
 'Sous la loupe, la photographie du chapeau révèle une autre supercherie. On a découpé le centre de l’image. Du ruban, de la lame et du visage de Rose, il ne reste rien.',
 f.GLASS?'Sur les deux morceaux qui restent, on distingue encore le coussin et son reflet. Vous savez maintenant où placer la loupe sur le faux.':'Milady met côte à côte le faux et les bords découpés. « Levez les yeux. Qu’est-ce qu’on voit de notre lit de mort dans la fenêtre ? »',
 'Trois petits coups à la porte. Rose glisse un mot sous la porte. « Le contremaître accepte de vous entendre avant de lancer les presses. »',
 '— Pour qu’il arrête les machines, dites-vous, il faudra lui montrer comment on a fabriqué le crime. Et qui a passé commande.'
 ],
 q('A','Agrandir le reflet du coussin sur la photo du crime.',go('La méridienne est vide dans la vitre. En bas de l’image, pourtant, Milady y est étendue de tout son long. Même à dix pas, on verra le trucage.',3,8,4,'GLASS',reflection)),
 q('B','Reconstituer la réclame avec le carton de Rose.',go('Vous avez l’angle juste. Il manque le modèle et surtout le ruban. Vous comparez avec le ruban de Milady. Il est trop étroit.',4,4)),
 test('C','Faire apparaître le nom du client en éclairant le bon de biais.','int',8,go('Sur le bon, la plume a laissé en creux l’adresse de livraison. « M. Victor Valcour, direction du Signal ». Sous le nom, l’empreinte du timbre de sa presse. Le V porte une encoche.',4,10,4,'PRESS',signature),go('Le papier est trop mouillé pour garder la moindre empreinte. Vous le mettez à sécher.',0,2)),
 q('D','Préparer une déposition avec Rose pour la police.',go('Rose vous dicte trois lignes, puis file retrouver le contremaître. Milady corrige une faute à « assassinat » et vous rend le crayon.',2,6,0,'STATEMENT')));
 case 11:return sc('La chambre noire · Le fil à linge','Deux photos pour un mensonge',[
 'Qu’a bien pu faire le photographe du Signal dans votre chambre noire ? Au bout du fil, entre deux portraits de communiantes, deux épreuves encore humides sont collées dos à dos. Vous les séparez du bout de l’ongle.',
 'Sur la première, la réclame de Rose, intacte. Sur l’autre, Milady étendue, les yeux fermés. Dans l’ombre de sa gorge, la pointe dorée d’un lys. Les deux originaux du montage, oubliés là.',
 '— Il m’a donc gardée, murmure-t-elle.',
 'Valcour lui avait promis de détruire cette étude. Des années plus tard, il lui a suffi d’en faire tirer une copie et de remplacer le chapeau par le corps de Milady.',
 f.PRESS?'Vous avez de quoi relier le bon à sa presse. Il vous manque une épreuve à présenter sans livrer le visage de Milady.':'Pour que les ouvriers désobéissent à Valcour, il faudra rattacher le montage à sa propre imprimerie.'
 ],
 q('A','Emporter les deux épreuves entières pour que chacun puisse juger.',go('« Mon visage aussi ? » Elle vous laisse faire. La distance qu’elle met entre vous tient exactement dans la largeur de la table.',0,-9,0,'FULL')),
 q('B','Cacher les deux visages avec une bande de carton et comparer les papiers.',go('À contre-jour, le filigrane du Signal apparaît sur chaque feuille. Au dos, le même V brisé que sur le bon de commande. Vous collez les caches en prenant soin de laisser ces marques visibles.',4,10,4,'PRESS MASK',signature)),
 test('C','Détourner l’attention avec un tour de lanterne et isoler le seul reflet.','mys',7,go('Sur le mur, la silhouette de Milady s’évanouit quand vous tournez la lentille. Le reflet reste vide. « Voilà une mort qui me plaît mieux. »',8,7,4,'GLASS MASK',reflection),go('Une ombre gigantesque envahit le mur. Milady rabat le volet de la lanterne avant que son visage soit visible de la rue.',2,1)),
 q('D','Lui rendre le portrait volé et ne garder que la réclame.',go('Elle déchire son ancien portrait en quatre, puis encore en quatre. « Je vais bien dormir, ce soir. »',6,10,3,'RETURNED MASK')));
 case 12:return sc('L’escalier de fonte · Minuit moins cinq','Le risque à prendre',[
 f.DECOY?'La canne du porteur bloque de nouveau votre porte. Vous lui glissez la pochette contenant la plaque vierge. Il en vérifie le poids et file annoncer à son maître que vous avez payé.':'Vous retrouvez le porteur sur le palier, sa montre à la main. « Cinq minutes d’avance, c’est ma politique. » Vous refusez de payer. Il sort de sa poche un double du faux et dévale l’escalier vers les presses.',
 'Milady vous suit jusqu’au dernier tournant de l’escalier. En bas, des dizaines d’hommes attendent la une. Au fond de la salle, Valcour donne ses ordres. Un fiacre attend devant la porte du journal.',
 '— Si mon visage paraît ce soir, dans une heure mon mari sera à ma porte. Je descendrai tout de même si vous avez besoin de moi.',
 f.VOW?'Elle vous rappelle d’une pression des doigts la promesse faite à l’étage.':'La lampe tremble dans sa main.'
 ],
 q('A','« Attendez derrière ce rideau. Je descends avec les preuves. »',go('Elle éteint sa lampe et passe derrière le rideau. D’ici, elle pourra tout entendre. Vous ne serez qu’à trois marches l’un de l’autre.',5,8,3,'VEIL')),
 q('B','« Venez. Qu’on vous voie vivante. »',go('Elle relève le menton. « Au moins cette fois c’est moi qui déciderai à qui je montre mon visage. » Elle descend à vos côtés.',3,-5,0,'PUBLIC')),
 test('C','Faire vider la galerie en annonçant une visite de l’inspecteur.','aud',8,go('À peine le mot prononcé, la galerie se vide. Même le porteur s’esquive. Milady peut suivre la scène derrière une tenture.',8,8,3,'VEIL INSPECTOR'),go('Valcour vous invite à descendre avec lui. Milady a juste le temps de se fondre dans l’ombre du rideau.',1,2,0,'VEIL')),
 q('D','« À votre place je resterais ici. Mais la décision est à vous. »',go('« Restez à portée de ma voix. » C’est elle qui tire le rideau de la galerie et se glisse derrière.',6,10,3,'VEIL CHOICE')));
 case 13:{
 const warning=f.PUBLIC?'Milady paraît à vos côtés. Les ouvriers regardent tour à tour la femme debout et son portrait mortuaire.':'Vous rejoignez Rose sous la galerie. Au-dessus de vous, un pli du rideau bouge à peine.';
 return sc('Le Signal · Minuit','Le bon à tirer',[
 warning,
 f.DECOY?'Valcour fait glisser la plaque hors de son étui. À travers le verre vierge, il vous aperçoit. Il l’écrase sous son talon. « La une du meurtre. Tout de suite. »':'Valcour donne le bon à tirer. Une feuille glisse entre les rouleaux. Sur le papier humide, le visage de Rose apparaît le premier.',
 '« Ce ruban, c’est moi qui l’ai coupé pour une réclame de chapeaux ! » crie Rose. Le contremaître lève la main. Le conducteur immobilise son levier.',
 '— Une réclame ? Valcour se tourne vers vous. « Prouvez donc à ces messieurs que j’ai commandé autre chose qu’un reportage sur un meurtre. »',
 f.PRESS?'Vous avez sa carte et le bon. Le V brisé est visible sur les deux.':f.GLASS?'Le reflet de la vitre suffirait à prouver le trucage. Pour remonter jusqu’à Valcour, il faudra le faire parler.':'Il vous reste la photographie du chapeau. Comment lui faire avouer qu’il l’a commandée ?'
 ],
 q('A','Comparer le V du bon de commande et celui de la carte de Valcour.',f.PRESS?go('Le contremaître va chercher une page d’essai de la presse privée du directeur. Même encoche au V. « Monsieur, c’est vous qui avez fait poser Rose. Et vous saviez ce qu’elle avait sous sa lame. »',4,10,4,'EXPOSE'):go('Le bon est froissé. On distingue à peine le nom de la modiste. Valcour ordonne de remettre la presse en marche.',0,1)),
 q('B','« La robe dans la vitre était rouge, monsieur Valcour. »',f.GLASS?go('« Il n’y avait pas de robe dans la vitre quand j’ai collé… » Valcour se tait. Le conducteur se penche sur la une. Le coussin s’y reflète, vide.',8,9,4,'EXPOSE'):go('« Bleue, voyons. » Valcour n’en dit pas davantage. Le contremaître se tourne vers vous, les sourcils levés.',2,0)),
 test('C','Bluffer en proposant au contremaître de découvrir la plaque cachée dans le bureau.','rus',8,go('« Ce négatif est sous clef ! » aboie Valcour. Rose dresse l’oreille. « Alors vous le gardez chez vous, monsieur, le négatif de mon chapeau ? » Le contremaître envoie deux hommes garder la porte du bureau.',7,7,4,'EXPOSE'),go('Valcour vous tend son trousseau. Vous ignorez jusqu’à l’étage de son bureau. Rose se mord la lèvre.',1,1)),
 q('D','Montrer l’épreuve intacte et demander à Rose de raconter sa séance.',go('La modiste du passage, venue lire les épreuves, reconnaît son propre chapeau. Les ouvriers réclament un démenti. Valcour feint de tomber des nues.',3,8,0,'DENIAL')));
 }
 case 14:{
 const proof=f.EXPOSE;
 const result=(text,a,c,flag,win)=>({...go(text,a,c,0,flag),win});
 return sc('La salle des presses','Qui signe la une ?',[
 proof?'Le contremaître fait retirer la gravure. Il veut que la prochaine édition donne le nom de Valcour. « Je ne peux pas imprimer une accusation sans témoin. Qui signe ? »':'Les ouvriers se consultent. Rose pose sur la table la photo du chapeau et la feuille du crime. « Je ne quitterai pas cette salle avant que vous ayez choisi entre ces deux femmes. »',
 f.BYLINE?'Rose vous montre sa signature sur le bon. « Je vous l’avais dit. Je veux qu’on sache. »':'Rose vous tend son crayon. « Je vous laisse choisir si on donne mon nom. »',
 f.VEIL?'Un souffle derrière la tenture. Vous pourriez aussi appeler Milady.':'Milady est là. Elle vous regarde et attend.'
 ],
 q('A','Signer avec Rose. Donner les pièces au contremaître sans nommer Milady.',result(proof?'Sur la nouvelle une, vos deux signatures accusent Valcour d’avoir fabriqué un crime. Les ouvriers le mettent dehors. Rose regarde sécher son nom.':'Le journal publie la réclame du chapeau à la place du meurtre. Rose est blanchie. Valcour congédie le graveur et garde son fauteuil.',4,9,'BYLINE',proof)),
 q('B','Publier seulement le chapeau avec un démenti. Garder les preuves.',result('La une disculpe Rose sans désigner le coupable. Valcour ferme à double tour son bureau. Il faudra le prendre ailleurs.',3,6,'TRUCE',false)),
 q('C','Appeler Milady à la barre improvisée et donner son nom au journal.',result('Milady accuse Valcour d’avoir fabriqué l’image. À ceux qui réclament son adresse, elle donne celle du directeur. On rit dans la salle. Dehors, un fiacre démarre au galop.',1,-10,'PUBLIC',proof)),
 test('D','Mettre votre atelier en gage pour que le journal ouvre une enquête signée.', 'aud',8,result('Votre caution emporte la décision. Rose conduit la rédaction au bureau de Valcour. On découvre les découpages dans un tiroir. Le directeur s’enfuit par la cour.',5,7,'PLEDGED',true),result('Personne n’ose accepter votre caution. La gravure finit au rebut et le journal sort sans une ligne sur Rose. Valcour reste à son poste.',1,1,'',false)));
 }
 case 15:return sc('Retour à l’atelier · Après minuit','L’endroit de la marque',[
 r.won?'Une heure plus tard, Rose revient vous annoncer que Valcour est recherché pour chantage. Elle part montrer la nouvelle édition à sa mère.':'Le journal a paru. Rose rentre chez sa mère, lavée de tout soupçon. Par le soupirail montent les éclats de voix de Valcour qui commande déjà la prochaine une.',
 f.PUBLIC?'Le concierge a entendu le cocher répéter l’adresse du comte de La Fère. Milady verrouille la porte. « Athos saura où me trouver. »':'Aucun des ouvriers n’a vu votre cliente en chair et en os. Milady rouvre enfin le store. Au-dessus du passage, la vitre où le cuivre a brillé est entrouverte.',
 'Un fil de sa manche est pris dans sa broche. Milady fait jouer la charnière du lys d’or et tend le petit miroir vers son épaule. Dans la glace, vous retrouvez l’autre fleur, cette ancienne brûlure couleur de rouille.',
 '— Le jour où mon mari a vu celle-là, il m’a passé une corde au cou. L’arbre a cédé avant moi. D’Artagnan a raconté l’histoire à tout Paris. Si je posais pour vous, que feriez-vous de ma marque ?'
 ],
 q('A','« Je l’effacerais au pinceau. On ne verrait rien. »',go('« Vous faites cela aussi pour les décorations des généraux ? » Elle rattache la broche.',1,-4)),
 q('B','« Est-ce que vous voulez qu’elle soit sur la photo ? »',go('« Oui. Et je voudrais rire. » Elle prend votre plus beau coussin et vous en assène un coup. Vous retrouvez une plume dans vos cheveux.',6,11,6,'ASK')),
 q('C','« J’en ferais le portrait d’une femme qui a survécu à Athos. »',go('« Et si je me lasse un jour de porter son nom jusque dans le titre ? » Elle attend votre réponse sans baisser les yeux.',6,3)),
 test('D','Lui confier à votre tour pourquoi votre portrait manque au mur.','emp',8,go('Vous lui racontez le jour où votre famille a fait repeindre votre sourire. « Notre premier portrait, nous le ferons sans retouche. »',7,11,6,'ASK'),go('Vous cherchez un mot d’esprit. Il ne vient pas. « Il vous faut du temps aussi. Je comprends. »',2,3)));
 case 16:{
 const romantic=!f.PALS;
 return sc('Le balcon vitré · Après la séance','Le droit de garder',[
 f.CHAIR?'Milady a tiré le fauteuil près de la fenêtre. Elle s’assied sur l’accoudoir et vous invite à reprendre votre place.':f.HAT?'Milady retrouve le carton de Rose. « Surtout, résistez à l’envie de me coiffer avec. »':'Sur le balcon vitré, les gouttes tombent des fougères sur le toit de zinc.',
 'Cette fois, c’est elle qui vous a demandé d’ouvrir l’objectif. Vous finissez de rincer son nouveau portrait. Une plume de l’oreiller s’était posée sur votre nez juste au moment de la prise. Sur le papier, Milady en rit encore.',
 f.PALS?'— J’ai fait graver de fausses signatures toute ma vie. Je voudrais offrir la mienne à une personne amie. Vous accepteriez ?':f.LATER?'— On m’avait promis de me redemander ma main. Pour ce que j’ai à vous proposer, il vous faudra les deux.':'— Aucun des hommes qui m’ont aimée ne sait à quoi je ressemble quand je ris.',
 'Elle tient le tirage par deux coins. Vous tenez les deux autres. Il n’existe qu’une épreuve.'
 ],
 q('A','Lui remettre le portrait et le négatif dans une enveloppe.',go('Elle y inscrit votre adresse à côté de la sienne. « Pour le cas où j’aurais très envie de vous le rapporter. »',7,9,3,'RETURNED PERMISSION')),
 q('B',romantic?'« Puis-je garder ce rire ? Vous me direz au dos à qui je le dois. »':'« Signez-le pour moi. Je le garderai si vous le voulez bien. »',go('Elle écrit « Anne de Breuil » sur le carton. « Quand vous m’appellerez Anne, je saurai que nous sommes seuls. »',romantic?11:0,10,romantic?5:3,'SIGNED PERMISSION')),
 q('C','« Laissez-le-moi. Un jour vous me remercierez de l’avoir gardé. »',go('Elle tire d’un coup sec. Vous lâchez les coins. « Vous alliez faire un excellent Valcour. » Elle emporte aussi le négatif.',0,-8)),
 romantic?test('D','L’inviter à échanger deux portraits, deux signatures et un premier baiser.','cha',8,go('« Un premier, il faudra compter. » Elle signe Anne de Breuil. Au troisième baiser vous perdez le compte.',12,8,5,'SIGNED PERMISSION KISS'),go('« Restons-en aux signatures pour le moment. » Elle vous rend la photo dédicacée et garde le négatif.',3,5,3,'SIGNED PERMISSION')):
 q('D','Lui proposer un échange de portraits pour vos deux ateliers.',go('« Il va donc me falloir un métier. » Elle signe Anne de Breuil et réclame sa première leçon.',0,9,3,'SIGNED PERMISSION')));
 }
 case 17:{
 const finish=(end,endTitle,text,epilogue,privateText)=>({end,endTitle,text,caseWon:!!r.won,epilogue:[epilogue,
  f.CARD?'Au matin, vous ouvrez enfin l’enveloppe de deuil laissée par le porteur. Deux invitations au Bal des veuves en glissent.':'Au matin, une canne frappe le seuil. Une des enveloppes de deuil du porteur glisse sous la porte. Elle contient deux invitations au Bal des veuves.',
  'La première est à votre nom. Sur la seconde, quelqu’un a barré « Anne de Breuil » pour écrire « Jeanne ». Un détail vous intrigue. On a coupé le coin supérieur droit de chaque carton, en biais.',
  f.WALTZ?'Dans la rue, on siffle trois notes de valse, affreusement faux. Puis un homme demande si vous êtes là. « Dites que c’est Athos. »':'Quelqu’un frappe. Une voix d’homme traverse la porte. « J’ai connu les deux sœurs. Ouvrez. C’est Athos. »'
 ].join('\n\n'),...(privateText?{privateText}:{})});
 const part=finish(1,'Le prix de la séance','Milady remet ses gants. « Il me reste à payer la séance. » Elle pose deux pièces sur le marbre et s’en va. Vous ne trouvez rien à dire avant que ses pas se perdent dans l’escalier.','Entre les deux pièces, une empreinte de rouge à lèvres. Elle a embrassé le marbre à la place où vous posiez la main.');
 const friend=finish(2,'Deux associés','Vous lui confiez une clef de l’atelier. « Complices ? » Elle en vérifie les dents. « Et amis, si cela ne vous ruine pas. »','Sur votre enseigne, quelqu’un a ajouté au crayon « Portraits, disparitions et autres travaux délicats ». Vous décidez de le laisser.');
 const night=finish(3,'Le dernier quart d’heure','« Une nuit. Nous ne nous devrons rien au matin. » Elle tire le verrou et vous tend la main.','À l’aube, Milady a emporté jusqu’à ses épingles. Une seule chose a changé dans l’atelier. Le réveil retarde d’un quart d’heure.','Elle vous fait asseoir sur la méridienne. « De si loin, je n’ai jamais su comment vous faisiez pour me regarder de cette façon. » Vous lui proposez de s’approcher.\n\nSon rire se perd contre votre bouche. À chaque baiser, elle fait reculer d’une minute l’aiguille des minutes du réveil. Au bout d’un moment, vous entendez la pendule tomber sur le tapis.');
 const bond=finish(4,'Sans rendez-vous','Elle détache son lys d’or et le fixe à votre col. « Je passerai demain. Et si je vous trouve en compagnie, je saurai parfaitement attendre. » Elle réfléchit. « Environ huit secondes. »','Milady a dessiné au savon sur la porte vitrée un petit cadran d’horloge. Les deux aiguilles se rejoignent sur le mot « demain ».','Vous lui demandez où elle aimerait être embrassée. « Ici. » Elle indique la place minuscule entre sa tempe et l’oreille. Votre bouche y demeure assez longtemps pour sentir son pouls accélérer.\n\nElle tourne la tête, vous attire à elle et vous laisse découvrir à quel point ses lèvres sont chaudes.');
 const best=finish(5,'Anne, sans retouche','Elle s’empare de votre plume et ouvre le registre aux commandes du lendemain. « Deux portraits. Un seul cadre. » Elle signe Anne de Breuil, vous passe la plume et glisse son lys d’or à votre col.','À l’aube, le registre reste ouvert. Au-dessous de vos noms, Anne a écrit de sa main une adresse où aucune des dix femmes ne sera obligée de se cacher. C’est celle de votre atelier.','« Anne. » Vous dites son nom une seconde fois, rien que pour sentir sa respiration changer. Elle vous prend le visage à deux mains et vous embrasse, les yeux ouverts.\n\nAu cœur de la nuit, un éclat de rire vous réveille. Elle a retrouvé la plume. Cette fois, elle l’essaie très lentement dans le creux de votre cou.');
 const close=!f.PALS&&has(5)&&r.a>=55&&r.c>=42;
 const love=close&&f.PERMISSION&&has(3)&&has(6)&&r.a>=75&&r.c>=71;
 const rare=love&&r.won&&[1,2,4].every(has)&&f.VOW&&!f.PUBLIC&&!f.PEEK&&f.JEANNE&&f.ASK&&f.SIGNED&&r.a>=88&&r.c>=85&&!r.aid34?.used;
 const other=r.c>=45?{...friend,text:'« Si nous restions amis ? J’ai encore besoin de votre œil. » Elle attend que vous lui proposiez une clef avant de vous tendre la main.'}:part;
 const body=[
 'Les commerçants ont éteint les becs de gaz du passage. Milady sort un masque de dentelle noire de la poche de sa cape. Une plume blanche s’est accrochée au ruban.',
 f.SAFE?'La plaque des dix noms reste au coffre. Vous convenez de faire prévenir les neuf autres femmes dès le lever du jour.':'Milady met la plaque des dix noms à l’abri dans sa sacoche. Elle fera prévenir les neuf autres femmes au lever du jour.',
 f.PALS?'— Vous me garderez une place dans vos affaires ?':f.SIGNED?'— Si vous me donnez rendez-vous, quel nom allez-vous inscrire au registre ?':f.QUARTER?'— Vous m’aviez demandé un quart d’heure de vie. Tout compte fait, combien en voulez-vous ?':'— Vous savez, d’ordinaire je pars avant qu’on ait le temps de me demander de rester.'
 ];
 const bye=q('C','Lui ouvrir la porte et lui souhaiter bonne chance.',part);
 const pals=q('E','Lui confier une clef en amis et lui proposer une association.',friend);
 if(f.PALS)return sc('Le passage · La dernière lampe','Une enseigne pour deux',body,
 q('A','« D’accord. Vous rédigerez les annonces. »',friend),q('B','« Partenaires, mais je garde le dernier mot sur les chapeaux. »',friend),bye);
 return sc('Le passage · La dernière lampe','Le livre des rendez-vous',body,
 q('A',f.SIGNED?'« Anne. Demain, j’aimerais poser avec vous. »':'« Demain. Et si nous posions ensemble ? »',rare?best:love?bond:other),
 q('B','« J’aimerais qu’à partir de demain vous entriez ici sans rendez-vous. »',love?bond:other),
 bye,q('D','« Restez dans mes bras jusqu’au matin. Sans promesse. »',close?night:other),pals);
 }
 default:throw Error('Tableau inconnu dans l’atelier.');
 }
}
