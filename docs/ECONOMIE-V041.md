# Silk Society V0.41 — Économie de test

La boutique et les récompenses du jeu restent simulées. Les 100 perles du testament, les perles gagnées, les objets, les indices et les niveaux conservés sur l’appareil ou dans `vault21` ne confèrent aucun droit commercial. Aucune migration des joueurs et aucun encaissement. Le serveur fourni s’exécute uniquement sur les émulateurs en local.

## Essayer la collection

Utiliser Node 24, Python 3 et Java 25. Après `npm ci --ignore-scripts`, lancer ces trois commandes dans trois terminaux à la racine du dépôt.

```sh
npx -y firebase-tools@16.0.0 emulators:start --only auth,firestore --project demo-silk-society
npm run wallet:local
npm start
```

Ouvrir http://127.0.0.1:8080/ et créer un personnage puis un compte fictif. Dans le coffre, ouvrir « Adresse et données personnelles », demander la vérification et suivre le lien affiché par l’émulateur Auth. Confirmer dans le coffre, puis ouvrir « Registre de test ». Le don de 130 perles est unique et sans paiement. Acheter une tenue à 25 perles puis une lettre à 50. Une nouvelle connexion avec ce compte doit retrouver 55 perles et les deux acquisitions.

Le registre affiche les douze dernières opérations et permet de consulter les acquisitions. Les fiches des objets et secrets proposent le test lorsqu’un compte vérifié est ouvert. L’essai ne modifie ni l’équipement ni les scènes du personnage. Les données de démonstration sont jetables. Ne pas importer de vrais profils ou conserver les bases des émulateurs.

## Fonctionnement

- Le serveur local authentifie l’utilisateur avec Firebase Admin et contrôle la vérification de son adresse. Il déduit l’identité du jeton. L’API accepte seulement la consultation, le don unique et l’achat. Aucun identifiant de compte, niveau, montant à créditer ou ordre de remboursement du navigateur n’est accepté.
- `server/catalog.cjs` lit au démarrage la copie du jeu installée sur le serveur. Elle comprend 85 objets payables en perles, 100 confidences, 100 révélations, 21 lettres et 6 écrins. Un prix affiché devenu obsolète est refusé. Les articles de niveau supérieur nécessitent un niveau attribué par le serveur dans `progress41`. Il n’existe pas encore de validation serveur du récit. En recette, les secrets sont testables indépendamment du parcours.
- Dans une transaction Firestore, `wallet41/{uid}` contient le solde et les droits, et `entries` reçoit le mouvement. Une requête répétée renvoie l’état actuel. Réutiliser la même référence pour un autre produit échoue. Une seconde référence ne permet pas de racheter un droit permanent.
- `receipts41` identifie une transaction de boutique par canal et empreinte de sa référence. Aucune preuve brute dans le registre. Le même reçu ne peut pas être transféré à un autre compte. Ces collections sont inaccessibles au SDK du joueur par les règles de recette existantes. La restauration relit les droits enregistrés par le serveur.
- Une annulation vérifiée contre-passe une fois le crédit initial. Une annulation reçue en premier bloque une livraison tardive. Si des perles ont déjà été utilisées, le mode de test conserve les objets et bloque les nouvelles dépenses en cas de solde négatif. Ce choix provisoire doit être revu avant commercialisation. Le registre ne déclenche aucun virement ni remboursement bancaire.
- Les modules de `server/stores.cjs` n’ont pas de route publique. Le module Play attend un achat de test associé au compte, pour une unité, puis demande la consommation après le crédit. Apple est limité au bac à sable et prévoit le contrôle de la signature de la transaction avec les certificats racines fournis par l’opérateur. Les tests injectent les réponses des boutiques. Ils ne valident pas les identifiants, les certificats et les paiements auprès des services réels.

## Vérification

`npm test` contrôle les régressions et les constructions. `npm run test:emulators` contrôle aussi le registre, les accès directs, les simulations de réponses des boutiques, les doubles requêtes, la concurrence et les annulations. La CI ajoute le parcours de connexion et de restauration avec Chrome et Playwright via la variable `WALLET_CHROME`, chemin de l’interpréteur Python.

## Avant tout lancement commercial

1. Configurer un serveur de recette privé, ses permissions, la liaison opaque compte-boutiques, les produits et les applications natives. Ne jamais exposer le don local ni les émulateurs. Tester sur les appareils et avec les comptes de test des boutiques.
2. Prévoir un rapprochement durable des notifications et des consommations interrompues, la clôture StoreKit, le traitement des litiges et le suivi des erreurs. Définir les règles de remboursement, d’effacement, d’export et de conservation des données du registre.
3. Valider côté serveur les récompenses, niveaux et conditions du récit avant de relier les droits au jeu. Les aides aléatoires sont exclues du registre. Vérifier les prix localisés, les mentions et l’impact de chaque aide avant toute vente.

## Documentation technique consultée le 29 décembre 2026

- Firebase, [transactions Firestore](https://firebase.google.com/docs/firestore/manage-data/transactions) et [vérification des jetons](https://firebase.google.com/docs/auth/admin/verify-id-tokens).
- Android Developers, [sécurisation des achats](https://developer.android.com/google/play/billing/security) et [états des produits](https://developers.google.com/android-publisher/api-ref/rest/v3/purchases.products).
- Apple Developer, [informations de transaction](https://developer.apple.com/documentation/appstoreserverapi/get-transaction-info).
