# Architecture de publication V0.40

## Environnements

| Environnement | Projet | Rôle |
|---|---|---|
| Local | demo-silk-society | Émulateurs uniquement sur loopback |
| Pilote | silk-society | Site existant et sauvegardes de test |
| Recette | À provisionner | Données synthétiques, authentification et transactions de test |
| Production | À provisionner | Comptes et monnaie commerciale, future V1.0 |

Le fichier `config/environments.json` est le registre des cibles. Le code refuse les domaines non déclarés, les projets différents de l'environnement construit et les connexions réseau des environnements planifiés. Les configurations Firebase publiques sont lues depuis l'adresse réservée Firebase Hosting, sur le domaine d'hébergement attendu. Le mode local ne charge jamais la configuration d'un projet réel.

Le stockage local du pilote garde la clé `silk.season16.v1`, la sélection `silk.selected` et les identifiants des aventures. Les origines de stockage restent séparées. La sauvegarde en ligne utilise encore la collection `vault21` au sein du projet associé, avec les règles du pilote. Elle n'est pas le futur registre de transactions.

Le fichier `config/firestore.rules` reproduit le bloc du pilote pour les émulateurs et les futurs essais. Le workflow Hosting ne déploie pas ces règles et n'accède à aucun document joueur. Les permissions commerciales et de production ne sont pas définies par ce fichier.

## Remplacement ponctuel du pilote V0.31 par la V0.42

Exécuter `python3 tools/cloud-pilot.py` dans une session Google Cloud Shell autorisée, depuis le commit validé. Ce script indépendant du workflow GitHub exige la version et le projet attendus. Il contrôle le paquet, prépare la version Hosting, complète les domaines autorisés et active la connexion par mot de passe si nécessaire. Il compile puis actualise uniquement le bloc balisé du pilote dans les règles Firestore. Il ne modifie aucun document joueur et n’intervient pas sur la facturation. L’accès anonyme existant est requis.

Ces services sont mis à jour séparément. Si une étape échoue, vérifier dans la console la version active, les paramètres de connexion et les règles avant de relancer. Les références Hosting et Firestore précédentes sont affichées pour permettre un retour manuel. Une erreur de vérification publique peut survenir après activation.

## Recette continue

```bash
npm ci --ignore-scripts
npm test
npm run test:emulators
```

Les suites de jeu et les vérifications de construction fonctionnent sans réseau ni SDK installé. Le test Firebase a besoin du SDK indiqué dans le lockfile, de Firebase CLI 16.0.0 et de Java 25. La CI installe ces dépendances, démarre uniquement les émulateurs Authentication et Firestore du projet `demo-silk-society` puis lance les tests via HTTP et le SDK. Aucun compte réel ni identifiant GCP n'est nécessaire.

## Publication

L'ancien paquet de publication V0.38 reste dans sa branche historique `publication-firebase`. La nouvelle publication part directement des sources de la branche principale, après vérification.

1. Provisionner le projet cible autorisé et l'hébergement. Compléter son identifiant et ses domaines dans le registre, en vérifiant que le projet est distinct du pilote.
2. Configurer une identité Google Cloud via OIDC pour ce seul dépôt public, le workflow `.github/workflows/publish.yml`, la branche main et l'environnement GitHub correspondant. Le script `bash tools/connect-hosting.sh pilot` prépare cette liaison pour le pilote ; pour les autres cibles, il refuse tout projet non configuré. Un compte de service dédié reçoit Firebase Hosting Admin et Service Usage Consumer. Il ne reçoit pas de droit Firestore, Authentication, IAM ou facturation. Aucun fichier de clé n'est nécessaire.
3. Déclarer les variables du projet dans l'environnement GitHub cible : `GCP_WORKLOAD_IDENTITY_PROVIDER` et `GCP_HOSTING_SERVICE_ACCOUNT`. Utiliser des cibles séparées et protéger la production par les mécanismes de revue disponibles sur GitHub.
4. Construire depuis la révision retenue : `python3 tools/build.py --env pilot --out dist/pilot`. Contrôler le fichier manifeste et relever le nom de version Firebase réellement actif.
5. Commiter `releases/request.json` sur main après autorisation. Exemple **illustratif** :

```json
{
  "target": "pilot",
  "manifestSha256": "<empreinte SHA-256 du manifeste construit>",
  "expectedVersion": "sites/silk-society/versions/<identifiant de version active>"
}
```

La CI de publication contrôle la demande et le manifeste, exécute les recettes locales et émulateurs, puis obtient un jeton temporaire. Elle vérifie la version Hosting visée avant le transfert, compare à nouveau la version immédiatement avant l'activation, puis contrôle les fichiers publics et le projet Firebase servi. Aucun changement de canal n'intervient si les tests ou les contrôles de version échouent. Un projet non configuré est refusé. Un échec après activation requiert une vérification de la console, sans relancer aveuglément le déploiement.

Le retour arrière s'effectue à partir de la version précédente connue dans Firebase Hosting. La restauration éventuelle de sauvegardes ou la migration Auth/Firestore est un chantier distinct. Ne jamais copier les données réelles dans les émulateurs ni traiter les perles fictives comme de la monnaie achetée.

Sources techniques officielles :
- https://firebase.google.com/docs/projects/dev-workflows/general-best-practices
- https://firebase.google.com/docs/emulator-suite/install_and_configure
- https://cloud.google.com/iam/docs/workload-identity-federation-with-deployment-pipelines
- https://firebase.google.com/docs/hosting/api-deploy
