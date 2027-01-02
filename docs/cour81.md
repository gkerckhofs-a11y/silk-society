# Silk Society · La Cour 0.81

## Parcours de lancement

Depuis Cour, rejoindre la Cour avec ou sans code de parrainage. Ouvrir La pyramide puis accepter l’ouverture du registre. Le profil de rencontre reste masqué. Les six correspondances scénarisées sont alors disponibles, de Tristan à Héloïse. Chaque cœur se gagne en trois réponses justes, avec un indice en cas d’erreur. Une conquête donne accès à l’étage suivant même si le rang du joueur reste inférieur. Les personnages sont distincts des membres et des 38 épisodes de la bibliothèque.

| Rang | Correspondant fictif | Rencontre | Prestige unique |
|---|---|---|---:|
| II | Tristan de Bréval | Le tricheur aux mains franches | 80 |
| III | Alma de Solange | La valse inachevée | 120 |
| IV | Gaspard de Lorne | Les étoiles menteuses | 160 |
| V | Diane de Sombreuil | Le camélia de minuit | 200 |
| VI | Sami d’Orsane | Le prince sans escorte | 260 |
| VII | Héloïse de Varenne | La reine aux deux sceaux | 320 |

Pour apparaître dans l’annuaire, choisir Participer aux échanges, puis publier son portrait. La correspondance est en pause par défaut. Choisir Ouverte pour échanger des attentions. Actualiser le registre pour recevoir les nouvelles réponses. Le numéro public remplace le nom du personnage. Le style est choisi par le membre et ne décrit pas ses préférences privées.

## Règles à observer en test

Les seuils provisoires sont 0, 200, 600, 900, 1 200, 1 500 et 1 800 points. Les conditions de conquêtes sont affichées dans la progression. Les titres sociaux sont indépendants des niveaux d’expérience et de l’influence historique du parrainage. Les 6 invitations rapportent 1 140 points en tout. Les 38 épisodes et 22 amours exceptionnels peuvent rapporter 1 070 points, soit un plafond théorique combiné de 2 210. Les rangs de prince et de souverain exigent un profil visible et dépendent du classement de la Maison. Trois princes et un souverain par Maison au maximum. Parmi les souverains de Maison, la couronne générale est recalculée selon le gain du mois UTC puis le Prestige et l’identifiant en cas d’égalité.

Chaque direction a son propre score. Un envoi en attente par sens. Trois attentions quotidiennes par cible et douze toutes cibles confondues. Un présent coûte de 3 à 250 perles de simulation, définitivement dépensées dès l’envoi réussi. Une erreur de transport impose de vérifier la commande en rouvrant la pyramide. Le refus ne rapporte rien. La cible peut proposer son amitié, faire patienter, arrêter ou donner son cœur. Les conquêtes acquises ne sont pas payées une seconde fois. Après sept jours, une cour inachevée perd deux points par jour écoulé et une conquête passée reste en souvenir. Les trente derniers cadeaux acceptés restent visibles dans les souvenirs, sans revente ni avantage de jeu. Aucun transfert de perles, aucune saisie libre dans les nouvelles missives.

## Recette et activation distincte

- La branche inclut la bêta 0.80. Consulter aussi [le protocole de test](beta80.md). L’inscription sociale et la participation à la mesure sont distinctes.
- Lancer les tests du dépôt avec npm test et npm run test:emulators. Les tests navigateur de parité exercent la Cour locale sur les deux paquets. Les appels du service sont testés avec Auth et Firestore émulés. Aucun compte réel requis.
- Le serveur HTTP Node 22 se trouve dans `server/court81`, point d’entrée `court81`. Il vérifie la session anonyme du membre de `court17`. Les origines admises sont silksociety.app et silk-society.web.app. Le site et Android attendent le service en europe-west1 dans le projet silk-society. Un déploiement Hosting seul ne fournit pas ce service. Avant publication, valider l’hébergement du service, son coût, ses droits, la notice et la conservation des données. Tester le chemin réseau sur deux appareils distincts avec des profils de recette.
- Aucun accès client direct aux registres `court81` et `complaints81`. Les opérateurs habilités examinent les signalements dans `complaints81` et utilisent `suspended40` pour les suspensions. Le blocage prend effet dans les deux sens et réutilise `blocks22`. Masquer un profil ne supprime pas les données. Prévoir l’effacement opérateur des liens chez les autres membres, des commandes, du registre et des éventuels signalements lors du traitement des demandes.
- Limite de conception de cette alpha privée, 100 registres par environnement, profils masqués compris. Le serveur lit l’ensemble des registres pour classer les membres et vérifier les relations. Prévoir des agrégats et une pagination avant extension. Les soldes fictifs et résultats des romans proviennent du client. Ne pas utiliser cette version pour de la monnaie réelle, un classement doté ou un concours. L’identité de la Cour reste liée à la session anonyme de l’appareil.
