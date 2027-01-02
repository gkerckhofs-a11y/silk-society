# Silk Society · Bêta privée 0.80

## Préparer le test

L’accès public au jeu reste ouvert. Seule la participation à l’étude est sur invitation. Le protocole est indépendant de l’ancienne étude par lien de test. Utiliser une adresse sans fragment de test. Les deux appareils d’une même personne ne partagent pas son inscription.

1. Confirmer le responsable de l’étude, le contact d’effacement, la notice et le calendrier de purge avant le recrutement. La lecture de certaines histoires peut révéler des préférences intimes. Les données sont pseudonymes. Aucun résultat de test ne prouve un paiement.
2. Examiner les différences de règles Firestore par rapport à celles en service. Déployer séparément les règles validées de `config/firestore.rules` sur le projet pilote avant de distribuer les invitations. La publication Hosting seule ne le fait pas.
3. Vérifier l’authentification anonyme pour les participantes et l’authentification par adresse vérifiée pour le coffre. Pour chaque administrateur désigné, relever l’UID Firebase Auth de son compte vérifié. Dans Firestore, créer depuis la console de confiance le document `betaAdmins80/{UID}` avec le champ booléen `active` à vrai. **Seule la valeur booléenne vraie accorde le rôle. Passer à faux ou supprimer le document pour révoquer l’accès.** Ne pas accorder le rôle à un compte partagé.
4. Après validation des deux paquets et de la parité, publier le site si autorisé. Conserver Android en test interne. Tester une invitation sur un profil de recette, vérifier le retour dans le tableau et se retirer avant la première vague.

## Utiliser le tableau

Ouvrir le coffre, se connecter, fermer le coffre en restant connecté. Depuis l’accueil ou les préférences, choisir **Bêta privée → Tableau de bord · équipe**. Créer une invitation par personne. Le code est utilisable une seule fois pendant 14 jours. Seuls les codes encore libres figurent dans la liste. Une révocation annule un code inutilisé.

Pour participer, ouvrir **Bêta privée**, saisir le code et donner son accord explicite. Pour observer le démarrage, rejoindre avant de créer le personnage. Le suivi concerne le profil sélectionné sur cet appareil pendant 30 jours. Jouer sur un autre profil suspend le suivi. Utiliser **Avis ou bug** pour joindre le dernier écran et, en lecture, la scène au commentaire. Ne pas saisir de coordonnées. Après deux épisodes distincts terminés, le bilan propose sept notes facultatives.

Les achats de la boutique sont fictifs. Distinguer une ouverture de fiche, une confirmation simulée et l’intention déclarée au questionnaire. Les crédits et primes ne diminuent pas les dépenses comptées. Les résultats décrivent les actions déclarées par le client.

## Lire les résultats

Utiliser **Actualiser** après synchronisation. Les données en attente sont locales. Revenir sur le même navigateur et le même profil, puis utiliser **Synchroniser** si nécessaire. Une participation compte une fois par jour UTC. J+1 et J+7 excluent les journées en cours. Les créations concernent les profils initialement sans personnage. La complétion de la première aventure est rapportée aux personnes qui ont ouvert un épisode. L’ouverture d’une aventure déjà en cours compte également.

Chaque cœur compte ses lectrices distinctes. Les épisodes terminés comptent une fois par épisode et par participation. Une dernière scène inchangée depuis au moins 24 h dans un épisode inachevé indique une pause possible. Une absence de synchronisation peut produire le même signal. La popularité observée dépend aussi de l’accessibilité des personnages.

## Retrait et clôture

Dans **Bêta privée**, choisir **Quitter la bêta** et confirmer en ligne avant de vider le stockage du navigateur. Vérifier la confirmation de suppression. Les sauvegardes du personnage ne sont pas supprimées. Une perte de l’appareil ou de la session anonyme nécessite une intervention de l’équipe, à partir du code d’origine traité confidentiellement.

Les données expirées sont exclues des statistiques. La suppression distante après expiration est manuelle. Contrôler chaque jour **Nettoyer les expirations** et effectuer un dernier nettoyage après la dernière expiration. Révoquer les codes inutilisés à la clôture. Les copies locales expirées sont retirées au prochain démarrage. Aucun export nominatif n’est prévu.
