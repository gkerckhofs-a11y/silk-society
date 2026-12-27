# Silk Society — The Art of Seduction

Ce pilote V0.16 est indépendant du parcours V0.15. Les fichiers de jeu sont dans `public/pilot/`. Sur la branche du pilote, exécuter `python3 -m http.server 8080 --directory public` depuis la racine du dépôt puis ouvrir [la réception](http://localhost:8080/pilot/). Il n’y a aucune dépendance à installer dans le jeu.

## Préparer une partie

1. Choisir une Maison et un portrait. Entrer le prénom puis sélectionner un tempérament ou répartir manuellement six points. Le total initial est de 27, soit six talents à 3, trois points de Maison et six points au choix. Le registre se signe une seule fois par profil.
2. Choisir une invitation dans la Bibliothèque. Les deux sont offertes quel que soit le profil. Pour retrouver le premier essai, prendre Ravenshade et Tentateur puis répondre à Eleanor.
3. Dépenser ou garder les 100 perles du testament. Pour comparer à budget constant, la tenue bleu nuit, le monocle et la carte céleste valent 95 perles en tout. L’autre invitation et le prologue restent disponibles sans achat. Une tenue et un accessoire agissent à la fois sur les talents. Les portraits restent fixes.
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
- Aucune synchronisation Firebase, transaction monétaire, publication sur les stores ou fonction sociale dans ce pilote. Les soldes et les horloges locales ne conviennent pas aux achats réels. Seuls les premiers rangs sont accessibles avec deux cœurs au catalogue.
