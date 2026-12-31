// One portrait per heart. Purchases, progress and endings belong to each episode.
const Salon52=(()=>{
 const t=lang48;
 const episodes={W:['W','U'],P:['P','I'],N:['N','Q'],T:['T','Z'],M:['M','7'],R:['R','8'],E:['E','9'],B:['B','6']};
 const sequels=Object.values(episodes).flatMap(ids=>ids.slice(1));
 const owner=new Map(Object.entries(episodes).flatMap(([lead,ids])=>ids.map(id=>[id,lead])));
 const heart=id=>owner.get(id)||id;
 const isSaga=id=>owner.has(id);
 // The original, free chapters keep their historical shelf and save key.
 const paid=id=>isSaga(id)&&stories[id].shelf==='sagas';
 const name=id=>({P:t('Capitaine Sorel','Captain Sorel'),W:'Milady de Winter',N:'Lady Noor Grey',T:t('Capitaine Nemo','Captain Nemo'),M:'Edmond Dantès',R:'Madame de Merteuil',E:'Lady Eleanor Ravenscroft',B:'Lord Arthur Blackwood'})[heart(id)];
 const series=id=>t(...{
  W:['Les dix visages du lys','The Ten Faces of the Lily'],
  P:['Les Amants des Caraïbes','Lovers of the Caribbean'],
  N:['Les Cartes de Lady Grey','Lady Grey’s Maps'],
  T:['Les Secrets du Nautilus','Secrets of the Nautilus'],
  M:['Les Dimanches du comte','The Count’s Sundays'],
  R:['Les Armes de la marquise','The Marquise’s Weapons'],
  E:['La Veuve de minuit','The Midnight Widow'],
  B:['Les Nuits de Blackwood','Blackwood Nights']
 }[heart(id)]);
 const number=id=>episodes[heart(id)].indexOf(id)+1;
 const eligible=(p,id)=>!paid(id)||eligible52(p,number(id),stories[id].series);
 const episode=id=>t('Épisode ','Episode ')+number(id);
 const coming=()=>t('Épisode 3 · À venir','Episode 3 · Coming soon');
 const sceneLabel=id=>t('Ép. ','Ep. ')+number(id);
 const place=id=>({W:'Paris',U:t('Londres','London'),P:'Sainte-Luce',I:t('La Havane','Havana'),N:t('Londres','London'),Q:t('Madère · Funchal','Madeira · Funchal'),T:'Bombay',Z:'Maldives',M:'Marseille','7':t('Monte-Cristo','Monte Cristo'),R:'Paris','8':'Versailles',E:t('Londres','London'),'9':t('Venise','Venice'),B:t('Londres','London'),'6':t('Venise','Venice')})[id];
 const title=id=>t(...{
  W:['La morte a bougé','The Dead Woman Moved'],U:['Le Bal des veuves','The Widows’ Ball'],
  P:['Le dernier baiser du pirate','The Pirate’s Last Kiss'],I:['Les Fantômes de La Havane','The Ghosts of Havana'],
  N:['L’île sans nom','The Nameless Island'],Q:['La Rue des absents','The Street of the Missing'],
  T:['Le phare englouti','The Sunken Lighthouse'],Z:['Les Étoiles sous la mer','The Stars Beneath the Sea'],
  M:['Le Prix d’un dimanche','The Price of a Sunday'],'7':['Le Treizième Dimanche','The Thirteenth Sunday'],
  R:['La lettre de trop','One Letter Too Many'],'8':['Le Rossignol de Versailles','The Nightingale of Versailles'],
  E:['Notre étoile','Our Star'],'9':['Le Cygne de verre','The Glass Swan'],
  B:['La seconde épreuve','The Second Trial'],'6':['Le Bal des alibis','The Alibi Ball']
 }[id]);
 const terms=id=>'<small>'+t('Cet achat couvre seulement l’épisode '+number(id)+'. Relectures gratuites sur ce profil.',
  'This purchase covers episode '+number(id)+' only. Replay it free on this profile.')+' '+
  (number(id)===1?t('Résolvez l’intrigue et terminez l’épilogue pour accéder à l’achat de l’épisode 2.',
   'Solve the case and finish the epilogue to be able to buy episode 2.'):
   t('Résolvez l’intrigue et lisez l’épilogue pour découvrir gratuitement le début de l’épisode 3.',
    'Solve the case and read the epilogue to preview the opening of episode 3 for free.'))+' '+
  t('Vous pouvez rester amis.','You can stay friends.')+'</small><small>'+t('Perles de jeu uniquement. Aucun paiement réel.','In-game pearls only. No real payment.')+'</small>';
 const locked=id=>t(...{
  W:['Résolvez l’enquête de Paris et terminez la traversée.','Solve the Paris case and finish the crossing.'],
  P:['Sauvez L’Indocile à Sainte-Luce et terminez l’épilogue.','Save L’Indocile in Sainte-Luce and finish the epilogue.'],
  N:['Faites imprimer la carte d’Orimara avec les signatures de Noor et d’Ada, puis terminez l’épilogue.','Have the map of Orimara printed with both Noor’s and Ada’s signatures, then finish the epilogue.'],
  T:['Guidez les raies vers le large par la passe des Aiguilles, puis lisez l’épilogue.','Guide the rays out to sea through the Aiguilles Pass, then read the epilogue.'],
  M:['Faites retirer l’accusation contre Marie à Marseille, puis lisez l’épilogue.','Get Edmond to withdraw the accusation against Marie in Marseille, then read the epilogue.'],
  R:['Empêchez l’impression du faux billet à Paris, puis lisez l’épilogue.','Stop the forged note going to press in Paris, then read the epilogue.'],
  E:['Libérez l’otage à Londres, puis lisez l’épilogue.','Free the hostage in London, then read the epilogue.'],
  B:['À Londres, sauvez la plaque de cuivre de l’atelier, puis lisez l’épilogue.','Save the workshop’s copper plate in London, then read the epilogue.']
 }[heart(id)]);
 function firstFree(p,id){
  const second=stories[episodes[id][1]];
  return hasPass52(p,second)?t('Vous pouvez rejouer les deux épisodes gratuitement.','You can replay both episodes for free.'):
   t('Le premier épisode est gratuit. Le deuxième coûte ','The first episode is free. The second costs ')+
   price51(second.price)+t(', relectures comprises.',', including replays.')
 }
 const replay=id=>t('Rejouer l’épisode '+number(id)+' gratuitement','Replay episode '+number(id)+' for free');
 function current(p,lead){
  if(!isSaga(lead))return lead;
  const [first,second]=episodes[heart(lead)],active=nextRead28(p);
  if(heart(active)===first)return active;
  if(pending28(p.runs[second]))return second;
  return pending28(p.runs[first])||!eligible(p,second)?first:second
 }
 function badge(p,id='W'){
  return sceneLabel(id)+' · '+(!paid(id)?t('Gratuit','Free'):p&&hasPass52(p,stories[id])?t('Acquis','Owned'):price51(stories[id].price))
 }
 function chapter(p,id,full){
  const s=stories[id],r=p.runs[id],open=eligible(p,id),owned=paid(id)&&hasPass52(p,s);
  const label=!open?ico('lock')+locked(id):pending28(r)?t('Reprendre','Continue'):r?t('Revoir la fin','Read the ending'):
   !paid(id)?t('Jouer gratuitement','Play for free'):owned?t('Commencer','Start'):t('Découvrir','Explore')+' · '+price51(s.price);
  return btn(coverAction28(p,id),art(s.portrait)+'<span class="copy52"><span class="tag52">'+episode(id)+' · '+place(id)+'</span>'+
   '<strong>'+(full?title(id):name(id))+'</strong><em>'+(full?owned?t('Acquis · Relecture offerte','Owned · Free replay'):s.difficulty:series(id))+'</em>'+
   (full?'':'<span>'+title(id)+'</span>')+'</span><span class="go52">'+label+(open?ico('next'):'')+'</span>','chapter52',!open)+
   (full&&r?'<div class="actions53">'+small('restart:'+id,replay(id))+(number(id)>1?back('invite:'+id,t('Précédemment…','Previously…')):'')+'</div>':'')
 }
 function card(p,full,lead){
  const [first,second]=episodes[lead];
  const solved=eligible52(p,3,stories[second].series)?2:eligible(p,second)?1:0;
  const saved=solved===2&&p.solved52?.[stories[second].series]?.[2];
  const archived=saved&&p.archive?.[second]?.[saved.ending]?.caseWon&&!awaitingEpilogue(p,second,saved.ending);
  // A replay can overwrite the same archive slot with a failed mission.
  // Keep the original successful opening here without spoiling the failed ending.
  const preview=full&&(saved&&!archived?opening58(second,saved):
   '<div class="soon58"><span class="tag52">'+coming()+'</span>'+
    (archived?small('kept:'+second+':'+saved.ending,t('Retrouver l’introduction dans mes archives','Read the opening in my archives')):
     t('Pour lire l’introduction, résolvez l’intrigue de l’épisode 2 et terminez son épilogue.','Solve the second case and finish its epilogue to read the opening.'))+'</div>');
  return '<section class="serial52" data-saga="'+lead+'" translate="no" aria-label="'+series(lead)+'">'+
   (full?'<div class="heading53"><span class="tag52">'+(lead==='E'||lead==='B'?'Mini-saga · ':'')+name(lead)+'</span><h2>'+series(lead)+'</h2>'+
     '<span class="tag52">'+t('Intrigues résolues','Cases solved')+' · '+solved+' / '+episodes[lead].length+'</span>'+
     '<p>'+(!paid(lead)?firstFree(p,lead):
     t('Deux épisodes disponibles. Chaque épisode s’achète séparément après la résolution du précédent.','Two episodes available. Each episode is sold separately once you solve the previous case.'))+'</p></div>'+
     chapter(p,first,true)+chapter(p,second,true)+preview:
    '<div class="line28"><h2>Sagas</h2>'+btn('shelf:sagas',t('Tous les épisodes','All episodes')+ico('next'),'see28')+'</div>'+chapter(p,current(p,lead),false))+'</section>'
 }
 function shelf(p,list){
  const sorted=list.filter(isSaga).sort((a,b)=>Number(b===data.sagaFocus54)-Number(a===data.sagaFocus54));
  return sorted.map(lead=>card(p,true,lead)).join('')
 }
 function featured(p,id,gender,pair){
  const first=firstGender38(p,gender);
  const candidates=Object.keys(episodes).filter(k=>k!==heart(id)&&(gender==='all'||stories[k].gender===gender)&&(!pair.includes(k)||current(p,k)!==k));
  // Within the selected gender, favour a sequel that has opened up.
  const rank=k=>(stories[k].gender===first?2:0)+(current(p,k)!==k?1:0);
  return candidates.sort((a,b)=>rank(b)-rank(a))[0]
 }
 function returnLink(id){
  const book=paid(id)?id:'W';
  return small('invite:'+book,t('Retour à ','Back to ')+stories[book].short)
 }
 function offer(p,id){
  const s=stories[id],price=s.price,suffix=id==='W'?'':':'+id;
  const balance=p?t('Solde · ','Balance · ')+price51(p.coins):'';
  if(!paid(id)){
   const r=p?.runs[id],sequel=stories[episodes[id][1]];
   return '<div class="pass52" translate="no"><b>'+t('Épisode 1 gratuit','Episode 1 is free')+'</b>'+
    para(locked(id)+' '+t('Vous pourrez alors acheter le second épisode pour ','You can then buy episode two for ')+price51(sequel.price)+'.')+
    (!p?main('begin:'+id,t('Créer mon personnage','Create my character')):r?main('resume:'+id,pending28(r)?t('Reprendre','Resume'):t('Revoir la fin','Read the ending')):main('start:'+id,t('Séduire ','Woo ')+s.short))+'</div>'
  }
  if(hasPass52(p,s)){
   const r=p.runs[id];
   return '<div class="pass52" translate="no"><b>'+t('Épisode '+number(id)+' acquis · Relectures gratuites','Episode '+number(id)+' owned · Free replays')+'</b>'+
    main((r?'resume:':'start:')+id,pending28(r)?t('Reprendre','Resume'):r?t('Revoir la fin','Read the ending'):t('Retrouver ','Meet ')+s.short)+'</div>'
  }
  const action=!p?'<small>'+t('Vous commencez avec 100 perles. Vous pouvez gagner les perles manquantes en jouant gratuitement.',
    'You start with 100 pearls. You can earn the rest by playing free adventures.')+'</small>'+main('begin:W',t('Créer mon personnage','Create my character')):
    p.coins>=price?main('offerPass52'+suffix,t('Débloquer l’épisode ','Unlock episode ')+number(id)):
    '<p role="status">'+t('Il vous manque ','You need another ')+price51(price-p.coins)+'.</p>'+
    main('earnSaga52'+suffix,t('Gagner des perles','Earn pearls'))+
    small('wallet:'+id,t('Simuler un achat de perles','Simulate a pearl purchase'));
  return '<div class="pass52" translate="no"><div class="balance52"><b>'+t('Épisode ','Episode ')+number(id)+' · '+price51(price)+'</b><span>'+balance+'</span></div>'+terms(id)+action+'</div>'
 }
 // An ongoing London reading keeps its own departure, even after a Paris replay.
 function recap(p){
  const prior=p.runs.U?.prior53||p.solved52.lys[1];
  const bond=[
   '',
   t('Milady vous a laissé deux pièces et la marque de ses lèvres sur le marbre.','Milady left you two coins and a lipstick print on the marble.'),
   t('Vous avez confié à Milady une clef de votre atelier, en amis.','You gave Milady a key to your studio as a friend.'),
   t('Vous avez passé une nuit ensemble, sans promesse.','You spent one night together, with no promises.'),
   t('Milady a épinglé son lys à votre col et promis de revenir.','Milady pinned her lily to your collar and promised to return.'),
   t('Dans votre registre, Anne de Breuil a commandé deux portraits dans un même cadre.','Anne de Breuil ordered two portraits in a single frame in your studio ledger.')
  ][prior.ending];
  return '<details class="recap53" translate="no"><summary>'+t('Précédemment à Paris','Previously in Paris')+'</summary>'+
   para(t('Vous avez démasqué Valcour et innocenté Rose, votre apprentie.','You exposed Valcour and cleared your apprentice Rose’s name.')+' '+(bond||''))+
   para(t('Sur le paquebot, une femme qui se dit la sœur de Milady vous a demandé de mentir. « Dites-lui que vous m’avez vue tomber à la mer. »','A woman on the packet boat claimed to be Milady’s sister. She asked you to lie. “Tell her you saw me fall overboard.”'))+
   '<b>'+t('Contact à Londres · ','London contact · ')+crossing52.contact(prior.contact)+'</b></details>'
 }
 // A purchased chapter carries a snapshot of its own opening story. Later
 // replays change the next departure but never rewrite a reading in progress.
 const journeys={
  '6':{
   previous:p=>prior60(p),memory:'prior60',kept:['known','quay','agreement','torn','gesture','late'],
   visit:['Nell vous invite à Venise pour dessiner les costumes du carnaval. Le valet de pique vous convie au bal. Dans la gondole d’Arthur, un renard de velours occupe déjà votre place.','Nell invites you to Venice to sketch the carnival costumes. The jack of spades invites you to a ball. A velvet fox has already taken your seat in Arthur’s gondola.'],
   hint:['À l’atelier, demandez à Nell sous quel nom elle veut se présenter. À la vente, laissez-la expliquer pourquoi les acheteurs n’ont droit qu’à l’estampe. Si la caisse part, suivez les six femmes jusqu’au quai.','In the workshop, ask Nell how she wants to be introduced. At the sale, let her explain why the buyers can only have the print. If the crate leaves, follow the six women to the quay.'],
   summary:['À Londres, vous avez sauvé la plaque des six graveuses. Arthur dessine les paysages, Nell Reed les personnages. Au dos du catalogue de la vente, un valet de pique est imprimé à l’envers.','In London, you saved the six women’s engraving plate. Arthur draws the landscapes and Nell Reed the figures. On the back of the auction catalogue, a jack of spades is printed upside down.'],
   bond:()=>[
    '',
    t('En quittant Arthur, vous avez tracé un renard sur la vitre de la voiture. La pluie l’a effacé au premier tournant.','As you left Arthur, you drew a fox on the carriage window. The rain erased it at the first turn.'),
    t('Nell vous a peint un tabouret vert. Arthur vous a apporté un tablier. Il signe ses lettres « Votre ami, Arthur ».','Nell painted you a green stool. Arthur brought you an apron. He signs his letters “Your friend, Arthur”.'),
    t('Une nuit à deux, de l’encre sur vos tempes et aucune promesse au matin.','One night together, ink on both your temples and no promises in the morning.'),
    t('Arthur vous a offert un dimanche sur deux. Les autres, il les passe à attendre le prochain.','Arthur gave you every other Sunday. He spends the rest waiting for the next one.'),
    t('Vous avez dessiné Arthur. En retour, il a dessiné vos chaises vides, si proches que les pieds se touchent.','You drew Arthur. In return, he drew your two empty chairs, so close together their legs touch.')
   ]
  },
  '9':{
   previous:p=>prior59(p),memory:'prior59',kept:['drawing','gift'],
   visit:['Isabella Valenti vous fait parvenir un appel au secours de Venise. À minuit, Conti recevra le prix des verriers de Murano pour un cygne de verre. Une femme en connaît chaque plume. C’est elle qui l’a façonné.','Isabella Valenti forwards a plea for help from Venice. At midnight Conti will collect the Murano glassmakers’ prize for a glass swan. One woman knows every feather. She made it.'],
   hint:['À 23 h 25, allez écouter James dans la cour. Gardez huit minutes pour la crypte. Tirez deux fois sur la sonnette, attendez, puis tirez une troisième fois.','At 11.25 pm, go and listen to James in the courtyard. Keep eight minutes in hand for the crypt. Ring twice, wait, then ring a third time.'],
   summary:['À Londres, une grille cachée dans l’héritage de votre grand-mère Agatha vous a permis de déchiffrer un billet. Avec Eleanor, vous avez libéré son frère Charles, disparu en mer huit ans plus tôt.','In London, a grille hidden in your grandmother Agatha’s bequest helped you decipher a note. Together with Eleanor, you freed her brother Charles, who had vanished at sea eight years earlier.'],
   bond:()=>[
    '',
    t('Eleanor vous a rendu votre manteau. Dans la poche, une seule page de votre dossier. Blanche.','Eleanor handed back your coat. In the pocket you found a single page from your file. Blank.'),
    t('Vous êtes devenus amis. Elle vous a confié sa première énigme et la tâche de lui dire quand ses théories sont ridicules.','You became friends. She gave you your first puzzle and the job of telling her when her theories are ridiculous.'),
    t('Une seule nuit ensemble. Au matin, un mot vous demandait d’en garder le souvenir exact.','One night together. In the morning, a note asked you to remember it exactly as it was.'),
    t('Au petit-déjeuner, Eleanor vous a fait une place à côté de Charles. À lui de défendre sa part du chocolat.','At breakfast, Eleanor seated you beside Charles. It was up to him to defend his share of the chocolate.'),
    t('Au bas du billet, Eleanor a dessiné une étoile à huit branches. Si vous tardiez, elle mangerait tous les croissants.','At the foot of her note, Eleanor drew an eight-pointed star. If you took too long, she would eat all the croissants.')
   ]
  },
  I:{
   previous:p=>prior54(p),memory:'prior54',
   visit:['Sur le port de La Havane, un marchand déroule une toile vieille de vingt ans. Gabriel reconnaît les deux fenêtres allumées. « C’est la maison où je suis né. »','A merchant in Havana harbour unrolls a twenty-year-old painting. Gabriel recognises the two glowing windows. “That’s the house where I was born.”'],
   hint:['Dissimulez les dauphins d’or, faites descendre la lune jusqu’au canal et jetez les œillets pour donner le signal à Inès.','Hide the golden dolphins, lower the moon into the canal and toss the carnations to give Inès the signal.'],
   summary:['Vous avez déguisé L’Indocile en décor de théâtre. À votre signal, Inès a fait passer le navire sous le pont, au nez du gouverneur.','You disguised L’Indocile as stage scenery. At your signal, Inès sailed the ship under the bridge, right under the governor’s nose.'],
   bond:()=>[
   '',
   t('Vous avez regagné votre théâtre. Ninon a remarqué un changement sur votre affiche, juste au niveau de son nez.','You returned to your theatre. Ninon noticed a change to his nose on your poster.'),
   t('Vous avez réservé deux places au capitaine et à Inès, en amis.','You offered the captain and Inès two tickets as friends.'),
   t('Vous avez partagé une dernière heure avant la marée. Vous avez gardé les deux tasses à café.','You shared one last hour before the tide. You kept both coffee cups.'),
   t('Gabriel a marqué d’une croix chaque port de votre tournée. À votre cou brille son verre bleu.','Gabriel marked every port on your tour with a cross. His blue sea glass hangs at your neck.'),
   t('Sur votre première toile à deux, Gabriel a peint les deux fenêtres allumées d’une maison qui vous reste à trouver.','On your first painting together, Gabriel added two glowing windows to a house you have yet to find.')
  ]
  },
  Q:{
   previous:p=>prior55(p),memory:'prior55',
   visit:['Douze lettres vous attendent à Funchal. Leurs auteurs habitent tous la même rue. D’après le plan que Noor vient de signer, cette rue n’existe pas.','Twelve letters are waiting for you in Funchal. Everyone who wrote to you lives on the same street. According to the map Noor just signed, that street doesn’t exist.'],
   hint:['Choisissez la plaque à poignée carrée, faites-la viser par Ada et soufflez « Orimara » à Noor quand elle vous le demande. Puis exigez les deux signatures à l’atelier.','Choose the square-handled plate, get Ada’s approval and whisper “Orimara” when Noor asks. Then insist on both signatures at the print shop.'],
   summary:['Vous avez fait imprimer la carte d’Orimara avec les signatures de la cartographe Noor Grey et de la pilote Ada Venn. Le courrier a pu contourner les récifs.','With your help, the map of Orimara went to press bearing two signatures, cartographer Noor Grey’s and pilot Ada Venn’s. The mail ship sailed clear of the reefs.'],
   bond:()=>[
   '',
   t('Vous l’avez regardée partir du quai. Depuis, à chaque bal, vous cherchez la douairière aux plumes pour retrouver le nord.','You watched her sail away. Ever since, at every ball you’ve looked for the dowager in feathers to find north.'),
   t('Vous vous êtes écrit en amis. Avec les caricatures du capitaine, Noor vous a envoyé une plume de la douairière.','You wrote to each other as friends. Along with her caricatures of the captain, Noor sent you a feather from the dowager’s hat.'),
   t('Après une dernière heure en cabine, vous avez regagné le quai. Noor avait retracé quatre syllabes sur votre poignet.','After one last hour in her cabin you returned to the quay. Noor had written those four syllables on your wrist again.'),
   t('Elle vous a confié la boussole de son père. Le soir de son retour, votre lampe l’attendait à la fenêtre.','She entrusted you with her father’s compass. The evening she came home, a lamp was waiting for her at your window.'),
   t('Vous avez partagé une cabine et fait ensemble le tour d’Orimara. De retour à Londres, vous vous êtes disputé la dernière cerise.','You shared a cabin and sailed around Orimara together. Back in London, you quarrelled over the last cherry.')
  ]
  },
  '7':{
   previous:p=>prior57(p),memory:'prior57',
   visit:['À Monte-Cristo, une vente aux enchères va priver douze couturières de voiles du navire qu’elles ont payé. Avec Edmond, remontez la piste du treizième dimanche avant le coucher du soleil.','On Monte Cristo, an auction threatens to cost twelve sailmakers the ship they’ve already paid for. Follow the trail of the thirteenth Sunday with Edmond before sunset.'],
   hint:['Chez l’horloger, comparez le billet caché dans la montre à un bon signé du père. Dans le vestibule, joignez cette preuve aux douze lettres avant le départ du courrier.','At the watchmaker’s shop, compare the note hidden in the watch to a repair slip signed by Edmond’s father. In the lobby, add the proof to the twelve letters before the messenger leaves.'],
   summary:['À Marseille, la montre de votre grand-mère vous a conduit à Edmond Dantès. Vous avez sauvé Marie d’une accusation injuste. Le père d’Edmond lui demandait d’inventer les voyages de son fils pendant sa captivité.','In Marseille, your grandmother’s watch brought you to Edmond Dantès. You saved Marie from a false accusation. Edmond’s father had asked her to invent voyages for his son while he was in prison.'],
   bond:()=>[
    '',
    t('Edmond a acheté la montre. Après votre départ, il a plié sept petits bateaux de papier.','Edmond bought the watch. After you left, he folded seven tiny paper boats.'),
    t('Vous vous écrivez le dimanche, en amis. Sa première lettre a réglé une question grave. Oui, le chocolat est meilleur avec du sel.','You write to each other on Sundays as friends. His first letter settled a grave question. Yes, chocolate is better with salt.'),
    t('Après une nuit ensemble, vous avez regardé son yacht partir. Du bout du doigt, vous avez dessiné une voile dans la buée.','After a night together you watched his yacht sail away and drew a sail in the mist on the window.'),
    t('Edmond est arrivé quatre minutes en avance avec de la farine sur les manches. Vous avez gardé le petit bateau en argent posé sur votre assiette.','Edmond arrived four minutes early with flour on his sleeves. You kept the little silver boat he left on your plate.'),
    t('Edmond vous a demandé s’il pouvait vous plaire aussi les jours où il ne lui arrive rien. Ce dimanche-là, le pain a brûlé.','Edmond asked if you could still like him on days when nothing happens. That Sunday, the bread burnt.')
   ]
  },
  '8':{
   previous:p=>prior58(p),memory:'prior58',
   visit:['À Versailles, un oiseau mécanique imite la voix de la marquise. Devant tout le salon, il accuse l’actrice Louise d’un vol de diamants. Vous avez jusqu’à minuit pour faire entendre une autre voix.','At Versailles a mechanical bird mimics the marquise’s voice. In front of the entire salon it accuses Louise, an actress, of stealing diamonds. You have until midnight to make another voice heard.'],
   hint:['Examinez la pointe de papier sous « dix » à la lumière d’une bougie. La harpe vous mènera aux dettes acquittées. Devant les douze, masquez les noms et rapprochez les deux bords sous le verre.','Hold the scrap of paper under “ten” up to a candle. The harp will lead you to the settled debts. Cover the names and fit the torn edges together under the glass in front of the twelve readers.'],
   summary:['À Paris, Vassy avait collé deux phrases de Madame de Merteuil pour faire croire qu’elle avait acheté vos faveurs. Vous avez empêché la publication du faux billet.','In Paris, Vassy pasted two lines by Madame de Merteuil together to make it look as if she had paid for your favours. You stopped the forged note going to press.'],
   bond:prior=>[
    '',
    prior?.sold?t('Pour vous défendre, vous avez livré le nom de Louise au Cercle. La marquise a retiré sa main.','To clear your name, you gave Louise’s name to the Circle. The marquise withdrew her hand.'):
     t('Une pièce de cuivre est tombée de votre ourlet. De quoi payer deux cafés. Vous en avez bu un.','A copper coin fell out of your hem. Enough to pay for two coffees. You had one.'),
    t('Trois jeudis de suite, vous l’avez aidée à corriger sa lettre d’excuses. Le quatrième, la destinataire vous demandait conseil pour sa réponse.','Three Thursdays running, you helped her edit her letter of apology. On the fourth, the recipient asked for your advice on her reply.'),
    t('Elle vous avait accordé une heure. Au matin, toutes les pendules de la maison retardaient de sept heures.','She granted you one hour. By morning, every clock in the house was seven hours slow.'),
    t('Elle vous a passé sa bague au doigt. Le jeudi, elle a sonné chez vous avec deux brioches encore chaudes. Le vendredi, elle est revenue.','She slipped her ring onto your finger. On Thursday she came to your door with two warm brioches. On Friday she was back.'),
    t('Vous avez appris à lire sous la nappe, du bout des doigts. Dans votre paume, la marquise a écrit quatre mots. « Je vous aime. Revenez. »','You learnt to read with your fingertips under the tablecloth. On your palm, the marquise wrote, “I love you. Come back.”')
   ]
  },
  Z:{
   previous:p=>prior56(p),memory:'prior56',
   visit:['Dans le lagon, trois coupoles ont sombré. Les étoiles s’allument encore sous la mer. Quelqu’un essaie de vous parler.','Three domes have sunk beneath the lagoon. Stars still shine under the sea. Someone is trying to reach you.'],
   hint:['Observez le courant dans la baie de porcelaine, suivez la raie à l’aile fendue et cherchez la poche d’air sous la cloche. Abaissez le levier vert et guidez les raies avec le feu de poupe.','Watch the current in the porcelain bay, follow the ray with the split wing and look for the air pocket under the bell. Push the green lever and use the stern light to guide the rays.'],
   summary:['Vous restaurez les lentilles des phares à Bombay. Avec Nemo, vous avez éteint le phare englouti et guidé les raies de verre jusqu’au large.','You restore lighthouse lenses in Bombay. Together with Nemo, you put out the sunken light and guided the glass rays out to sea.'],
   bond:()=>[
    '',
    t('Pour prix de votre nuit de travail, vous aviez demandé une orange. Nemo vous en a envoyé tout un panier. « Les intérêts. »','You asked for an orange as payment for a night’s work. Nemo sent an entire basket. “The interest.”'),
    t('Vous avez dessiné un atlas en amis. Sur la dernière page, deux petits scaphandriers jouent aux dominos.','You illustrated an atlas together as friends. On the last page, two tiny divers play dominoes.'),
    t('Vous avez eu une heure à deux avant le second canot. Sur le quai, vous saviez où Nemo regardait dans son miroir.','You had an hour together before the second boat. On the quay, you knew just where Nemo was looking in his mirror.'),
    t('Nemo vous a confié son sextant. Depuis, six enfants du quai guettent ses retours à votre atelier.','Nemo entrusted his sextant to you. Ever since, six children on the quay have kept watch for his return to your workshop.'),
    t('Nemo a pris la chambre voisine. Entre vos deux fenêtres, une petite cloche au bout d’un fil. Deux coups suffisent pour le faire apparaître.','Nemo took the room next door. A thread links your windows, with a little bell at one end. Two tugs bring him to the window.')
   ]
  }
 };
 function previously(p,id){
  if(id==='U')return recap(p);
  const journey=journeys[id];
  if(!journey)return '';
  const prior=p.runs[id]?.[journey.memory]||journey.previous(p);
  const bond=journey.bond(prior)[prior?.ending];
  return '<details class="recap53" translate="no"><summary>'+t('Précédemment à ','Previously in ')+place(heart(id))+'</summary>'+
   para(t(...journey.summary))+(bond?para(bond):'')+'</details>'
 }
 function invite(guide,preview,id){
  const s=stories[id],p=preview?null:data.p;
  if(number(id)>1&&!eligible(p,id))return pop(title(id),para(locked(id))+main(p?'shelf:sagas:'+heart(id):'browse:'+heart(id),t('Voir la saga','Explore the saga')));
  pop(s.name,'<div class="intro52"><div class="plate52">'+art(s.portrait)+
   '<div translate="no"><span class="tag52">'+episode(id)+'</span><h3>'+title(id)+'</h3><em>'+series(id)+'</em></div></div>'+
   '<p class="letter">'+esc(s.quote)+'</p>'+context48(id)+previously(p,id)+
   '<p class="facts30" translate="no">'+t(s.grade,window.SilkEnglish?.[s.grade]||s.grade)+' · '+s.difficulty+' · '+
   (id==='E'?t('13 tableaux','13 main scenes'):id==='B'?t('12 tableaux','12 main scenes'):(paid(id)?18:id==='M'?14:15)+t(' scènes',' scenes'))+t(' · 7 serrures · 5 fins',' · 7 locks · 5 endings')+'</p>'+
   offer(p,id)+'<p>'+esc(s.note)+'</p>'+guide+
   (preview?back('browse','Voir les autres cœurs'):readingOptions42(id)+small('shelf:sagas:'+heart(id),t('Tous les épisodes','All episodes'))+back('close','Plus tard'))+'</div>')
 }
 function confirm(p,id='W'){
  if(!p||!paid(id))return;
  const s=stories[id],price=s.price,before=p.coins;
  if(!eligible(p,id)||hasPass52(p,s)||before<price)return invitation(id);
  pop(t('Confirmer l’achat','Confirm purchase'),'<section class="pass52" translate="no"><span class="tag52">'+s.short+' · '+episode(id)+'</span><h3>'+title(id)+'</h3>'+
   '<dl>'+[[t('Solde actuel','Current balance'),before],[t('Prix de l’épisode '+s.episode,'Episode '+s.episode+' price'),price],[t('Après achat','After purchase'),before-price]].map(([label,n])=>'<div class="balance52"><dt>'+label+'</dt><dd>'+price51(n)+'</dd></div>').join('')+'</dl>'+
   terms(id)+main('confirmPass52',t('Acheter et lire · ','Buy and read · ')+price51(price))+back('close',t('Annuler','Cancel'))+'</section>');
  // The confirmation cannot be reused after closing the dialog, changing
  // profile, switching chapters or replacing its contents.
  const button=modal.querySelector('[data-do="confirmPass52"]');
  button.addEventListener('click',e=>{
   e.stopPropagation();
   if(!modal.open||!modal.contains(button)||p!==data.p||hasPass52(p,s))return;
   if(p.coins!==before||price!==stories[id].price||!buyPass52(p,id))return invitation(id);
   act('start:'+id)
  },{once:true})
 }
 function next(p,archived,contact){
  const solved=eligible52(p,2),run=p?.runs.U;
  const changed=run?.prior53&&run.prior53.contact!==p.solved52?.lys?.[1]?.contact;
  return '<aside class="next52" translate="no"><span class="tag52">'+episode('U')+' · '+t('Londres','London')+'</span>'+
   '<h3>'+title('U')+'</h3>'+
   (solved?'<b>'+t('Contact à Londres · ','London contact · ')+contact+'</b>'+
     (changed?para(t('Votre partie à Londres conserve ce contact. Rejouez le bal pour partir avec le dernier contact choisi à Calais.','Your current London reading keeps this contact. Replay the ball to travel with your latest choice from Calais.'))+small('restart:U',replay('U')):'')+
     (run?'':para(t('Au bal, chaque veuve porte le portrait de son mari défunt. L’une d’elles porte le vôtre.','At the ball, each widow wears a portrait of her late husband. One of them wears yours.')))+
     main('invite:U',run?t('Retrouver l’épisode 2','Return to episode 2'):t('Découvrir l’épisode 2','Explore episode 2')+(hasPass52(p,stories.U)?'':' · '+price51(stories.U.price))):
    '<b>'+t('Il reste à démasquer Valcour','Valcour has yet to be exposed')+'</b>'+
    '<p>'+t('Pour accéder à la suite, prouvez le rôle de Valcour et allez au bout de la traversée. Observez le reflet dans la vitre ou la lettre abîmée du bon de commande. Vos gains restent acquis.','To access the next episode, prove Valcour’s involvement and finish the crossing. Look at the reflection in the window or the damaged letter on the order form. You keep your rewards.')+'</p>'+
    (archived?'':main('restart:W',replay('W'))))+'</aside>'
 }
 // A first reading keeps its departure until the player explicitly restarts.
 function sequel(p,archived,lead){
  const id=episodes[lead][1],run=p.runs[id],journey=journeys[id];
  const prior=journey.previous(p),memory=run?.[journey.memory];
  // An older Blackwood save may say nothing about Vale. That differs from an
  // explicit escape, even if the player reaches the same romantic ending.
  const changed=memory&&prior&&(prior.ending!==memory.ending||!!prior.sold!==!!memory.sold||
   journey.kept?.some(key=>key==='known'?prior[key]!==memory[key]:!!prior[key]!==!!memory[key]));
  const hint=t(...journey.hint);
  return '<aside class="next52" translate="no"><span class="tag52">'+episode(id)+' · '+place(id)+'</span>'+
   '<h3>'+title(id)+'</h3>'+
   (eligible(p,id)?
    (lead==='P'&&!run&&prior?.ending===5?para(t('Il vous faudra trois ans pour trouver la maison aux deux fenêtres. Voici comment le voyage a commencé.','It will take you three years to find the house with two windows. Here is how the journey began.')):'')+
    (run?'':art(stories[id].portrait,'','wide destination53')+para(t(...journey.visit)))+
    (changed?para(t('Votre partie en cours conserve vos anciens choix. Pour y retrouver ceux de votre dernière partie réussie, rejouez le deuxième épisode.','Your current game keeps your earlier choices. Replay episode two to carry over your choices from your latest successful playthrough.'))+small('restart:'+id,replay(id)):'')+
    main('invite:'+id,run?t('Retrouver l’épisode 2','Return to episode 2'):t('Découvrir l’épisode 2','Explore episode 2')+(hasPass52(p,stories[id])?'':' · '+price51(stories[id].price))):
    para(locked(id))+para(hint)+(archived?'':main('restart:'+lead,replay(lead))))+
   small('shelf:sagas:'+lead,t('Tous les épisodes','All episodes'))+'</aside>'
 }
 const planned={
  '6':{
   gate:['Pour lire l’introduction, démasquez la doublure de Vale au théâtre, puis lisez l’épilogue.','To read the opening, unmask Vale’s double at the theatre and finish the epilogue.'],
   hint:['Sur le papier, le valet désigne le Lion, à droite. Demandez au ténor d’ouvrir grand les bras au premier salut. Profitez de la pause pour éclairer cette loge.','On the print, the jack points to the Lion on the right. Ask the tenor to spread his arms at the first bow. Use that pause to shine the light on the box.']},
  '9':{
   reveal:['Une étoile bleue dans le pied du cygne de verre. À côté, un petit rouleau et une épingle d’argent.','A blue star in the base of the glass swan. Beside it lie a tiny scroll and a silver pin.'],
   gate:['Pour lire l’introduction, prouvez au jury que Giulia a créé le cygne, puis lisez l’épilogue.','To read the opening, prove to the judges that Giulia made the swan, then read the epilogue.'],
   hint:['Choisissez le cygne au croissant sous l’aile gauche. Empruntez à Eleanor sa longue épingle à cheveux et pressez l’étoile bleue à l’écart de la croix.','Choose the swan with a crescent under its left wing. Borrow Eleanor’s long hairpin and press the blue star set apart from the cross.']},
  U:{
   gate:['Pour lire l’introduction, sauvez la Rose avant la dernière valse et terminez l’épilogue.','To read the opening, save the Rose before the last waltz and finish the epilogue.'],
   hint:['Suivez la trace de poudre bleue et cherchez comment prévenir la Rose avant qu’elle ne s’installe devant l’objectif.','Follow the blue powder and find a way to warn the Rose before she sits for her portrait.']},
  I:{
   gate:['Pour lire l’introduction, sauvez Inès et son équipage avant minuit et terminez l’épilogue.','Save Inès and her crew before midnight and finish the epilogue to read the opening.'],
   hint:['Regardez les feux depuis la mer. Masquez le feu du théâtre et prévenez Inès avec trois éclats bleus.','Look at the lights from the sea. Hide the theatre light and warn Inès with three blue flashes.']},
  Q:{
   reveal:['La femme masquée sur la miniature','The masked woman in the miniature'],
   gate:['Pour lire l’introduction, remettez les douze foyers de la rue du Jasmin sur le plan avant midi et lisez l’épilogue.','To read the opening, put all twelve homes on Jasmine Street back on the map by noon and read the epilogue.'],
   hint:['Suivez la rigole depuis le lavoir, puis superposez la broderie au plan. Le juge doit voir le facteur remettre une lettre à Rosa au numéro 12.','Follow the runnel from the washhouse, then lay the embroidery over the map. The judge must see the postman deliver a letter to Rosa at No. 12.']},
  Z:{
   reveal:['Le double portrait sur la miniature','The double portrait in the miniature'],
   gate:['Pour lire l’introduction, libérez Zahra avant l’aube et lisez l’épilogue.','To read the opening, free Zahra before dawn and read the epilogue.'],
   hint:['Tournez la face gravée du verre vers la lampe. Cherchez à l’ouest la coupole qui répond à votre signal, puis ouvrez le passage marqué du croissant.','Turn the engraved side of the glass towards the lamp. Look west for the dome that answers your signal, then open the passage marked with a crescent.']},
  '7':{
   reveal:['Un navire en or dans un œil de verre vert','A golden ship inside a green glass eye'],
   gate:['Pour lire l’introduction, faites annuler la vente de L’Hirondelle et lisez l’épilogue.','To read the opening, stop the sale of L’Hirondelle and finish the epilogue.'],
   hint:['Cherchez la quittance derrière l’œil vert de l’ancienne figure de proue. Réunissez-la avec le talon d’Agatha devant le commissaire.','Look behind the green eye of the old figurehead for the receipt. Match it to Agatha’s counterfoil in front of the auctioneer.']},
  '8':{
   reveal:['Une mariée de porcelaine à l’effigie de la marquise','A porcelain bride who looks just like the marquise'],
   gate:['Pour lire l’introduction, démasquez Céran devant le salon et lisez l’épilogue.','To read the opening, expose Céran to the guests and finish the epilogue.'],
   hint:['Sous le socle, le tuyau de la rose blanche conduit au salon. Demandez à Louise de faire répéter son ordre à Céran. Ouvrez le conduit blanc avant le dernier coup de minuit.','Under the base, the pipe marked with a white rose leads to the salon. Ask Louise to get Céran to repeat his order. Open the white pipe before the last stroke of midnight.']}
 };
 // The archive stores a result before the reader turns the last page.
 function awaitingEpilogue(p,id,n){
  const run=p.runs[id];
  return run?.end?.end===n&&pending28(run)
 }
 function onward(p,archived,id,ending=p.runs[id]?.end){
  if(isSaga(id)&&!paid(id))return sequel(p,archived,id);
  if(!Object.hasOwn(planned,id))return '';
  const next=planned[id],series=stories[id].series;
  const record=eligible52(p,3,series)&&p.solved52?.[series]?.[2];
  // An old victory keeps its preview, but a failed ending has its own advice.
  const solved=ending?.caseWon&&record?.exposed===true&&!awaitingEpilogue(p,id,ending.end);
  if(!solved&&ending?.caseWon){
   return '<aside class="next52" translate="no">'+main(archived?'resume:'+id:'epilogue',t('Terminer l’épilogue','Finish the epilogue'))+'</aside>'
  }
  const miniature=next.reveal&&!archived&&solved;
  return '<aside class="next52" translate="no">'+
   (miniature?art(id+'secret',t(...next.reveal),'wide destination53'):'')+
   (solved?opening58(id,archived?{...record,ending:ending.end}:record):
    '<span class="tag52">'+coming()+'</span>'+para(t(...next.gate))+
    '<details class="recap53"><summary>'+t('Une piste pour rejouer','A hint for your next attempt')+'</summary>'+para(t(...next.hint))+'</details>'+
    (archived?'':main('restart:'+id,replay(id))))+
   small('shelf:sagas:'+heart(id),t('Tous les épisodes','All episodes'))+'</aside>'
 }
 function review(r){
  if(r.id==='6'){
   const clue=r.end.end===5?t('Les sept serrures sont ouvertes. Une lettre d’Arthur vous attend dans le courrier de la Cour.','All seven locks are open. A letter from Arthur awaits you in the Court post.'):
    r.won?t('Quel détail de sa main droite Arthur laisse-t-il de côté dans tous ses dessins ?','What detail of his right hand does Arthur leave out of all his drawings?'):
    t('Les loges restent en place. De quel côté le valet pointe-t-il le doigt sur le papier ?','The boxes stay put. Which way does the jack point on the print?');
   return '<details class="review" translate="no"><summary>'+t('Dans le secret d’Arthur','Arthur’s secret')+'</summary>'+para(clue)+small('reviewlog',t('Relire mes décisions','Review my choices'))+'</details>'
  }
  if(r.id==='9'){
   const clue=r.end.end===5?t('Les sept serrures sont ouvertes. Une lettre d’Eleanor vous attend dans le courrier de la Cour.','All seven locks are open. A letter from Eleanor awaits you in the Court post.'):
    r.won?t('À quel moment, à Venise, Eleanor vous a-t-elle laissé voir ce qu’elle ressentait ?','When in Venice did Eleanor let you see how she felt?'):
    t('Sous quelle aile Giulia a-t-elle laissé un pli ?','Which wing did Giulia leave a fold under?');
   return '<details class="review" translate="no"><summary>'+t('Dans le secret d’Eleanor','Eleanor’s secret')+'</summary>'+para(clue)+small('reviewlog',t('Relire mes décisions','Review my choices'))+'</details>'
  }
  if(r.id==='7'||r.id==='8'){
   const edmond=r.id==='7';
   const heading=edmond?t('Dans le secret d’Edmond','Edmond’s secret'):t('Dans le secret de la marquise','The marquise’s secret');
   const clue=r.end.end===5?t('Les sept serrures sont ouvertes. Une lettre vous attend dans le courrier de la Cour.','All seven locks are open. A letter awaits you in the Court post.'):
    edmond?r.won?t('Quelle part de ce dimanche Edmond souhaitait-il garder pour vous deux ?','Which part of Sunday did Edmond hope to keep just for the two of you?'):
     t('Quel regard le père d’Edmond imaginait-il pour le treizième dimanche ?','Whose eyes did Edmond’s father have in mind for the thirteenth Sunday?'):
     r.won?t('Quand la marquise a-t-elle renoncé à vous souffler votre réplique ?','When did the marquise stop prompting you?'):
     t('Par quelle fleur le son arrive-t-il au salon ?','Which flower carries the sound to the salon?');
   return '<details class="review" translate="no"><summary>'+heading+'</summary>'+para(clue)+small('reviewlog',t('Relire mes décisions','Review my choices'))+'</details>'
  }
  if(r.id==='Z'){
   const clue=r.end.end===5?t('Les sept serrures sont ouvertes. Retrouvez les lettres de Nemo dans le courrier de la Cour.','All seven locks are open. Look for Nemo’s letters in the Court post.'):
    r.won?t('Sur la route des Maldives, quand avez-vous senti que Nemo vous faisait confiance ?','On the voyage to the Maldives, when did you feel Nemo begin to trust you?'):
    t('Comment reconnaître la coupole depuis laquelle Zahra vous répond ?','How can you tell which dome Zahra is signalling from?');
   return '<details class="review" translate="no"><summary>'+t('Dans le secret de Nemo','Nemo’s secret')+'</summary>'+para(clue)+small('reviewlog',t('Relire mes décisions','Review my choices'))+'</details>'
  }
  if(r.id==='Q'){
   const clue=r.end.end===5?t('Les sept serrures sont ouvertes. Retrouvez les lettres de Noor dans le courrier de la Cour.','All seven locks are open. Look for Noor’s letters in the Court post.'):
    r.won?t('Quelle lettre Noor aimerait-elle recevoir de vous ?','What letter would Noor like to receive from you?'):
    t('À quoi sert une adresse quand elle a disparu du plan ?','What good is an address that’s vanished from the map?');
   return '<details class="review" translate="no"><summary>'+t('Dans le secret de Noor','Noor’s secret')+'</summary>'+para(clue)+small('reviewlog',t('Relire mes décisions','Review my choices'))+'</details>'
  }
  if(r.id==='I'){
   const clue=r.end.end===5?t('Les sept serrures sont ouvertes. Le courrier de la Cour vous permettra de garder le contact avec Gabriel.','All seven locks are open. Keep in touch with Gabriel through the Court post.'):
    r.won?t('Quelle place Gabriel vous a-t-il réservée dans ses souvenirs ?','What place has Gabriel kept for you in his memories?'):
    t('À quoi ressemblent les fenêtres quand on les regarde depuis le large ?','What do the windows look like from out at sea?');
   return '<details class="review" translate="no"><summary>'+t('Dans le secret de Gabriel','Gabriel’s secret')+'</summary>'+para(clue)+small('reviewlog',t('Relire mes décisions','Review my choices'))+'</details>'
  }
  const hint=r.end.end===5?t('Les sept serrures sont ouvertes. Retrouvez les lettres de Milady dans le courrier de la Cour.','All seven locks are open. Look for Milady’s letters in the Court post.'):
   r.id==='U'?t('Relisez vos décisions au bal. Quel secret de Jeanne avez-vous confié à Milady ?','Revisit your choices at the ball. What secret of Jeanne’s did you share with Milady?'):
   r.won?t('Avant de garder le portrait de Milady, demandez-lui la permission.','Ask Milady’s permission before keeping her portrait.'):
    t('Regardez ce que reflète la vitre. Que voyez-vous derrière votre modèle ?','Look at the reflection in the glass. What can you see behind your sitter?');
  return '<details class="review" translate="no"><summary>'+t('Dans le secret de Milady','Milady’s secret')+'</summary>'+para(hint)+small('reviewlog',t('Relire mes décisions','Review my choices'))+'</details>'
 }
 document.addEventListener('click',event=>{
  if(event.target.closest?.('[data-language42]')&&(modal.open||typeof Shelf44==='undefined')&&
     ['intro','library','journal','read'].includes(data.page))render(true)
 });
 return {shelf,featured,card,badge,sceneLabel,invite,confirm,next,review,onward,isSaga,paid,current,heart,returnLink,series,sequels,coming}
})();
