// A single private choice per local save. No change to public profiles.
function target82(p=data.p||data.draft){
 return data.opposite82 && p && ['men','women'].includes(p.gender)?firstGender38(p):'all'
}
function preference82(p,settings=false){
 if(!p)return '';
 const t=lang48, active=target82(p)!=='all', gender=firstGender38(p);
 const label=t('Sexe opposé uniquement','Opposite sex only');
 const origin=settings?'settings':'creation';
 const who=gender==='men'?t('Hommes','Men'):t('Femmes','Women');
 return '<div class="choice82" translate="no">'+(gender==='all'?
  '<p>'+label+' · '+t('Choisissez le genre de votre personnage.','Choose your character’s gender.')+'</p>'+
   (settings?small('choice82:woman',t('Je joue une femme','I play a woman'))+small('choice82:man',t('Je joue un homme','I play a man')):''):
   btn('choice82:'+origin,(active?'✓ ':'')+label+' · '+(active?who:t('Non','Off')),'secondary',false,'aria-pressed="'+active+'"')+
   '<small>'+t('Choix privé pour les romans et la Cour. Les invitations gardent leur progression.','Private choice for stories and the Court. Invitation progress is kept.')+'</small>')+'</div>'
}
const houses82=['Vesper','Clairval','Bellamy','Valrose','Montclair','Ravenshade'];
const wanted82=()=>({men:'m',women:'f'})[target82()];
const style82=i=>wanted82()||(i%2?'f':'m');
const alt82=i=>style82(i)!==(i%2?'f':'m');
const originals82=()=>lang48([
 ['Tristan de Bréval','Le tricheur aux mains franches','Il aime perdre, pourvu qu’on le surprenne.',
 ['Une carte dépasse de ma manche. Si vous me dénoncez, on me chasse du bal. Que demandez-vous pour votre silence ?','La manche. Gardez votre chemise, si vous pouvez.','La moitié de vos gains.','De l’argent ? On me le demande à chaque partie. Essayez encore.'],
 ['Je vous envoie mon habit tout entier. Dans la poche, une bague. Avez-vous deviné à qui elle appartient ?','À la femme que vous allez épouser.','À celle qui vous a appris à tricher.','Me marier ? Vous avez oublié de regarder les initiales de ma mère.'],
 ['Ma mère vous invite dimanche. Je préférerais vous voir samedi.','Venez vendredi. Sans cartes.','J’attendrai son invitation officielle.','Ma mère aurait-elle plus de hâte que vous ?'],
 'Vendredi, Tristan arrive les manches retroussées. Entre ses deux mains ouvertes, un as de cœur. « Le seul que je n’ai jamais su cacher. »'],
 ['Alma de Solange','La valse inachevée','Elle reconnaît les gens à leur manière de se taire.',
 ['Sur ma partition, quatre mesures de silence. Tout le monde les trouve trop longues. Et vous ?','Je les meublerais d’un joli trait de violon.','Je voudrais entendre ce qui se passe dans la salle.','Des violons, j’en ai douze. Tendez plutôt l’oreille.'],
 ['Pendant ces quatre mesures, vous avez entendu un fermoir céder. C’était mon collier.','J’ai une perle dans la main. Je vous la rendrai après le rappel.','J’appelle le maître de salle.','Je préférerais que cette perle reste notre affaire.'],
 ['Le rappel est fini. Pourquoi gardez-vous le poing fermé ?','Je veux une preuve de notre rencontre.','Je vous laisse le plaisir de m’ouvrir les doigts.','Si vous voulez une preuve, écoutez ma prochaine valse.'],
 'Alma prend votre main, doigt après doigt. À la dernière note, elle y dépose une seconde perle. « Demain, même heure. »'],
 ['Gaspard de Lorne','Les étoiles menteuses','Il préfère le doute à la flatterie.',
 ['J’ai donné votre nom à une étoile. Depuis, elle a disparu.','Quel honneur !','Êtes-vous certain que ce n’était pas une planète ?','Une étoile ne se déplace pas ainsi. Vous me laissez mentir ?'],
 ['Vous m’avez démasqué. Venez à l’observatoire. Quel instrument apporterez-vous ?','Une longue-vue.','Deux tasses et du café fort.','J’ai des lunettes par dizaines. Il me manque de quoi rester éveillé.'],
 ['À quatre heures, il ne reste qu’une couverture. Le ciel se dégage.','Je soulève un coin. À vous de choisir.','Je fais préparer votre voiture.','Juste au moment où le ciel devient intéressant ?'],
 'Gaspard se glisse près de vous. À l’aube, son carnet ne porte qu’une observation. « Quatre heures douze. J’ai cessé de regarder le ciel. »'],
 ['Diane de Sombreuil','Le camélia de minuit','Elle déteste les promesses faites devant témoins.',
 ['Ma serre ouvrira à minuit. Quelle fleur voudriez-vous emporter ?','Aucune. J’aimerais qu’il en reste une pour demain.','La plus rare, pour la porter au bal.','Une fleur coupée ne nous donnera pas un second rendez-vous.'],
 ['Un journaliste attend sous la verrière. Que lui direz-vous ?','Que je viens apprendre à bouturer les camélias.','Que notre rencontre n’a rien de honteux.','Votre franchise lui offrirait sa une.'],
 ['Vous avez de la terre sur la joue. Dois-je appeler quelqu’un ?','Votre femme de chambre, si elle est encore là.','Votre gant suffira. À moins que vous ne préfériez l’enlever.','J’espérais enfin être seule avec vous.'],
 'Diane défait six minuscules boutons. Lorsque son pouce effleure votre joue, il n’y a déjà plus de terre. « Il en reste un peu », murmure-t-elle.'],
 ['Sami d’Orsane','Le prince sans escorte','Il rêve de passer une soirée incognito.',
 ['Mon escorte connaît toutes les portes du palais. Comment sortirons-nous ?','Avec un ordre signé de votre main.','À l’heure où rentrent les musiciens, un étui chacun.','Ma signature est précisément ce qui attire les regards.'],
 ['À la taverne, on me demande mon métier. Aidez-moi.','Vous êtes accordeur. Vous passez votre vie à tendre des cordes.','Vous êtes un riche voyageur.','Le patron vient déjà de doubler le prix du vin.'],
 ['Le violoniste me tend son instrument. Je ne sais pas jouer.','Je vous entraîne dans la danse avant la première note.','J’offre une bourse pour son silence.','À ce prix, il devinera tout de suite qui je suis.'],
 'Sami rit contre votre tempe. « Ils me cherchent aux frontières. » Sa main trouve la vôtre. « Pourriez-vous me cacher encore une danse ? »'],
 ['Héloïse de Varenne','La reine aux deux sceaux','Elle attend une réponse que personne n’ose lui donner.',
 ['J’ai écrit deux lettres. L’une porte le sceau du royaume, l’autre une tache de confiture. Laquelle ouvrez-vous ?','Celle qui sent la mûre.','La dépêche officielle, bien sûr.','Tout mon conseil aurait fait ce choix.'],
 ['Dans mon enfance, je volais les mûres du jardinier. Quelle peine mérite ce crime ?','Une reine est au-dessus des lois.','Une matinée à cueillir sa récolte, sous ma surveillance.','Même une reine peut avoir besoin qu’on la contredise.'],
 ['Le panier est plein. Dans dix minutes, on viendra me chercher. Que souhaitez-vous en récompense ?','Une place à votre droite au banquet.','Que demain vous me demandiez de revenir, sans me l’ordonner.','Cette place appartient à un ambassadeur qui s’y ennuie.'],
 'Elle pose sa couronne dans l’herbe. « Je m’appelle Héloïse. » Au creux de votre poignet, ses lèvres laissent une trace de mûre. « Est-ce que vous reviendrez ? »']
],[
 ['Tristan de Bréval','An honest cheat','He likes losing when it surprises him.',
 ['A card peeks from my sleeve. They will throw me out. What will buy your silence?','The sleeve. Keep the shirt if you can.','Half your winnings.','Money? Everyone asks for that.'],
 ['Here is my entire coat. Whose ring did you find in the pocket?','Your future bride’s.','The woman who taught you to cheat.','You missed my mother’s initials.'],
 ['Mother invites you on Sunday. I would rather see you on Saturday.','Come on Friday. No cards.','I shall wait for her invitation.','I thought you were in more of a hurry than Mother.'],
 'On Friday he arrives with rolled sleeves, an ace of hearts between his open hands. “The only one I never could hide.”'],
 ['Alma de Solange','The unfinished waltz','She knows people by their silences.',
 ['Everyone says four bars of silence are too long. What do you think?','I would add a violin flourish.','I want to hear what happens in the hall.','I have twelve violins. Listen closer.'],
 ['That click you heard was my necklace breaking.','I caught a pearl. I’ll return it after the encore.','I’ll call the steward.','I would prefer this pearl to stay between us.'],
 ['The encore is over. Why is your fist still closed?','I want proof that we met.','I’ll let you uncurl my fingers.','For proof, listen to my next waltz.'],
 'Alma takes your hand, finger by finger. On the last note she leaves a second pearl in it. “Same time tomorrow.”'],
 ['Gaspard de Lorne','Unreliable stars','He prefers doubt to flattery.',
 ['I named a star after you. It has since disappeared.','What an honour.','Are you certain it wasn’t a planet?','Stars never move like that. Will you let me lie?'],
 ['You caught me. Come to my observatory. What will you bring?','A telescope.','Two cups and strong coffee.','I have dozens of lenses. I need to stay awake.'],
 ['At four the sky clears. We have one blanket.','I lift a corner. Your choice.','I order your carriage.','Just when things are getting interesting?'],
 'Gaspard slips in beside you. At dawn his log reads “Four twelve. I stopped looking at the sky.”'],
 ['Diane de Sombreuil','The midnight camellia','She loathes promises made in public.',
 ['My greenhouse opens at midnight. Which flower will you take?','None. Leave one for tomorrow.','The rarest, to wear at the ball.','Cut flowers offer no second meeting.'],
 ['A journalist awaits us. What will you say?','I came to take cuttings.','We have nothing to be ashamed of.','Your candour would give him a headline.'],
 ['Soil on your cheek. Shall I call someone?','Your maid, if she is awake.','Your glove will do. Unless you prefer to take it off.','I hoped we were finally alone.'],
 'Diane undoes six tiny buttons. By the time her thumb brushes your cheek the soil is gone. “A little more,” she whispers.'],
 ['Sami d’Orsane','Without an escort','He dreams of a night incognito.',
 ['My guards know every door. How do we escape?','With a signed order.','When the musicians arrive. A case each.','My signature draws every eye.'],
 ['The innkeeper asks my trade. Help me.','You tune instruments. Always tightening strings.','A rich traveller.','He just doubled the price of wine.'],
 ['He hands me a violin. I cannot play.','I pull you into a dance before the first note.','I pay for silence.','That much money would give me away.'],
 'Sami laughs against your temple. “They are searching the borders.” His fingers find yours. “Hide me for one more dance?”'],
 ['Héloïse de Varenne','Two royal seals','She wants an answer nobody dares give.',
 ['Two letters. One bears the royal seal, the other a jam stain. Which first?','The one that smells of blackberries.','The dispatch, naturally.','My entire council would agree.'],
 ['I stole the gardener’s berries as a child. What is my sentence?','A queen is above the law.','A morning picking his crop under my watch.','Even a queen needs to hear no.'],
 ['The basket is full. They will fetch me in ten minutes. What is your reward?','A seat beside you at dinner.','Ask me to return tomorrow. No orders.','That seat belongs to a bored ambassador.'],
 'She lays the crown in the grass. “My name is Héloïse.” Her lips leave a trace of blackberry on your wrist. “Will you come back?”']
]);

