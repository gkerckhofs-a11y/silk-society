// One purchase covers one episode. Reading, replaying and viewing a title never spend pearls.
const Salon52=(()=>{
 const t=lang48;
 const series=()=>t('Les dix visages du lys','The Ten Faces of the Lily');
 const episode=()=>t('Épisode 1 sur 10','Episode 1 of 10');
 const title=()=>t('La morte a bougé','The Dead Woman Moved');
 const scope=()=>t('Épisode 1 uniquement. Relectures gratuites sur ce profil. Pour acheter la suite, résolvez l’enquête et terminez l’épilogue. Vous pouvez poursuivre la saga sans conquérir le cœur de Milady.',
  'Episode 1 only. Replay it free on this profile. Solve the case and finish the epilogue before buying the next episode. You can continue without winning Milady’s heart.');
 const terms=()=>'<small>'+scope()+'</small><small>'+t('Perles de jeu uniquement. Aucun paiement réel.','In-game pearls only. No real payment.')+'</small>';
 const sceneLabel=()=>t('Ép. 1','Ep. 1');
 function badge(p){
  return sceneLabel()+' · '+(p&&hasPass52(p)?t('Acquis','Owned'):price51(stories.W.price))
 }
 function card(p,full=false){
  const s=stories.W,r=p.runs.W;
  const action=pending28(r)?t('Reprendre','Continue'):r?t('Revoir la fin','Read the ending'):hasPass52(p)?t('Commencer','Start'):t('Découvrir','Explore');
  return '<section class="serial52" translate="no" aria-label="'+series()+'">'+
   (full?'':'<div class="line28"><h2>Sagas</h2>'+btn('shelf:sagas',t('Voir la collection','View collection')+ico('next'),'see28')+'</div>')+
   btn(coverAction28(p,'W'),art(s.portrait)+'<span class="copy52"><span class="tag52">'+episode()+' · '+s.difficulty+'</span>'+
   '<strong>Milady de Winter</strong><em>'+series()+'</em><span>'+title()+'</span></span>'+
   '<span class="go52">'+action+(!r&&!hasPass52(p)?' · '+price51(s.price):'')+ico('next')+'</span>','chapter52')+
   (full?'<p>'+t('Une seule femme à séduire au fil de dix épisodes. Chaque épisode s’achète séparément, après avoir résolu l’enquête précédente.','One woman to woo over ten episodes. Each episode is sold separately once you solve the previous case.')+'</p>'+
    (r?small('restart:W',t('Rejouer l’épisode 1 gratuitement','Replay episode 1 for free')):''):'')+'</section>'
 }
 function offer(p){
  const price=stories.W.price;
  const balance=p?t('Solde · ','Balance · ')+price51(p.coins):'';
  if(p&&hasPass52(p)){
   const r=p.runs.W;
   return '<div class="pass52" translate="no"><b>'+t('Épisode 1 acquis · Relectures gratuites','Episode 1 owned · Free replays')+'</b>'+
    main(r?'resume:W':'start:W',pending28(r)?t('Reprendre','Resume'):r?t('Revoir la fin','Read the ending'):t('Séduire Milady','Woo Milady'))+'</div>'
  }
  const action=!p?'<small>'+t('Vous commencez avec 100 perles. Vous pouvez gagner les perles manquantes en jouant gratuitement.',
    'You start with 100 pearls. You can earn the rest by playing free adventures.')+'</small>'+main('begin:W',t('Créer mon personnage','Create my character')):
    p.coins>=price?main('offerPass52',t('Débloquer l’épisode 1','Unlock episode 1')):
    '<p role="status">'+t('Il vous manque ','You need another ')+price51(price-p.coins)+'.</p>'+
    main('earnSaga52',t('Gagner des perles','Earn pearls'))+
    small('wallet:W',t('Simuler un achat de perles','Simulate a pearl purchase'));
  return '<div class="pass52" translate="no"><div class="balance52"><b>'+t('Épisode 1 · ','Episode 1 · ')+price51(price)+'</b><span>'+balance+'</span></div>'+terms()+action+'</div>'
 }
 function invite(guide,preview){
  const s=stories.W;
  pop(s.name,'<div class="intro52"><div class="plate52">'+art(s.portrait)+
   '<div translate="no"><span class="tag52">'+episode()+'</span><h3>'+title()+'</h3><em>'+series()+'</em></div></div>'+
   '<p class="letter">'+esc(s.quote)+'</p>'+context48('W')+
   '<p class="facts30" translate="no">'+t('Difficile · 4/5 · 18 scènes · 7 serrures · 5 fins','Hard · 4/5 · 18 scenes · 7 locks · 5 endings')+'</p>'+
   offer(preview?null:data.p)+'<p>'+esc(s.note)+'</p>'+guide+
   (preview?back('browse','Voir les autres cœurs'):readingOptions42('W')+back('close','Plus tard'))+'</div>')
 }
 function confirm(p){
  if(!p)return;
  const price=stories.W.price,before=p.coins;
  if(hasPass52(p)||before<price)return invitation('W');
  pop(t('Confirmer l’achat','Confirm purchase'),'<section class="pass52" translate="no"><span class="tag52">Milady · '+episode()+'</span><h3>'+title()+'</h3>'+
   '<dl>'+[[t('Solde actuel','Current balance'),before],[t('Prix de l’épisode 1','Episode 1 price'),price],[t('Après achat','After purchase'),before-price]].map(([label,n])=>'<div class="balance52"><dt>'+label+'</dt><dd>'+price51(n)+'</dd></div>').join('')+'</dl>'+
   terms()+main('confirmPass52',t('Acheter et lire · ','Buy and read · ')+price51(price))+back('close',t('Annuler','Cancel'))+'</section>');
  // Bind the debit to this confirmation only. Closing the dialog, switching
  // profile or replacing its contents makes this particular button inert.
  const button=modal.querySelector('[data-do="confirmPass52"]');
  button.addEventListener('click',e=>{
   e.stopPropagation();
   if(!modal.open||!modal.contains(button)||p!==data.p||hasPass52(p))return;
   if(p.coins!==before||price!==stories.W.price||!buyPass52(p))return invitation('W');
   act('start:W')
  },{once:true})
 }
 function next(p,archived,contact){
  const solved=eligible52(p,2);
  return '<aside class="next52" translate="no"><span class="tag52">'+t('À venir · Épisode 2 sur 10','Coming next · Episode 2 of 10')+'</span>'+
   '<h3>'+t('Le Bal des veuves','The Widows’ Ball')+'</h3>'+
   (solved?'<b>'+t('Enquête résolue · Londres vous attend','Case solved · London awaits')+'</b>'+
     '<p>'+t('L’épisode 2 pourra être acheté séparément dès sa sortie. Votre dernière enquête réussie détermine qui vous attend à Londres.','Episode 2 will be sold separately on release. Your last successful case determines who meets you in London.')+'</p>'+
     (contact?'<b>'+t('Contact retenu · ','Saved contact · ')+contact+'</b>':''):
    '<b>'+t('Il reste à démasquer Valcour','Valcour has yet to be exposed')+'</b>'+
    '<p>'+t('Pour accéder à la suite, prouvez le rôle de Valcour et allez au bout de la traversée. Observez le reflet dans la vitre ou la lettre abîmée du bon de commande. Vos gains restent acquis.','To access the next episode, prove Valcour’s involvement and finish the crossing. Look at the reflection in the window or the damaged letter on the order form. You keep your rewards.')+'</p>'+
    (archived?'':main('restart:W',t('Rejouer l’épisode 1 gratuitement','Replay episode 1 for free'))))+'</aside>'
 }
 function review(r){
  const hint=r.end.end===5?t('Les sept serrures sont ouvertes. Retrouvez les lettres de Milady dans le courrier de la Cour.','All seven locks are open. Look for Milady’s letters in the Court post.'):
   r.won?t('Avant de garder le portrait de Milady, demandez-lui la permission.','Ask Milady’s permission before keeping her portrait.'):
    t('Regardez ce que reflète la vitre. Que voyez-vous derrière votre modèle ?','Look at the reflection in the glass. What can you see behind your sitter?');
  return '<details class="review" translate="no"><summary>'+t('Dans le secret de Milady','Milady’s secret')+'</summary>'+para(hint)+small('reviewlog',t('Relire mes décisions','Review my choices'))+'</details>'
 }
 // The language control updates dictionary entries, but our episode card
 // renders its own plural forms and prices. Redraw it along with the intro.
 document.addEventListener('click',event=>{
  if(event.target.closest?.('[data-language42]')&&(modal.open||typeof Shelf44==='undefined')&&
     ['intro','library','journal','read'].includes(data.page))render(true)
 });
 return {card,badge,sceneLabel,invite,confirm,next,review}
})();
