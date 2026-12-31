// The crossing closes episode one and passes its contact to the London invitation.
const crossing52=(()=>{
 const t=lang48;
 const routes={
  athos:[
   ['Glisser le message à Athos. Il connaît les deux sœurs.','Slip the message to Athos. He knows both sisters.'],
   ['À Calais, le vendeur de journaux vous reconnaît à votre étui de photographe. Il vous tend un exemplaire du Times de la veille. Athos y a entouré une petite annonce. « Aramis donnera des leçons de danse à Soho. »','In Calais the newsboy recognises your camera case. He hands you yesterday’s Times. Athos has circled a notice. “Aramis offers dancing lessons in Soho.”'],
   ['Aramis · Soho','Aramis · Soho']],
  rose:[
   ['Laisser Rose le transmettre dans une réclame de modiste.','Let Rose send it as a milliner’s advertisement.'],
   ['Au guichet de Calais, un télégramme de Rose vous attend. « Une seule modiste a répondu à ma réclame. Kitty, à Covent Garden. Demandez un chapeau pour des funérailles qui n’ont pas encore eu lieu. »','A telegram from Rose awaits you at the ticket office in Calais. “Only one milliner answered my advertisement. Kitty, in Covent Garden. Ask for a hat for a funeral that hasn’t happened yet.”'],
   ['Kitty · Covent Garden','Kitty · Covent Garden']],
  winter:[
   ['Le faire parvenir à Milady dans un étui de portrait.','Send it to Milady in a portrait case.'],
   ['À Calais, le chef de gare vous rend l’étui. Sur la doublure, une adresse de la main de Milady. « Cherchez mon beau-frère, lord de Winter, à la Tour de Londres. Ne lui dites surtout pas que je suis vivante. »','In Calais, the stationmaster returns the case. Milady has written on the lining. “Find my brother-in-law, Lord de Winter, at the Tower of London. Above all, don’t tell him I’m alive.”'],
   ['Lord de Winter · Tour de Londres','Lord de Winter · Tower of London']]
 };
 function panel(end,archived=false,p){
  const prior=contact(p?.runs?.U?.prior53?.contact||p?.solved52?.lys?.[1]?.contact);
  const route=Object.hasOwn(routes,end.contact)?routes[end.contact]:null;
  const block=(artwork,body)=>'<div class="cross52" translate="no">'+art(artwork,'','wide')+body+'</div>';
  if(!route&&archived)return '';
  if(!route)return block('Wathos','<h3>'+t('Paris · Le message d’Athos','Paris · A message from Athos')+'</h3>'+
   para(t('Vous entrouvrez la porte, la chaîne encore en place. Le comte de La Fère ôte son chapeau. « Je ne vous demanderai pas où est ma femme. D’Artagnan vous offrait cent francs pour son portrait. Regardez celui qu’on lui a livré ce matin. »','You open the door a crack, the chain still on. The Comte de La Fère takes off his hat. “I shan’t ask where my wife is. D’Artagnan offered you a hundred francs for her portrait. Look whose portrait was delivered to him this morning.”'))+
   para(t('Votre visage, derrière la vitre de l’atelier. L’éclat de cuivre sur le toit, c’était un objectif. Le coin droit de l’épreuve est coupé en biais, comme celui des invitations. Vous ajustez la photo sur le carton de Jeanne. Par dix trous d’épingle, vous lisez dix lettres.','Your own face, behind the studio window. That glint of brass on the roof was a lens. The top right corner of the print is clipped, just like the invitations. You line it up over Jeanne’s card. Ten pinholes reveal ten letters in French.'))+
   '<blockquote>'+t('« TUEZ LA ROSE. »','“TUEZ LA ROSE.” In English, “KILL THE ROSE.”')+'</blockquote>'+
   para(t('Vous pensez à votre apprentie. Athos blêmit. « Votre Rose est chez sa mère. La nôtre est à Londres. C’est le nom de notre agent au Bal des veuves, demain soir. Vous avez l’invitation qui vous ouvrira la porte. Voici le billet pour Calais. »','You think of your apprentice. Athos goes pale. “Your Rose is at her mother’s. Ours is in London. It’s the code name of our agent at tomorrow night’s Widows’ Ball. You have the invitation to get you in. Here’s your ticket to Calais.”'))+
   '<b>'+t('À qui confier l’ordre intercepté ?','Who should receive the intercepted order?')+'</b>'+
   '<p>'+(end.caseWon&&p?.runs?.U?t('Ce choix sera pris en compte quand vous rejouerez l’épisode 2. Votre partie à Londres conserve son propre contact.','This choice takes effect when you replay episode 2. Your existing London reading keeps its own contact.'):end.caseWon?t('Votre choix sera enregistré pour votre arrivée à Londres dans l’épisode 2.','Your choice will be saved for your arrival in London in episode 2.'):t('Découvrez la traversée. Seule une enquête résolue permet de garder ce contact pour l’épisode 2.','Enjoy the crossing. Only a solved case lets you save this contact for episode 2.'))+'</p>'+
   Object.entries(routes).map(([id,line])=>small('relay52:'+id,t(...line[0]))).join(''));
  return block('Wcalais','<h3>'+t('Calais · Le dernier paquebot','Calais · The last packet boat')+'</h3>'+
   para(t(...route[0]))+para(t(...route[1]))+
   para(t('La sirène du dernier paquebot couvre le sifflet du train. Vous courez. À peine le pied sur le pont, vous sentez la coque s’écarter du quai. Au large, la lune découpe les falaises de Douvres.','The last packet boat’s horn drowns out the whistle of the train. You run. Your foot has barely touched the deck when you feel the ship pull away from the quay. Out at sea, the cliffs of Dover stand out in the moonlight.')))+
   block('Wchannel',para(t('Une femme vous attend à la proue. Les boucles blondes, le lys d’or, jusqu’au grain de beauté sous l’œil… Elle a le visage de Milady. Une goutte d’eau glisse sur sa joue. Vous guettez une traînée d’encre.','A woman waits for you at the bow. The blonde curls, the golden lily, even the beauty spot beneath her eye… She has Milady’s face. A drop of water runs down her cheek. You watch for a streak of ink.'))+
   para(end.end>=4?t('Elle ouvre sa broche. Dans le minuscule miroir brille le lys que vous portez au col. Qui donc a fait copier le bijou ?','She opens her brooch. In the tiny mirror the lily at your own collar gleams. Who had the jewel copied?'):t('Elle ouvre sa broche. Le même miroir qu’à l’atelier. Si c’est la cadette, elle a poussé l’imitation jusque dans les détails qu’on ne voit pas.','She opens her brooch. The very same mirror you saw in the studio. If this is the younger sister, she’s copied even the details no one sees.'))+
   para(t('« Je suis Jeanne. Je vais vous demander une faveur. Demain, quand vous danserez avec ma sœur, dites-lui que vous m’avez vue tomber à la mer. »','“I’m Jeanne. I have a favour to ask. Tomorrow, when you dance with my sister, tell her you saw me fall overboard.”'))+
   '<b>'+t('Ce voyage · ','This crossing · ')+t(...route[2])+'</b>')+Salon52.next(p,archived,prior)
 }
 function send(p,r,key){
  if(!r||p?.runs.W!==r||!r.end||r.feedback||r.private||r.end.contact||!Object.hasOwn(routes,key))return false;
  r.end.contact=key;
  p.archive.W[r.end.end]=r.end;
  remember52(p,r);
  return true
 }
 function contact(key){return Object.hasOwn(routes,key)?t(...routes[key][2]):''}
 return {panel,send,contact}
})();
