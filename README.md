# Silk Society · 0.2.0

Jeu narratif mobile. Le compte donne accès à une héroïne unique, à son boudoir et à sa partie des Nuits de Blackwood.

## Essayer en local

Avec Node 24, Python 3, Java 21 et Firebase CLI 15.5.1. La CLI 16 demande Java 25. Depuis la racine du dépôt, exécuter dans un terminal

```sh
npm ci
npm run build
npx firebase-tools@15.5.1 emulators:start --only auth,firestore --project demo-silk-society
```

Dans un autre terminal, exécuter `npm start`. Ouvrir [la bibliothèque](http://127.0.0.1:8080/) ou [Blackwood](http://127.0.0.1:8080/#blackwood). Sur localhost et 127.0.0.1, seuls les émulateurs sont utilisés. Choisir une adresse fictive. Les données disparaissent à l’arrêt des émulateurs sans export.

- `npm test` simule les aventures et le démarrage du lecteur.
- Avec les émulateurs actifs, `npm run test:cloud` vérifie les accès et les conflits de sauvegarde.
- `npm run test:mobile` demande Playwright Python avec Chromium et les deux émulateurs. Le test ouvre un serveur local temporaire sur un port libre.

## Comptes et données

Firebase Authentication gère l’adresse et le mot de passe, y compris le lien de réinitialisation. [Google indique que le traitement de l’authentification a lieu aux États-Unis](https://firebase.google.com/support/privacy). La base attendue est Firestore Standard, instance par défaut en Belgique (europe-west1). Vérifier la région effective dans la console avant tout essai en ligne.

Chaque UID a un document privé players/{uid}. Le bloc identity fixe le prénom, cinq traits visuels et huit points. Les règles refusent sa modification, les lectures de collection et la suppression côté client. Le champ progress contient la partie sérialisée. La révision augmente de un à chaque écriture. Attendre « Enregistré » avant de fermer ou de changer d’appareil. En cas de conflit, reprendre la version en ligne. Pas de fusion hors ligne, ni de migration automatique des données de la maquette.

Les gains et acquisitions simulés sont calculés côté client. Avant commercialisation, les faire valider par un serveur, prévoir la suppression de compte et les procédures de confidentialité. Le code de test ne constitue pas un système de paiement.

## Hébergement

Le navigateur récupère la configuration via /__/firebase/init.json sur Firebase Hosting. La commande npm run build copie les trois bibliothèques nécessaires dans public/vendor. Le dépôt ne contient aucune clé privée. La mise en ligne nécessite un projet dédié, une application Web, la connexion e-mail activée et les règles Firestore déployées. Seul public doit être servi. Le contenu statique publié avec Hosting est téléchargeable, même si les sauvegardes sont privées.

## Relire Blackwood

Ces manuscrits contiennent les révélations et les fins. Chacun retrace une partie possible. Les textes conditionnels varient selon le parcours.

- [La maison ouverte](docs/fin-1.md)
- [Le nom de Victoria](docs/fin-2.md)
- [La trêve de Bath](docs/fin-3.md)
- [Le bal des corbeaux](docs/fin-4.md)

Modifier [le scénario](public/stories/blackwood.js), puis lancer `npm run review` et relire les changements dans docs. Les manuscrits sont générés. Les modifications faites directement dans ces quatre documents seront écrasées.

Une scène associe un identifiant stable, une heure, un titre, une illustration, une narration et plusieurs décisions. Dans novel(), a() décrit un choix avec destination, conséquence, effets et condition optionnelle. r() associe une compétence et une difficulté à deux issues. Préserver les identifiants et l’ordre des options pour les sauvegardes contenant un tirage en cours.

Pour la relecture, vérifier à quel instant Victoria apprend chaque secret, ce que chaque interlocuteur sait déjà et si les échecs offrent une piste intéressante. Rejouer aussi un parcours sans romance et sans achat. Une simulation vérifie la progression technique, la cohérence littéraire demande une lecture humaine.

## Structure et limites

- public/src regroupe la navigation, la sauvegarde, la résolution des choix et le lecteur. Le moteur conserve des conventions propres à Blackwood.
- public/rpg.js et public/tarot.js gèrent les compétences et les tirages. Le boudoir utilise dressing.js, portrait.js et hair.js.
- tests/check.cjs simule 4 000 parcours reproductibles, vérifie le chargement des scripts avec un DOM simulé, la reprise des jets, les relances, les conditions, les illustrations des scènes, les fins et la récompense unique. Le rendu graphique reste à contrôler sur appareils.
- Version issue de la maquette privée du 26 décembre 2026. Playfair Display est fourni avec [sa licence](public/OFL.txt).
