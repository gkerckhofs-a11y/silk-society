# Silk Society | Android 0.43.0

Test du 29 décembre 2026. Identifiant proposé `app.silksociety.game`, code 43, Android 8 ou plus récent avec WebView à jour, cible API 36. Confirmer l’identifiant avant le premier envoi à Google Play. Aucune clé de publication dans ce dépôt.

## Sur téléphone

Utiliser l’APK preview signé pour les essais et un profil de test. L’accueil, les 21 aventures et leurs images sont fournis avec l’application. La synchronisation, les comptes et les échanges nécessitent Internet. Le navigateur et l’application ont chacun leurs données locales. Avant tout changement d’appareil ou de signature, vérifier la sauvegarde dans le coffre et exporter une copie personnelle. Une désinstallation peut effacer la partie locale.

1. En mode avion, ouvrir le jeu. Vérifier la langue du système, puis le passage au français ou à l’anglais. Ouvrir la galerie et utiliser Retour.
2. Choisir Merteuil, vérifier l’enjeu du billet et avancer. Fermer puis rouvrir le jeu. Retrouver la partie dans le carnet.
3. Dans les préférences, choisir un rappel et vérifier que le refus des notifications laisse jouer. Si autorisé, vérifier que le rappel ne dévoile aucune conquête. Désactiver le rappel.
4. Reconnecter le téléphone. Vérifier le coffre avec un compte dédié et la copie JSON dans un emplacement privé. Ne jamais déposer cet export dans GitHub.
5. Pour la revue éditoriale, noter la conquête, le choix, le texte et l’image concernés. Par exemple, G11 évoque un baiser, L07 montre un bandeau. Examiner la place du consentement dans la scène correspondante. Conserver l’ensemble du récit et des visuels pour ce test. Avant soumission, vérifier aussi les captures, la description et les réponses au questionnaire de classification.

## Construction

Utiliser JDK 21, SDK Android 36, Gradle 8.13 et Python 3. Depuis android, exécuter `gradle assemblePreviewDebug assembleLaboratoryDebug bundlePreviewRelease lintPreviewDebug`. La variante preview ne contient aucune bibliothèque de facturation. L’AAB preview est sans signature. Le laboratoire est réservé au débogage. Les deux variantes partagent le même identifiant et peuvent partager les données locales. Utiliser des appareils ou profils Android séparés.

Depuis la racine, `python3 tests/bundle43.py` vérifie les fichiers web destinés à l’APK avec Playwright et Chrome. Le workflow Android installe aussi la variante preview sur un émulateur vierge API 35. Le script de test désactive les réseaux de l’émulateur. Ne pas l’exécuter sur un appareil personnel.

## Fonction de test

Depuis une copie vérifiée du dépôt dans Cloud Shell, lancer `bash tools/cloud-server43.sh`. Le script contrôle le projet et la facturation, active les API nécessaires et prépare le compte de service dédié. Les droits portent sur la lecture des utilisateurs Auth et la lecture, création et mise à jour de documents Firestore à l’échelle du projet. Le code doit limiter les opérations au titulaire du jeton et au registre de test. Le déploiement ne vise que wallet43, en europe-west1, avec zéro instance minimale et une au maximum. Aucun changement de Hosting ou des règles Firestore. La vérification finale exige un refus HTTP 401 sans jeton. Contrôler ensuite le budget des fonctions et séparément les coûts Firestore, compilation et stockage.

Pour la recette des achats, configurer dans Play Console l’application, les produits du catalogue et les droits de validation des achats du compte de service. Inscrire uniquement des testeurs de licence. Un administrateur doit associer à chaque compte Firebase de test vérifié un document privé `playTesters43/{uid}` contenant un UUID v4 aléatoire unique et permanent en minuscules dans `account` et une date Firestore future dans `until`. Ne pas partager les identifiants. Supprimer l’accès à l’expiration de la recette. Ne jamais utiliser un moyen de paiement réel. Annuler si Google ne présente pas une carte de test. Le refus serveur d’un reçu réel ne peut pas empêcher un débit lancé sur Google Play. Vérifier manuellement achat, redémarrage, consommation, annulation et remboursement. Le rapprochement des remboursements asynchrones reste à préparer avant toute vente.

Sources consultées le 29 décembre 2026

- [Google Play, contenus inappropriés](https://support.google.com/googleplay/android-developer/answer/9878810?hl=fr)
- [Google, tests de facturation](https://developer.android.com/google/play/billing/test)
- [Firebase, limites de dépenses](https://firebase.google.com/docs/projects/billing/spend-caps)
