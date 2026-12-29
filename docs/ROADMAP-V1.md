# Passage au produit commercial

## V0.39 – Socle

Sources complètes et tests versionnés, constructions déterministes, séparation explicite des cibles et workflow de publication Hosting. Aucun achat réel. Le pilote reste disponible sur son hébergement existant.

## V0.40 – Comptes, progression et sécurité

- Vérifier les règles et l'authentification sur un projet de recette isolé.
- Prévoir synchronisation et résolution des conflits, suppression complète du compte et demande externe de suppression.
- Distinguer état du récit hors ligne, données joueur et données contrôlées par le serveur.
- Limiter le stockage des préférences et décisions intimes, encadrer la conservation, prévoir export et suppression. Revoir la politique de confidentialité et les mentions pour la Belgique et la France avec l'éditeur.
- Revoir le système de messages et de cercles, modération, signalement, blocage et contrôle des accès.

## V0.41 – Économie

- Registre de perles, objets et secrets côté serveur, transactions idempotentes, restauration et remboursement.
- Google Play Billing et StoreKit pour les achats intégrés selon les canaux retenus. Validation serveur ; les solde et achats simulés de la V0.38 ne deviennent pas des achats réels.
- Contrôler clarté du prix, conséquences des choix et achats d'indices. Ne pas induire le joueur en erreur sur une conquête ou garantir une fin payante. Mécaniques aléatoires payantes et tarifs à examiner avant activation.

## V0.42 – Éditorial et international

- Auditer les 21 personnages, images, texte, consentement, droits et classification.
- Définir un corpus de romance compatible avec les règles de chaque store. Si une édition web distincte est maintenue, elle doit rester indépendante des contenus interdits sur les stores.
- Traduction du jeu, des textes légaux, tarifs et assistance ; contrôle des marchés ouverts.
- Vérification des titres, portraits et droits de propriété intellectuelle, notamment les inspirations de personnes ou œuvres connues.

## V0.43 – Applications

- Choisir une intégration Android/iOS offrant un parcours réel (navigation, sauvegarde, achats, gestion des erreurs et accessibilité).
- Signatures, identification de paquet, tests internes, compte de revue, suppression de compte, fiches de confidentialité et classification.
- Vérifier les versions de SDK et les conditions des stores au moment de la soumission.

## V1.0 – Lancement

Recette de production isolée, validation des stores, monitoring et retour arrière. Aucun calendrier d'approbation garanti.

Références : https://developer.apple.com/app-store/review/guidelines/ ; https://support.google.com/googleplay/android-developer/answer/9878810 ; https://support.google.com/googleplay/android-developer/answer/9858738 ; https://support.google.com/googleplay/android-developer/answer/13327111
