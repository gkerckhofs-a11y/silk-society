// One portrait per heart. Purchases, progress and endings belong to each episode.
const Salon52=(()=>{
 const t=lang48;
 const episodes={W:['W','U'],P:['P','I'],N:['N','Q']};
 const sequels=Object.values(episodes).flatMap(ids=>ids.slice(1));
 const owner=new Map(Object.entries(episodes).flatMap(([lead,ids])=>ids.map(id=>[id,lead])));
 const heart=id=>owner.get(id)||id;
 const isSaga=id=>owner.has(id);
 // The original, free chapters keep their historical shelf and save key.
 const paid=id=>isSaga(id)&&stories[id].shelf==='sagas';
 const name=id=>({P:t('Capitaine Sorel','Captain Sorel'),W:'Milady de Winter',N:'Lady Noor Grey'})[heart(id)];
 const series=id=>t(...{
  W:['Les dix visages du lys','The Ten Faces of the Lily'],
  P:['Les Amants des Caraïbes','Lovers of the Caribbean'],
  N:['Les Cartes de Lady Grey','Lady Grey’s Maps']
 }[heart(id)]);
 const number=id=>episodes[heart(id)].indexOf(id)+1;
 const count=id=>stories[episodes[heart(id)][1]].count;
 const eligible=(p,id)=>!paid(id)||eligible52(p,number(id),stories[id].series);
 const episode=id=>t('Épisode '+number(id)+' sur '+count(id),'Episode '+number(id)+' of '+count(id));
 const sceneLabel=id=>t('Ép. ','Ep. ')+number(id);
 const place=id=>({W:'Paris',U:t('Londres','London'),P:'Sainte-Luce',I:t('La Havane','Havana'),N:t('Londres','London'),Q:t('Madère · Funchal','Madeira · Funchal')})[id];
 const title=id=>t(...{
  W:['La morte a bougé','The Dead Woman Moved'],U:['Le Bal des veuves','The Widows’ Ball'],
  P:['Le dernier baiser du pirate','The Pirate’s Last Kiss'],I:['Les Fantômes de La Havane','The Ghosts of Havana'],
  N:['L’île sans nom','The Nameless Island'],Q:['La Rue des absents','The Street of the Missing']
 }[id]);
 const visit=id=>heart(id)==='N'?t('Douze lettres vous attendent à Funchal. Leurs auteurs habitent tous la même rue. D’après le plan que Noor vient de signer, cette rue n’existe pas.','Twelve letters are waiting for you in Funchal. Everyone who wrote to you lives on the same street. According to the map Noor just signed, that street doesn’t exist.'):
  t('Sur le port de La Havane, un marchand déroule une toile vieille de vingt ans. Gabriel reconnaît les deux fenêtres allumées. « C’est la maison où je suis né. »','A merchant in Havana harbour unrolls a twenty-year-old painting. Gabriel recognises the two glowing windows. “That’s the house where I was born.”');
 const terms=id=>'<small>'+t('Épisode '+number(id)+' uniquement. Relectures gratuites sur ce profil. Pour débloquer la suite, résolvez l’intrigue et terminez l’épilogue. Vous pouvez continuer sans conquérir le cœur de '+stories[id].short+'.',
  'Episode '+number(id)+' only. Replay it free on this profile. Solve the case and finish the epilogue to unlock the next episode. You can continue without winning '+stories[id].short+'’s heart.')+'</small><small>'+t('Perles de jeu uniquement. Aucun paiement réel.','In-game pearls only. No real payment.')+'</small>';
 const locked=id=>t(...{
  W:['Résolvez l’enquête de Paris et terminez la traversée.','Solve the Paris case and finish the crossing.'],
  P:['Sauvez L’Indocile à Sainte-Luce et terminez l’épilogue.','Save L’Indocile in Sainte-Luce and finish the epilogue.'],
  N:['Faites imprimer la carte d’Orimara avec les signatures de Noor et d’Ada, puis terminez l’épilogue.','Have the map of Orimara printed with both Noor’s and Ada’s signatures, then finish the epilogue.']
 }[heart(id)]);
 const firstFree=id=>id==='N'?
  t('L’aventure de Londres reste gratuite. Pour acheter la suite, faites imprimer la carte d’Orimara avec les deux signatures et lisez l’épilogue.','London remains free. To buy the sequel, print the map of Orimara with both signatures and read the epilogue.'):
  t('L’aventure de Sainte-Luce reste gratuite. Pour acheter la suite, sauvez L’Indocile et terminez l’épilogue.','Sainte-Luce remains free. Save L’Indocile and complete the epilogue to buy the sequel.');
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
  return '<section class="serial52" data-saga="'+lead+'" translate="no" aria-label="'+series(lead)+'">'+
   (full?'<div class="heading53"><span class="tag52">'+name(lead)+'</span><h2>'+series(lead)+'</h2>'+
     '<span class="tag52">'+t('Progression','Progress')+' · '+solved+' / '+count(lead)+'</span>'+
     '<p>'+(!paid(lead)?firstFree(lead):
     t('Deux épisodes disponibles. Chaque épisode s’achète séparément après la résolution du précédent.','Two episodes available. Each episode is sold separately once you solve the previous case.'))+'</p></div>'+
     chapter(p,first,true)+chapter(p,second,true)+
     (second==='Q'&&solved===2?'<details class="recap53"><summary>'+t('À venir · Lisbonne · ','Coming next · Lisbon · ')+t(...planned.Q.title)+'</summary>'+
       art(planned.Q.art,t('Lisbonne','Lisbon'),'wide destination53')+para(t('L’épisode 3 sera vendu séparément dès sa sortie.','Episode 3 will be sold separately upon release.'))+'</details>':''):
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
 function recap54(p){
  const prior=p.runs.I?.prior54||prior54(p);
  const bond=[
   '',
   t('Vous avez regagné votre théâtre. Ninon a remarqué un changement sur votre affiche, juste au niveau de son nez.','You returned to your theatre. Ninon noticed a change to his nose on your poster.'),
   t('Vous avez réservé deux places au capitaine et à Inès, en amis.','You offered the captain and Inès two tickets as friends.'),
   t('Vous avez partagé une dernière heure avant la marée. Vous avez gardé les deux tasses à café.','You shared one last hour before the tide. You kept both coffee cups.'),
   t('Gabriel a marqué d’une croix chaque port de votre tournée. À votre cou brille son verre bleu.','Gabriel marked every port on your tour with a cross. His blue sea glass hangs at your neck.'),
   t('Sur votre première toile à deux, Gabriel a peint les deux fenêtres allumées d’une maison qui vous reste à trouver.','On your first painting together, Gabriel added two glowing windows to a house you have yet to find.')
  ][prior?.ending];
  return '<details class="recap53" translate="no"><summary>'+t('Précédemment à Sainte-Luce','Previously in Sainte-Luce')+'</summary>'+
   para(t('Vous avez déguisé L’Indocile en décor de théâtre. À votre signal, Inès a fait passer le navire sous le pont, au nez du gouverneur.','You disguised L’Indocile as stage scenery. At your signal, Inès sailed the ship under the bridge, right under the governor’s nose.'))+
   (bond?para(bond):'')+'</details>'
 }
 function recap55(p){
  const prior=p.runs.Q?.prior55||prior55(p);
  const bond=[
   '',
   t('Vous l’avez regardée partir du quai. Depuis, à chaque bal, vous cherchez la douairière aux plumes pour retrouver le nord.','You watched her sail away. Ever since, at every ball you’ve looked for the dowager in feathers to find north.'),
   t('Vous vous êtes écrit en amis. Avec les caricatures du capitaine, Noor vous a envoyé une plume de la douairière.','You wrote to each other as friends. Along with her caricatures of the captain, Noor sent you a feather from the dowager’s hat.'),
   t('Après une dernière heure en cabine, vous avez regagné le quai. Noor avait retracé quatre syllabes sur votre poignet.','After one last hour in her cabin you returned to the quay. Noor had written those four syllables on your wrist again.'),
   t('Elle vous a confié la boussole de son père. Le soir de son retour, votre lampe l’attendait à la fenêtre.','She entrusted you with her father’s compass. The evening she came home, a lamp was waiting for her at your window.'),
   t('Vous avez partagé une cabine et fait ensemble le tour d’Orimara. De retour à Londres, vous vous êtes disputé la dernière cerise.','You shared a cabin and sailed around Orimara together. Back in London, you quarrelled over the last cherry.')
  ][prior?.ending];
  return '<details class="recap53" translate="no"><summary>'+t('Précédemment à Londres','Previously in London')+'</summary>'+
   para(t('Vous avez fait imprimer la carte d’Orimara avec les signatures de la cartographe Noor Grey et de la pilote Ada Venn. Le courrier a pu contourner les récifs.','With your help, the map of Orimara went to press bearing two signatures, cartographer Noor Grey’s and pilot Ada Venn’s. The mail ship sailed clear of the reefs.'))+
   (bond?para(bond):'')+'</details>'
 }
 function invite(guide,preview,id){
  const s=stories[id],p=preview?null:data.p;
  if(number(id)>1&&!eligible(p,id))return pop(title(id),para(locked(id))+main(p?'shelf:sagas:'+heart(id):'browse:'+heart(id),t('Voir la saga','Explore the saga')));
  pop(s.name,'<div class="intro52"><div class="plate52">'+art(s.portrait)+
   '<div translate="no"><span class="tag52">'+episode(id)+'</span><h3>'+title(id)+'</h3><em>'+series(id)+'</em></div></div>'+
   '<p class="letter">'+esc(s.quote)+'</p>'+context48(id)+(id==='U'?recap(p):id==='I'?recap54(p):id==='Q'?recap55(p):'')+
   '<p class="facts30" translate="no">'+t(s.grade,window.SilkEnglish?.[s.grade]||s.grade)+' · '+s.difficulty+' · '+(paid(id)?18:15)+t(' scènes · 7 serrures · 5 fins',' scenes · 7 locks · 5 endings')+'</p>'+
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
  const id=episodes[lead][1],run=p.runs[id],noor=lead==='N';
  const prior=noor?prior55(p):prior54(p),memory=noor?run?.prior55:run?.prior54;
  const changed=memory&&prior&&prior.ending!==memory.ending;
  const hint=noor?
   t('Choisissez la plaque à poignée carrée, faites-la viser par Ada et soufflez « Orimara » à Noor quand elle vous le demande. Puis exigez les deux signatures à l’atelier.','Choose the square-handled plate, get Ada’s approval and whisper “Orimara” when Noor asks. Then insist on both signatures at the print shop.'):
   t('Dissimulez les dauphins d’or, faites descendre la lune jusqu’au canal et jetez les œillets pour donner le signal à Inès.','Hide the golden dolphins, lower the moon into the canal and toss the carnations to give Inès the signal.');
  return '<aside class="next52" translate="no"><span class="tag52">'+episode(id)+' · '+place(id)+'</span>'+
   '<h3>'+title(id)+'</h3>'+
   (eligible(p,id)?
    (!noor&&!run&&prior?.ending===5?para(t('Il vous faudra trois ans pour trouver la maison aux deux fenêtres. Voici comment le voyage a commencé.','It will take you three years to find the house with two windows. Here is how the journey began.')):'')+
    (run?'':art(stories[id].portrait,'','wide destination53')+para(visit(id)))+
    (changed?para(t('Votre partie en cours garde votre précédent dénouement. Rejouez le deuxième épisode pour retrouver le souvenir de votre dernière aventure réussie.','Your current game keeps the earlier ending. Replay episode two to carry over your latest successful ending.'))+small('restart:'+id,replay(id)):'')+
    main('invite:'+id,run?t('Retrouver l’épisode 2','Return to episode 2'):t('Découvrir l’épisode 2','Explore episode 2')+(hasPass52(p,stories[id])?'':' · '+price51(stories[id].price))):
    para(locked(id))+para(hint)+(archived?'':main('restart:'+lead,replay(lead))))+
   small('shelf:sagas:'+lead,t('Tous les épisodes','All episodes'))+'</aside>'
 }
 const planned={
  U:{city:['Bruxelles','Brussels'],title:['La dentellière de la Monnaie','The Lacemaker of La Monnaie'],art:'Ubruxelles',
   invitation:['Votre place pour Bruxelles est réservée.','Your place on the journey to Brussels is reserved.'],
   gate:['Pour poursuivre la saga, sauvez la Rose avant la dernière valse et terminez l’épilogue.','To continue the saga, save the Rose before the last waltz and finish the epilogue.'],
   hint:['Suivez la trace de poudre bleue et cherchez comment prévenir la Rose avant qu’elle ne s’installe devant l’objectif.','Follow the blue powder and find a way to warn the Rose before she sits for her portrait.']},
  I:{city:['Carthagène','Cartagena'],title:['La Fiancée du fort','The Bride of the Fort'],art:'Icarthagene',
   invitation:['Cap sur Carthagène.','Set sail for Cartagena.'],
   gate:['Pour poursuivre la saga, sauvez Inès et son équipage avant minuit et terminez l’épilogue.','Save Inès and her crew before midnight and finish the epilogue to continue the saga.'],
   hint:['Regardez les feux depuis la mer. Masquez le feu du théâtre et prévenez Inès avec trois éclats bleus.','Look at the lights from the sea. Hide the theatre light and warn Inès with three blue flashes.']},
  Q:{city:['Lisbonne','Lisbon'],title:['Le Bal des imposteurs','The Impostors’ Ball'],art:'Qlisbonne',
   invitation:['Noor vous donne rendez-vous à Lisbonne.','Noor will meet you in Lisbon.'],
   gate:['Pour poursuivre la saga, remettez les douze foyers de la rue du Jasmin sur le plan avant midi et lisez l’épilogue.','To continue the saga, put all twelve homes on Jasmine Street back on the map by noon and read the epilogue.'],
   hint:['Suivez la rigole depuis le lavoir, puis superposez la broderie au plan. Le juge doit voir le facteur remettre une lettre à Rosa au numéro 12.','Follow the runnel from the washhouse, then lay the embroidery over the map. The judge must see the postman deliver a letter to Rosa at No. 12.']}
 };
 function onward(p,archived,id){
  if(id==='N'||id==='P')return sequel(p,archived,id);
  if(!Object.hasOwn(planned,id))return '';
  const next=planned[id],solved=eligible52(p,3,stories[id].series);
  // Hiding a private scene can lead straight here, skipping the epilogue action.
  if(!solved&&!archived&&p.runs[id]?.end?.caseWon){
   return '<aside class="next52" translate="no">'+main('epilogue',t('Terminer l’épilogue','Finish the epilogue'))+'</aside>'
  }
  // Show the miniature at the reveal. Keep the wide city view for the shelf and archive.
  const miniature=id==='Q'&&!archived&&p.runs.Q?.end?.caseWon&&solved;
  return '<aside class="next52" translate="no">'+
   (miniature?art('Qsecret',t('La femme masquée sur la miniature','The masked woman in the miniature'),'wide destination53'):'')+
   '<span class="tag52">'+t('À venir · Épisode 3 sur ','Coming next · Episode 3 of ')+count(id)+' · '+t(...next.city)+'</span>'+
   '<h3>'+t(...next.title)+'</h3>'+
   (solved?(miniature?'':art(next.art,'','wide destination53'))+para(t(...next.invitation)+' '+t('L’épisode 3 pourra être acheté séparément dès sa sortie.','Episode 3 will be sold separately upon release.')):
    para(t(...next.gate))+para(t(...next.hint))+(archived?'':main('restart:'+id,replay(id))))+
   small('shelf:sagas:'+heart(id),t('Tous les épisodes','All episodes'))+'</aside>'
 }
 function review(r){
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
 return {shelf,featured,card,badge,sceneLabel,invite,confirm,next,review,onward,isSaga,paid,current,heart,returnLink,series,sequels}
})();
