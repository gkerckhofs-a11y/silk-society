# Silk Society · Diffusion des aventures sur Firebase

La version Android 0.45.0 utilise https://silk-society.web.app/editions/v1/index.json sur le site Hosting du projet silk-society. Les 21 aventures d’origine restent dans le téléphone. La révision 2 reprend les invitations mensuelles de la révision 1 sans doublon. Une liste cards vide signifie qu’aucun supplément n’est encore proposé. L’ancienne application Android 0.44.0 lit encore editions/v1 sur GitHub. Installer la nouvelle version une fois pour changer de source.

## Préparer une publication

1. Préparer une fiche selon [le format des éditions](BIBLIOTHEQUE-V044.md#formats). Seuls des textes et images destinés à être publics sont admis. Le dépôt et les fichiers distribués sont publics.
2. Exécuter `node tools/catalog44.cjs add /chemin/fiche.json` ou `node tools/catalog44.cjs months /chemin/calendrier.json`. Garder toutes les anciennes éditions dans editions/firebase/v1 pour les parties en cours. Ne jamais modifier les fichiers nommés par leur empreinte.
3. Exécuter `python3 tools/hosting45.py --prepare` hors ligne pour reconstruire releases/request.json, puis `python3 tools/test.py`. Vérifier en français et en anglais, y compris au retour en mode avion. Faire relire et fusionner le catalogue et sa demande ensemble.
4. Le workflow Publication Silk Society vérifie le paquet et utilise la connexion GitHub de l’environnement pilot si elle est configurée. En son absence, exécuter `python3 tools/hosting45.py` dans une session Google Cloud Shell autorisée, à partir de la révision exacte validée. Le script contrôle le projet et la version active, conserve les fichiers présents et refuse les publications concurrentes détectées. Il ne modifie ni les droits, ni les fonctions, ni les comptes.
5. Contrôler le message SILK-45-OK, la nouvelle révision dans les préférences Android et la page https://silksociety.app/confidentialite.html. Pour corriger une édition publiée, publier une révision supérieure. Restaurer un ancien site dans Hosting ne retire pas les éditions déjà enregistrées sur les appareils.

## Limites

Ce flux garde le site web V0.42 inchangé et vérifie son empreinte avant déploiement. Si le site change, revoir le paquet de référence et inclure les éditions dans la prochaine version du site. Une nouvelle mécanique, un changement de permissions ou une correction du moteur nécessite une nouvelle application. Les données de compte et les sauvegardes ne sont jamais des fichiers du catalogue.
