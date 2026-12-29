// Les Nuits de Blackwood — La seconde épreuve
// A scene is only a description. Bonuses, discoveries and rewards are committed by the engine.
function arthurScene(r, p) {
  const f = r.flags;
  const has = key => r.bag.includes(key);
  const join = (...parts) => parts.filter(Boolean).join('\n\n');
  const scene = (title, timeLabel, body, choices) => ({title, timeLabel, body, choices});
  const free = (id, label, ok, tags = {}) => ({id, label, ok, ...tags});
  const test = (id, label, stat, dc, ok, fail, tags = {}) =>
    ({id, label, stat, dc, ok, fail, ...tags});
  const go = (next, text, effect = {}) => ({next, text, ...effect});

  const skaters = 'Patineurs — Nell a dessiné les deux enfants. Le plus jeune a perdu l’équilibre.';
  const drawing = 'Modèle — Celui qui croque tout le monde a rarement l’occasion de poser.';
  const first = 'Le premier dessin — Arthur préfère le trait spontané à la ressemblance flatteuse.';
  const deed = 'Acte de donation — La plaque de cuivre appartient aux six femmes de l’atelier. Toutes ont signé.';
  const secret = 'L’Hirondelle — Arthur grave les paysages. Nell dessine les figures. Chacun a gravé une aile de l’oiseau.';
  const signal = 'Une marque de la Confrérie — Le valet de pique noir ferme le pli de Vale.';
  const known = f.RECEIPT || f.FIBRE || f.WITNESS;
  const kiss = "Ses lèvres ont le goût du thé fumé. Sa main gauche effleure votre joue, hésite, se glisse dans vos cheveux quand vous lui rendez son baiser. Vous le sentez sourire contre votre bouche. « Vous avez de l’encre sur le nez. » Vous y portez la main. « Laissez. Je préfère m’en charger. »";

  // Direct rescue and late rescue share the same one-time plot award.
  function rescue(text, c, witness = false) {
    return go('B09', join(text, "Nell pose les mains sur le pupitre. « Les paysages sont de mon associé. Ce qu’il y a de vivant dans ces rues, c’est moi. Je vous propose d’acheter le papier et de nous laisser notre outil de travail. » Une femme en deuil lève le numéro quatorze. « Deux cent dix pour les enfants qui patinent. » La salle applaudit. Arthur cherche vos yeux avant ceux de la foule."), {
      win:true, c, flags:witness ? ['PLATE', 'WITNESS'] : ['PLATE'],
      clues:['Lot dix-sept — L’atelier garde sa plaque. Seule l’épreuve a été vendue.',
        ...(witness || f.RECEIPT || f.FIBRE ? ['Vale — Sa participation au détournement peut être prouvée.'] : [])]
    });
  }

  function ending(answer) {
    const opened = (...numbers) => numbers.every(n => r.locks.includes(n));
    const portrait = answer === 'B';
    let end = r.c >= 40 ? 2 : 1;
    if (portrait && opened(1,2,3,4,5,6) && r.a >= 90 && r.c >= 75 && f.PLATE) end = 5;
    else if ((portrait || answer === 'C') && opened(3,5,6) && r.a >= 70 && r.c >= 60) end = 4;
    else if (answer === 'D' && opened(5) && r.a >= 60 && r.c >= 35) end = 3;

    const title = ['', 'Une voiture sous la pluie', 'Le septième tabouret', 'L’encre fraîche',
      'Un dimanche sur deux', 'La première épreuve'][end];
    const response = {
      1: "« Je crois que nous avons cherché des choses différentes, ce soir. » Arthur vous accompagne jusqu’au perron. La portière se referme. Sur la vitre embuée, vous tracez du bout du doigt un renard que la pluie efface au premier tournant.",
      2: "Un tabouret supplémentaire vous attend à l’atelier le dimanche suivant. Nell l’a peint en vert. « Ne souriez pas trop vite. On va vous apprendre à essuyer une plaque. » Arthur vous apporte un tablier. Plus tard, il signera sa première lettre « Votre ami, Arthur ».",
      3: 'Arthur décroche le cadre. « Je suis d’accord. Si l’un de nous change d’avis, on se le dira franchement. »',
      4: 'Il pose votre fusain en travers du cadre. « J’ai le dimanche matin pour moi. Puis-je vous en donner un sur deux ? » Vous lui demandez ce qu’il fera des autres. « Attendre le prochain. »',
      5: join('Il s’assied. ' + (f.GESTURE
        ? 'Pour tout geste de coquetterie, il ouvre la main droite et la laisse reposer bien en vue sur son genou.'
        : 'Il tourne un peu la tête et garde les mains hors du cadre.'),
        'Le trait dérape. Vous allez chercher la gomme quand Arthur murmure « Laissez. C’est très exactement là que j’ai une ride. »',
        'Vous achevez le dessin. Au moment où vous posez le fusain, ses doigts effleurent les vôtres. « Écrivez au dos que c’est à moi. J’ai beaucoup trop attendu. »')
    };
    const morning = {
      3: 'Au matin, il vous raccompagne à la voiture, pose les lèvres sur vos doigts et s’écarte le premier. Aucune promesse entre vous.',
      4: 'Dans votre gant, au matin, un billet. « Dimanche, neuf heures. Huit, si vous avez aussi peu de patience que moi. »',
      5: 'Dans le cadre, le lendemain, vous découvrez un deuxième feuillet. Il y a dessiné vos deux chaises vides, si proches que les pieds se touchent.'
    };
    const register = p.owned.includes('register');
    const epilogue = join(morning[end],
      f.TORN && 'Du portrait que vous lui aviez demandé de déchirer, Arthur n’a gardé aucune copie.',
      (f.PLATE ? 'En décembre, six signatures ornent le premier tirage de l’atelier.' :
        'En décembre, Nell fait circuler six portraits pour financer un nouveau cuivre.') +
      (known ? ' Au vu des pièces remises par Nell, le comité révoque Silas Vale.' :
        ' Silas Vale s’enfuit à Venise avec ses livres de comptes.'),
      'Sur la dernière page du catalogue, un valet de pique est imprimé à l’envers.',
      register && 'Vous reconnaissez la marque du Registre des Ombres. Placée sur le dos de la page, la grille d’Agatha révèle une adresse. « Venise, quai des verriers. »');
    const result = {
      end, endTitle:title, epilogue,
      text:join(answer === 'STOP' && (end===2 ? 'Arthur rouvre la porte. « Dans ce cas, prendriez-vous un thé avec moi ? »' : 'Il s’écarte aussitôt et rouvre la porte.'),
        portrait && end>=4 && f.MODEL && 'Arthur sourit. « Vous l’avez donc deviné. »',
        end <= 2 && answer === 'D' && '« Merci de me l’avoir demandé. J’aime mieux que la porte reste ouverte. »',
        response[end]),
      flags:register ? ['QUAI'] : [],
      clues:['Vous rendez la broche-clé au domestique de la maison Blackwood.', register
        ? 'Quai des verriers — La grille du Registre des Ombres révèle une adresse à Venise.'
        : 'Un valet de pique à l’envers figure au dos du catalogue.']
    };
    if (end >= 3) result.privateText = {
      3: join('À la lueur de la lampe, Arthur retrousse ses manches. « Voyons un peu les dégâts. » La tache bleue sur sa tempe s’est étalée jusque dans ses boucles.',
        '« Vous permettez ? » Il incline la tête. Vous effleurez la marque du bout des lèvres. « Il en reste ? » Beaucoup, lui assurez-vous.',
        'Il ferme les yeux et vous laisse l’embrasser, un peu plus bas chaque fois. À la naissance de son cou, vous sentez son souffle se suspendre. Sa chemise est ouverte, sa peau brûlante. « À mon tour », murmure-t-il. Vous lui offrez votre joue.',
        'Quand la lampe s’éteint, il reste encore de l’encre sur sa tempe. Et sur la vôtre, à présent.'),
      4: join('« Et si nous faisions un essai ? » Arthur pose deux feuilles blanches sur la table de l’atelier. « Un dimanche ordinaire. Que feriez-vous en arrivant ? »',
        'Vous accrochez votre manteau. Il vous tire une chaise. Vous vous asseyez sur le bord de la table, tout près de lui. « J’espérais beaucoup que vous feriez ça. »',
        'Vous lui tendez les bras. Il y vient avec un tel élan que les feuilles s’envolent. Votre main se glisse dans l’ouverture de sa chemise. Sous votre paume, son cœur cogne. Il vous embrasse longuement, puis s’arrête pour vous souffler à l’oreille une légère modification à votre arrangement.',
        '« Tous les dimanches. »'),
      5: join('Arthur tourne votre dessin face au mur. « Je vais avoir un mal fou à tenir la pose, maintenant. »',
        'Vous lui demandez de fermer les yeux. Du bout du doigt, vous reprenez le trait qui vous a échappé sur le papier. La ride au coin de son œil. La pommette. Un peu de barbe, déjà, au creux de sa joue.',
        'À la commissure de ses lèvres, il vous arrête d’un baiser dans la paume. « Puis-je bouger ? » Vous l’attirez à vous. Sa bouche vient chercher la vôtre et sa main gauche épouse lentement la courbe de votre dos.',
        'En vous levant, vous heurtez une chaise. Arthur la rattrape du pied, la pousse contre l’autre et, sans vous lâcher, jette un coup d’œil par-dessus votre épaule. « Ça, il faut que je le dessine. Demain. »')
    }[end];
    return result;
  }

  switch (r.scene) {
    case 'B00':
      return scene("Une cliente à Bond Street", 'Bond Street', join("Vous relisez l’invitation de Lord Arthur Blackwood à sa vente masquée de jeudi. En cas d’ennui, il promet de vous indiquer par quelle fenêtre sortir. Ce que vous aimeriez savoir, c’est s’il compte vous suivre.",
      "Au Cabinet de l’Étrange, une femme en manteau de laine déplace la lampe du marchand pour examiner une gravure. Sous un pont de pierre, deux enfants patinent sur la Tamise gelée. Le plus petit a déjà les quatre fers en l’air.",
      "« Quinze perles ? » Elle rit. « Pour ce prix-là, j’espère que vous joignez les patins. »",
      "Le marchand lève les yeux au ciel. « Miss Nell Reed, je vous en prie. »",
      "Elle voit le carton d’invitation entre vos mains. « Vous irez donc chez Blackwood ! Laissez-moi deviner. On vous a promis qu’il ferait votre portrait ? »"), [
        free('A', "« Il me propose une évasion par la fenêtre. Dois-je m’inquiéter ? »", go('B01',
          'Nell rit. « Sa façon de vous dire qu’il déteste les discours. Regardez ses mains quand on lui en impose un. »',
          {flags:['SPEECH'], clues:['Discours — Arthur les déteste. Nell conseille de regarder ses mains.']})),
        free('B', "« Vous connaissez cette image ? »", go('B01',
          '« J’ai dessiné les deux enfants. Regardez bien celui qui tombe. »\n\nLe marchand tente de reprendre l’estampe. Nell la retient du bout d’un doigt. « On n’a pas tous les jours la chance de faire rire quelqu’un qu’on ne connaît pas. »',
          {flags:['SKATERS'], clues:[skaters]})),
        test('C', "Obtenir une confidence sur les modèles d’Arthur.", 'cha', 5,
          go('B01', '« Il croque tout le monde. À sa place, j’aimerais bien qu’on me rende la pareille. »',
            {flags:['MODEL'], clues:[drawing]}),
          go('B01', '« Gardez donc vos compliments pour jeudi. » Elle rend la gravure et salue le marchand sans se retourner.'))
      ]);

    case 'B01': {
      const after = (line, outcome) => go('B02', join(line, "Arthur congédie les derniers admirateurs. « J’ai un petit service à vous demander. Vous le voyez, là-bas, le grand miroir au cadre doré ? Dites-moi, sans tricher, ce qui le rend si précieux. »"),
        {...outcome, flags:['BROOCH'], clues:['Broche-clé — Elle ouvre les portes de l’exposition. À rendre au départ.']});
      return scene("Le seul renard de la salle", 'Le soir de la vente · 21 h', join("Un violon s’élève au-dessus du brouhaha. Sous les lustres de Blackwood House, des invitées vêtues de plumes se disputent les derniers numéros de la vente. Un domestique fixe à votre habit une petite broche en forme de clé. « Elle ouvre les portes de l’exposition. À rendre en sortant. »",
      "À vingt pas, vous reconnaissez le masque de renard promis par Arthur. Un baronnet célèbre à grand bruit les vertus du vicomte. Une main derrière le dos, Arthur dessine dans l’air la silhouette de son admirateur. Une bedaine, une perruque, deux oreilles écartées.",
      "Il s’aperçoit que vous le regardez. Un doigt sur les lèvres, il vous conjure de ne rien dire. Sous le museau d’argent, un coin de sa bouche se relève. L’autre résiste héroïquement."), [
        free('A', "Compléter discrètement le dessin d’une petite queue de cochon.", after('Il étouffe un éclat de rire. Le baronnet suspend son discours et Arthur en profite pour vous rejoindre.', {locks:[1], a:15})),
        test('B', "« Au secours, Lord Blackwood, la fenêtre promise est verrouillée ! »", 'aud', 6,
          after('Il vous rejoint sous les miroirs. « Pas de panique. Le balcon n’est qu’à deux étages du sol. »', {locks:[1], a:20}),
          after('Tout le monde se tourne dans votre direction. Le renard mime un tour de clé dans votre dos.', {a:5}), {higher:true}),
        free('C', "Attendre la fin du discours et le féliciter officiellement pour sa générosité.", after('« Ma générosité vous remercie. » Un salut impeccable.', {c:5}))
      ]);
    }

    case 'B02': {
      const after = (line, outcome = {}) => go('B03', join(line, "Il retire de sa poche un carnet grand comme une paume. La femme en deuil y figure déjà, en trois traits à peine. Sur la page en regard, il a commencé un second portrait. Vous en reconnaissez les yeux. Avant que vous ayez pu voir la bouche, il referme le carnet.",
      "« Le premier dessin est toujours le meilleur. Après, je commence à vouloir faire plaisir. C’est généralement là que je gâche tout. »"),
        {...outcome, clues:[...(outcome.clues || []), first]});
      return scene("Le miroir de Venise", 'Galerie des glaces', join("Sur le cadre, une plaque annonce « Venise ». Dans la glace, le baronnet rajuste sa perruque. Deux sœurs grimacent derrière son dos. Une femme en deuil s’exerce à sourire avant de rentrer dans la salle.",
      "Arthur observe votre visage, avec cette attention légèrement insolente de quelqu’un qui a tout son temps."), [
        test('A', "Chercher la marque de l’atelier vénitien.", 'int', 5,
          after('Un « London » minuscule se devine sous le vernis. « Vous l’avez vu ! Mon grand-père a traversé l’Europe pour acheter ce miroir à deux rues de chez lui. »',
            {c:10, flags:['FAKE'], clues:['Faux — La marque du miroir de Venise est anglaise.']}),
          after('Arthur vous montre une signature anglaise. « Moi aussi, j’ai cherché le lion de Venise. »'), {imageTest:true}),
        test('B', "Soutenir son regard dans le miroir et lui décrire sa propre expression.", 'cha', 6,
          after('« Il faudra que j’apprenne à vous mentir. » Il baisse la voix. Dans la glace, vous voyez son regard s’attarder sur vos lèvres. « Voilà. Vous venez encore de me prendre sur le fait. »', {locks:[1], a:15}),
          after('Il détourne les yeux en souriant. « C’est la première fois qu’on me prend sur le fait. »', {a:5})),
        free('C', "« Personne ne pense à prendre la pose pour un miroir qu’on regarde de côté. »", after('« Voilà. C’est le seul endroit où je peux les voir au repos. »', {locks:[1,2], a:10}))
      ]);
    }

    case 'B03': {
      const after = (line, outcome) => go('B04', join(line, "Arthur vous fait signe de le suivre derrière une tenture. « Je vais vous scandaliser. J’ai envie de me débarrasser de ce masque et de danser sans aucune autorisation. Dans cet ordre, si cela vous convient. »"), outcome);
      return scene("Un enfant dans la neige", 'La collection', join("Dans la galerie, Le Pont sous la neige occupe tout un panneau. Nell Reed, la jeune femme de Bond Street, s’efforce de redresser le cadre. Dans l’angle, un minuscule oiseau tient lieu de signature. Le catalogue annonce la vente de la dernière épreuve de la série d’hiver, tirée de la plaque de cuivre avant son retour à l’atelier.",
      "« Beaucoup de gens paieraient pour connaître le vrai nom de L’Hirondelle », murmure Arthur. « Voyez-vous ce qui me plaît le plus dans cette image ? »"), [
        free('A', "« Le petit va se casser le nez. Moi aussi, j’ai retenu mon souffle. »", after('Arthur rit. « Nell l’a esquissé une seconde trop tard. »',
          {locks:[2], a:10, flags:['SKATERS'], clues:[skaters]})),
        free('B', "Sortir l’épreuve achetée et la tendre à Nell pour qu’elle la signe.", after('Nell ajoute un petit patin dans la marge. « Un jour, ça vaudra très cher », dit Arthur. Elle lui donne un coup de coude.',
          {locks:[2], a:10, c:10, flags:['SKATERS','SIGNED'], clues:[skaters, 'Nell a signé votre épreuve du Pont sous la neige.']}),
          has('print') ? {hint:'Le Pont sous la neige · conservé'} : {locked:'Le Pont sous la neige requis'}),
        free('C', "« On dirait une œuvre digne de la collection du prince. »", after('« Sa collection est pourtant fort laide. » Il esquisse un sourire de conspirateur.', {a:5})),
        test('D', "Repérer deux façons différentes de dessiner.", 'int', 6,
          after('Le pont tient en quelques tailles fermes. Pour chaque patineur, une multitude de petits arcs. Nell et Arthur échangent un regard.',
            {locks:[2], c:15, flags:['HANDS'], clues:['Deux mains — Les arches et les patineurs semblent gravés par des artistes différents.']}),
          after('Nell dessine de mémoire le petit garçon dans votre catalogue. « Vous voyez ? Tout est dans le genou. »',
            {flags:['SKATERS'], clues:[skaters]}),
          {imageTest:true, ...(f.SKATERS ? {bonus:1,reason:'Patineurs'} : {})})
      ]);
    }

    case 'B04': {
      const after = (line, outcome) => go('B05', join(line, "Un mouvement de rideau. Nell passe la tête. Elle a perdu toute sa gaieté.",
      "« Arthur, un homme vient d’apporter une caisse assez grande pour la plaque de cuivre. Il a fait clouer dessus le numéro de notre lot. »",
      "« Il y a sûrement une erreur. »",
      "« Oui. Et elle sait écrire. Regardez. »"), outcome);
      return scene("Un tour sans musique", 'Derrière la tenture', join("Au revers de la tenture, la musique se réduit à une basse sourde. Arthur retire le masque. Ses cheveux ont gardé la trace du ruban. Il offre sa main droite puis se ravise et vous tend la gauche.",
      "« J’ai perdu un duel avec une presse. La presse, elle, se porte à merveille. »",
      "Du pouce gauche, il tente de dénouer le lacet de son gant droit. L’étoffe glisse, découvrant une longue cicatrice au poignet. De l’autre côté du rideau, quelqu’un demande où se cache le vicomte."), [
        test('A', "Passer un bras autour de sa taille pour guider la danse à sa place.", 'aud', 6,
          after('« Vous devinez toujours ce qu’on va demander ? » Au premier tour, il regarde ses pieds. Au deuxième, vous sentez sous votre main la chaleur de son dos à travers le drap de son habit. Au troisième, il manque un pas. Il ne regarde plus que vous.', {locks:[3], a:20,c:10}),
          after('Il vous fait signe de ralentir. « Je vous assure que nous ne sommes pas si pressés. »', {a:5}), {higher:true}),
        free('B', "« Je peux ? » Attendre son accord avant de défaire le nœud.", after('« Oui. Doucement. » Le gant s’ouvre. Il laisse sa paume dans la vôtre. Son pouce suit lentement votre ligne de cœur. Puis il marque le départ du bout du pied.', {locks:[3], a:10,c:20})),
        free('C', "« Je préfère vous regarder dessiner. »", after('Il s’assied à vos côtés et, de la main gauche, transforme une tache du parquet en petit canard.', {locks:[2],c:10}))
      ]);
    }

    case 'B05': {
      const after = (line, outcome) => go('B06', join(line,
        f.FAKE && 'Arthur vous glisse à l’oreille « Je préférais encore le faux miroir. »', "« Nous avons jusqu’au coup de marteau », dit Nell. « Et je sais ce que Vale va répondre si je l’accuse. Qui donc prendrait la parole d’une employée contre celle d’un trésorier ? »",
      "« Allons à l’atelier, dit Arthur. Je dois vous montrer pourquoi Nell a autant à perdre que moi. » Il ouvre une porte basse avec sa broche. Une odeur d’huile et de bois chaud vous enveloppe."), outcome);
      const receipt = {flags:['RECEIPT'], c:15, clues:['Reçu — Vale a signé le double de la facture du livreur.']};
      return scene("Deux catalogues", 'Lot dix-sept', join("Nell ouvre son exemplaire. Lot dix-sept, « Une épreuve encadrée ». Dans le vôtre, la ligne est identique. Un feuillet supplémentaire trouvé sur le pupitre du commissaire-priseur précise cependant « avec le cuivre original, à livrer ce soir ». Au bas du feuillet, le paraphe de Blackwood.",
      "Arthur secoue la tête. « Je n’ai jamais signé cela. J’ai autorisé la vente d’une seule estampe. Celui qui prend le cuivre peut en tirer des milliers. Et les six femmes de l’atelier, elles, ne pourront plus en imprimer une seule. »",
      "Dans l’embrasure, un homme aux favoris blancs vous salue de loin. « Silas Vale, mon trésorier. Il a fait relier les catalogues. Il me connaît depuis que je porte des culottes courtes. Le grand livre à tranche verte, sur le pupitre, c’est le sien. »"), [
        p.house === 'Vesper'
          ? free('A', 'Ouvrir le tiroir du livreur avec la clé d’or.', after('Le pêne cède au premier tour. Au fond du tiroir, un double signé par Vale.', receipt), {hint:'Héritage de Vesper'})
          : test('A', "Faire croire au livreur que vous avez perdu sa facture.", 'rus', 6,
            after('« Le double vous suffira ? » Au bas du document, un nom bien lisible. Silas Vale.', receipt),
            after('« Il vaut mieux en parler au trésorier. » Le livreur disparaît à la suite de Vale avant que vous puissiez le retenir.',
              {flags:['ALERT'],clues:['Alerte — Vale sait que vous recherchez la facture. Le livreur a quitté la salle.']})),
        free('B', p.house === 'Bellamy' ? 'Examiner le feuillet à la lunette de cristal.' : "Examiner le feuillet à la loupe du monocle équipé.",
          after('Le paraphe porte la marque d’une presse. Le bord déchiré du feuillet s’ajuste exactement à la souche d’une page arrachée au livre de Vale. Une fibre verte dépasse encore.',
            {flags:['COPY','FIBRE'],c:10, clues:['Copie — Le paraphe est imprimé.', 'Fibre — Le faux est arraché au livre de comptes de Vale.']}),
          p.house === 'Bellamy' || p.access === 'monocle' ? {} : {locked:'Monocle à équiper'}),
        free('C', "Relever au fusain l’empreinte sur le verso avec du papier de Chine.", after('Le feuillet porte l’empreinte d’un ordre de livraison. « Remettre à M. Vale. »',
          {flags:['RECEIPT'],c:10,consume:'paper',clues:['Reçu — L’ordre de livraison désigne Vale comme destinataire.']}),
          has('paper') ? {hint:'Utilise une feuille'} : {locked:'Papier de Chine requis'}),
        free('D', "Superposer la page signée et l’invitation d’Arthur contre la fenêtre.", after('Les deux paraphes portent exactement la même tache en forme de goutte. « Même ma plume n’a pas une si bonne mémoire », souffle Arthur.',
          {flags:['COPY'], c:10, clues:['Copie — La même tache figure sur les deux signatures d’Arthur.']}))
      ]);
    }

    case 'B06': {
      const after = (text,c,agree=false) => go('B07', text, {c, locks:[4],
        flags:agree ? ['ACCORD'] : [], clues:[secret, agree
          ? 'Accord — Arthur et Nell se sont entendus sur la présentation à la vente.'
          : 'Nell souhaite défendre son nom elle-même à la vente.']});
      return scene("L’Hirondelle", 'L’atelier', join("Une presse occupe le centre de la pièce. Arthur retrousse sa manche. Sur un cuivre d’essai, vous reconnaissez le pont. À côté, plusieurs esquisses montrent le même enfant dans trois déséquilibres successifs.",
      "Nell pose son index sur un petit oiseau gravé au bord du cuivre.", f.HANDS && '« Vous l’aviez vu, n’est-ce pas ? »', "« L’aile gauche, c’est lui. La droite, c’est moi. »",
      "Arthur a le regard fixé sur ses doigts. « Le nom m’a d’abord amusé. Vous auriez vu la tête de ma tante si elle avait appris que son neveu passait ses nuits dans un tablier. Puis Nell a voulu signer son travail. Je lui ai demandé d’attendre. Cela fait déjà deux ans. »",
      "« Ce soir, j’ai fini d’attendre », dit Nell."), [
        test('A', "Les convaincre de se présenter ensemble.", 'cha', 7,
          after('« Nell Reed et Arthur Blackwood », essaie-t-il à voix haute. « Dans cet ordre, si vous permettez. » Nell lui tend la main.', 10,true),
          after('« Ce soir, j’irai seule », tranche Nell. Arthur se détourne de la presse.', -5)),
        free('B', "« Gardez le secret tous les deux. Nous avons davantage à perdre qu’à gagner. »", after('« C’est mon métier. J’entends bien le dire. » Arthur se tait. Nell prendra la parole elle-même.', -10)),
        free('C', "« Nell, sous quel nom voulez-vous être présentée ? Arthur, votre nom peut rester secret. »", after('« Nell Reed, graveuse. Je tiens à ce qu’on voie mon nom au bas de l’estampe. » Arthur lui tend sa plume. « Commençons par le catalogue. »', 15,true))
      ]);
    }

    case 'B07': {
      const after = (line, outcome) => go('B08', join(line, "Il extirpe enfin une page couverte de signatures. « Nous avons donné la plaque aux six femmes de l’atelier. Toutes les six ont signé. Moi aussi. Voilà qui devrait arrêter Vale. »",
      "La cloche retentit. Arthur vous confie l’acte. Vous regagnez la salle juste à temps pour la vente du lot dix-sept."),
        {...outcome, flags:[...(outcome.flags || []),'DEED'], clues:[...(outcome.clues || []),deed]});
      return scene("Votre portrait", 'Minuit', join("Minuit vient de sonner. Nell retourne à la vente. Arthur fouille dans un portefeuille de cuir pour retrouver leur accord d’origine. Le feuillet qui dépassait tout à l’heure de son carnet glisse à vos pieds.",
      "C’est vous. Le dessin s’arrête au bord de la bouche.",
      "« J’aurais dû vous demander la permission. Que voulez-vous que j’en fasse ? »",
      "Il vous tend le dessin, prêt à le déchirer. Un charbon roule sur la table. Le bout de ses doigts laisse sur votre peau une trace sombre qu’il regarde avec bien trop d’intérêt."), [
        test('A', "« Terminez. Je vous dirai quand vous aurez trouvé le bon sourire. »", 'mys', 6,
          after('Il se rapproche. « Encore un peu. » Son regard s’attarde à la commissure de vos lèvres. « Voilà. Mais maintenant, c’est moi qui souris. »',
            {a:20,flags:['MODEL'],clues:[drawing]}),
          after('Vous ne résistez pas au sérieux de sa moue. Votre fou rire lui fait rater son trait.', {a:5}),
          p.house === 'Valrose' ? {bonus:1,reason:'Rose de Damas'} : {}),
        free('B', "« Gardez-le. À mon tour. » Dessiner Arthur sur le dos du catalogue.", after('Il prend la pose et ne tient pas trois secondes. « Personne ne m’avait encore demandé de poser. »',
          {a:15,c:10,flags:['MODEL'],clues:[drawing]})),
        free('C', "« Déchirez-le, je vous prie. »", after('Il le déchire aussitôt. « Voilà. Il n’y en avait qu’un. »', {c:10,flags:['TORN']})),
        free('D', "Lui demander le dessin et l’abriter dans le portefeuille.", after('Il vous laisse choisir la meilleure feuille de protection. « Surtout, n’appuyez pas. Le fusain ne pardonne rien. »',
          {locks:[3],c:15,flags:['KEPT']}))
      ]);
    }

    case 'B08': {
      const delay = text => go('B08r', text);
      return scene("Au plus offrant", 'La vente', join("« Cent guinées. Cent vingt. Deux cents au monsieur du fond. »",
      "L’acheteur est le seul homme sans numéro dans la salle. À ses pieds, la caisse est déjà ouverte. Le trésorier enfonce les mains dans ses poches quand il voit Arthur revenir.",
      "Nell se poste près du pupitre. « Je connais mon métier », vous glisse-t-elle. « Donnez-moi la parole et je tiendrai le reste. »"), [
        free('A', "« Une démonstration avant le marteau ! » Laisser Nell expliquer la différence entre le cuivre et l’épreuve, acte en main.", f.ACCORD
          ? rescue('Arthur s’incline. « Miss Nell Reed, graveuse. » Le commissaire lui cède la place.',15)
          : delay('Le commissaire exige l’autorisation d’Arthur. Il lève déjà le marteau.')),
        free('B', "Montrer le faux paraphe ou le reçu devant les témoins.", rescue(f.RECEIPT ? 'Le nom de Vale fait le tour de la salle. L’additif est retiré de la vente.' :
          f.FIBRE ? 'Le commissaire rapproche le feuillet du livre de Vale. « Je retire le cuivre de la vente. »' : 'Le commissaire compare les deux paraphes et repousse le faux. « Nous ne vendrons que ce qui figure au catalogue. »',15),
          f.COPY || f.RECEIPT ? {} : {locked:'Copie ou reçu requis'}),
        test('C', "Chercher le livreur dans les coulisses.", 'rus', 6,
          rescue('Acculé devant la caisse, le livreur désigne Vale du bout de sa cravache. « C’est lui qui m’a engagé. »',20,true),
          delay('Quelqu’un a tiré le verrou de la porte de service. Vous entendez le cocher ranger sa voiture contre la porte.'),
          f.ALERT ? {locked:'Le livreur a disparu'} : {}),
        test('D', "Enchérir au nom de la Maison de votre propre chef.", 'aud', 7,
          rescue('Le commissaire suspend son geste. « Votre Maison garantit cette offre ? » La question donne à Nell le temps d’avancer.',10),
          delay('Le commissaire vous réclame un mandat signé. L’homme du fond en profite pour lever la main.'), {hint:'Aucune perle débitée'})
      ]);
    }

    case 'B08r': {
      const clues = [];
      if (known) clues.push('Vale — Sa participation au détournement peut être prouvée.');
      return {...scene('Le dernier coup de marteau', 'La porte du quai',
        'Le marteau tombe. Deux porteurs font rouler la caisse par la porte du quai. Les six signataires se précipitent dans l’escalier. Vous avez l’acte de donation.\n\nDerrière les vitres de la galerie, Arthur vous cherche du regard.',
        [
          free('A','Laisser Arthur attendre et rattraper la voiture avec les six signataires.',
            go('B09','Elles présentent l’acte au cocher, qui refuse la livraison et décharge la plaque. La voiture s’éloigne à vide. Au bout du quai, vous reconnaissez la silhouette d’Arthur.',
              {win:true,c:10,flags:['PLATE','LATE'],clues:[...clues,'Retour tardif — Vous avez sauvé la plaque sur le quai.']})),
          free('B','Rejoindre Arthur dans la galerie.',
            go('B09','Le temps d’atteindre la galerie, la voiture a disparu. « Il nous reste les dessins », dit Nell. « Nous referons le cuivre. »',
              {clues:[...clues,'La plaque est perdue. L’atelier devra en graver une nouvelle.']}))
        ]),art:'B08'};
    }

    case 'B09': {
      const after = (line, outcome) => go('B10',join(line, "Nell reprend le pli pour le remettre au comité. Arthur vous raccompagne à l’atelier. Il s’arrête devant une étagère couverte de portraits. « J’ai dessiné toutes les personnes que j’aime, même les mortes, même les fâchées. Il y a tout de même un grand absent dans le lot. »"),{...outcome,
        clues:[signal,'Le grand absent — « J’ai dessiné toutes les personnes que j’aime. Il y a tout de même un grand absent dans le lot. »']});
      const gesture = {locks:[6],a:10,c:15,flags:['GESTURE']};
      return scene("La seule main", f.LATE ? 'Sur le quai' : 'La galerie', join(f.LATE?"Nell vous rejoint sur le quai, une enveloppe à la main. « C’était sous le pupitre de Vale. »":"Nell vous rejoint à l’entrée de la galerie. « Regardez ce que je viens de trouver sous le pupitre de Vale. » Elle vous tend une enveloppe.", "Un valet de pique noir en ferme le rabat. À l’intérieur, une promesse de paiement de la Confrérie des Ombres à Silas Vale contre livraison du cuivre. Les six femmes prévoyaient cinquante estampes en décembre. Les Ombres en promettaient cinq mille à leurs clients. La porte de service bat dans le vent. Vale a disparu.",
        known ? 'Le comité a de quoi établir la participation de Vale.' : 'Sans un autre témoignage, Vale pourra prétendre qu’il n’a jamais reçu l’offre.',
        f.LATE ? "Arthur vous a suivis jusqu’au quai. Il vous passe son habit sur les épaules, puis prend vos mains froides entre les siennes. « J’ai voulu vous attendre là-haut. J’ai tenu vingt secondes. »" : "Vous le retrouvez dans la galerie, derrière le même rideau. « Cette fois, la fenêtre est ouverte », dit-il. Une pluie d’automne crépite sur la pierre. « Je n’ai jamais eu aussi peu envie de partir. »", "La main blessée tremble. Arthur tente de la remettre dans son gant. « Le chirurgien dit que je retrouverai probablement le mouvement. Il dit cela depuis avril. Si je ne peux plus tracer une seule ligne droite, que reste-t-il de L’Hirondelle ? »",
      "Il vous regarde. « Ne me dites surtout pas que j’ai toujours une fort belle propriété. »"), [
        test('A', "« Je vous assure que vous guérirez. »", 'emp', 6,
          after('« Ce soir, j’ai presque envie de vous croire. »', {a:5,c:10}),
          after('« Vous ne pouvez pas le savoir. » Il s’acharne sur le gant jusqu’à ce que le bouton saute.', {c:-5}),
          {confidence:true}),
        free('B', "« Tout à l’heure, quand vous dessiniez dans l’air, j’ai reconnu le baronnet. »", after('« J’ai exagéré les oreilles, vous croyez ? » Ses doigts retrouvent dans le vide la courbe familière de la perruque.', gesture)),
        free('C', "« Dites-moi ce que je peux faire quand la douleur revient. »", after('« Tenez ma main ouverte. Comme ça. » Ses doigts se détendent un à un.', gesture))
      ]);
    }

    case 'B10':
      return scene("À la distance d’un visage", 'L’atelier', join("Arthur ferme la porte sur les derniers bruits du bal. À la lueur de la lampe, vous remarquez sur sa tempe une petite tache d’encre bleue. Son masque pend au dossier d’une chaise et le premier bouton de sa chemise a cédé.",
      "« J’aimerais vous embrasser. » Il cherche votre regard. « C’était nettement plus facile à dire devant mon miroir. »"), [
        free('A', "« J’en ai envie. J’aimerais aller doucement. »", go('B11','Il tire deux chaises l’une contre l’autre. « Nous avons tout le temps. » Vos genoux se touchent. Il ne vous demande rien de plus.', {locks:[5],a:20})),
        free('B', "« Essayez encore. Plus près. »", go('B11',join('Il se rapproche à votre invitation.',kiss), {locks:[5],a:20})),
        test('C', "« À mon tour d’oser. » Lui offrir votre main puis l’attirer à vous s’il la prend.", 'aud', 6,
          go('B11',join('Sa main se referme sur la vôtre. Vous l’attirez à vous.',kiss), {locks:[5],a:25}),
          go('B11','Vos doigts se heurtent. Il vous propose de vous asseoir près de lui.', {a:5}), {higher:true}),
        free('D', "« Je préfère en rester là, Arthur. »", ending('STOP'))
      ]);

    case 'B11':
      return scene("La place vide", 'L’atelier', join("Un cadre vide est posé contre l’étagère. Il contient un seul petit carton, « Portrait d’Arthur Blackwood ». La date a été corrigée quatre fois.",
      "« Chaque année, pour mon anniversaire, on m’offre l’effigie de quelque vieux parent. Ma tante y a même ajouté mon cheval. Il est parfaitement ressemblant. »",
      "Arthur vous donne un morceau de fusain. « Que mettriez-vous ici ? »"), [
        free('A', "« Un contrat. Une guinée pour chaque portrait que vous me ferez. »", ending('A')),
        free('B', "« Vous, évidemment. Mais choisissez la pose. Et si je manque le premier dessin, il sera quand même pour vous. »", ending('B')),
        free('C', "« Un miroir. J’aimerais que vous vous voyiez parfois comme je vous vois. »", ending('C')),
        free('D', "« Rien pour l’instant. Cette nuit peut rester à nous, si vous le voulez aussi. »", ending('D'))
      ]);

    default:
      throw new Error('Scène inconnue de Blackwood : ' + r.scene);
  }
}

