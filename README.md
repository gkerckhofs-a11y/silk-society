# Silk Society · 0.11.0

Jeu narratif mobile. Un personnage permanent par compte, un boudoir et des aventures à choix.

## Recette privée

La V0.5 ajoute les nouvelles à embranchements, les perles, les portraits du salon de Bath, les missives et trois attentions. La maquette reste séparée. Le manifeste prépare un affichage mobile autonome. Aucun achat en euros ni binaire Android dans cette version.

- [Jeu privé](https://silk-society-v02.guilz.chatgpt.site/) et [atelier](https://silk-society-v02.guilz.chatgpt.site/atelier.html). Ce site est réservé au propriétaire. Utiliser deux comptes de jeu dans deux sessions indépendantes pour la recette. Ne pas utiliser de données personnelles dans les lettres.
- Dans The Library, ouvrir Les Roses de Lady Whitmore. Les 3 fins rapportent 120 perles chacune. La première donne un point en empathie. Blackwood rapporte 150 perles par fin. Le solde est calculé à partir de 500 perles et des fins uniques, moins les achats. Les acquisitions existantes restent disponibles. Aucun débit bancaire.
- Dans Society, entrer dans le salon pour publier prénom et portrait. Le registre affiche 80 membres au maximum. Correspondence affiche les 80 derniers envois reçus, actualisables manuellement. Un cœur, une rose et un bouquet par expéditeur tant que le destinataire les conserve. Les lettres restent après le départ du salon. Le blocage masque les courriers et interdit les nouveaux envois. Il ne rend pas le profil invisible.
- Les règles Firestore protègent les comptes et les boîtes de réception. Une publication publique nécessitera notamment modération, signalement, limitation de fréquence et contrôle des accès. Les interfaces de test n’assurent pas une économie infalsifiable.

## Écrire une nouvelle

Ouvrir atelier.html pour modifier une copie du récit, ajouter des scènes et tester les deux résultats de chaque jet. Le brouillon est local au navigateur. Exporter le JSON pour le conserver. L’atelier n’écrit pas dans le catalogue partagé.

Le moteur public/src/story-core.js vérifie le graphe. Le lecteur public/src/books.js applique les compétences et sauvegarde chaque livre par identifiant. Le fichier public/stories/roses.json sert de modèle. Pour ajouter un autre titre, lui attribuer un identifiant unique, conserver les identifiants de scènes stables entre versions et le raccorder au catalogue, aux illustrations et aux récompenses avant livraison. Le roman historique Blackwood garde son moteur existant.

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

## Miroir de création · 0.5.1

Essai indépendant sur `/portrait.html` ou depuis Mon compte. Les essais et le portrait mémorisé restent temporaires. La création définitive ajoute deux indices à personal (iris et détails de peau). Les profils existants à cinq valeurs restent valides et immuables. Publier les règles avant le client. Test local avec Playwright et Chromium via `npm run test:portrait`.

## Silhouettes · 0.5.2

Le huitième indice de personal désigne la silhouette, de 0 à 4. Les anciens formats gardent leur apparence initiale. Les visages 3 à 5 ont leurs propres textures. Les robes et les accessoires sont ajustés ensemble par interpolation horizontale dans tailor(). Tester chaque coupe depuis Silhouette, puis vérifier le rendu en pied. Le choix de robe dans le miroir est temporaire.

## Silk Society 0.6 · Lady et Lord

Le miroir libre est accessible via /portrait.html#entree. Dans le parcours avec compte, le titre est fixé lors de la signature. Un portrait Lord est identifié par la neuvième valeur 1. Les anciens formats Lady restent inchangés. Le champ love appartient à la progression privée (0 Ladies, 1 Lords, 2 les deux). Sans ce champ, les deux sélections sont visibles. Changer de préférence masque les titres correspondants sans effacer les parties.

Les cercles sont des registres volontaires réservés aux membres, avec correspondance individuelle commune. Le titre et le portrait y sont visibles. Ne jamais copier love dans une fiche de salon. Les suggestions utilisent le choix local et le thème du cercle. Le libellé Cœurs échangés indique un envoi enregistré et un cœur dans les 80 dernières attentions reçues.

Déployer firestore.rules avant le client. Sur le projet demo-silk-society, lancer les émulateurs et tester avec node tests/cloud.mjs, python tests/mobile.py puis python tests/lord.py. Les tests de parcours narratifs se lancent avec npm test.

## 0.7 · Emporium et Bal des orchidées

- Dans la boutique, filtrer par catégorie, bonus, budget ou inventaire. Essayer plusieurs pièces, comparer et confirmer le montant cumulé. Seules les pièces manquantes sont facturées en perles virtuelles. Trois ensembles peuvent être mémorisés dans le boudoir.
- Les collections Lady et Lord ont chacune 5 tenues et 12 accessoires, dont des variantes de couleur. Les silhouettes sont composées en 2D avant adaptation à la morphologie. Le portrait du salon reste celui de l’identité publique.
- Pour tester sans compte, ouvrir portrait.html#entree puis « Essayer la boutique ». Les achats simulés de boutique.html restent dans l’onglet par collection. Réinitialiser pour retrouver les 500 perles.
- bal.html est la démonstration isolée. Depuis la bibliothèque, le bal enregistre la partie et les cœurs. Chaque invité rapporte une seule fois 60 perles et 15 de réputation. Le carnet réunit les conquêtes, fins et favoris privés.
- npm test vérifie les règles du bal et les aventures. npm run test:boutique utilise Playwright Python avec Chromium sur un serveur local temporaire. Les tests de comptes exigent les émulateurs Firebase.
- Les soldes sont calculés côté client pour le prototype. Aucun paiement réel. Une économie commerciale nécessitera une validation serveur.

## 0.8 · Lady Victoria

Dans le Boudoir ou l’Emporium d’un compte Lady, ouvrir la collection illustrée. Le choix reste réversible et ne change ni l’identité ni les achats classiques. Les bonus de la robe et des quatre objets remplacent l’équipement classique. La Lune accorde une relance après un échec, indépendamment des faveurs, une fois par partie du roman, de la nouvelle ou de la scène de tarot.

Pour un essai sans compte, ouvrir victoria.html. Les 1 800 perles et les quatre objets de départ sont propres à cette démonstration. La session de l’onglet est indépendante du jeu connecté. Le bouton Réinitialiser efface uniquement cette démonstration.

## 0.9 · Deux personnages illustrés

Ouvrir julian.html ou victoria.html pour essayer les deux collections dans des sessions distinctes par onglet. Dans le jeu connecté, la collection proposée dans le Boudoir dépend du titre choisi. Le personnage permanent, les achats classiques et le portrait public restent intacts. La romance du Boudoir connecté respecte les préférences de lecture. Les deux démonstrations donnent accès à leur histoire sans connexion au compte du jeu.

La septième loge et Lot n° 17 sont deux premières nouvelles courtes. Les choix conditionnels dépendent des objets équipés au moment du choix. Chaque nouvelle a trois fins accessibles sans achat. npm test parcourt leurs chemins et npm run test:boutique contrôle les achats, les relances et le changement de personnage. Voir docs/essai-duo.md pour la séance sur téléphone.

## 0.10 · Éditions longues

Dans le Boudoir illustré, Lot n° 17 et La septième loge comportent trois actes et cinq fins chacune. Les choix conditionnels dépendent des souvenirs de la partie. Les paragraphes conditionnels conservent les répercussions des décisions jusque dans les épilogues. Les objets de la collection donnent des options supplémentaires.

Les parties antérieures sans numéro d’édition restent lisibles avec les fichiers stories/classic. La bascule vers la version longue demande confirmation et repart au premier acte. Les identifiants des fins communes restent inchangés pour éviter les doubles récompenses.

npm test vérifie les graphes avec et sans objets. Les deux parcours de tests/victoria.py vérifient les lectures mobiles, les relances, la reprise et le passage entre éditions.

## 0.11 · Boutique et tests économiques

Le comptoir propose trois simulations sans paiement, dans les deux collections illustrées. L’achat du pack crédite le solde. Une confirmation séparée est nécessaire pour acquérir la pièce. Les opérations du compte sont intégrées à la progression, les profils d’essai restent isolés.

Pour une étude, ouvrir essai.html. Chaque séance commence à 150 perles avec deux objets gratuits. Le récit offre 120 perles par nouvelle fin. Le bouton Bilan propose deux questions facultatives et un CSV individuel. Les données restent dans la session de l’onglet. Récupérer le bilan avant fermeture et choisir Nouvel essai entre deux participants.

Pour générer le fichier autonome, exécuter `python3 tools/build-study.py /tmp/Silk-Society-Test.html`. Le fichier contient les illustrations, les aventures et le code du parcours sans configuration de compte. Le navigateur doit prendre en charge les scripts dans les fichiers HTML locaux. Les aperçus des messageries peuvent désactiver les scripts.

Importer les CSV sur resultats.html. Les comparaisons portent sur les séances rapportées, avec ou sans achats. En cas de doublon, conserver la séance la plus longue. Les pourcentages ne mesurent pas la conversion réelle. Cette version ne contient ni paiement ni validation de transaction côté serveur.

Tests par `npm run test:economy` et `python3 tests/economy.py /tmp/Silk-Society-Test.html`.
