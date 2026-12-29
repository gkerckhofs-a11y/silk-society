# Silk Society — The Art of Seduction

Ce pilote V0.38 est indépendant du parcours V0.15. Les fichiers de jeu sont dans `public/pilot/`. Sur la branche du pilote, exécuter `python3 -m http.server 8080 --directory public` depuis la racine du dépôt puis ouvrir [la réception](http://localhost:8080/pilot/). Il n’y a aucune dépendance à installer dans le jeu.

## V0.38 · Carnet, registre, compte et ordre des rencontres

Le site de test privé utilise le même coffre facultatif que le pilote Firebase. Le fichier autonome est hors ligne. Il contient les mentions propres à cette édition et ne collecte aucun identifiant de connexion. Il permet de tester les 21 aventures et le classement.

### Carnet et archives

Le bouton Carnet ouvre la partie en cours. Son en-tête indique le portrait, le nom et le titre. La scène et les scores précèdent les quatre rubriques Indices, Secrets, Décisions et Fins. Notre lien donne le détail des serrures. Le bouton de reprise nomme le personnage.

Archives réunit seulement les aventures commencées par ce profil. La recherche par nom, titre ou lieu apparaît dès cinq aventures. Lire le carnet d’une autre rencontre ne change pas la partie active. Retour au carnet actif revient à celle-ci. Le bouton Reprendre passe à la partie choisie. En l’absence de partie active, le joueur peut consulter les archives des aventures terminées ou découvrir un autre cœur.

Le jeu conserve une lecture par personnage. Recommencer volontairement remplace le parcours de décisions et la scène de cette lecture. Les indices acquis, les secrets et les fins déjà obtenues restent consultables. Le site et l’édition autonome ont chacun leur stockage local.

### Parcours de sauvegarde

Après la signature, le profil local existe déjà. Créer un compte demande une adresse e-mail, deux saisies concordantes du mot de passe, la confirmation de lecture de la notice, la confirmation de majorité et l’accord explicite de sauvegarde. Ces contrôles sont indépendants. Le bouton d’affichage fonctionne uniquement sur les champs saisis. La commande « Mot de passe oublié ? » demande un lien par e-mail. Le jeu n’envoie pas l’ancien mot de passe.

Le compte et sa copie sont créés en deux opérations. Un échec de la copie après création du compte est signalé distinctement. Le contenu de la copie inclut la version de notice, sa langue, les confirmations et leur date. Toute mise à jour ultérieure est manuelle. Révision et horodatage évitent de remplacer une copie modifiée ailleurs. Une restauration utilise une place libre. La session Firebase du coffre, distincte de l’étude facultative, est en mémoire. Un changement manuel de profil, le rechargement et la déconnexion ferment le coffre. Éviter d’ouvrir les nouvelles sauvegardes dans un ancien pilote.

### Rencontres

Le choix facultatif du genre du personnage apparaît avec le portrait et dans le Boudoir. La priorité s’applique à l’affiche de l’accueil, aux invitations mensuelles, aux premières rencontres et au catalogue. Le filtre explicite reste prioritaire et la partie en cours se reprend quel que soit le filtre. Les anciens profils sans genre gardent l’ordre précédent. Aucun genre n’est déduit du visage ou de la tenue.

### Contrôles et périmètre

- `node tests/carnet38.cjs public/pilot` couvre le carnet vide, la fin de partie, les archives, le retour au carnet actif, les quatre rubriques, la reprise, le rechargement et deux profils indépendants.
- `node tests/coffre38.cjs public/pilot` simule la création, la copie, le chargement sur un autre navigateur, un conflit, le retrait du consentement, la suppression, la réinitialisation et un incident après l’inscription. Ce test n’envoie pas d’e-mail et ne valide pas les règles du serveur distant.
- `node tests/galerie38.cjs public/pilot` vérifie les trois profils, les filtres et deux ans de rencontres mensuelles.
- Les notices de test FR et EN sont dans `public/pilot/mentions.js`. L’éditeur et le responsable du traitement sont Le Ludificateur, Guillaume Kerckhofs. Les textes concernent un test gratuit destiné aux adultes en Belgique et en France. L’anglais est une traduction. Les autres marchés et une éventuelle vente demandent une nouvelle revue. Avant diffusion publique, confirmer les coordonnées contractuelles et le téléphone de l’hébergeur retenu, les délais de conservation de l’étude et de la Cour et les dispositifs de protection des publics selon le contenu distribué.
- Le stockage de compte repose sur les règles de la collection `vault21` du pilote. L’attestation de lecture est conservée dans la copie et relève du client. Ce pilote ne met pas en place de vérification documentaire de l’âge ni de registre de preuve indépendant.

## V0.37 · Les enjeux de la première rencontre

Le carnet du dossier Audit réunit les textes et choix d’ouverture des 21 aventures. Le lecteur peut les consulter sans réinitialiser sa tentative. La relecture porte sur le rôle du joueur, l’occasion de se rapprocher et la raison d’agir maintenant. Les indices décisifs restent dans la suite du récit.

- Merteuil explique le rapprochement de deux phrases, le scandale des dix louis et la menace de l’imprimeur. Le désir qu’elle exprime reste sincère.
- Seize autres premières scènes sont ajustées. Celles d’Adrien, Louise, Sade et Sorel restent inchangées. Chez Esmeralda, Lazare, Othello et Adèle, le texte du deuxième tableau tient compte des révélations avancées.
- Les présentations de Merteuil, Casanova, Julian, Esmeralda et Noor ont été revues. Les 80 choix initiaux, leurs effets et les règles de progression sont conservés.
- Depuis la racine, lancer `node tests/ouvertures37.cjs public/pilot` et `node tests/ouvertures37.cjs Silk-Society.html`. Le test ouvre les 21 fiches et les 21 invitations, contrôle les textes avant les premiers choix et reprend Merteuil après rechargement. La comparaison éditoriale entre les deux versions a aussi porté sur 21 parcours de référence, soit 298 scènes.
- La signature du registre crée un profil local. Seul le pilote configuré avec Firebase charge le coffre optionnel. En V0.37, le site de test et l’édition autonome fonctionnaient avec le seul stockage du navigateur.

## V0.36 · Nemo, Adèle et Othello

Le catalogue réunit 21 cœurs, dont 20 accessibles immédiatement. Lady Cécilia s’ouvre après la première conquête. Les trois nouvelles aventures proposent chacune 15 scènes, 7 serrures et 5 fins. Les trois personnages font partie de la rotation des invitations du mois. Leur correspondance comporte 3 lettres chacun, en plus de la lettre intime conservée dans le carnet.

- T · Le capitaine Nemo, 4/5. Création libre d’après le capitaine de Jules Verne. La danse à l’orgue et les deux secousses du cordon font écho à la solitude de Nemo.
- A · Adèle Baptiste, 2/5. Personnage original. Écouter les couturières aide à comprendre ce qu’Adèle attend de sa première matinée libre.
- O · Othello, 3/5. Création libre d’après le personnage de William Shakespeare. Aux côtés du général, le joueur est un artiste qui découpe des silhouettes. Le désir de tenir un rôle sur scène donne un tout autre sens à sa crainte de paraître en public.

La V0.36 compte 100 intuitions offertes, 100 confidences, 100 révélations et 21 lettres intimes. Les 221 textes déblocables restent dans le profil après l’épilogue. Un achat consomme uniquement des perles simulées et ne garantit aucune fin. Le mode discret conserve les mêmes choix et les mêmes chances. Les scènes privées et les variantes du soir peuvent être masquées. Les trois cadeaux sont le sextant miniature, la broche en forme de gardénia et le lion ailé de Murano.

Le site privé Silk Society et les fichiers de lecture utilisent le stockage du navigateur. Les profils ne sont pas transmis entre le site et les fichiers. Le site conserve la clé de la version hébergée précédente. La Cour du site fonctionne entre des profils du même navigateur. Le code de l’installation Firebase distincte et ses tests sur émulateur sont inclus dans le dossier. Pour cette installation le plafond trimestriel est de 445 points, soit trois bals de 20 points, 63 réponses de 5 points et 14 gazettes de 5 points.

### Vérifications de la V0.36

Depuis la racine du dossier, exécuter `node tests/nemo.cjs`, `node tests/othello.cjs` et `node tests/adele.cjs`. Les contrôles transversaux sont dans `tests/secrets35.cjs`, `tests/aides34.cjs`, `tests/portraits.cjs`, `tests/conquetes.cjs` et `tests/navigation.cjs`. Les résultats du banc de simulation sont dans `Audit/experience-V036.json` et `Audit/difficulte-V036.json`. Le jeu complet est accompagné de 17 lectures autonomes.

Le test de départ sans dépense simule 1 800 lectures par personnage. Les 36 combinaisons de Maison et de profil sont testées 50 fois. À chaque choix ordinaire, le modèle s’écarte de l’itinéraire de référence dans 25 % des cas si une alternative est disponible, évite l’amitié explicite et choisit la meilleure fin disponible. Ces mesures servent uniquement à comparer des scénarios simulés. Elles ne prédisent pas les résultats des joueurs.

| Rencontre | Cœurs gagnés | Proportion simulée |
| --- | ---: | ---: |
| Adèle | 1 158 sur 1 800 | 64,3 % |
| Othello | 976 sur 1 800 | 54,2 % |
| Nemo | 776 sur 1 800 | 43,1 % |

Les notes ci-dessous documentent les versions antérieures et les modalités d’hébergement du pilote.

## V0.35 · Le carnet de secrets

La difficulté amoureuse est fixe. La rubrique « Choisir son défi » du guide et le fichier Audit/niveaux-V034.csv recensent le classement actuel. Les chapitres des anciennes versions ci-dessous décrivent leurs niveaux au moment de leur sortie. Aucune condition de victoire ordinaire ni aucun seuil de tarot n’a été relevé. Cécilia accepte les souvenirs des 17 autres conquêtes.

Le jeu complet et les 14 lectures autonomes proposent les mêmes aides sur les scènes communes. Les sauvegardes demeurent propres à chaque édition.

- Les 18 personnages disposent de 83 scènes avec intuition offerte, 83 confidences à 20 perles et 83 révélations à 30 perles. Les 18 lettres intimes à 50 perles portent le catalogue à 184 textes déblocables. Les perles sont simulées, avec confirmation et contrôle du solde. Les prix proviennent de prix35.
- Les confidences dépendent des scènes visitées. Le jeu présente la même offre pour deux parcours au même passage, quel que soit le dénouement accessible. Le texte peut varier pour respecter une amitié. Les variantes d’une même confidence sont incluses. Une tentative autorise plusieurs acquisitions distinctes. Un texte acquis sur le profil ne peut pas être facturé deux fois.
- Une révélation s’ouvre après l’épilogue d’une lecture passée par cette scène. La première acquisition fixe le titre du passage et le choix du joueur dans son carnet. La lettre intime devient accessible dès le début de la rencontre. Aucune découverte ne modifie les jauges, les serrures, le tarot, les scores ni les fins.
- Le carnet du profil conserve les anciennes confidences dans conseils34. Les champs titres35, souvenirs35, revelations35 et lettres35 mémorisent localement les nouvelles acquisitions et les scènes vécues. Ils suivent l’export privé du profil. La régie ne reçoit ni les lettres ni les citations du carnet.
- La recherche de parcours chemin34 est réservée à la reprise gratuite après le dénouement. La vérification explore au plus 60 scènes par essai et peut donc ne pas détecter une voie possible. Elle ne sert jamais à déterminer la disponibilité des indices.
- En cas d’échec, la reprise gratuite vise la dernière décision pour laquelle une autre réponse ouvre encore une voie vers l’amour. Les sentiments, le temps, les objets d’aventure utilisés et les indices de cette lecture reviennent à l’étape choisie. Le compte conserve les dépenses, les cartes résolues, les récompenses déjà versées et les fins découvertes. Les limites posées au jeu de rôles sont conservées. Aucune reprise suggérée après demande explicite d’amitié signalée par le scénario.
- La reprise peut donner la fin 4, avec son texte, ses récompenses et son portrait. La fin 5 demande une lecture sans seconde chance. Relire un indice ou reprendre une sauvegarde ne bloque pas la fin 5.
- Les sauvegardes antérieures restent lisibles. Seuls les choix effectués avec la V0.34 ont des points de reprise. Sur le Web, une mise à jour conserve le stockage de la même origine. Un nouveau fichier local peut ouvrir un stockage distinct.

### Contrôles de la V0.35

Exécuter depuis la racine du dossier.

```bash
node tests/aides34.cjs
node tests/secrets35.cjs
node tests/navigation.cjs public/pilot
node tests/experience.cjs > experience-controle.json
```

Les résultats de référence de la V0.34 sont conservés dans Audit/Experience-V034.html, consultable hors ligne. Audit/Experience.md et Audit/experience.json détaillent les hypothèses, les huit variantes et les effectifs. L’étude isole les talents et les objets en excluant indices et reprises. L’audit V0.33, les anciens libellés, les parcours sans aides et la liste des blocages restent disponibles pour comparaison. La régie existante conserve le total des dépenses en perles sur invitation consentie. Elle n’isole pas encore l’effet de chaque type d’aide sur la fidélité.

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

Le bloc dans `pilot-additions.rules` complète les règles Firestore existantes. Pour tester localement, écrire dans un répertoire temporaire le résultat de `merge_rules` de `deploy-pilot.py` appliqué aux règles de base et au bloc du pilote. Le configurer comme fichier de règles pour les émulateurs. Utiliser uniquement le projet de démonstration `demo-silk-society`, avec Firestore sur le port 8787 et Auth sur 9099. Les commandes `node tests/pilot-rules-test.cjs` et `node tests/pilot-integration.cjs public/pilot` créent des comptes et des résultats sur les émulateurs. Le premier vérifie les autorisations, le second exécute les huit aventures via le SDK. Ne pas remplacer les règles du projet en ligne par les règles du dépôt sans le bloc du pilote.

## Préparer une partie

1. Choisir une Maison et un portrait. Entrer le prénom puis sélectionner un tempérament ou répartir manuellement six points. Le total initial est de 27, soit six talents à 3, trois points de Maison et six points au choix. Le registre se signe une seule fois par profil.
2. Choisir une invitation sur l’accueil ou dans Séduire. Treize aventures sont offertes dès la création du profil. Cécilia vous écrit après une première conquête. Pour retrouver le premier essai, prendre Ravenshade et Tentateur puis répondre à Eleanor.
3. Dépenser ou garder les 100 perles du testament. Pour comparer à budget constant, la tenue bleu nuit, le monocle et la carte céleste valent 95 perles en tout. Les autres invitations et le prologue restent disponibles sans achat. Une tenue, un accessoire, un bijou et un parfum peuvent agir ensemble sur les talents. Les portraits restent fixes.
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

Le premier test exerce les règles, des parcours gratuits vers les dix dénouements d’Eleanor et d’Arthur, le parcours de référence et 720 parties pseudo-aléatoires. Le second contrôle la création, les emplacements de sauvegarde, les achats, les reprises et les références d’images avec un DOM simulé. Il reste nécessaire d’observer la mise en page dans un navigateur.

## Architecture et limites du pilote

- `game.js` gère les talents, les tirages, la progression, les récompenses uniques et les achats. `eleanor.js` et `arthur.js` définissent les scènes conditionnelles. `ui.js` assure les interactions, le rendu et les trois sauvegardes sous `silk.season16.v1`.
- Les illustrations sont livrées en WebP et les polices sont locales. Les licences de Lato et Playfair Display figurent dans `assets`.
- Le coffre, la Cour et les tests volontaires utilisent des espaces distincts sur Firebase. Les achats restent simulés. Les soldes et les horloges locales ne conviennent pas aux achats réels.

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

Dans la Bibliothèque, la collection offre trois voyages indépendants avec le même profil. Edmond Dantès vous reçoit à Marseille dans *Le Prix d’un dimanche*. Heathcliff vous écrit du Yorkshire dans *La Chambre au levant*. Giacomo Casanova vous défie dans *Le Pari de Venise* (expert). L’album réunit sept aventures et trois invitations mensuelles.

Chaque nouveau récit comporte quinze scènes possibles, sept serrures et cinq issues. Les souvenirs de conquête ouvrent des choix supplémentaires. Aucun achat ni recours au Cabinet du Destin n’est indispensable. Les résultats des volontaires distinguent les trois récits. Le tableau est réservé à l’organisateur. Les achats sont simulés.

Depuis la racine du dépôt, exécuter `node tests/legends.cjs` pour parcourir les fins avec les six Maisons, vérifier les objets et simuler mille itinéraires par aventure. Ces simulations vérifient le fonctionnement. Pour évaluer la difficulté, demander aux testeurs quel détail a changé leur décision et à quel moment ils ont compris pourquoi ils avaient gagné ou perdu le cœur.

## V0.27 · Esmeralda

L’invitation d’Esmeralda ouvre *Le deuxième nom* depuis la Bibliothèque. **Cœurs de légende** réunit désormais les quatre voyages à Paris, Marseille, Venise et dans le Yorkshire. Les lectures en cours gardent la priorité dans la collection. Le prénom du personnage reste celui du registre. Les anciens profils conservent leur progression et les onze cœurs de l’album incluent les trois rencontres mensuelles.

Les huit aventures se déroulent au XIXᵉ siècle. Les invitations vous mènent dans le Yorkshire en 1801, à Londres et dans les Carpates en 1817, à Venise en 1836, à Marseille en 1838 et à Paris en 1848. *Le Pari de Venise* transpose librement le personnage de Casanova au XIXᵉ siècle. Le bal masqué privé se tient chez la comtesse Ottavia. Cette fiction ne retrace pas sa vie historique.

À Paris, Esmeralda a 24 ans et vous invite au bal des Fous. Cette fiction pour adultes transpose librement le motif des lettres de buis du roman de Victor Hugo. La scène des lettres figure dans [Notre-Dame de Paris, édition de 1844, p. 237](https://fr.wikisource.org/wiki/Page:Hugo_-_Notre-Dame_de_Paris,_1844.djvu/299).

Les cinq dénouements et les sept serrures sont accessibles sans paiement. Le passage direct à l’épilogue préserve le dénouement et le cadeau. Une fin d’amour ouvre le courrier d’Esmeralda et donne le tambourin, un accessoire à équiper dans le Boudoir pour gagner un point en Charme et un en Audace. Son ruban peut être prêté à Cécilia. Si vous possédez plusieurs souvenirs, équipez celui que vous voulez lui prêter. Les trois lettres suivent le calendrier habituel. Le catalogue de Bond Street reste inchangé.

La régie reconnaît le code S et les scènes S00 à S14. Les résultats des volontaires contiennent les codes des choix, sans le prénom ni le texte de la fin. La sauvegarde privée facultative conserve le prénom et les souvenirs. Le paquet inclut les règles adaptées aux résultats et aux demandes de conseil.

Pour rejouer les contrôles du récit et de son intégration, exécuter depuis la racine du paquet les commandes suivantes.

```sh
node tests/esmeralda.cjs
node tests/interface.cjs public/pilot
node tests/season.cjs
node tests/bond-street.cjs public/pilot
```

## V0.28 · Accueil et navigation

Avant de signer le registre, le bouton « Découvrir les 8 histoires » ouvre les présentations des huit personnages. Le choix d’une histoire accessible mène à son invitation après la création du personnage.

L’accueil propose de continuer la dernière lecture inachevée, y compris au moment d’un tirage, d’une réponse ou d’une scène privée. Sinon, il met en avant une histoire disponible, en commençant par Esmeralda. Les autres portraits défilent au toucher, avec les flèches du clavier ou avec les boutons sur grand écran. Le lien « Tout voir » ouvre la galerie complète.

L’onglet Histoires regroupe les trois collections. Le bouton en forme de filtre ouvre Londres, Cœurs de légende et Bibliothèque interdite. Une aventure déjà terminée peut aussi figurer dans En cours si vous l’avez recommencée. Une confirmation protège la lecture en cours avant une nouvelle partie.

L’invitation du mois donne accès aux deux choix. L’enveloppe ouvre le Courrier de la Cour et indique les lettres à lire. Le portrait mène au Boudoir. Les cinq destinations restent au bas de l’écran sur téléphone et passent en haut de page à partir de 1 080 pixels.

Les clés de stockage de la V0.27 sont conservées. Pour vérifier la navigation depuis la racine du paquet, exécuter `node tests/navigation.cjs public/pilot`, `node tests/interface.cjs public/pilot` et `node tests/season.cjs public/pilot`. Utiliser `python3 edition-locale.py` pour reconstruire l’édition autonome. Le coffre en ligne ne fait pas partie de cette édition.

## V0.29 · Cœurs à conquérir

Les portraits présentent la personne et le lieu. Le cadre d’époque reste visible dans les illustrations. Les dates internes des pièces à conviction, le temps de jeu, les rendez-vous et les échéances du Courrier gardent leur rôle.

Avant la création du personnage, puis dans Accueil et Séduire, les boutons Tous, Femmes et Hommes sélectionnent les portraits. L’accueil privilégie toujours la partie en cours. Les préférences sont enregistrées par emplacement dans le navigateur. Les filtres secondaires concernent la galerie et sont réinitialisés à son ouverture par la navigation principale.

Le bouton Filtres propose de croiser une progression avec une collection. Les compteurs s’adaptent à chaque critère. On peut supprimer une étiquette à la fois ou repartir sans filtre.

- À séduire regroupe les cœurs accessibles et non acquis, y compris les rencontres en cours.
- En cours inclut le dernier choix à lire et une scène privée encore ouverte.
- Cœurs conquis utilise la récompense de cœur propre à chaque personnage. Une fin d’amour ou d’amour exceptionnel la déclenche. Une nouvelle tentative ne la retire pas.
- Rencontres terminées inclut tous les personnages pour lesquels le profil a déjà obtenu au moins une fin.

Le catalogue compte huit grandes rencontres. Les trois rencontres saisonnières restent dans le Courrier et l’album. Le mécanisme de déblocage de Cécilia est inchangé.

Contrôler la V0.29 avec `node tests/conquetes.cjs`, `node tests/navigation.cjs` et `node tests/interface.cjs public/pilot`. Construire l’édition portable avec `python3 edition-locale.py`. Les éditions autonomes de la V0.28 et de la V0.29 utilisent les mêmes clés de sauvegarde locales.

## V0.30 · Douze cœurs

Les quatre nouvelles rencontres sont disponibles dès la création d’un personnage. Le premier écran privilégie la partie à reprendre, puis propose la marquise de Merteuil ou le sultan Nadir selon les filtres. Le récit du sultan relève de la fiction. Les villes et le style des illustrations installent le cadre sans afficher d’année.

| Identifiant | Personnage | Difficulté | Souvenir |
| --- | --- | --- | --- |
| R | Madame de Merteuil | Difficile, 4/5 | Sceau de cornaline |
| N | Lady Noor Grey | Intermédiaire, 3/5 | Boussole de poche |
| J | Lord Julian Ash | Intermédiaire, 3/5 | Clef d’accord |
| K | Sultan Nadir | Intermédiaire, 3/5 | Lanterne d’opaline |

### Calendrier

Dans ui.js, invitations30 utilise le mois de Bruxelles. La sélection est une rotation parmi les onze profils immédiatement accessibles du catalogue. En décembre 2026, elle réunit Noor et Julian. En janvier 2027, Esmeralda et Nadir. Le filtre de genre peut inverser l’ordre des deux cartes sans en retirer une. Le choix de l’une n’empêche pas d’accepter l’autre. Une campagne commencée reste accessible. Les informations de séance et le personnage sélectionné sont conservés lors d’un changement de mois.

Dans season.js, les trois bals tournent chaque trimestre. Un succès exige au moins trois indices et une bonne déduction finale. Les récompenses ne se cumulent pas avec celles de l’ancienne invitation du même mois. Le souvenir est indépendant des douze cœurs. Les anciennes rencontres acquises restent consultables. Le calendrier des lettres utilise les jours 3, 7 et 14 qui suivent une conquête.

### Recette

Les outils et le format du coffre restent ceux de la version précédente. Le tableau de résultats et les règles incluent les quatre identifiants, les scènes 00 à 14 et les demandes de conseil. Le maximum théorique de points trimestriels est porté à 310 (3 bals à 20, 12 correspondances de 3 réponses à 5 et 14 semaines à 5). Tester exclusivement sur les émulateurs avant publication.

Lancer les tests hors ligne depuis la racine du paquet avec Node.js 22.

```bash
for partie in pilot bond-street esmeralda legends cecilia dracula merteuil noor julian sultan retention circles interface social-ui season navigation conquetes
do
  node "tests/$partie.cjs" public/pilot || exit 1
done
```

Les tests de scénarios contiennent les parcours complets. Éviter de les consulter avant de jouer pour préserver les surprises.

## V0.31 · Quatorze cœurs

Les deux nouvelles conquêtes sont accessibles à tout profil dès sa création. En février 2027, elles sont aussi à l’affiche des deux invitations du mois. La progression du profil a priorité sur une nouvelle rencontre à l’accueil. Les filtres Femmes et Hommes donnent accès à six et huit portraits respectivement, Cécilia comprise. Elle reste accessible après une première conquête.

| Identifiant | Personnage | Difficulté | Souvenir |
| --- | --- | --- | --- |
| L | Leyla | Intermédiaire, 3/5 | Le flacon de Leyla, parfum |
| P | Capitaine Gabriel Sorel | Intermédiaire, 3/5 | Le verre de mer, bijou |

Chaque rencontre comporte quinze scènes, cinq dénouements, une illustration pour chaque scène, un visuel intime facultatif et une correspondance à trois lettres. Les lecteurs séparés ont chacun leur sauvegarde. Dans le jeu complet, Leyla reconnaît la lanterne d’opaline déjà acquise auprès de Nadir. Cette option ne consomme pas la lanterne.

Les règles et la régie prennent en charge L00 à L14 et P00 à P14. Le plafond de saison est de 340 points, soit trois bals de 20 points, quatorze correspondances de trois réponses à 5 points et quatorze semaines à 5 points. La V0.31 reprend les sauvegardes locales de la V0.29 sur le même site.

Ajouter aux vérifications de la V0.30 les commandes suivantes, depuis le dossier décompressé.

```bash
node tests/leyla.cjs public/pilot
node tests/pirate.cjs public/pilot
```


## V0.32 · Dix-sept cœurs et l’album After Midnight

Les filtres proposent sept femmes et dix hommes. Seize conquêtes sont accessibles à la création du profil. Cécilia attend une première conquête. Les trois nouveaux récits ont chacun quinze scènes, cinq fins et une correspondance en trois lettres.

| Identifiant | Cœur | Difficulté | Rencontre | Souvenir |
| --- | --- | --- | --- | --- |
| V | Adrien de Valsay | Facile, 1/5 | Le gant du lieutenant | Le bleuet d’or |
| F | Louise | Facile, 1/5 | La chambre aux cent étoiles | Le brin de lilas |
| X | Le marquis de Sade | Expert, 5/5 | La clause écarlate | La plume de rubis |

Le marquis est une interprétation romanesque. Les trois modalités du jeu de rôle sont facultatives et réversibles par le mot « Assez » pour les deux voies avec ordres. Le retour à une relation d’égal à égal garde les deux jauges et les serrures. L’arrêt est conservé dans la sauvegarde et le Carnet.

Le catalogue adulte compte 51 portraits privés, soit trois par personnage. Les scènes de fin 3, 4 et 5 utilisent respectivement les suffixes passion, amour et tendre. Les vingt variantes du soir interviennent dans des scènes précises après la serrure Désir. La même logique sert aux réponses et aux relectures. Les préférences masquent les scènes privées, les portraits et les variations du soir. L’album After Midnight indique les fins découvertes, y compris après un redémarrage de l’aventure. Une archive antérieure conserve le texte déjà enregistré jusqu’à une nouvelle lecture de cette fin.

La régie reconnaît V00 à V14, F00 à F14 et X00 à X14. La limite de la saison passe à 385 points, soit 3 bals × 20 points, 17 correspondances × 3 réponses × 5 points et 14 semaines × 5 points. Les lecteurs autonomes ne partagent pas les sauvegardes du jeu complet.

Pour contrôler les nouveaux parcours, l’affichage des portraits, la collection et la reprise, exécuter les tests ci-dessous à la racine du dossier.

```bash
node tests/officier.cjs public/pilot
node tests/louise.cjs public/pilot
node tests/sade.cjs public/pilot
node tests/portraits.cjs public/pilot
node tests/conquetes.cjs public/pilot
node tests/navigation.cjs public/pilot
node tests/interface.cjs public/pilot
```


## V0.33 · La minute volée

Lazare d’Estang, le vampire horloger de La Nouvelle-Orléans, rejoint le catalogue des 18 conquêtes. Il est classé Difficile, 4/5. Les choix du baiser, d’une étreinte et de la morsure ouvrent chacun la possibilité des deux fins amoureuses. Une décision d’amitié est respectée jusqu’au bout. Sa broche, le colibri d’émeraude, rejoint les accessoires après une fin d’amour. Trois lettres prolongent la conquête.

Le catalogue compte sept femmes et onze hommes, 54 portraits privés et 22 tenues du soir. La régie reconnaît Y00 à Y14. Le plafond de saison est de 400 points pour trois bals, dix-huit correspondances et quatorze semaines. Le barème des achats fictifs, les gains et les prérequis d’accès sont conservés.

Le dossier tests contient un contrôle des quinze scènes, des cinq fins et des sauvegardes de Lazare. Le script de difficulté produit un essai simulé du catalogue sans toucher à une partie en cours. Les parcours de référence et les échantillons simulés servent à comparer les règles. Ils ne mesurent pas la réussite des personnes qui jouent.

```bash
node tests/lazare.cjs public/pilot
node tests/portraits.cjs public/pilot
node tests/difficulte.cjs > difficultes.json
```
