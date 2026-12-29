# Silk Society – branche de publication Firebase

Cette branche isole les paquets approuvés pour le site Firebase Hosting `silk-society`. L'historique de développement antérieur reste sur les branches existantes.

## Connexion unique

Un administrateur du projet lance `bash publication/connect-github.sh` dans une session Google Cloud déjà authentifiée. La commande vérifie l'identifiant numérique du projet, configure un fournisseur OIDC réservé au dépôt privé et à ce workflow sur cette branche, puis associe un compte de service dédié. Les droits de ce compte se limitent à Firebase Hosting et à l'utilisation du quota API. Aucune clé JSON n'est créée et aucun rôle Firestore ou Authentication n'est attribué.

## Versions

`publication/release.json` contient l'empreinte SHA‑256 de la livraison. Les 52 fragments du paquet V0.38 sont conservés dans le dépôt privé. Le téléchargement de la branche et `python3 publication/prepare.py /tmp/silk-revision` reconstituent le contenu du site et les tests. La préparation vérifie toutes les empreintes, chaque entrée ZIP et le nombre de fichiers. Le code est dans `public/pilot/` du paquet décompressé.

Le fichier `publication/PUBLISH` est volontairement absent tant que la connexion n'a pas été confirmée. Pour chaque future version autorisée, modifier ce fichier pour y inscrire l'empreinte SHA‑256 du nouveau paquet, dans un commit sur `publication-firebase`. GitHub Actions contrôle le paquet, exécute les tests, puis utilise un jeton temporaire pour publier uniquement Hosting. Le script de déploiement conserve le marqueur du pilote, compare la version en cours avant et après le transfert et vérifie les fichiers accessibles publiquement. Aucune écriture Firestore, aucun changement des fournisseurs d'authentification.

Le paquet de test privé V0.38 et le site public Firebase conservent leurs origines de stockage locales distinctes. Les comptes existants utilisent le même projet Firebase.

Documentation Google :
- https://docs.cloud.google.com/iam/docs/workload-identity-federation-with-deployment-pipelines
- https://firebase.google.com/docs/hosting/api-deploy
