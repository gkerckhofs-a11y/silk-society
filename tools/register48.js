 function register(email=''){
  if(!data.p)return login(email);
  const note=(fr,en)=>'<p translate="no">'+lang48(fr,en)+'</p>';
  show('register',lang48('Créer mon compte','Create my account'),
   note('Indiquez votre adresse e-mail et choisissez un mot de passe. Ils vous serviront à retrouver votre partie.',
        'Enter your email and choose a password. Use them to resume your game on another device.')+
   fieldMail(email)+password(true)+
   box('adult38',lang48('J’ai 18 ans ou plus.','I am 18 or older.'))+
   legal(true)+'<div class="accepted38" id="ack38" aria-live="polite"></div>'+
   note('Votre personnage et vos choix, y compris les scènes intimes, seront sauvegardés en ligne. Vous pourrez retirer votre accord et effacer cette copie dans votre compte.',
        'Your character and choices, including intimate scenes, will be saved online. You can withdraw consent and delete this copy in your account.')+
   status+main('vault:accept48',lang48('J’accepte la sauvegarde en ligne et je crée mon compte','I agree to online saving and create my account'))+
   leave()+button('open','J’ai déjà un compte'))
 }
 function created48(){
  show('saved',lang48('Compte créé','Account created'),
   '<p translate="no">'+lang48('Votre première sauvegarde est en ligne. Pour mettre à jour cette copie ou activer la sauvegarde automatique, ouvrez « Mon compte et mes sauvegardes » et choisissez « Sauvegarder ».','Your first save is online. To update this copy or enable automatic saving, open your account and select Save.')+'</p>'+
   main('vault:later',finishLabel())+button('open',lang48('Gérer mes sauvegardes','Manage my saves'))+button('out','Déconnexion'))
 }
