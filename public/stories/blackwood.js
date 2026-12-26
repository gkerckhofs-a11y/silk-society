const chapterNames=['Le billet de minuit','Une valse sans musique','Le pacte des époux','Les comptes de la nuit','Le prix du silence','La septième serrure']
const endingNames=['La maison ouverte','Le nom de ' + (save.name||'Victoria') + '','La trêve de Bath','Le bal des corbeaux']
const objects={
 cle:'Clé d’argent',masque:'Masque d’Eleanor',lettre:'Lettre au parfum de violette',anneau:'Bague au rubis',calque:'Papier de report',recu:'Facture du joaillier',livre:'Livre des pensions',ordre:'Mandat bancaire',aveu:'Aveu signé',journal:'Journal d’Eleanor',epingle:'Épingle à cheveux',serment:'Lettre de Juliette'}
const facts={
 faux:'La signature du duc a été copiée. Le billet reprend une phrase de sa lettre privée.',
 double:'Le joaillier a fabriqué deux anneaux. Eleanor et Juliette en portaient chacune un.',
 pacte:'Edward avait promis à Eleanor de protéger sa vie avec Juliette. Le couple faisait chambre à part.',
 vol:'Les pensions des anciennes élèves passent par un compte privé au lieu de financer leur atelier.',
 auteur:'La comtesse de Bath a fait copier les lettres pour contraindre Edward à lui céder le fonds.'}