// Both casts use the same six invitation slots, clues and rewards.
function nobles81(){
 const rows=originals82();
 const variants=lang48([
 ['Garance de Bréval','La tricheuse aux mains franches','Elle aime perdre, pourvu qu’on la surprenne.', 'Vendredi, Garance retire son gant avec les dents. Un as de cœur tombe dans votre paume. « Le seul que je n’ai jamais su cacher. »'],
 ['Émile de Solange','La valse inachevée','Il reconnaît les gens à leur manière de se taire.', 'Émile déplie vos doigts un à un. Une deuxième perle roule contre la première. « Voilà qui nous oblige à nous revoir. »'],
 ['Zélie de Lorne','Les étoiles menteuses','Elle préfère le doute à la flatterie.', 'Zélie vous rejoint sous la couverture. Son carnet reste ouvert à la dernière observation. « Quatre heures douze. Le ciel peut attendre. »'],
 ['Octave de Sombreuil','Le camélia de minuit','Il déteste les promesses faites devant témoins.', 'Octave retire son gant. Son pouce effleure votre joue, puis s’arrête au coin de vos lèvres. « Je crois que vous avez menti. Il n’y avait rien. »'],
 ['Soraya d’Orsane','La princesse sans escorte','Elle rêve de passer une soirée incognito.', 'Soraya rit contre votre tempe. « Ils me cherchent aux frontières. » Elle vous serre la main. « Cachez-moi encore une danse. »'],
 ['Amaury de Varenne','Le roi aux deux sceaux','Il attend une réponse que personne n’ose lui donner.', 'Il pose sa couronne dans l’herbe. « Amaury. Ici, appelez-moi Amaury. » Ses lèvres laissent une trace de mûre sur votre poignet. « Vous reviendrez ? »']
 ],[
 ['Garance de Bréval','An honest cheat','She likes losing when it surprises her.', 'On Friday Garance slips off a glove with her teeth. An ace of hearts falls into your palm. “The only one I never could hide.”'],
 ['Émile de Solange','The unfinished waltz','He knows people by their silences.', 'Émile unfolds your fingers one by one. Another pearl rolls against the first. “Now we have to meet again.”'],
 ['Zélie de Lorne','Unreliable stars','She prefers doubt to flattery.', 'Zélie slips under the blanket. Her notebook lies open. “Four twelve. The sky can wait.”'],
 ['Octave de Sombreuil','The midnight camellia','He loathes promises made in public.', 'Octave removes his glove. His thumb brushes your cheek and stops at the corner of your lips. “I think you lied. There was nothing there.”'],
 ['Soraya d’Orsane','Without an escort','She dreams of a night incognito.', 'Soraya laughs against your temple. “They are searching the borders.” She squeezes your hand. “Hide me for one more dance.”'],
 ['Amaury de Varenne','Two royal seals','He wants an answer nobody dares give.', 'He sets his crown on the grass. “Amaury. Here, call me Amaury.” His lips leave a blackberry stain on your wrist. “Will you come back?”']
 ]);
 const t=lang48;
 for(const [i,v] of rows.entries()){
  if(!alt82(i))continue;
  const [name,title,tease,end]=variants[i];
  v.splice(0,3,name,title,tease);v[6]=end;
  if(i===0)v[4][1]=t('À votre futur époux.','Your future husband’s.');
  if(i===1)v[4][0]=t('Vous avez entendu un fermoir céder. C’était mon épingle de cravate.','The click you heard was my tie pin coming loose.');
  if(i===2){
   v[3][2]=t('Êtes-vous certaine que ce n’était pas une planète ?','Are you certain it wasn’t a planet?');
   v[4][0]=t('Vous m’avez démasquée. Quel instrument apporterez-vous à l’observatoire ?','You caught me. What will you bring to the observatory?');
   v[4][3]=t('J’ai assez de lunettes. Il me manque de quoi rester éveillée.','I have enough lenses. I need to stay awake.')
  }
  if(i===3){v[5][1]=t('Votre valet est-il encore là ?','Is your valet still here?');v[5][3]=t('J’espérais enfin être seul avec vous.','I hoped we were finally alone.')}
  if(i===4){v[4][1]=t('Vous accordez les violons. Vous aimez tendre les cordes.','You tune violins. Always tightening strings.');v[4][2]=t('Une riche voyageuse.','A rich traveller.')}
  if(i===5){v[4][1]=t('Un roi est au-dessus des lois.','A king is above the law.');v[4][3]=t('Même un roi a besoin qu’on le contredise.','Even a king needs to hear no.')}
 }
 return rows
}
