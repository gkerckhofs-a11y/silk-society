// One portrait per heart. Purchases, progress and endings belong to each episode.
const Salon52=(()=>{
 const t=lang48;
 const episodes={W:['W','U'],P:['P','I']};
 const heart=id=>id==='I'?'P':id==='U'?'W':id;
 const isSaga=id=>Object.hasOwn(episodes,heart(id));
 const paid=id=>isSaga(id)&&id!=='P';
 const pirate=id=>heart(id)==='P';
 const name=id=>pirate(id)?t('Capitaine Sorel','Captain Sorel'):'Milady de Winter';
 const series=id=>pirate(id)?t('Les Amants des Caraïbes','Lovers of the Caribbean'):t('Les dix visages du lys','The Ten Faces of the Lily');
 const number=id=>id==='P'?1:stories[id].episode;
 const count=id=>pirate(id)?6:10;
 const eligible=(p,id)=>id==='P'||eligible52(p,number(id),stories[id].series);
 const episode=id=>t('Épisode '+number(id)+' sur '+count(id),'Episode '+number(id)+' of '+count(id));
 const sceneLabel=id=>t('Ép. ','Ep. ')+number(id);
 const place=id=>({W:'Paris',U:t('Londres','London'),P:'Sainte-Luce',I:t('La Havane','Havana')})[id];
 const title=id=>t(...{
  W:['La morte a bougé','The Dead Woman Moved'],U:['Le Bal des veuves','The Widows’ Ball'],
  P:['Le dernier baiser du pirate','The Pirate’s Last Kiss'],I:['Les Fantômes de La Havane','The Ghosts of Havana']
 }[id]);
 const terms=id=>'<small>'+t('Épisode '+number(id)+' uniquement. Relectures gratuites sur ce profil. Pour débloquer la suite, résolvez l’intrigue et terminez l’épilogue. Vous pouvez continuer sans conquérir le cœur de '+stories[id].short+'.',
  'Episode '+number(id)+' only. Replay it free on this profile. Solve the case and finish the epilogue to unlock the next episode. You can continue without winning '+stories[id].short+'’s heart.')+'</small><small>'+t('Perles de jeu uniquement. Aucun paiement réel.','In-game pearls only. No real payment.')+'</small>';
 const locked=id=>pirate(id)?t('Sauvez L’Indocile à Sainte-Luce et terminez l’épilogue.','Save L’Indocile in Sainte-Luce and finish the epilogue.'):t('Résolvez l’enquête de Paris et terminez la traversée.','Solve the Paris case and finish the crossing.');
 const replay=id=>t('Rejouer l’épisode '+number(id)+' gratuitement','Replay episode '+number(id)+' for free');
 function current(p,lead){
  if(!isSaga(lead))return lead;
  const [first,second]=episodes[heart(lead)],active=nextRead28(p);
  if(heart(active)===first)return active;
  if(pending28(p.runs[second]))return second;
  return pending28(p.runs[first])||!eligible(p,second)?first:second
 }
 function badge(p,id='W'){
  return sceneLabel(id)+' · '+(id==='P'?t('Gratuit','Free'):p&&hasPass52(p,stories[id])?t('Acquis','Owned'):price51(stories[id].price))
 }
 function chapter(p,id,full){
  const s=stories[id],r=p.runs[id],open=eligible(p,id),owned=paid(id)&&hasPass52(p,s);
  const label=!open?ico('lock')+locked(id):pending28(r)?t('Reprendre','Continue'):r?t('Revoir la fin','Read the ending'):
   id==='P'?t('Jouer gratuitement','Play for free'):owned?t('Commencer','Start'):t('Découvrir','Explore')+' · '+price51(s.price);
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
     '<p>'+(pirate(lead)?t('L’aventure de Sainte-Luce reste gratuite. Pour acheter la suite, sauvez L’Indocile et terminez l’épilogue.','Sainte-Luce remains free. Save L’Indocile and complete the epilogue to buy the sequel.'):
     t('Deux épisodes disponibles. Chaque épisode s’achète séparément après la résolution du précédent.','Two episodes available. Each episode is sold separately once you solve the previous case.'))+'</p></div>'+
     chapter(p,first,true)+chapter(p,second,true):
    '<div class="line28"><h2>Sagas</h2>'+btn('shelf:sagas',t('Tous les épisodes','All episodes')+ico('next'),'see28')+'</div>'+chapter(p,current(p,lead),false))+'</section>'
 }
 function shelf(p,list){
  const sorted=list.filter(isSaga).sort((a,b)=>Number(b===data.sagaFocus54)-Number(a===data.sagaFocus54));
  return sorted.map(lead=>card(p,true,lead)).join('')
 }
 function featured(p,id,gender,pair){
  const first=firstGender38(p,gender)==='men'?'P':'W';
  return [first,first==='W'?'P':'W'].find(k=>
   k!==heart(id)&&(gender==='all'||stories[k].gender===gender)&&(!pair.includes(k)||current(p,k)!==k))
 }
 function returnLink(id){
  const book=paid(id)?id:'W';
  return small('invite:'+book,t('Retour à ','Back to ')+stories[book].short)
 }
 function offer(p,id){
  const s=stories[id],price=s.price,suffix=id==='W'?'':':'+id;
  const balance=p?t('Solde · ','Balance · ')+price51(p.coins):'';
  if(id==='P'){
   const r=p?.runs.P;
   return '<div class="pass52" translate="no"><b>'+t('Épisode 1 gratuit','Episode 1 is free')+'</b>'+
    para(t('Pour découvrir la suite, sauvez L’Indocile et terminez le premier épisode. Vous pourrez alors acheter le second pour ','Save L’Indocile and finish episode one. You can then buy episode two for ')+price51(stories.I.price)+'.')+
    (!p?main('begin:P',t('Créer mon personnage','Create my character')):r?main('resume:P',pending28(r)?t('Reprendre','Resume'):t('Revoir la fin','Read the ending')):main('start:P',t('Séduire Gabriel','Woo Gabriel')))+'</div>'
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
 function invite(guide,preview,id){
  const s=stories[id],p=preview?null:data.p;
  if(number(id)>1&&!eligible(p,id))return pop(title(id),para(locked(id))+main(p?'shelf:sagas:'+heart(id):'browse:'+heart(id),t('Voir la saga','Explore the saga')));
  pop(s.name,'<div class="intro52"><div class="plate52">'+art(s.portrait)+
   '<div translate="no"><span class="tag52">'+episode(id)+'</span><h3>'+title(id)+'</h3><em>'+series(id)+'</em></div></div>'+
   '<p class="letter">'+esc(s.quote)+'</p>'+context48(id)+(id==='U'?recap(p):id==='I'?recap54(p):'')+
   '<p class="facts30" translate="no">'+(pirate(id)?t('Accessible · 2/5','Accessible · 2/5'):t('Difficile · 4/5','Hard · 4/5'))+' · '+(id==='P'?15:18)+t(' scènes · 7 serrures · 5 fins',' scenes · 7 locks · 5 endings')+'</p>'+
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
 function brussels(p,archived){
  const solved=eligible52(p,3);
  // Hiding a private scene can lead straight here, skipping the epilogue action.
  if(!solved&&!archived&&p.runs.U?.end?.caseWon){
   return '<aside class="next52" translate="no">'+main('epilogue',t('Terminer l’épilogue','Finish the epilogue'))+'</aside>'
  }
  return '<aside class="next52" translate="no"><span class="tag52">'+t('À venir · Épisode 3 sur 10 · Bruxelles','Coming next · Episode 3 of 10 · Brussels')+'</span>'+
   '<h3>'+t('La dentellière de la Monnaie','The Lacemaker of La Monnaie')+'</h3>'+
   (solved?art('Ubruxelles','','wide destination53')+para(t('Votre place pour Bruxelles est réservée. L’épisode 3 pourra être acheté séparément dès sa sortie.','Your place on the journey to Brussels is reserved. Episode 3 will be sold separately upon release.')):
    para(t('Pour poursuivre la saga, sauvez la Rose avant la dernière valse et terminez l’épilogue.','To continue the saga, save the Rose before the last waltz and finish the epilogue.'))+
    para(t('Suivez la trace de poudre bleue et cherchez comment prévenir la Rose avant qu’elle ne s’installe devant l’objectif.','Follow the blue powder and find a way to warn the Rose before she sits for her portrait.'))+
    (archived?'':main('restart:U',replay('U'))))+
   small('shelf:sagas:W',t('Tous les épisodes','All episodes'))+'</aside>'
 }
 function havana(p,archived){
  const run=p.runs.I,prior=prior54(p),solved=eligible(p,'I');
  const changed=run?.prior54&&prior&&prior.ending!==run.prior54.ending;
  return '<aside class="next52" translate="no"><span class="tag52">'+episode('I')+' · '+place('I')+'</span>'+
   '<h3>'+title('I')+'</h3>'+
   (solved?
    (!run&&prior?.ending===5?para(t('Il vous faudra trois ans pour trouver la maison aux deux fenêtres. Voici comment le voyage a commencé.','It will take you three years to find the house with two windows. Here is how the journey began.')):'')+
    (run?'':art('I00','','wide destination53')+para(t('Sur le port de La Havane, un marchand déroule une toile vieille de vingt ans. Gabriel reconnaît les deux fenêtres allumées. « C’est la maison où je suis né. »','A merchant in Havana harbour unrolls a twenty-year-old painting. Gabriel recognises the two glowing windows. “That’s the house where I was born.”')))+
    (changed?para(t('Votre partie à La Havane conserve votre premier départ. Rejouez le deuxième épisode pour reprendre votre dernière traversée réussie.','Your current game in Havana keeps your earlier departure. Replay episode two to use your latest successful crossing.'))+small('restart:I',replay('I')):'')+
    main('invite:I',run?t('Retrouver l’épisode 2','Return to episode 2'):t('Découvrir l’épisode 2','Explore episode 2')+(hasPass52(p,stories.I)?'':' · '+price51(stories.I.price))):
    para(locked('I'))+para(t('Dissimulez les dauphins d’or, faites descendre la lune jusqu’au canal et jetez les œillets pour donner le signal à Inès.','Hide the golden dolphins, lower the moon into the canal and toss the carnations to give Inès the signal.'))+
    (archived?'':main('restart:P',replay('P'))))+
   small('shelf:sagas:P',t('Tous les épisodes','All episodes'))+'</aside>'
 }
 function cartagena(p,archived){
  const solved=eligible52(p,3,'indocile');
  if(!solved&&!archived&&p.runs.I?.end?.caseWon){
   return '<aside class="next52" translate="no">'+main('epilogue',t('Terminer l’épilogue','Finish the epilogue'))+'</aside>'
  }
  return '<aside class="next52" translate="no"><span class="tag52">'+t('À venir · Épisode 3 sur 6 · Carthagène','Coming next · Episode 3 of 6 · Cartagena')+'</span>'+
   '<h3>'+t('La Fiancée du fort','The Bride of the Fort')+'</h3>'+
   (solved?art('Icarthagene','','wide destination53')+para(t('Cap sur Carthagène. Vous pourrez acheter l’épisode 3 séparément dès sa sortie.','Set sail for Cartagena. Episode three will be sold separately upon release.')):
    para(t('Pour poursuivre la saga, sauvez Inès et son équipage avant minuit et terminez l’épilogue.','Save Inès and her crew before midnight and finish the epilogue to continue the saga.'))+
    para(t('Regardez les feux depuis la mer. Masquez le feu du théâtre et prévenez Inès avec trois éclats bleus.','Look at the lights from the sea. Hide the theatre light and warn Inès with three blue flashes.'))+
    (archived?'':main('restart:I',replay('I'))))+
   small('shelf:sagas:P',t('Tous les épisodes','All episodes'))+'</aside>'
 }
 function review(r){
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
 return {shelf,featured,card,badge,sceneLabel,invite,confirm,next,review,brussels,isSaga,paid,current,heart,returnLink,havana,cartagena}
})();