function novel(){
const a=act,r=risk,p=pageOf
switch(night.id){
case 'arrival':return p(0,'22 h 47','Le coffret','night0',`Blackwood, 19 janvier 1816. Il neige depuis trois jours. À vingt-quatre ans, vous avez déjà résolu un meurtre dans cette maison. Vous étiez venue cette fois pour un baiser.
Le duc, Edward Ashford, vous en doit un depuis octobre. Dans sa dernière lettre, il vous a aussi promis de vous murmurer à l’oreille le récit d’un rêve.
Sur le seuil de votre chambre, un coffret. Sous un masque de dentelle noire repose une clé d’argent. Le billet sent la violette.
« La dernière porte de l’aile ouest. Minuit. Si vous venez, je vous raconterai mon rêve. E. »`,
 a('Lui écrire « Pourquoi attendre ? Ma porte est ouverte. »','arrival2','Il arrive si vite que vous soupçonnez le duc d’avoir couru. Il lui manque un bouton de manchette.','d+ invitation'),
 a('Faire porter le coffret au duc par Lucy','arrival2','Lucy revient avec Edward. « Milady, il a lu le billet deux fois avant de se souvenir de son manteau. »','t+ lucy'),
 a('Mettre le masque et descendre à sa rencontre','arrival2','Au détour de la galerie, Edward prononce le nom de sa femme morte. Puis il reconnaît votre sourire.','masqued','masque'))
case 'arrival2':return p(0,'23 h 06','Une main étrangère','hero',`« ${save.name||'Victoria'}, je n’ai pas écrit cela. » Edward pose sa véritable lettre près du billet. Les deux signatures se superposent jusqu’à la même petite tache au bout du E.
Une lame du parquet craque derrière le mur. Le duc vous tend la main, paume ouverte. Le tremblement de ses doigts vous surprend.
« On nous écoute. Laissez-moi appeler quelqu’un. »`,
 r('Le prendre par le col et improviser une querelle',3,2,a('','dance','Votre éclat de voix couvre le bruit du verrou. Une femme derrière la cloison murmure « Bath me tuera ».','d+ nom'),a('','dance','Il vous donne la réplique un peu trop bien. Deux valets s’arrêtent sur le palier.','h+')),
 a('Faire signe à Edward de vous suivre dans le salon','dance','Il comprend votre plan sans un mot. Dans le miroir du salon, vous pourrez surveiller le panneau.','t+'),
 a('Confier le billet à Lucy pour en retrouver le papier','dance','Lucy reconnaît le papier très fin qui sert à copier les patrons de couture. Elle en prend une feuille pour vous.','calque','lucy'))
case 'dance':return p(1,'23 h 12','La main du cavalier','night1',`« Une valse ? » Il n’y a pas d’orchestre. Edward fredonne les trois premières notes et se trompe à la quatrième. Vous éclatez de rire.
« J’espère que vous avez davantage de mémoire pour vos rêves. »
Sa main s’immobilise à votre taille. « De celui-là, je me rappelle même le goût du vin que vous aviez bu. »
Il regarde votre bouche, puis vos yeux. « Est-ce que je peux vous embrasser ? » Dans la glace, le panneau vient de s’entrouvrir.`,
 a('« Oui. Et cessez de compter les pas. »','ring','Son premier baiser est prudent. Au second, vous sentez son sourire contre vos lèvres. Il oublie la mesure, vous marchez sur son pied et aucun de vous ne s’écarte.','d+ d+ kiss'),
 a('« Pas encore. Dites-moi ce que je portais. »','ring','« Ma chemise. Et sur chacune de vos mains, une de mes bottes. » Vous manquez de rire. « Il pleuvait dans la bibliothèque », ajoute-t-il, très digne.','d+ dream'),
 a('« Restez près de moi. Regardez dans la glace. »','ring','Il respecte la distance que vous lui indiquez. Son regard suit le vôtre. Vous apercevez ensemble la manche bleue de votre espionne.','t+ blue'))
case 'ring':return p(1,'23 h 16','Le bijou de la morte','night0',`Un rubis roule sur le parquet. « J’ai passé cette bague au doigt d’Eleanor avant de refermer son cercueil », souffle Edward.
De l’autre côté du mur, une femme répond. « Demandez-lui donc qui est Juliette. »
Une enveloppe glisse sous la plinthe. La bague est encore tiède. La femme vient de l’ôter.`,
 r('Déchiffrer les lettres gravées dans l’anneau',1,3,a('','pact','Deux initiales, E et J, et une fraction minuscule, 2/2. C’est le second d’une paire.','double'),a('','pact','La cire dans la gravure résiste. Edward reconnaît le poinçon de son joaillier. Il conserve ses factures au bureau.','piste')),
 a('Dégager la cire avec la pointe du saphir','pact','Le métal cède un secret. « Pour J. Second exemplaire. » Ce n’est pas la bague du cercueil.','double','saphir'),
 a('Appeler l’inconnue par son prénom','corridor','Au nom de Juliette, les pas cessent. Un petit loquet s’ouvre.','t+'))
case 'corridor':return p(1,'23 h 20','La largeur d’une main','night0',`Un œil gris apparaît dans l’ouverture. « La première fois que je suis venue ici, Eleanor m’a offert la même bague que la sienne. Dites-moi ce que vous feriez d’une lettre d’amour qui ne vous appartient pas. »`,
 a('« Je la rendrais à celle qui l’a écrite. »','pact','Une main passe une page dans la fente. « Alors gardez ceci jusqu’à minuit. »','double serment protect'),
 a('« Si elle prouve un crime, je la montrerai. »','pact','« Vous avez au moins la courtoisie de me prévenir. » Le panneau se referme.','double'))
case 'pact':return p(2,'23 h 26','Les deux chambres','night1',`Edward pose le rubis dans votre paume. « Eleanor aimait Juliette. Je voulais empêcher mon père de choisir une épouse à ma place. Le soir de notre mariage, nous avons partagé une bouteille de champagne et tiré au sort qui aurait la chambre au soleil. »
Il a perdu. Pendant deux ans, il a fait livrer chaque matin le thé de trois personnes dans les appartements de la duchesse.
« On m’a annoncé la mort de Juliette six mois avant celle d’Eleanor. J’ai cru le certificat que ma tante, la comtesse de Bath, m’a envoyé. »`,
 a('Lui demander ce qu’il craint de vous avouer','fire','« Que vous pensiez que je vous offre, à vous aussi, un mariage de façade. » Il baisse la voix. « Ce serait au-dessus de mes forces. »','t+'),
 r('L’aider à retrouver le dernier souvenir heureux des trois amis',2,2,a('','fire','Un pique-nique à la chapelle. Il se souvient soudain de la cachette du journal, sous la banquette du piano. Vous le retrouvez ensemble.','journal t+'),a('','fire','Il cherche ses mots puis secoue la tête. Vous laissez la question en suspens.','distant')),
 a('Exiger de voir le certificat','fire','« Vous faites bien. J’aurais dû poser les mêmes questions. » En transparence, une rose à quatre pétales marque le papier.','watermark'))
case 'fire':return p(2,'23 h 34','La promesse du duc','hero',`Vous retirez vos gants mouillés de neige. Edward s’assied sur le tapis devant le feu et vous fait une place.
« Dans mon rêve, je me réveillais un dimanche, très tard. Vous lisiez au lit. J’ai tourné la page à votre place et vous m’avez mordu le doigt. »
« C’est donc cela que vous n’osiez pas écrire à ma tante ? »
« Non. C’est la façon dont vous vous êtes fait pardonner. » Il se tait, délicieusement embarrassé. Vous pouvez encore entendre la neige contre les vitres.`,
 a('« J’aimerais vous embrasser. »','close','« J’en ai très envie, moi aussi. » Il prend le livre que vous tenez et marque la page avec le ruban de votre gant.','d+'),
 a('Rester blottis devant le feu, sans aller plus loin','desk','Il vous parle de la jument achetée parce qu’elle s’appelait ' + (save.name||'Victoria') + '. « Elle aussi ouvre les portes qu’on a pris la peine de fermer. » Vous emportez ce rire avec vous.','t+ quiet'),
 a('Préparer ensemble la fouille du bureau','desk','Edward vous donne sa parole. Rien ne sera brûlé cette fois, même si les papiers compromettent sa famille.','t+ word'))
case 'close':return p(2,'23 h 39','La page marquée','night1',`Il vous embrasse. Vous lui défaites sa cravate, lentement, parce que vous avez découvert que ce geste si simple lui ôte toute répartie. Quand vous glissez la main sous son col, son pouls bat contre votre pouce.
« Encore ? » demande-t-il. Vous acquiescez. Ses lèvres effleurent votre tempe, descendent jusqu’au creux de votre épaule. Une épingle tombe de vos cheveux. Il la cherche à tâtons, sans cesser de vous regarder.
« Si quelqu’un entre, dit-il, je vous préviens que je suis absolument incapable d’inventer une explication. »`,
 a('Lui rendre sa cravate et garder l’épingle','desk','Vous renouez sa cravate de travers. Il vous laisse faire. « À l’aube, ' + (save.name||'Victoria') + ', j’aimerais finir cette conversation. »','epingle d+ kiss'),
 a('Lui dire que vous préférez en rester là pour ce soir','desk','Il vous tend l’épingle. « Alors, si vous le permettez, je vais plutôt vous faire du thé. » Il apporte deux tasses au bureau.','epingle t+ quiet'))
case 'desk':return p(3,'23 h 47','La lettre volée','desk',`Vous trouvez le bureau ouvert. Edward vous a laissée seule le temps de chercher une lampe. Une lettre à la violette repose sur le buvard. « Mon cher Ned, si Bath vend les pensions de nos filles, que leur restera-t-il ? »
Sous la signature de Juliette, on a ajouté une menace. À défaut de sa signature avant l’aube, le duc verra publier la correspondance d’Eleanor.
Edward rentre. « Lady ${save.name||'Victoria'}, dois-je comprendre que vous cherchez ma réponse ou que vous comptez l’écrire à ma place ? »`,
 r('Examiner la cire et le buvard',1,3,a('','proof','La pression de la plume a laissé sur le buvard les mots « verser à mon compte privé ». Le livre de paie confirme le détournement.','livre vol'),a('','proof','L’encre a bavé. Il reste sur le coin du bureau un paquet de factures.','smudge')),
 a('Ouvrir la doublure du pli avec une pointe fine','proof','Dans la doublure, le mandat de transfert du fonds vers un compte personnel. Il manque le nom de la bénéficiaire.','ordre vol','point'),
 a('Chercher la facture des bagues','proof','Le joaillier a facturé deux bagues jumelles à Eleanor. Vous gardez le reçu.','recu double'),
 a('Comparer les deux papiers en transparence','proof','La menace est écrite sur le papier de report du secrétariat de Bath. La même main a copié le billet qui vous attirait ici.','copie','calque'))
case 'proof':return p(3,'23 h 53','Une rose incomplète','night3',`Dans la cheminée, une feuille se recroqueville. Vous la retirez avec les pincettes. Le bordereau porte une rose à quatre pétales. Sur le manteau de la cheminée, le portrait de tante Bath montre la même fleur sur son cachet.
Le secrétaire de la comtesse vient chercher un document « pour la signature de minuit ». Son regard s’arrête sur le rubis à votre doigt.`,
 a('Faire croire que vous avez identifié le papier de Bath','chapel','Il vous remet le portefeuille de sa maîtresse. Un brouillon lui enjoint de copier la lettre d’Edward et de préparer le chantage.','auteur','copieOuPreuve'),
 r('Lui faire croire que la comtesse l’a déjà dénoncé',3,4,a('','chapel','« Elle m’a payé pour recopier le courrier ! » Il signe sa déposition sur votre buvard.','aveu auteur'),a('','chapel','Le secrétaire vous salue très bas. Vous l’entendez donner l’ordre de faire atteler la voiture de Bath.','h+ coach')),
 a('Prendre le registre avant de le laisser partir','chapel','Les mêmes douze pensions sont encaissées tous les mois, même après la fermeture du dortoir. Le compte destinataire est privé.','livre vol'),
 a('Lui montrer le rubis et lui demander à qui il appartient','chapel','Il ouvre son carnet de livraison. Deux bagues commandées ensemble. L’une pour Eleanor, l’autre remise à Juliette en personne.','double','anneau'))
case 'chapel':return p(4,'Minuit','La femme en bleu','night2',`La clé d’argent ouvre la dernière porte de l’aile ouest. La chapelle privée. Une femme en bleu allume les cierges un à un. ${has('blue')?'Vous reconnaissez la manche aperçue dans le miroir.':''}
« Je suis Juliette. Bath me croyait assez loin pour me déclarer morte. Elle m’avait fait embarquer pour Lisbonne en me jurant qu’Eleanor risquait la prison si je restais. J’ai appris sa mort dans un journal anglais vieux de deux ans. »
Elle a intercepté le coffret du secrétaire. Elle y a glissé la clé, puis laissé sa bague pour être reconnue. « Il fallait que vous veniez avec Edward. Bath, elle, voulait qu’on vous surprenne seule ici avec les lettres. »
Dans le chœur, quelqu’un tire le verrou extérieur.`,
 a('Lui rendre son rubis et lui promettre la discrétion','lock','Elle vous montre la commande des deux bagues dans son carnet. « Gardez mes lettres hors de cette affaire et je témoignerai. »','double protect t+ -anneau','anneau'),
 a('Lui lire la dernière page du journal','lock','Elle termine la phrase avec vous, mot pour mot. Puis elle vous donne la quittance des pensions que Bath a encaissées.','vol ordre protect','journal'),
 r('Lui demander de témoigner devant les invités',2,3,a('','lock','Juliette vous confie le brouillon de la fausse invitation, annoté de la main de Bath. Elle accepte de parler.','auteur protect serment'),a('','lock','« J’ai déjà payé très cher les bavardages de cette famille. » Elle refuse de comparaître.','reticent')),
 a('Chercher le passage dont elle s’est servie','lock','Vous trouvez le bouton derrière la stalle d’Eleanor. Dans le passage, une caisse contient les registres de douze élèves.','livre vol passage'))
case 'lock':return p(4,'00 h 09','La boîte aux sept serrures','night3',`Sous la stalle, une boîte à musique porte six petits verrous ouverts. Une septième serrure, en forme de rose, garde le tiroir du bas. Le dessin vous est familier.
« Eleanor cachait ici les pièces qui devaient assurer l’indépendance de ses élèves », dit Juliette. « Vous n’aurez le temps de prendre qu’un dossier. »
Un coup de canne sur les dalles. La comtesse arrive avec le notaire.`,
 a('Tourner la clé d’argent et prendre le dossier des paiements','trial','Les ordres de virement et les noms des anciennes élèves correspondent. Pas un sou ne leur a été versé.','ordre vol -cle','cle'),
 a('Tourner la clé et prendre les instructions au secrétaire','trial','La comtesse a dicté jusqu’à la tache d’encre qui devait faire croire à la signature du duc. Vous gardez la copie signée.','auteur aveu -cle','cle'),
 a('Soulever le faux fond avec l’épingle','trial','Les deux dossiers sont cousus au même fond de velours. D’un geste, vous retirez toute la doublure.','vol auteur livre aveu -epingle','epingle'),
 r('Faire sortir les documents par la galerie des domestiques',0,4,a('','trial','Lucy attend au tournant avec deux corbeilles de linge. Elle sauve les deux dossiers et revient par la grande porte.','vol auteur livre aveu'),a('','trial','Le notaire voit disparaître une jupe derrière la stalle. Vous parvenez à dissimuler un seul mandat.','vol ordre h+')))
case 'trial':return p(4,'00 h 17','Devant le notaire','night2',`« Ma chère enfant, vous êtes bien légèrement vêtue pour une réunion de famille. » Lady Bath tend une plume à Edward. Il manque sa signature au contrat qui lui abandonne les revenus du fonds pour vingt ans.
« Si mon neveu refuse, demain Londres déjeunera en lisant les lettres de sa femme. »
${has('protect')?'Juliette vous regarde. Elle attend que vous teniez parole.':'Juliette tient sa lanterne comme une arme.'} Le notaire vous demande de distinguer ce que vous savez de ce que vous soupçonnez.`,
 a('Produire le mandat et prouver le chantage sans lire les lettres','after','Le notaire met côte à côte les écritures. « Madame, voici votre signature au bas des deux actes. » Bath lâche sa canne. Juliette ferme les yeux.','won t+','complete'),
 a('Confronter la comtesse au témoin et à vos preuves','after','Juliette raconte le voyage et le mensonge. Le notaire fait préciser au secrétaire qui lui verse ses gages. Au troisième silence, il avoue.','won auteur vol t+','witness'),
 r('Bluffer en annonçant la venue du magistrat',0,has('nom')||has('passage')?2:5,a('','after','Bath se précipite vers son secrétaire. « Brûlez mes instructions et les mandats ! » Le notaire a tout entendu.','won vol auteur'),a('','after','« Le magistrat est mon cousin. Il est à York. » Le notaire suspend la signature, mais refuse de saisir les comptes.','partial h+')),
 a('Négocier le report de la signature contre le silence','after','Vous obtenez trente jours et la restitution des lettres. Bath repart avec ses comptes. Elle sait déjà à quel banquier écrire.','partial'),
 a('Lire à haute voix les lettres d’Eleanor devant le salon','after','La première phrase suffit. Un domestique court porter la nouvelle au journal. Dans le tumulte, Bath emporte les papiers. Juliette vous retire sa main.','scandal t- h+'))
case 'after':return p(5,'01 h 10','La porte entrebâillée','hero',`${has('won')?'Le notaire emporte les preuves sous scellés. Juliette garde les lettres d’Eleanor.':has('scandal')?'Le salon bourdonne encore. Au piano, il ne reste de Juliette qu’une bougie fumante.':'La voiture de Bath a creusé deux sillons noirs dans la neige.'}
Dans le petit salon, Edward dépose deux tasses de thé. Sa cravate est ${has('epingle')?'toujours aussi mal nouée':'défaite'}. « J’ai consacré des années à décider à la place des gens de ce qu’il valait mieux taire. Je voudrais commencer par vous poser une question. »
Il vous tend une clé sans serrure. Une minuscule clé en sucre, à moitié fondue.
« Le dimanche de mon rêve… ai-je une chance de le vivre ? »`,
 a('« Oui. Mais je veux mon propre jeu de clés. »','promise','Il rit tout bas. « Et le côté du lit qui prend le soleil, je présume ? »','together t+'),
 a('« Je veux vous revoir. J’ai aussi besoin de ma liberté. »','promise','Vous convenez d’un rendez-vous à Bath, sans chaperon, sans promesse de mariage. Vous choisirez le restaurant.','apart t+'),
 a('« Restons amis, Edward. Je veux travailler avec Juliette. »','dawn','Il accepte sans marchander et vous réserve le bureau du matin pour votre premier rendez-vous professionnel.','apart friends'))
case 'promise':return p(5,'01 h 23','Ce qui restera entre nous','night1',`La neige étouffe jusqu’au bruit des roues. Edward se tient près de la porte ouverte. « J’aimerais rester avec vous cette nuit. Même si nous passons les six prochaines heures à disputer une partie d’échecs. »
${night.spark>=3?'« Vous n’avez aucune chance aux échecs », lui rappelez-vous. « C’est un risque que j’accepte. »':'« Vous êtes libre de me battre en quatre coups et de me renvoyer. »'}
Vous pouvez choisir la tendresse, l’intimité ou votre chambre pour vous seule. Votre décision sur votre avenir restera la même.`,
 a('L’inviter à rester et fermer doucement la porte','dawn','« Restez. » Il vous demande si vous en êtes sûre. Vous lui répondez en mots, puis par un baiser. Cette fois, quand vous défaites sa cravate, vous la laissez tomber. Sa joue râpe un peu contre la vôtre. Vous découvrez qu’il rit lorsqu’on l’embrasse juste derrière l’oreille. Il vous attire à lui et vous tirez le rideau du lit.\nLa dernière bougie s’éteint longtemps avant que vous ne vous endormiez.','night d+'),
 a('Lui demander le reste du rêve','dawn','« Vous aviez quatre-vingts ans. Vous aviez gardé toutes mes lettres. » Il avale difficilement la fin de sa phrase. Vous passez la nuit devant le feu, les pieds mêlés sous le même plaid.','dream t+'),
 a('Lui donner rendez-vous au petit déjeuner','dawn','Il embrasse votre main et vous laisse la dernière brioche. Vous dormez en travers du grand lit, avec la satisfaction d’avoir toute la place.','alone'))
case 'dawn':return p(5,'07 h 15','Le courrier du matin','night3',`${has('night')?'Une main endormie cherche la vôtre sous les draps. Vous avez le bras engourdi et aucun désir de le dégager.':'La neige a cessé. Une lumière très blanche traverse les rideaux.'}
Lucy apporte une enveloppe et une édition encore humide de la Gazette. ${night.heat>=2?'Votre nom figure déjà en première page. Il vous faudra répondre publiquement.':'Il reste une heure avant le départ de la malle pour Londres.'}
${has('won')?'Vous avez de quoi rendre les pensions aux élèves. Il manque une signature à votre projet de gestion de la maison.':'Le courrier de Bath partira avant le vôtre. Chaque mot compte désormais.'}`,
 a('Signer de votre nom et envoyer le courrier','end','Vous confiez le pli à Lucy. Elle le glisse dans son manchon, à l’abri des regards.','signed'),
 a('Ajouter un mot pour Juliette avant de cacheter le pli','end','Vous lui rendez le choix de raconter ou non sa propre histoire. Vous n’en gardez aucune copie.','kind'))
default:throw Error('Étape inconnue')
}}
function finale(){
 const id=night.end
 const core=[
 'Au printemps, Edward et vous ouvrez Blackwood aux anciennes élèves. Juliette préside le premier conseil. La comtesse doit rendre les fonds jusqu’au dernier penny. Le dimanche suivant, vous trouvez Edward dans votre lit avec votre livre. Il a tourné la page. Vous lui mordez le doigt.',
 'Vous refusez le titre de duchesse. À Bath, une plaque porte votre nom et celui de Juliette. Douze jeunes femmes touchent enfin le prix de leur travail. Le premier client de votre atelier commande une cravate impossible à nouer. Vous reconnaîtriez son écriture entre mille.',
 'Le contrat reste en suspens. Vous avez sauvé la correspondance, mais les pensions manquent toujours. Vingt-neuf jours plus tard, une caisse de Lisbonne arrive chez vous. Des doubles des livres de comptes. Sur la première page, Juliette a écrit « À demain, au tribunal. »',
 'Les salons de Londres s’arrachent la Gazette. Les lettres publiées éclipsent les comptes truqués. La comtesse obtient un sursis et Juliette refuse de vous revoir. Quand un imprimeur vous offre une fortune pour vos mémoires, vous consacrez son avance à rouvrir l’atelier. Rien de cela ne vous rend son amitié.'
 ][id]
 return core+'\n'+(has('friends')?'Edward reste votre ami. Sa première lettre contient un problème d’échecs.':has('apart')?'À Bath, Edward vous attend au restaurant choisi. Cette fois, c’est vous qui lui apportez une rose.':id>1?'Edward vous rejoint à Londres. Il a apporté deux billets de retour, sans date.':'La clé en sucre a fondu. Vous gardez son petit ruban dans votre secrétaire.')+'\n'+(night.heat>=2?'La Gazette vous surnomme « la Louve de Blackwood ». Une réputation difficile à porter, et fort utile au tribunal.':has('kind')&&!has('scandal')?'Juliette répond en glissant une violette dans votre courrier.':'Sur votre bureau, une rose à quatre pétales annonce déjà la prochaine affaire.')
}
const conditions={
 lucy:['Avoir confié le coffret à Lucy',()=>has('lucy')],
 saphir:['Broche de saphir',()=>storyOutfit()[2]===1],
 point:['Broche ou épingle',()=>storyOutfit()[2]===1||has('epingle')],
 copieOuPreuve:['Calque comparé, certificat examiné ou lettre de Juliette',()=>has('copie')||has('watermark')||has('serment')],
 complete:['Détournement et auteur établis',()=>has('vol')&&has('auteur')],
 witness:['Juliette protégée, confiance ≥ 3 et une preuve financière ou du chantage',()=>has('protect')&&night.trust>=3&&(has('vol')||has('auteur'))]
}

function onSceneEntry(){
 if(night.id==='arrival2')adjustNight('faux')
 if(night.id==='ring')adjustNight('anneau lettre')
 if(night.id==='pact')adjustNight('pacte')
}
function endingForStory(){
 return has('won')?(has('together')?0:1):has('scandal')?3:2
}
