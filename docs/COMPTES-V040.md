# Comptes et sauvegardes · V0.40

Le jeu reste accessible sans compte. Après la signature, le joueur peut accepter les mentions, confirmer sa majorité et consentir à la copie. La notice révisée porte le numéro 2026-12-29.2. Une copie antérieure reste lisible. Son prochain remplacement demande un nouvel accord.

## Trois périmètres

| Données | Emplacement et contrôle | Effacement |
|---|---|---|
| Profil, carnet, progression | Trois places dans le navigateur, sauvegarde automatique locale | Préférences du profil, sur chaque appareil |
| Identité et coffre | Firebase Auth par e-mail, une copie Firestore par UID, session en mémoire | Retrait de la copie ou suppression du compte après réauthentification |
| Cour et étude | Identifiants anonymes séparés, sans correspondance automatique avec l’e-mail du compte | Demande manuelle au responsable avec référence de test ou de membre |

Le coffre exclut les rapports d’étude, l’identifiant de membre et les sondages. Les données de progression et les perles sont des simulations locales modifiables. Elles ne doivent conférer aucun droit à un achat réel. Le contrôle des droits commerciaux relève du futur registre serveur.

## Synchronisation

La case d’enregistrement automatique reste décochée par défaut. L’activation concerne le personnage qui vient d’être sauvegardé, la place et la session courantes. Les modifications sont regroupées pendant 1,2 seconde. La mise en arrière-plan tente un envoi immédiat. La fermeture forcée peut interrompre cet envoi. Un rechargement, une déconnexion ou un changement de place met fin à cette option.

Chaque écriture compare en transaction la révision et l’horodatage du serveur à la dernière copie connue. La copie est relue après l’écriture. En cas de conflit, l’envoi s’arrête. Le joueur peut rouvrir le coffre, consulter l’heure et le niveau, restaurer dans une place libre ou remplacer explicitement la copie. Hors ligne, la partie reste locale si le navigateur accepte le stockage. Il faut vérifier le coffre avant de relancer la synchronisation.

## Traitement des demandes

La page autonome `suppression.html` permet d’ouvrir le coffre ou de préparer une demande par e-mail. Elle doit être déployée puis vérifiée avant de fournir son URL aux stores. Le joueur peut exporter en JSON son adresse, le contenu de la copie et ses confirmations. Le fichier est en clair.

Pour une demande externe, vérifier l’identité du demandeur et le périmètre, sans demander de secret. Ne jamais traiter la seule connaissance d’une référence de membre comme preuve d’identité. Vérifier la suppression du document du coffre et du compte Auth, puis confirmer le résultat. Si la suppression Auth échoue après celle du coffre, l’interface le signale et permet une nouvelle tentative. Les deux services ne partagent pas de transaction atomique. Traiter séparément les références de la Cour et du test. La durée de conservation des données sociales, le processus de modération et la politique de confidentialité restent à valider avec l’éditeur avant lancement.

## Modération et exploitation

Les signalements contiennent la référence d’un message existant, l’identifiant du déclarant et la date serveur. Seul un participant autorisé peut signaler le message d’un autre auteur. Les comptes clients ne peuvent pas lire les signalements. Le blocage masque le contenu du Salon pour le joueur et ferme les échanges directs et invitations dans les deux sens. Le Salon reste collectif.

Un opérateur habilité peut suspendre les nouveaux messages et invitations d’un membre en créant le document `suspended40/{uid}`. Sa présence suffit, quel que soit son contenu. La levée exige de le retirer. L’opération est réservée à l’administration Firebase et ne supprime pas les messages antérieurs. Aucun tableau de bord de modération ni purge planifiée ne sont inclus.

## Recette et mise en service

Exécuter `npm test`, puis `npm ci --ignore-scripts` et `npm run test:emulators`. L’intégration utilise exclusivement le projet démo sur la boucle locale. Les e-mails sont simulés. Le code de l’application et les règles doivent être vérifiés ensemble sur une recette isolée. Les règles de ce dépôt doivent être rapprochées des règles existantes du projet avant déploiement. Le workflow Hosting ne les installe pas. Vérifier en conditions réelles l’expéditeur, la délivrabilité et les liens de retour, ainsi que l’URL de suppression.

## Références techniques

- [Firebase Authentication – gestion des utilisateurs](https://firebase.google.com/docs/auth/web/manage-users)
- [Firebase – conservation des données](https://firebase.google.com/support/privacy)
- [Google Play – suppression de compte](https://support.google.com/googleplay/android-developer/answer/13327111)
- [Apple – suppression de compte](https://developer.apple.com/support/offering-account-deletion-in-your-app/)
