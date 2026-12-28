# Silk Society — The Art of Seduction

Ce pilote V0.26 est indépendant du parcours V0.15. Les fichiers de jeu sont dans `public/pilot/`. Sur la branche du pilote, exécuter `python3 -m http.server 8080 --directory public` depuis la racine du dépôt puis ouvrir [la réception](http://localhost:8080/pilot/). Il n’y a aucune dépendance à installer dans le jeu.

## Recette Firebase sur smartphone

Le pilote peut être hébergé séparément, à la racine du site Firebase dédié. Le pilote propose un coffre privé, un tableau de résultats et une invitation pour collecter les résultats. Les 28 tenues comportent chacune une robe et un habit. Acheter une coupe débloque la seconde sans supplément. La coupe choisie et la coupe équipée restent distinctes jusqu’à la confirmation dans la fiche de la tenue.

### Publication depuis Google Cloud Shell

L’archive autonome contient les trois modules Web Firebase et les polices. Depuis une copie Git, exécuter au préalable `npm ci`, puis `mkdir -p public/pilot/vendor` et `cp node_modules/firebase/firebase-{app,auth,firestore}-compat.js public/pilot/vendor/` sous Bash. L’archive dispense de ces étapes.

Depuis la racine du paquet, exécuter `python3 deploy-pilot.py` dans le compte Google autorisé sur le projet `silk-society`. Le script vérifie la région de la base, préserve les règles déployées, ajoute le bloc du pilote et refuse de remplacer une autre application déjà publiée. Il ne demande aucune activation de facturation. Si la connexion anonyme n’a pas été initialisée et que Google refuse son activation, ouvrir Authentication dans la console du projet, commencer la configuration, activer Anonyme et E-mail avec mot de passe et relancer le script.

### Après publication

- Copier **le lien testeur complet**, y compris la partie commençant par `#test=`. Le partager uniquement avec les testeurs adultes. L’adresse sans invitation permet de jouer sans envoi. Les ressources graphiques du site restent accessibles sur le Web.
- La première entrée propose de participer ou jouer sans transmettre. Chaque profil participant reçoit une référence aléatoire. Le prénom, le portrait et le texte du récit ne sont pas inclus dans les résultats. Le consentement s’arrête dans Réglages. Pour une suppression, utiliser la référence dans la collection `silkResults` et retirer les tentatives concernées en console.
- Ouvrir la page `/resultats.html` du site déployé. Dans la [console Firestore](https://console.firebase.google.com/project/silk-society/firestore/databases/-default-/data/~2FsilkConfig~2Fpilot16), lire en privé le champ `readerKey` du document `silkConfig/pilot16`. Coller sa valeur dans le tableau sur votre appareil de confiance. Ne jamais partager ce champ avec les testeurs. Fermer l’accès sur les appareils partagés.
- Faire une partie courte puis vérifier dans la régie l’apparition du profil et sa dernière scène. Actualiser pour récupérer les changements. Chaque relecture crée une ligne. Le temps actif est estimé sur les scènes visibles avec un plafond de 90 secondes entre deux gestes. Les achats précédant la première invitation sont rattachés à la tentative suivante. Les symboles + et − du parcours indiquent une action testée réussie ou manquée.
- Les avis sont facultatifs. Les résultats sont déclaratifs. Une partie en cours peut être en pause. Le questionnaire se trouve dans l’épilogue. L’export CSV porte sur les lignes filtrées. Le tableau et la sauvegarde de jeu sont indépendants. Le suivi reste associé au profil du navigateur et à son invitation. La reprise sur un autre navigateur passe par le coffre facultatif.
- Passer `active` à faux dans la configuration à la fin de la campagne, exporter les résultats, puis supprimer les données de test devenues inutiles. Une nouvelle valeur aléatoire de 32 caractères hexadécimaux dans `readerKey` révoque les anciens lecteurs. Le pilote ne fixe aucune date de purge automatique.

### Tests des règles

Le bloc dans `pilot-additions.rules` complète les règles Firestore existantes. Pour tester localement, écrire dans un répertoire temporaire le résultat de `merge_rules` de `deploy-pilot.py` appliqué aux règles de base et au bloc du pilote. Le configurer comme fichier de règles pour les émulateurs. Utiliser uniquement le projet de démonstration `demo-silk-society`, avec Firestore sur le port 8787 et Auth sur 9099. Les commandes `node tests/pilot-rules-test.cjs` et `node tests/pilot-integration.cjs public/pilot` créent des comptes et des résultats sur les émulateurs. Le premier vérifie les autorisations, le second exécute une aventure via le SDK. Ne pas remplacer les règles du projet en ligne par les règles du dépôt sans le bloc du pilote.

## Préparer une partie

1. Choisir une Maison et un portrait. Entrer le prénom puis sélectionner un tempérament ou répartir manuellement six points. Le total initial est de 27, soit six talents à 3, trois points de Maison et six points au choix. Le registre se signe une seule fois par profil.
2. Choisir une invitation dans la Bibliothèque. Six aventures sont offertes dès la création du profil. Cécilia vous écrit après une première conquête. Pour retrouver le premier essai, prendre Ravenshade et Tentateur puis répondre à Eleanor.
3. Dépenser ou garder les 100 perles du testament. Pour comparer à budget constant, la tenue bleu nuit, le monocle et la carte céleste valent 95 perles en tout. Les autres invitations et le prologue restent disponibles sans achat. Une tenue et un accessoire agissent à la fois sur les talents. Les portraits restent fixes.
4. Essayer de résoudre le mystère et de conquérir le cœur. Le pourcentage indique la chance d’accomplir un geste. La réaction dépend aussi de la situation. Un tirage en cours reste figé après un changement de tenue. Le Cabinet du Destin permet un recours par échec et deux recours payés en perles par lecture.
5. Le Carnet regroupe indices, décisions et fins par aventure. Rejouer renouvelle les objets d’histoire acquis, préserve les souvenirs et les gains uniques déjà crédités. Le Registre des Ombres peut éclairer le dénouement d’Arthur. Les récompenses d’une romance restent identiques avec le fondu au matin.

## Recette sur téléphone

- Tester une première lecture sans assistance. Noter à quel moment la personne a compris un goût de son interlocuteur et si elle distingue le succès de l’action du succès amoureux.
- Fermer puis rouvrir le jeu avant de retourner une carte, puis après un échec. Contrôler la stabilité de la carte, le montant proposé et l’absence de double débit en revenant de la boutique.
- Sous Boutique, Perles, confirmer un écrin fictif puis consulter les opérations. Comparer les talents avant et après avoir rangé un objet dans le Boudoir.
- Dans les réglages, tester un deuxième profil puis retrouver le premier. La sauvegarde est locale au navigateur et à l’adresse de jeu. Le fichier autonome et le lien privé ont des sauvegardes distinctes. Effacer les données du navigateur supprime ces parties.
- Noter la durée de lecture réelle, les écarts de difficulté, les passages difficiles à suivre et le désir de rejouer. Les parcours simulés ne mesurent pas ces aspects.

## Tests reproductibles

Avec Node.js 18 ou plus récent, lancer depuis la racine du dépôt les commandes suivantes.

```sh
node tests/pilot.cjs public/pilot
node tests/interface.cjs public/pilot
```

Le premier test exerce les règles, des routes gratuites vers les dix dénouements, le parcours de référence et 720 parties pseudo-aléatoires. Le second contrôle la création, les emplacements de sauvegarde, les achats, les reprises et les références d’images avec un DOM simulé. Il reste nécessaire d’observer la mise en page dans un navigateur.

## Architecture et limites du pilote

- `game.js` gère les talents, les tirages, la progression, les récompenses uniques et les achats. `eleanor.js` et `arthur.js` définissent les scènes conditionnelles. `ui.js` assure les interactions, le rendu et les trois sauvegardes sous `silk.season16.v1`.
- Les illustrations sont livrées en WebP et les polices sont locales. Les licences de Lato et Playfair Display figurent dans `assets`.
- Les envois Firebase concernent uniquement les résultats de la campagne. Les paiements, la publication sur les stores et le réseau social restent hors de ce pilote. Les soldes et les horloges locales ne conviennent pas aux achats réels. Seuls les premiers rangs sont accessibles avec deux cœurs au catalogue.

## Pilote V0.21

- **Mon compte et mes sauvegardes** se trouve sur l’accueil et dans les préférences. L’inscription est facultative. Le mot de passe doit comporter au moins dix caractères. Une seule copie manuelle par compte dans vault21. Confirmer la date de sauvegarde avant de quitter. Une nouvelle sauvegarde remplace celle du même compte après confirmation. Le coffre se ferme au rechargement. Une restauration utilise une place locale libre. Après déconnexion, le personnage reste sur l’appareil.
- Les objets, récits, XP, perles, album et courriers suivent le personnage. Le réseau de la Cour, les sondages, les identifiants de mesure et le consentement restent sur le navigateur. Sur un autre appareil, la participation constitue un nouveau profil de test. Utiliser le lien complet pour pouvoir consentir à nouveau.
- Dans la Cour, « Parrainer un testeur adulte » combine le lien de test et le parrainage. La lettre ordinaire ne contient pas la clé du test. La personne invitée doit rejoindre la Cour. Envoyer les invitations de test en privé.
- La régie mesure les retours à J+1, 7 et 30 après la première visite consentie enregistrée depuis cette version, tous profils ou profils des parties filtrées. Le jour cible doit être terminé à Bruxelles. Un profil revenu exactement ce jour compte une fois. Le nombre de packs par jour vient de visits21. La suppression des résultats d’un profil implique aussi ses documents visits21. Les droits de lecteur ne donnent pas accès au coffre.
- Les mesures sont déclaratives et peuvent être incomplètes en cas de perte réseau. Les profils ne sont pas des personnes uniques. La pause de sept jours mesure la dernière mise à jour de la tentative. Le CSV contient les tentatives, les visites restent agrégées à l’écran. Aucun paiement réel.

## V0.22 · Cercles privés

Dans Cour, rejoindre la Cour puis ouvrir Mon cercle privé. Pour la démo, créer trois personnages dans trois places du même navigateur et faire entrer chacun à la Cour. En ligne, utiliser trois sessions Firebase indépendantes. Les identités sociales sont anonymes et liées au navigateur. Le coffre conserve le personnage, sans transférer ses droits de membre.

1. A et C fondent chacun un cercle. Dans Allégeance, A propose sa protection à B. B actualise ses invitations et accepte.
2. A publie au Salon et écrit à B via Missives. Vérifier depuis B puis C. Les 50 derniers messages du Salon sont visibles des membres actuels, y compris les nouveaux. Une missive exige deux membres actuels du même cercle. Quitter ferme les accès, sans effacer les messages déjà lus ou conservés. Une réadmission peut rouvrir l’historique.
3. C invite B. B peut examiner et accepter cette offre sans accord de A. Le parrain dans court17 reste inchangé. Le premier transfert est libre. Les suivants exigent 30 jours écoulés depuis la dernière entrée. Quitter immédiatement reste possible. Les protégés restent sur place sans protecteur actif si leur protecteur part. L’influence est actualisée à la synchronisation de la Cour, les anciens profils sans serment gardent le lien historique jusqu’à leur première entrée.
4. Bloquer interdit les missives dans les deux sens et masque localement les publications de la personne bloquée. Les signalements déposent une référence dans reports22 pour revue manuelle dans la console. Prévoir une procédure de modération et de suppression avant toute ouverture publique. Les messages ne sont pas chiffrés de bout en bout.
5. Le Salon et la conversation ouverte sont actualisés en direct sur Firebase. Utiliser Actualiser pour les invitations. Aucune notification hors de l’application. La démo locale partage le stockage du navigateur et ne fournit aucune isolation réelle des comptes. Ne pas y inscrire de données personnelles.

Tests depuis la racine avec node tests/circles.cjs, puis node tests/privacy.cjs dans les émulateurs du projet démo uniquement. Déployer le site avec les nouvelles règles du pilote.

## V0.23 · La Bibliothèque interdite

La nouvelle bannière de bal masqué apparaît à la première entrée. Pour les profils déjà créés, le portrait du comte dans Bibliothèque ouvre la collection. Le Livre des absents est un récit original inspiré du roman Dracula de Bram Stoker (1897). L’accès est gratuit pour le pilote.

Neuf scènes et un détour facultatif, cinq issues. La soif commence à 20, le seuil dangereux est 75. Résoudre le pacte et conquérir le cœur sont deux objectifs distincts. Le portrait du comte, les lettres, le carnet et les récompenses suivent les règles de la saison. Le bonus social lié aux récits terminés reste plafonné à deux aventures. La régie reconnaît le code D après installation des règles. Exécuter node tests/dracula.cjs et node tests/interface.cjs public/pilot pour la recette.

## V0.24 · Bond Street

Balayez les tenues ou utilisez les flèches et les raccourcis N1 à N8. Une tenue est offerte. L’essayage reste libre à tous les niveaux. Les 27 autres modèles coûtent de 25 à 320 perles. Les huit modèles historiques restent disponibles dès le niveau 1. Les achats de perles restent fictifs.

Les 22 accessoires, 15 bijoux et 16 parfums ont des emplacements distincts par rayon. Les bonus s’ajoutent à ceux de la tenue avec un plafond de 10 par talent. Cinq curiosités servent en aventure.

Après la première fin de chaque aventure, chaque autre fin découverte pour la première fois rapporte 50 XP. Les fins alternatives des anciennes sauvegardes sont créditées une seule fois à la reprise. Le niveau 8 demande 1 750 XP cumulés. Test du catalogue et des récompenses avec `node tests/bond-street.cjs`.

## V0.25 · La Cinquième Note

Après une première fin 4 ou 5 avec Eleanor, Arthur ou Dracula, une lettre de Lady Cécilia Vale apparaît dans l’épilogue et sa carte rejoint les invitations. Les profils ayant déjà un cœur y accèdent aussi. Le rossignol et les trois lettres prolongent la rencontre. Les trophées antérieurs sont prêtés sans être consommés.

Le tableau de résultats utilise les parties des volontaires. Le dénominateur compte les identifiants de participation ayant enregistré leur toute première conquête principale à partir de cette version. Le numérateur compte parmi eux les profils ayant démarré Cécilia, en dédoublonnant les relectures. Les fins et les cœurs sont aussi dédoublonnés. Il n’y a pas de fenêtre temporelle fixe. Les anciens profils déjà victorieux, les parties hors collecte et les simples ouvertures de la lettre ne mesurent pas cette transition.

Pour les prochaines histoires, conserver les sept serrures et les mêmes règles de tarot. Vérifier les lieux de départ et d’arrivée, les indices réellement obtenus, la propriété des objets, la différence entre victoire narrative et sentimentale, et les effets d’un refus. Garder les identifiants de scènes stables pour les sauvegardes. Une partie déjà enregistrée conserve ses souvenirs et son historique tels que lus.

## V0.26 · Les grands séducteurs

Dans la Bibliothèque, la collection offre trois voyages indépendants avec le même profil. Edmond Dantès vous reçoit à Marseille dans *Le Prix d’un dimanche*. Heathcliff vous écrit du Yorkshire dans *La Chambre au levant*. Giacomo Casanova vous défie au carnaval dans *Le Pari de Venise* (expert). Ces variations romanesques se déroulent à des époques différentes. L’album réunit sept aventures et trois invitations mensuelles.

Chaque nouveau récit comporte quinze scènes possibles, sept serrures et cinq issues. Les souvenirs de conquête ouvrent des choix supplémentaires. Aucun achat ni recours au Cabinet du Destin n’est indispensable. Les résultats des volontaires distinguent les trois récits. Le tableau est réservé à l’organisateur. Les achats sont simulés.

Depuis la racine du dépôt, exécuter `node tests/legends.cjs` pour parcourir les fins avec les six Maisons, vérifier les objets et simuler mille itinéraires par aventure. Ces simulations vérifient le fonctionnement. Pour évaluer la difficulté, demander aux testeurs quel détail a changé leur décision et à quel moment ils ont compris pourquoi ils avaient gagné ou perdu le cœur.
