'use strict';

// Only static copy and fixed URLs are interpolated into this fragment.
window.SilkNotices = (() => {
  const version = '2026-12-29.2';
  const link = (url, label) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;

  function html(lang = 'fr', mode = 'private') {
    const english = /^en(?:[-_]|$)/i.test(lang);
    const t = (fr, en) => english ? en : fr;
    const offline = mode === 'offline';
    const pilot = mode === 'firebase';
    const email = link('mailto:guillaume@leludificateur.be', 'guillaume@leludificateur.be');
    const phone = link('tel:+32472950345', '+32 472 95 03 45');
    const studio = link('https://leludificateur.be/', 'Le Ludificateur');
    const record = link('https://kbopub.economie.fgov.be/kbopub/toonvestigingps.html?ondernemingsnummer=652591452', 'BCE 0652.591.452');
    const gdpr = link('https://eur-lex.europa.eu/eli/reg/2016/679/oj/' + t('fra', 'eng'), t('RGPD', 'GDPR'));
    const apd = link('https://www.autoriteprotectiondonnees.be/introduire-une-plainte-2', t('APD belge', 'Belgian DPA'));
    const cnil = link('https://www.cnil.fr/fr/adresser-une-plainte', t('CNIL française', 'French CNIL'));
    const blocks = [];
    const heading = (fr, en) => blocks.push('<h3>' + t(fr, en) + '</h3>');
    const para = (fr, en) => blocks.push('<p>' + t(fr, en) + '</p>');

    heading('Mentions légales · 29 décembre 2026', 'Legal notice · 29 December 2026');
    para(
      'Silk Society est une fiction pour adultes de 18 ans et plus. Test gratuit, achats simulés, aucun paiement réel, abonnement ou renouvellement.',
      'Silk Society is fiction for adults aged 18 or over. The trial is free. Purchases are simulated. There are no charges, subscriptions or renewals.'
    );
    para(
      `Guillaume Kerckhofs, entrepreneur individuel en Belgique sous le nom ${studio}, est l’éditeur, le directeur de la publication et le responsable du traitement des données du jeu.`,
      `Guillaume Kerckhofs, a Belgian sole trader operating as ${studio}, is the publisher, editorial director and data controller for the game.`
    );
    para(
      `Établissement · Trou Lina 8, 4130 Esneux, Belgique. ${record} · TVA BE 0652.591.452. ${email} · ${phone}`,
      `Business address · Trou Lina 8, 4130 Esneux, Belgium. ${record} · VAT BE 0652.591.452. ${email} · ${phone}`
    );
    if (offline) {
      para(
        'Ce fichier fonctionne hors ligne, sans compte. Les liens externes ouvrent des services distincts.',
        'This file runs offline without an account. External links open separate services.'
      );
    } else if (pilot) {
      const host = link('https://firebase.google.com/terms/', 'Firebase Hosting');
      const google = link('https://developers.google.com/terms', 'Google LLC');
      const tel = link('tel:+16502530000', '+1 650 253 0000');
      para(
        `Hébergement du pilote · ${host} par ${google}, 1600 Amphitheatre Parkway, Mountain View, CA 94043, États-Unis. Standard · ${tel}.`,
        `Pilot hosting · ${host} by ${google}, 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA. Main switchboard · ${tel}.`
      );
    } else {
      const sites = link('https://openai.com/policies/chatgpt-sites-terms/', 'ChatGPT Sites');
      const openai = link('https://openai.com/policies/eu-terms-of-use/', 'OpenAI Ireland Ltd');
      const address = '1st Floor, The Liffey Trust Centre, 117–126 Sheriff Street Upper, Dublin 1, D01 YC43';
      const help = link('https://help.openai.com/', t('Assistance OpenAI', 'OpenAI support'));
      const providers = link('https://openai.com/policies/sub-processor-list/', 'Cloudflare');
      para(
        `Hébergement privé · ${sites}, ${openai}, ${address}, Irlande. OpenAI peut faire appel à ${providers} pour diffuser le site et le protéger. ${help}.`,
        `Private hosting · ${sites}, ${openai}, ${address}, Ireland. OpenAI may use ${providers} to deliver and protect the site. ${help}.`
      );
    }

    heading('Confidentialité · Sur cet appareil', 'Privacy · On this device');
    para(
      'Le genre facultatif de votre personnage sert à ordonner les rencontres. Vous pouvez le modifier ou le retirer dans le Boudoir. Les choix fictifs peuvent être intimes. Nous n’en déduisons pas votre orientation sexuelle. Le jeu ne diffuse aucune publicité.',
      'Your character’s optional gender changes the order of suggested encounters. You can change or clear it in the Boudoir. Fictional choices can be intimate. We do not infer your sexual orientation from them. The game has no ads.'
    );
    para(
      'Le stockage local sert uniquement aux fonctions demandées. Votre profil, vos choix, votre progression et vos réglages restent accessibles dans ce navigateur jusqu’à leur effacement. Effacez une place dans les préférences ou toutes les données du jeu dans le navigateur.',
      'Local storage serves only the features you request. Your profile, choices, progress and settings remain accessible in this browser until cleared. Delete a save slot in preferences or clear all game data in your browser.'
    );
    if (!pilot) para(
      'La Cour et les messages sont partagés entre les profils de ce navigateur. Évitez les informations personnelles sur un appareil partagé.',
      'The Court and messages are shared across profiles in this browser. Avoid personal details on a shared device.'
    );

    if (!offline) {
      heading('Coffre en ligne facultatif', 'Optional online vault');
      para(
        'Vous pouvez jouer sans compte de jeu. Pour gérer votre accès au coffre, Google Firebase Authentication traite votre e-mail et votre mot de passe aux États-Unis. En cas d’oubli, vous pouvez demander un lien de réinitialisation par e-mail. Le jeu ne conserve pas votre mot de passe dans le profil.',
        'You can play without a game account. Google Firebase Authentication processes your email and password in the United States to manage vault access. You can request a password reset link by email. The game does not keep your password in the character profile.'
      );
      para(
        'À l’inscription, vous confirmez séparément votre majorité et la lecture de cette notice. Avec votre consentement explicite, Firestore sauvegarde votre personnage, ses objets, vos choix, souvenirs, préférences et progrès. Le coffre conserve aussi vos confirmations datées et la version de la notice. Chaque sauvegarde remplace la précédente. La sauvegarde automatique est facultative et limitée au personnage choisi pour la session en cours. Elle s’arrête en cas de conflit. Vous pouvez exporter votre copie et votre adresse en JSON lisible en clair.',
        'At sign-up you confirm your age and acknowledge this notice separately. With your explicit consent, Firestore saves your character, items, choices, memories, preferences and progress. Your vault also records your dated confirmations and the notice version. Each save replaces the previous one. Optional automatic saving applies only to the selected character in this session and stops on conflict. You can export your email and save as a readable JSON file.'
      );
      para(
        `Le compte et sa dernière copie restent en ligne jusqu’à leur suppression. Dans le coffre, vous pouvez retirer votre accord et effacer la copie seule ou supprimer aussi le compte. Vous pouvez également écrire à ${email} ou consulter la ${link("suppression.html","page de suppression")}. Les parties locales s’effacent séparément.`,
        `Your account and latest copy stay online until deleted. In the vault, you can withdraw consent and erase the copy alone or delete the account as well. You can also contact ${email} or visit the ${link("suppression.html","account deletion page")}. Local saves are deleted separately.`
      );

      if (pilot) {
        heading('Étude et Cour facultatives', 'Optional study and Court');
        para(
          'Sur invitation et avec votre accord, la régie reçoit sous identifiant aléatoire vos visites, Maison, choix, tirages, durée de jeu, résultats, dépenses fictives et avis pour améliorer les aventures. Votre nom et votre portrait sont exclus. Arrêtez les envois dans les réglages. Notez votre référence de test pour demander l’effacement des résultats déjà transmis.',
          'If invited and with your consent, the test team receives visits, House, choices, draws, play time, results, simulated spending and feedback under a random ID to improve the stories. Your name and portrait are excluded. Stop reporting in settings. Keep your test reference to request deletion of earlier results.'
        );
        para(
          'La Cour utilise un identifiant lié au navigateur. Les participants peuvent voir votre Maison, les parrainages et l’activité de jeu associée. Un lien de conseil partage un extrait et les réponses possibles. Les votes sont enregistrés. Le Salon est visible des membres actuels et futurs du cercle. Les missives sont réservées aux deux correspondants dans le jeu, sans chiffrement de bout en bout.',
          'The Court uses a browser-linked ID. Participants can see your House, sponsorships and related game activity. Advice links share a scene excerpt and possible answers. Votes are recorded. Current and future circle members can read the Salon. Only the two correspondents can read a direct message in the game. Messages are not end-to-end encrypted.'
        );
        para(
          'Les données d’étude et de Cour sont distinctes du coffre. Quitter un cercle ou supprimer le compte ne les efface pas. Sans expiration automatique, elles nécessitent une suppression manuelle. Écrivez à l’éditeur avec votre référence de test ou de membre. La modération reçoit les signalements.',
          'Study and Court records are separate from the vault. Leaving a circle or deleting an account does not erase them. They require manual deletion. Send the publisher your test or member reference. Moderators receive reports.'
        );
      }

      heading('Accès et transferts', 'Access and transfers');
      const firebase = link('https://firebase.google.com/support/privacy', 'Firebase');
      const googleTerms = link('https://cloud.google.com/terms/data-processing-addendum', 'Google Cloud');
      const openaiTerms = link('https://openai.com/policies/data-processing-addendum/', 'OpenAI');
      const guarantees = pilot ? googleTerms : openaiTerms + ' · ' + googleTerms;
      para(
        `L’éditeur et les prestataires techniques habilités accèdent aux données nécessaires à leur mission. L’hébergeur traite des données de connexion, dont l’adresse IP, pour servir et sécuriser le site. ${pilot ? 'Firebase Hosting conserve les IP quelques mois. ' : ''}${firebase} conserve les IP de connexion au compte quelques semaines. Après suppression, l’effacement des données d’authentification, copies de secours comprises, peut prendre jusqu’à 180 jours.`,
        `The publisher and authorised service providers access data as needed for their tasks. The host processes connection data, including IP addresses, to deliver and secure the site. ${pilot ? 'Firebase Hosting keeps IP data for a few months. ' : ''}${firebase} keeps sign-in IP logs for a few weeks. After account deletion, removal of authentication data, including backups, can take up to 180 days.`
      );
      para(
        `Des données peuvent être traitées hors de l’Espace économique européen, notamment aux États-Unis. Selon le service, une décision d’adéquation ou les clauses contractuelles types de l’UE encadrent ces transferts. Consultez les garanties ou demandez-en copie à l’éditeur. ${guarantees}.`,
        `Processing may take place outside the European Economic Area, including in the US. Depending on the service, transfers rely on an adequacy decision or EU standard contractual clauses. Review the safeguards or ask the publisher for a copy. ${guarantees}.`
      );
    }

    heading('Fondements et droits', 'Legal bases and your rights');
    para(
      `Nous traitons les données nécessaires pour fournir le service gratuit convenu, prévenir les abus dans notre intérêt légitime et respecter nos obligations légales de réponse à vos demandes. ${offline ? '' : 'Tout consentement est révocable à tout moment pour l’avenir. '}${gdpr}, articles 6, 7, 9 et 12 à 22.`,
      `We provide the service under our free agreement with you. We have a legitimate interest in preventing abuse and a legal duty to handle rights requests. ${offline ? '' : 'You can withdraw consent at any time without affecting earlier lawful processing. '}${gdpr}, Articles 6, 7, 9 and 12–22.`
    );
    para(
      `Pour accéder à vos données, les rectifier, les effacer ou, selon le cas, demander leur portabilité, limiter leur traitement ou vous y opposer, écrivez à ${email}. N’envoyez jamais de mot de passe. Vous pouvez saisir votre autorité de contrôle, notamment l’${apd} (rue de la Presse 35, 1000 Bruxelles) ou la ${cnil} (3 place de Fontenoy, 75007 Paris).`,
      `For access, correction, erasure or, where applicable, portability, restriction or objection, contact ${email}. Never send a password. You may complain to your supervisory authority, including the ${apd} (Rue de la Presse 35, 1000 Brussels) or the ${cnil} (3 place de Fontenoy, 75007 Paris).`
    );
    return blocks.join('');
  }

  return {version, html};
})();
