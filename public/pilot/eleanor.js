// Notre étoile • Lady Eleanor Ravenscroft
// Un souvenir de carnet peut survivre à la soirée. Seuls les choix de la tentative
// en cours constituent une preuve ou débloquent une réplique dans ce récit.
function eleanorScene(r, p) {
  const f = r.flags;
  const has = n => r.locks.includes(n);
  const map = r.bag.includes('map');
  const optic = p.access === 'monocle' || p.house === 'Bellamy';
  const raven = p.house === 'Ravenshade';
  const scene = (title, body, choices, timeLabel, art) => ({
    title, body, choices: choices.filter(Boolean),
    ...(timeLabel ? { timeLabel } : {}), ...(art ? { art } : {})
  });
  const result = (next, text, effect = {}) => ({ next, text, ...effect });
  const free = (id, label, ok, options = {}) => ({ id, label, ok, ...options });
  const test = (id, label, stat, dc, ok, fail, options = {}) =>
    ({ id, label, stat, dc, ok, fail, ...options });

  switch (r.scene) {
    case 'E00': {
      const roses = '— Son époux lui offrait douze roses rouges à chaque infidélité. Elle a fini par compter les bouquets.';
      const beware = 'Les roses rouges rappellent à Eleanor les infidélités de son époux.';
      const memory = 'Margaret trempe un biscuit dans le thé. « Le jour de ses douze ans, Eleanor a abandonné ses invités parce que le ciel se dégageait. Son père la laissait régler le télescope. »\n\n' + roses;
      const tea = result('E01', memory, {
        flags: ['CIEL', 'ROSES'], clues: ['Enfant, Eleanor préférait régler le télescope à fêter son anniversaire.', beware]
      });
      const miss = result('E01', 'Un cocher appelle Lady Margaret, qui vous quitte à regret. Le cygne s’immobilise avec un petit bruit sec.');
      return scene('Le cygne de Bond Street', `Dans deux jours, Lady Eleanor recevra tout Londres. Vous aimeriez l’avoir cinq minutes à vous. Sur Bond Street, vous hésitez entre le fleuriste et l’antiquaire.

Dans la vitrine de l’antiquaire, un cygne de papier ouvre ses ailes sous l’effet d’un courant d’air. Au dos d’une aile, quelqu’un a tracé des points d’encre.

— Si vous apportez des roses à Eleanor, prenez la précaution d’en retirer les épines. Elles pourraient bien vous revenir à la figure.

Lady Margaret Ashford, la marraine d’Eleanor, referme son parapluie. Une goutte pend au bout de son nez. Elle attend que vous lui proposiez un thé.`, [
        test('A', 'Lui offrir un thé. « À condition que vous me racontiez la dernière catastrophe. »', 'emp', 5, tea, miss),
        free('B', '« Pourquoi des roses en particulier ? »',
          result('E01', roses, { flags: ['ROSES'], clues: [beware] })),
        test('D', '« Une indiscrétion contre une autre. Qui sortait du carrosse de la duchesse à l’aube ? »', 'mys', 8,
          { ...tea, scandal: 2 }, { ...miss, scandal: 2 }, { hint: 'Risque de scandale' }),
        free('E', 'Demander à l’antiquaire de vous laisser examiner le cygne.',
          result('E01', 'Vous retournez le cygne. Au verso, le dessin d’une constellation et les initiales E. R. L’antiquaire a plié la feuille d’essai d’une vieille carte.', {
            flags: ['CIEL'], clues: ['Une constellation signée E. R. se cache dans les plis d’un cygne de papier.']
          }))
      ], 'La lettre de Lady Eleanor');
    }
    case 'E01': {
      const miss = result('E02', '— Agatha vous aurait fait répéter votre entrée.\n\nEleanor rejoint les danseurs. Il faut attendre la dernière mesure pour la retrouver.');
      return scene('La veuve de minuit', `Deux jours plus tard, au pied de l’escalier de Ravenscroft House, le majordome déplie votre carton.

— La Maison ${p.house} !

Un violon manque une note. Sur la première marche, Lady Eleanor, en satin noir, s’excuse auprès d’un officier qui n’a visiblement pas terminé son anecdote. Une étoile à huit branches brille au creux de sa gorge.

— Enfin. J’ai connu votre grand-mère. Une femme absolument épouvantable.

Elle vous tend la main. Les plis du satin soulignent la courbe de ses hanches quand elle descend la dernière marche. À présent que vous voilà face à face, elle pourrait retirer ses doigts des vôtres. Elle n’en fait rien.

— Je l’adorais. Dites-moi, avez-vous hérité de ses mauvaises habitudes ?`, [
        free('A', '« Elle me faisait parier sur les couples qui s’éclipseraient avant le dessert. Vous jouez ? »',
          result('E02', 'Eleanor vous indique deux convives d’un signe de tête. « Eux, avant le potage. Et pour le dessert ? » Son regard va de votre bouche à la porte du jardin. « J’ai ma petite idée. »', { locks: [1], a: 15 })),
        test('B', '« Elle m’a laissé son excellent goût en matière de fréquentations. »', 'cha', 7,
          result('E02', 'Elle vous entraîne jusqu’au premier violon. « Jouez la valse d’Agatha. Je voudrais savoir si vos pieds ont hérité de sa délicatesse. »', { locks: [1], a: 10, c: 5 }), miss),
        test('C', '« Elle m’avait mis en garde contre trois femmes. Je comprends pourquoi votre nom figurait sur sa liste. »', 'mys', 8,
          result('E02', '— Trois ? Voilà qui est terriblement vexant. J’aurais espéré être la seule.\n\nVous refusez de nommer ses rivales. Son rire fait tourner trois têtes.', { locks: [1], a: 15 }), miss),
        free('D', '« Qui était-elle, quand elle ne jouait pas les grands-mères ? »',
          result('E02', '— La seule personne qui osait battre mon père aux échecs.\n\nElle mime du bout des doigts un cavalier débordant une reine.', { c: 10 }))
      ], 'Le soir de la réception · 21 h 45');
    }
    case 'E02': {
      const remark = optic && !map ? 'À travers la lentille, vous distinguez trois points sur la branche gauche de l’étoile. Les mêmes que sur le fermoir du bracelet d’Eleanor.' : '';
      const outro = (line, effect = {}) => result('E03', [line, remark,
        '— James dit qu’un inconnu s’est introduit chez moi. Mes invités en font autant chaque vendredi. Venez. Il y a un endroit où je pourrai enfin vous entendre.'
      ].filter(Boolean).join('\n\n'), { ...effect, clues: [...(effect.clues || []), ...(remark ? [remark] : [])] });
      const cygne = 'Le billet mentionne « sous les ailes du Cygne ».';
      return scene('Le sceau', `Eleanor désigne un homme aux favoris sombres, près de la cheminée.

— William Harrington, l’associé de feu mon mari. Il m’a demandé trente-six fois en mariage. Il ne se lasse pas.

James, le majordome, murmure quelques mots à Eleanor. Vous distinguez « au sous-sol » avant qu’elle ne l’interrompe. En se retournant pour quitter le salon, elle laisse tomber une enveloppe. Sur le sceau, la même étoile à huit branches qu’à son cou. Une main pressée a dessiné au crayon une aile sur le rabat.`, [
        free('A', 'Rattraper Eleanor et lui rendre l’enveloppe.',
          outro('Elle s’arrête devant la fenêtre. « Merci. J’aurais eu du mal à expliquer la perte de ce pli. »', { c: 10 })),
        test('B', 'Lire le billet par transparence.', 'rus', 5,
          outro('« Sous les ailes du Cygne… » Une main vous enlève le billet. « Votre vue est décidément excellente. »', { c: -5, flags: ['CYGNE'], clues: [cygne] }),
          outro('Une silhouette passe devant la fenêtre avant que vous ayez déchiffré un seul mot. Eleanor récupère le pli. « Les prochains, je les ferai doubler de plomb. »', { c: -10 })),
        free('F', 'Comparer le sceau aux marges de la carte.',
          outro('Dans la marge de la carte, le même dessin. Au-dessous, « Edmund Ravenscroft, 1784 ». « Mon père », murmure Eleanor par-dessus votre épaule. À travers le papier, vous lisez « sous les ailes du Cygne » avant qu’Eleanor ne reprenne l’enveloppe.', {
            flags: ['CYGNE', 'SIGNATURE'], clues: [cygne, 'L’étoile du sceau figure sur la carte de 1784, à côté de la signature d’Edmund Ravenscroft, père d’Eleanor.']
          }), { hint: 'Carte et optique', locked: map && optic ? '' : 'Carte céleste et monocle équipé ou lunette de Bellamy' })
      ]);
    }
    case 'E03': {
      const astronomy = 'Eleanor aime l’astronomie. Elle cherche une étoile absente du ciel.';
      const sky = result('E04', 'Elle monte en courant. « Il y a une étoile que vous ne trouverez jamais. Venez essayer. »',
        { locks: [2], a: 15, c: 10, clues: [astronomy] });
      const miss = result('E04', 'La cantatrice attaque un contre-ut. « Venez », dit Eleanor en ouvrant la porte de fer. Elle a choisi pour vous.');
      return scene('La leçon particulière', 'À mi-escalier, deux portes. Derrière celle de gauche, une cantatrice reprend son souffle. Celle de droite ouvre sur un escalier de fer. Un courant d’air froid en descend.', [
        test('A', '« Le ciel se dégage. Cela vaut-il la peine de manquer la dernière chanson ? »', 'int', 5, sky,
          f.CIEL ? result('E04', '« Vous suivez donc les caprices de notre ciel ? » Elle apprécie l’effort et vous emmène d’autorité à l’observatoire.', { a: 5 }) : miss,
          { bonus: f.CIEL ? 1 : 0, reason: 'Indice de Bond Street' }),
        test('B', 'Lui proposer une danse loin des regards.', 'cha', 6,
          result('E04', 'Elle fredonne la mesure tout en grimpant, une main dans la vôtre. Sur le palier, elle vous fait tourner juste assez pour vous étourdir. Vous retrouvez l’équilibre, la main au creux de sa taille. « La prochaine fois, essayons avec de la musique. »', { a: 20 }), miss),
        test('F', 'Lui montrer le Cygne et demander pourquoi son père lui a donné une étoile de trop.', 'int', 6,
          { ...sky, text: '« Vous êtes la première personne à le remarquer. » Eleanor saisit votre main et vous entraîne dans l’escalier de fer.', locks: has(1) ? [2] : [1, 2] }, miss,
          { locked: map && f.SIGNATURE ? '' : 'Carte et signature identifiée', bonus: map ? 1 : 0, reason: 'Carte céleste', imageTest: true })
      ]);
    }
    case 'E04': {
      const gift = 'Elle porte votre main à ses lèvres. « Vous venez de me rendre un soir d’été. Vous savez ce que ça vaut, un soir d’été, en novembre à Londres ? »';
      return scene('Ce qui n’a pas de prix', `Sous une verrière immense, le tube de cuivre d’un télescope repose sur deux ailes de cygne. Eleanor enlève ses gants, dégage l’oculaire et vous cède sa place. Pour régler la lunette, elle se penche par-dessus votre épaule. Une pointe de son étoile, froide contre votre nuque, vous fait tressaillir. « Pardon », murmure-t-elle. Son souffle au même endroit vous trouble bien davantage.

— Encore un peu à gauche. Là. Vous la voyez ?

Vous cherchez en vain.

— Tant mieux. Elle n’existe pas.

${map ? 'Eleanor examine les bords de votre carte.' : 'Elle vous montre une esquisse au dos de son carnet.'}

— J’avais six ans. Mon père avait pris une vieille carte et ajouté une étoile à l’encre bleue. Une pour moi toute seule. Quand il partait en mer, nous nous donnions rendez-vous à cet endroit du ciel.${map ? '\n\nElle frotte une petite tache bleue. « Vous avez retrouvé l’original. Combien en voulez-vous ? »' : ''}`, [
        free('B', 'Dessiner l’étoile sur la page blanche de son carnet et lui demander de signer à côté de vous.',
          result('E05', gift, { locks: [3], a: 15, c: 25, flags: ['DESSIN'], clues: ['Nous avons signé une étoile imaginaire dans son carnet.'] })),
        free('C', map ? '« Je la garde pour ce soir. Voulez-vous m’accorder la prochaine valse ? »' : '« Et si nous nous donnions rendez-vous ici pour la prochaine valse ? »',
          result('E05', '« Il faudra que la musique porte jusque-là… » Eleanor esquisse trois pas de valse autour de la lunette.', { a: 10, c: 5 })),
        free('D', 'Lui tendre les douze roses rouges.',
          result('E05', 'Eleanor sonne. Quand le majordome paraît, elle lui tend le bouquet. « James, voulez-vous bien les emporter ? » Elle attend que le bouquet disparaisse pour respirer de nouveau.', {
            consume: 'roses', c: -10, clues: ['Eleanor a fait emporter les roses.']
          }), { locked: r.bag.includes('roses') ? '' : 'Douze roses rouges', hint: 'Offrir le bouquet' }),
        free('E', '« Certaines choses méritent de retrouver leur propriétaire. »',
          result('E05', gift, { locks: [3], a: 20, c: 30, flags: ['DON'], consume: 'map', clues: ['La carte de son père est de nouveau entre les mains d’Eleanor.'] }),
          { locked: map ? '' : 'Carte céleste', hint: 'Offrir la carte et céder son bonus' })
      ]);
    }
    case 'E05': {
      const book = (intro, effect) => result('E06', intro + `

À l’intérieur, un registre et une lettre scellée en 1806. Cette fois, la signature ne tremble pas.

« Ma petite étoile, rends sa bague à ton fiancé. Son associé William Harrington et lui dépouillent des veuves dont ils gèrent les biens. Agatha en possède la preuve. Je te laisse les comptes. Agatha garde le moyen de les lire. Séparément, ces deux secrets ne valent rien. »

— Il est mort avant d’avoir pu m’avertir. Et j’ai épousé cet homme.

Au bas du registre, sous des colonnes de chiffres, un nom vous est familier. Agatha. Votre grand-mère.`, {
        ...effect,
        flags: ['REGISTRE', ...(effect.flags || [])],
        clues: ['Edmund a laissé un registre chiffré. Harrington et le mari d’Eleanor dépouillaient des veuves.', ...(effect.clues || [])]
      });
      const plan = { locks: [4], flags: ['PASSAGE'], clues: ['Un plan de la maison indique les accès au sous-sol.'] };
      return scene('Deux lettres, deux écritures', `Eleanor ressort le pli tombé dans le salon. Sous le sceau étoilé, les lettres tremblent un peu.

— Mon père est mort il y a onze ans. Ce matin, j’ai reçu ceci.

« Ma petite étoile, le valet de pique est revenu. Ce qu’Edmund nous a laissé repose sous les ailes du Cygne. Trouve-le avant minuit. Ne dis rien à William. »

— Regardez ce p fendu dans « petite ». On dirait son écriture. Mais mon père n’aurait jamais parlé de lui à la troisième personne.

Elle retourne son pendentif. Une minuscule clé est sertie dans l’étoile.`, [
        free('A', 'Faire pivoter le piédestal du télescope à deux.', book('Une trappe s’ouvre.', { locks: [4] })),
        test('B', 'Étudier la constellation gravée sur le cadran pour en aligner les étoiles.', 'int', 6,
          book('Les étoiles s’alignent. Le cadran libère un plan enroulé et le fond du socle descend sans bruit.', has(2) ? plan : {
            ...plan, locks: [2, 4], clues: [...plan.clues, 'Sa passion pour l’astronomie se lit dans chacun de ses gestes.']
          }), book('Le ressort cède sous vos doigts. Eleanor glisse un ongle dans la fente. Le compartiment s’ouvre.', {}),
          { bonus: has(2) ? 1 : 0, reason: 'Passion partagée', imageTest: true }),
        free('F', 'Demander la clé et soulever l’aile gauche du support.',
          book('La clé tourne. Dans la doublure du compartiment, vous découvrez un plan. Vous rendez la clé à Eleanor.', plan),
          { locked: f.CYGNE || optic ? '' : 'Indice du Cygne ou optique équipée' })
      ]);
    }
    case 'E06': {
      const trust = { locks: [6], clues: ['Elle redoute surtout le moment où l’on cesse de s’intéresser à elle.'] };
      const miss = result('E07', '— Vous savez tenir un salon. Et une main ?', { c: -5, setTime: 35 });
      return scene('Quand elle baisse la garde', `Eleanor referme le registre. Son alliance heurte la couverture.

— Pendant cinq ans, mon mari m’a fait croire que ses maîtresses avaient toutes quelque chose qui me manquerait toujours.

Elle ramasse son gant et le lisse sur le bois. Un doigt après l’autre. Le même geste trois fois.

— Vous qui aimez tant les énigmes, dites-moi donc ce qui me manque.`, [
        free('A', '« J’ai peur de vous décevoir aussi. Depuis le bas de l’escalier. »',
          result('E07', 'Elle cesse de lisser le gant. « Dans ce cas, nous sommes deux. »', { ...trust, a: 20, c: 20, setTime: 35 })),
        test('B', '« Ce soir, j’ai vu vingt personnes se retourner sur votre passage. »', 'cha', 6,
          result('E07', '« Et combien sont restées ? » Elle relève les yeux. « Vous, au moins. »', { a: 10, setTime: 35 }), miss),
        test('C', 'Poser votre héritage dans sa paume et lui dire qui vous avez peur de perdre ce soir.', 'mys', 8,
          result('E07', '« Pour vous dire la vérité, Eleanor… j’ai peur de vous perdre. » Elle vous rend votre héritage et rapproche votre main de sa joue. « Alors restez. Pour moi. »',
            { ...trust, a: 15, c: 15, setTime: 35 }), { ...miss, text: 'Elle vous rend votre héritage. ' + miss.text }),
      ]);
    }
    case 'E07': {
      const door = result('E08', 'La cour communique avec le sous-sol par une petite porte de service.', {
        flags: ['ISSUE'], clues: ['Une issue permet de rejoindre la cour depuis le sous-sol.']
      });
      return scene('Le temps d’un pari', `Un coup de feu. Vous vous précipitez à la fenêtre avec Eleanor. Dans la cour, James s’effondre. Eleanor crie à deux valets d’aller le relever. Un carton glisse sous la porte. Au dos d’un valet de pique, une phrase.

« Minuit. La bibliothèque. Le registre contre la vie de votre frère. »

— Charles ? William m’a annoncé sa mort en mer il y a huit ans.

La pendule marque 23 h 25. « Avant de descendre à la bibliothèque, il faut que je vous montre pourquoi William tient tant à ces comptes. Mon cabinet est dans l’aile ouest. » Par la fenêtre, vous apercevez James, assis maintenant, un linge rouge à l’épaule. Il s’efforce de vous faire signe.

Seules vos actions font avancer la pendule. Vous pouvez prendre le temps de réfléchir.`, [
        free('A', 'Descendre écouter James pendant qu’on le soigne.',
          result('E08', '« On a ramené le jeune maître d’un bateau ce matin. J’ai pu glisser son billet dans le courrier de Madame. Les cuisines attendent mon signal. Deux coups de sonnette, puis un troisième. »\n\nLe médecin arrive.', {
            flags: ['JAMES'], c: 5, clues: ['Le billet de ce matin vient de Charles. Signal de James aux cuisines, deux coups de sonnette, puis un troisième.']
          }), { minutes: 7 }),
        free('B', 'Vérifier les issues du sous-sol sur le plan.', door, { minutes: 3, locked: f.PASSAGE ? '' : 'Plan de la maison' }),
        free('C', 'Ouvrir le coffre des plans et repérer une sortie sur la cour.', door, {
          minutes: 2, locked: p.house === 'Vesper' ? '' : 'Clé d’or de Vesper'
        }),
        free('D', 'Suivre immédiatement Eleanor dans l’aile interdite.',
          result('E08', 'Sans même reprendre ses gants, Eleanor vous précède dans une galerie de portraits.'), { minutes: 0 })
      ]);
    }
    case 'E08': {
      const delay = r.c < 35;
      return scene('La collection de la comtesse', 'Dans l’aile ouest, Eleanor s’arrête devant une porte sans poignée.\n\n' + (delay
        ? '« Attendez ici, je dois ranger quelques papiers. » Vous comptez cinq longues minutes de plus derrière la porte.'
        : 'Eleanor décroche une clé derrière la tenture. « Même James ne sait pas ce que j’ai réuni ici. »') + `

Quand Eleanor vous fait entrer, vous découvrez une pièce couverte de portraits et d’articles découpés. Une carte de la Tamise piquée d’épingles. Trois ans d’enquête sur la mort d’un mari qu’Eleanor avait cessé d’aimer. Sous le portrait de William, un valet de pique. Eleanor a noté dans la marge « Trouvé sous la selle de mon mari, le jour de sa chute ».

Voilà ce que collectionne la comtesse.

Au centre du bureau, un dossier porte votre blason. Elle y pose sa main, la retire et vous laisse l’ouvrir.

« Héritage probable d’Agatha. Éveiller la curiosité. Gagner la confiance. Obtenir ${raven ? 'la perle' : 'l’écrin'}. Ne pas s’attacher. »

— Alors, vous avez suivi votre plan à la lettre ?

— Non. Pas la dernière ligne.`, [
        free('A', 'Déchiffrer le registre à deux.', result('E09',
          `Une fine jointure apparaît sur votre ${raven ? 'perle noire' : 'écrin'} à la lueur de la bougie. À l’intérieur, une lamelle percée de petites fenêtres. Eleanor la fait glisser sur le registre. La dernière ligne révèle le nom d’Agatha suivi du mot « Fondatrice ».

— Attendez. Au dos du billet de ce matin, il y a aussi des colonnes de chiffres.

Eleanor retourne le billet et y applique la grille. Les chiffres tombent exactement sous les ouvertures. Cette fois, vous lisez la copie d’un ordre de bord daté d’aujourd’hui.

« Charles. Retenu huit ans à bord du Providence. Transfert ce matin. Crypte de Ravenscroft House. Entrée par la bibliothèque. »

Eleanor appuie l’index sur « ce matin ».

${f.JAMES ? '— Les cuisines donnent sur la crypte. Deux coups, puis un troisième, c’est bien ce que James vous a dit ?' : '— Les cuisines donnent sur la crypte. Si Charles y est encore, mes gens pourront nous aider.'}`,
          { flags: ['GRILLE'], clues: ['Le registre désigne Agatha comme « Fondatrice ».', 'La grille révèle l’ordre de transfert de Charles. Accès à la crypte par la bibliothèque.'] }
        ), { minutes: delay ? 15 : 10, hint: delay ? 'Trajet et déchiffrement, attente de 5 min incluse' : 'Trajet et déchiffrement' })
      ]);
    }
    case 'E09': {
      const valrose = p.house === 'Valrose';
      return scene('La dernière ligne', `Eleanor replie l’ordre de transfert. Au moment de ranger la grille, elle s’arrête devant votre dossier resté ouvert.

— Je voulais ce que vous portiez, avoue-t-elle. Puis, là-haut, vous avez regardé dans le télescope. Vous avez fermé le mauvais œil. Et j’ai souhaité que cette soirée ne finisse jamais.

Elle prend la plume, la tient au-dessus du dossier.

— Qu’est-ce que j’écris, maintenant ?`, [
        test('A', '« Écrivez que j’aimerais vous embrasser. Et laissez-moi lire votre réponse. »', 'cha', 6,
          result('E09b', 'Elle écrit lentement trois lettres sur le dossier. OUI.', { locks: [5], a: 25 }),
          result('E10', '« Laissez-moi d’abord retrouver mon frère. » Elle vous ouvre la porte.'),
          { minutes: 3, bonus: valrose ? 1 : 0, reason: 'Parfum de Valrose' }),
        free('B', '« Écrivez ce que vous avez peur de perdre. Je vous dirai la même chose. »',
          result('E10', 'La plume reste suspendue un instant. « Vous », dit-elle. Vous retournez la feuille et inscrivez son nom.', {
            locks: [6], a: 10, c: 15, clues: ['Eleanor avait prévu de me séduire. Elle n’avait pas prévu de s’attacher.']
          }), { minutes: 3 }),
        test('C', '« Vous avez oublié une étape. Survivre aux conséquences. »', 'aud', 7,
          result('E09b', '« Si je vous embrassais, cela compliquerait-il les choses ? »', { locks: [5], a: 25 }),
          result('E10', '« Ce serait déjà beaucoup. » Elle vous ouvre la porte.'), { minutes: 3, higher: true }),
        free('D', '« Sauvons Charles. Ensuite, nous reparlerons du reste. »',
          result('E10', '« Merci. » Elle referme le dossier. Vous ne distinguez pas les mots qu’elle a ajoutés.' , { c: 10 }))
      ]);
    }
    case 'E09b':
      return scene('Une seconde suspendue', 'Ses yeux gris ne quittent plus les vôtres. Eleanor attend un signe de votre part.', [
        free('A', 'Faire un pas vers elle et accepter le baiser.',
          result('E10', 'Elle vous attire par les revers de votre veste. Ses lèvres s’entrouvrent contre les vôtres et une boucle se défait sous vos doigts. Quelque chose de métallique tombe entre vous. Elle ramasse une épingle à cheveux et la pique au revers de votre veste. « Un instant, j’ai cru que c’était encore une clé. »', { flags: ['BAISER'] })),
        free('B', '« Après minuit. »',
          result('E10', '« J’y compte bien. » Elle glisse le dossier dans un tiroir et vous prend la main.', { flags: ['REPORT'] }))
      ], null, 'E09');
    case 'E10':
    case 'E10r': {
      const saved = text => result('E11', text, {
        win: true, flags: ['SAUVE'], c: 25, setTime: null,
        clues: ['Charles est libre. Les invités ont retenu William Harrington.']
      });
      const kitchen = saved('Au troisième coup, la porte des cuisines s’ouvre. Des domestiques surgissent dans la galerie, suivis des invités. Le cuisinier étend son tablier sur les épaules de Charles. « M. Charles, vous me devez toujours trois shillings. » Le prisonnier fond en larmes.');
      const fall = saved('Eleanor vise la corde. Le cristal éclate entre les gardes et leur maître. Vous tirez Charles à couvert. Harrington cherche son arme. Une chaussure de satin noir se pose dessus. « William, pour la trente-septième et dernière fois, ma réponse est non. »');
      const debt = result('E11', 'Vous cédez le registre. William garde Charles en otage. « La grille demain, si vous tenez toujours à lui. » Lorsque vous regagnez la bibliothèque, sa voiture file déjà vers la Tamise.', {
        flags: ['DETTE'], setTime: null, clues: ['William a emmené Charles et le registre vers les quais.']
      });
      const retreat = result('E10r', 'Harrington vous saisit au col. Vous cherchez Eleanor du regard.');
      if (r.scene === 'E10r') {
        return scene('Le lustre et la sonnette', 'William vous appuie le canon de son pistolet contre la nuque. « La main de ma future épouse tremble, vous voyez ? »\n\nEleanor a remonté la manche de sa robe de satin. Dans le creux de sa paume, le petit pistolet brille toujours.', [
          !f.LUSTRE && r.c >= 50 && r.time >= 6 && test('R', 'Laisser choir le registre et regarder le lustre.', 'emp', 7,
            fall, debt, { minutes: 6, bonus: 2, reason: 'Complicité' }),
          f.JAMES && r.time >= 8 && free('S', 'À tâtons, tirer deux fois sur la sonnette. Attendre. Tirer encore.', kitchen, { minutes: 8 }),
          free('T', 'Tendre le registre à William pour qu’il épargne Charles.', debt)
        ], null, 'E10');
      }
      return scene('Le marché', `Vous traversez la bibliothèque. Derrière une rangée de livres, quelques marches descendent jusqu’à une galerie voûtée. Deux hommes gardent Charles au pied des marches. Un troisième frotte nerveusement le bord de sa montre. Harrington.

— À minuit, dit-il, je veux le registre, la grille et votre main, Madame.

Il se tourne vers Charles.

— Quant à vous, vous aurez le temps de faire vos adieux à votre sœur pendant que je vérifierai les pièces.

Au-dessus des gardes, un lustre immense. Près de vous, une sonnette. Eleanor indique la corde du lustre et sa main se referme sur un pistolet de poche.`, [
        f.JAMES && r.time >= 8 && free('A', 'Sonner deux fois, attendre, puis une troisième.', kitchen, { minutes: 8 }),
        f.ISSUE && r.time >= 8 && test('B', 'Ouvrir la porte sur la cour et faire sortir Charles en profitant de la relève.', 'rus', 5,
          saved('Dès que Charles est dans la cour, vous rabattez le verrou. Les gardes perdent votre trace. Eleanor appelle les invités à la fenêtre.'), retreat, { minutes: 8 }),
        r.time >= 6 && test('C', 'Faire croire à Harrington que trois copies du registre sont déjà en route.', 'mys', 9,
          saved('Il offre Charles en échange de votre silence. Vous acceptez d’un signe de tête. Il n’a pas fait promettre à Eleanor de se taire.'),
          { ...retreat, text: 'Harrington vous saisit au col. « Trois copies, avec tout ce que vous avez eu à faire ce soir ? Votre grand-mère mentait mieux. »' },
          { minutes: 6, bonus: f.GRILLE ? 1 : 0, reason: 'Grille de déchiffrement' }),
        r.time >= 6 && test('D', 'Croiser le regard d’Eleanor et désigner le lustre.', 'emp', 7, fall,
          { ...retreat, flags: ['LUSTRE'] }, { minutes: 6, bonus: r.c >= 50 ? 2 : 0, reason: 'Complicité' }),
        r.time < 6 && free('T', 'Protéger Charles en donnant le registre à Harrington.', debt)
      ]);
    }
    case 'E11': {
      let body = f.SAUVE
        ? `Les invités retiennent Harrington jusqu’à l’arrivée des autorités. Charles serre sa sœur contre lui.

— Père m’avait fait promettre de te parler du Cygne si le valet de pique revenait. À bord, j’ai eu huit ans pour imiter son écriture. Si tu avais vu mon nom, tu aurais pu croire à une mauvaise plaisanterie. Je savais que tu garderais une lettre de lui. Alors j’ai copié l’ordre de transfert au dos.

Eleanor lui montre le petit p fendu. « Tu n’as jamais su faire les minuscules. »${f.JAMES ? '' : ' Charles confirme qu’il a confié son pli au majordome.'} James survivra.`
        : 'Des valets suivent la voiture jusqu’aux quais puis la perdent dans la brume. James, hors de danger, confirme que Charles a imité la main de leur père pour qu’Eleanor conserve le billet. Eleanor organise les recherches avec le capitaine du port. Elle vous demande de rester jusqu’au retour des messagers. Cette nuit, Charles demeure prisonnier.';
      const next = (text, effect) => result('E12', text, {
        clues: ['Le billet du matin était bien de Charles. Il a imité la main de son père.'], ...effect
      });
      const choices = [];
      if (f.DETTE) body += '\n\nUne accalmie, entre deux nouvelles des quais.';
      if (!has(5)) {
        body += '\n\nEleanor vous rejoint au pied de l’escalier. « J’aimerais que nous parlions de nous. »';
        if (r.a >= 50 && r.c >= 40) {
          choices.push(free('A', 'Lui avouer votre attirance.', next('« Moi aussi. J’aurais préféré vous le dire dans l’escalier, quand nous n’avions que la cantatrice à craindre. »', { locks: [5], a: 10 })));
        }
        choices.push(free('B', 'Lui proposer un peu de compagnie.', next('Elle vous indique le fauteuil voisin du sien. « Je comptais vous le demander. »')));
      } else if (f.REPORT) {
        body += '\n\nEleanor s’arrête sur la dernière marche. « Vous aviez dit après minuit. » Elle vous tend un carton d’invitation. Au dos, une pendule dessinée à la hâte indique minuit une.';
        choices.push(
          free('A', 'L’embrasser.', next('Son visage s’éclaire. Vous l’embrassez. Elle garde les yeux fermés, la main contre votre joue. « J’ai bien fait d’avancer la pendule. »')),
          free('B', 'Prendre sa main.', next('Ses doigts s’entrelacent aux vôtres. « Voilà qui me va très bien. »')),
          free('C', 'Lui demander d’attendre encore.', next('« Nous avons tout le temps. » Elle replie le carton et vous le confie.'))
        );
      } else {
        if (f.SAUVE && f.BAISER) body += '\n\nEleanor retrouve dans votre revers la petite épingle de sa coiffure. « Vous aviez un trésor de famille en arrivant et vous repartirez avec une épingle à cheveux. Je doute que mon notaire approuve l’échange. »';
        choices.push(free('A', 'La rejoindre devant la verrière.', next('Les dernières gouttes de pluie glissent sur les vitres. La maison est enfin silencieuse.')));
      }
      return scene('Après les douze coups', body, choices, 'Après minuit');
    }
    case 'E12': {
      const ending = (end, endTitle, text, morning = '') => {
        const venice = 'Venise, trois semaines plus tard. Isabella Valenti dépose votre portrait sur un dossier où figure déjà celui d’Agatha. « La famille se mêle à nouveau de nos affaires. Envoyez une invitation. »' + (f.DETTE ? ' Elle ajoute « Et prévenez le capitaine du Providence. »' : '');
        const privateText = f.DETTE
          ? 'Dans la rue, un messager passe sans s’arrêter. Eleanor soulève un coin du plaid qui enveloppe ses épaules. « Il y a de la place pour deux. » Vous vous glissez près d’elle. Elle pose la tête au creux de votre cou. Vous restez là, à guetter ensemble les roues sur les pavés.'
          : {
            3: `Dans sa chambre, Eleanor dénoue son ruban de velours noir et le dépose sur votre épaule. « Pour votre collection. » La soie champagne de son déshabillé glisse le long d’un bras. À la lueur de la bougie, vous devinez sous la dentelle noire la courbe de sa poitrine.

— Soufflez, dit-elle.

Vous vous penchez vers la flamme. « Ici. » Elle vous indique du doigt le creux de son épaule. Vous effleurez sa peau d’un souffle, puis des lèvres. Elle frissonne. C’est elle qui souffle la bougie.`,
            4: `Eleanor revient de sa chambre les cheveux défaits, une tasse de chocolat dans chaque main. « Après votre troisième coup d’œil à l’horloge, j’ai cru bon d’avancer le déjeuner. »

Elle s’assied tout contre vous. Sous la soie fine de son déshabillé, son genou vient chercher le vôtre. « Dites-moi, si je vous embrassais maintenant, me laisseriez-vous finir ma tasse ? »

— Faudra-t-il vraiment choisir ?

Sa bouche a le goût du chocolat amer. Elle rit comme elle vous l’avait promis, si fort que le chien se met à aboyer à l’étage au-dessous. Elle pose les deux tasses pour mieux vous serrer dans ses bras.`,
            5: `Dans sa chambre, Eleanor dépose l’étoile d’or auprès de la bougie. « De mémoire, montrez-moi où elle était. »

Vous posez le doigt au creux de sa gorge. Son pouls y bat si vite que vous en perdez le compte. « Et maintenant ? » Vous lui demandez un baiser. Elle glisse une main sous votre col et vous en donne un, très lent.

— Vous avez encore fermé le mauvais œil.

— Comment le savez-vous, Lady Eleanor ?

— Je triche. J’en ai gardé un ouvert.

Une boucle brune vous chatouille la joue. Quand vous rouvrez les yeux, le jour se lève et vous êtes encore dans ses bras.`
          }[end];
        return { end, endTitle, text, ...(end >= 3 ? { privateText } : {}), epilogue: [morning, venice].filter(Boolean).join('\n\n') };
      };
      const rejection = ending(1, 'La porte',
        (r.c < 35 ? '« Je ne peux pas passer mes nuits à me demander ce que vous ferez de mes confidences. »' : '« Vous avez déjà choisi l’heure. J’aurais aimé qu’on me demande mon avis. »') +
        '\n\nElle vous rend votre manteau. Dans la poche, un seul feuillet de votre dossier. La page est blanche.');
      if (r.c < 35) return scene('Le vestibule', 'À l’heure où la maison s’endort, Eleanor vous rejoint dans le vestibule. Elle tient votre manteau sur son bras.', [
        free('A', 'Attendre qu’elle prenne la parole.', rejection)
      ], 'Avant l’aube');
      const friend = ending(2, 'Deux tasses', 'Elle verse le thé. « Je vais avoir besoin de quelqu’un qui me dise quand mes théories sont ridicules. James n’ose jamais. » Une place vous attend désormais à sa table de travail. Vous repartez avec sa première énigme et l’adresse où lui écrire.');
      const night = ending(3, 'Une nuit', '— Rien que cette nuit, répète-t-elle. Voilà au moins une promesse que nous pouvons tenir.\n\nElle vous tend la main.',
        'La lumière du matin découpe sur le parquet la silhouette des deux fauteuils vides. Un mot vous attend. « Gardons de cette nuit le souvenir exact. Ce sera assez. »');
      const love = ending(4, 'Le déjeuner', '— Je ris très fort. Et je trempe mes tartines dans le chocolat. Il vaut mieux que vous sachiez tout avant de vous engager.\n\nElle rapproche le second fauteuil. « Restez. Vous allez voir. »',
        f.DETTE ? 'Un messager arrive à l’aube. Vous partez à deux pour les quais.' : 'Au matin, Eleanor vous fait asseoir à côté de son frère. « Charles, je te laisse le soin de défendre ta part du chocolat. »');
      const star = ending(5, 'Notre étoile', `— Je vous demande si vous voudrez encore de mes secrets et vous me donnez rendez-vous sous les étoiles ?

— Et après-demain, si vous avez du temps.

Elle vous regarde enfin. « Je suis libre. » Elle prononce les mots une seconde fois, comme si elle les découvrait.`,
        'Un billet repose sur votre oreiller. « J’ai corrigé votre dossier. Charme, dangereusement efficace. Intelligence, perfectible. Aptitude à tenir parole, à vérifier ce soir. Dépêchez-vous, je vais manger tous les croissants. Votre Eleanor. » Au bas de la page, une étoile à huit branches.');
      const ordinary = [3, 5, 6].every(has) && r.a >= 70 && r.c >= 60 ? love : friend;
      const perfect = [1, 2, 3, 4, 5, 6].every(has) && f.SAUVE && r.a >= 90 && r.c >= 75;
      return scene('Une question pour demain', `Eleanor vous retrouve dans l’observatoire. Une tasse de thé refroidit entre ses mains. La lune blanchit le bord de sa soucoupe. ${f.DETTE?'De la verrière, on voit toute la rue. Aucun messager ne peut arriver sans qu’elle le sache.':'En bas, vous entendez Charles rire pour la première fois.'}

— Il y a quelque chose que j’aimerais savoir. Demain, quand vous saurez enfin tout ce que je cache, aurez-vous encore envie de me connaître ?`, [
        free('A', '« Je veux vous épouser. Nous en ferons l’annonce à déjeuner. »', rejection),
        free('B', '« Je ne peux vous offrir que cette nuit. Et seulement si vous la voulez aussi. »', has(5) && r.a >= 65 ? night : friend),
        free('C', '« J’aimerais savoir ce qui vous fait rire au petit-déjeuner, quand personne ne vous regarde. »', ordinary),
        free('D', '« Je voudrais que nous devenions de ces amis à qui l’on peut tout écrire. »', friend),
        has(2) && (f.DON || f.DESSIN) && free('E', '« Demain soir, le ciel devrait être dégagé. Vous m’apprendrez les autres constellations ? »', perfect ? star : ordinary)
      ], 'Avant l’aube');
    }
    default:
      throw new Error('Scène inconnue dans Notre étoile : ' + r.scene);
  }
}
