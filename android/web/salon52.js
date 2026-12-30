// One portrait per heart. Purchases, progress and endings belong to each episode.
const Salon52=(()=>{
 const t=lang48;
 const series=()=>t('Les dix visages du lys','The Ten Faces of the Lily');
 const isLily=id=>id==='W'||id==='U';
 const number=id=>stories[id].episode;
 const episode=id=>t('Épisode '+number(id)+' sur 10','Episode '+number(id)+' of 10');
 const sceneLabel=id=>t('Ép. ','Ep. ')+number(id);
 const title=id=>id==='U'?t('Le Bal des veuves','The Widows’ Ball'):t('La morte a bougé','The Dead Woman Moved');
 const terms=id=>'<small>'+t('Épisode '+number(id)+' uniquement. Relectures gratuites sur ce profil. Pour débloquer la suite, résolvez l’enquête et terminez l’épilogue. Vous pouvez continuer sans conquérir le cœur de Milady.',
  'Episode '+number(id)+' only. Replay it free on this profile. Solve the case and finish the epilogue to unlock the next episode. You can continue without winning Milady’s heart.')+'</small><small>'+t('Perles de jeu uniquement. Aucun paiement réel.','In-game pearls only. No real payment.')+'</small>';
 const locked=()=>t('Résolvez l’enquête de Paris et terminez la traversée.','Solve the Paris case and finish the crossing.');
 const replay=id=>t('Rejouer l’épisode '+number(id)+' gratuitement','Replay episode '+number(id)+' for free');
 function current(p){
  const active=nextRead28(p);
  if(isLily(active))return active;
  if(pending28(p.runs.U))return 'U';
  return pending28(p.runs.W)||!eligible52(p,2)?'W':'U'
 }
 function badge(p,id='W'){
  return sceneLabel(id)+' · '+(p&&hasPass52(p,stories[id])?t('Acquis','Owned'):price51(stories[id].price))
 }
 function chapter(p,id,full){
  const s=stories[id],r=p.runs[id],open=eligible52(p,s.episode),owned=hasPass52(p,s);
  const label=!open?ico('lock')+locked():pending28(r)?t('Reprendre','Continue'):r?t('Revoir la fin','Read the ending'):
   owned?t('Commencer','Start'):t('Découvrir','Explore')+' · '+price51(s.price);
  return btn(coverAction28(p,id),art(s.portrait)+'<span class="copy52"><span class="tag52">'+episode(id)+' · '+(id==='U'?t('Londres','London'):'Paris')+'</span>'+
   '<strong>'+(full?title(id):'Milady de Winter')+'</strong><em>'+(full?owned?t('Acquis · Relecture offerte','Owned · Free replay'):s.difficulty:series())+'</em>'+
   (full?'':'<span>'+title(id)+'</span>')+'</span><span class="go52">'+label+(open?ico('next'):'')+'</span>','chapter52',!open)+
   (full&&r?'<div class="actions53">'+small('restart:'+id,replay(id))+(id==='U'?back('invite:U',t('Précédemment…','Previously…')):'')+'</div>':'')
 }
 function card(p,full=false){
  const count=eligible52(p,3)?2:eligible52(p,2)?1:0;
  return '<section class="serial52" translate="no" aria-label="'+series()+'">'+
   (full?'<div class="heading53"><span class="tag52">Milady de Winter</span><h2>'+series()+'</h2>'+
     '<span class="tag52">'+t('Progression','Progress')+' · '+count+' / 10</span>'+
     '<p>'+t('Deux épisodes disponibles. Chaque épisode s’achète séparément après la résolution du précédent.','Two episodes available. Each episode is sold separately once you solve the previous case.')+'</p></div>'+
     chapter(p,'W',true)+chapter(p,'U',true):
    '<div class="line28"><h2>Sagas</h2>'+btn('shelf:sagas',t('Tous les épisodes','All episodes')+ico('next'),'see28')+'</div>'+chapter(p,current(p),false))+'</section>'
 }
 function offer(p,id){
  const s=stories[id],price=s.price,suffix=id==='W'?'':':U';
  const balance=p?t('Solde · ','Balance · ')+price51(p.coins):'';
  if(hasPass52(p,s)){
   const r=p.runs[id];
   return '<div class="pass52" translate="no"><b>'+t('Épisode '+number(id)+' acquis · Relectures gratuites','Episode '+number(id)+' owned · Free replays')+'</b>'+
    main((r?'resume:':'start:')+id,pending28(r)?t('Reprendre','Resume'):r?t('Revoir la fin','Read the ending'):t('Retrouver Milady','Meet Milady'))+'</div>'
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
 function invite(guide,preview,id){
  const s=stories[id],p=preview?null:data.p;
  if(id==='U'&&!eligible52(p,2))return pop(title(id),para(locked())+main(p?'shelf:sagas':'browse:W',t('Voir la saga','Explore the saga')));
  pop(s.name,'<div class="intro52"><div class="plate52">'+art(s.portrait)+
   '<div translate="no"><span class="tag52">'+episode(id)+'</span><h3>'+title(id)+'</h3><em>'+series()+'</em></div></div>'+
   '<p class="letter">'+esc(s.quote)+'</p>'+context48(id)+(id==='U'?recap(p):'')+
   '<p class="facts30" translate="no">'+t('Difficile · 4/5 · 18 scènes · 7 serrures · 5 fins','Hard · 4/5 · 18 scenes · 7 locks · 5 endings')+'</p>'+
   offer(p,id)+'<p>'+esc(s.note)+'</p>'+guide+
   (preview?back('browse','Voir les autres cœurs'):readingOptions42(id)+small('shelf:sagas',t('Tous les épisodes','All episodes'))+back('close','Plus tard'))+'</div>')
 }
 function confirm(p,id='W'){
  if(!p||!isLily(id))return;
  const s=stories[id],price=s.price,before=p.coins;
  if(!eligible52(p,s.episode)||hasPass52(p,s)||before<price)return invitation(id);
  pop(t('Confirmer l’achat','Confirm purchase'),'<section class="pass52" translate="no"><span class="tag52">Milady · '+episode(id)+'</span><h3>'+title(id)+'</h3>'+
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
   small('shelf:sagas',t('Tous les épisodes','All episodes'))+'</aside>'
 }
 function review(r){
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
 return {card,badge,sceneLabel,invite,confirm,next,review,brussels,isLily,current}
})();
