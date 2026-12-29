# La bibliothèque Android de Silk Society

> Archive V0.44. À partir de la V0.45, utiliser la [procédure Firebase](FIREBASE-V045.md). Le format des fiches reste identique.
Version 0.44.0, code 44, paquet de test app.silksociety.game. Le catalogue initial conserve les 21 aventures du pilote. Le site et les fonctions de paiement restent indépendants de cette publication.

## Côté joueur

Au lancement, le jeu affiche les récits intégrés, charge la dernière bibliothèque disponible puis vérifie la publication. Il réessaie aussi au retour du réseau et au premier plan après cinq minutes. Dans les préférences, « Actualiser la bibliothèque » permet de relancer le contrôle. Le numéro affiché est celui du catalogue, indépendant de la version Android.

Les couvertures arrivent avec le catalogue. La première ouverture prépare une édition et ses images dans le stockage local de l’application. Une lecture déjà commencée garde sa version, même en cas de correction. Rejouer charge la plus récente après confirmation. Sur un autre appareil, une connexion peut être nécessaire pour récupérer l’édition de la sauvegarde. Effacer les données ou désinstaller l’application peut supprimer le cache et les profils locaux. Le coffre contient la progression et les références d’édition, sans les images.

## Publier du contenu

Le pilote lit [le catalogue public](https://raw.githubusercontent.com/gkerckhofs-a11y/silk-society/main/editions/v1/index.json). Le téléphone demande uniquement des fichiers publics à GitHub, qui reçoit les métadonnées réseau usuelles. Le client ne transmet ni identifiant de joueur, ni jeton du coffre, ni choix. Choisir un hébergement de distribution pérenne et réexaminer les informations de confidentialité avant commercialisation. Le délai des caches de distribution peut retarder la visibilité.

1. Préparer hors du dépôt une fiche JSON bilingue et les images WebP. Les images du pilote sont désignées par leur nom sans extension. Pour un nouvel original, utiliser par exemple `@salon.webp` dans le même dossier que la fiche. Ne déposer dans le dépôt public que des contenus destinés à la diffusion.
2. Depuis la racine, exécuter `node tools/catalog44.cjs add /chemin/fiche.json`. Le script copie les images, vérifie les embranchements et détermine les empreintes des fichiers. Pour les invitations, `node tools/catalog44.cjs months /chemin/calendrier.json` remplace la table des mois. Exemple de calendrier complet pour un seul mois, `{"2027-01":["S","K"]}`. La première entrée désigne une femme, la deuxième un homme. Les autres mois gardent la rotation intégrée.
3. Vérifier `node tools/catalog44.cjs`. Tester en français et anglais. Soumettre ensemble les fichiers de `editions/v1` et leur index via une demande de fusion. Vérifier les tests, puis le numéro relu depuis le téléphone après publication sur main.
4. Ne jamais remplacer ou supprimer un fichier nommé par son empreinte. Pour corriger une édition, réutiliser son identifiant et publier une révision supérieure. Pour revenir en arrière, republier les références précédentes avec un numéro supérieur. Une publication n’installe aucun script distant.

## Formats

Pour une nouvelle conquête, utiliser un identifiant stable ss suivi de 4 à 8 chiffres. La fiche comporte deux objets.

- `card` contient id, gender (women ou men), level (1 à 5), shelf (legends, books ou forbidden), cover, name, place, title et hint. Chaque texte comporte les deux clés fr et en.
- `book` contient le même id, scenes et endings. Chaque scène contient title, body, art et deux à six choices. Chaque choix contient label, reply, points (0 à 5) et next, l’indice de la prochaine scène à partir de zéro. Une valeur égale au nombre de scènes mène au dénouement. Chaque fin contient title, body, art, minimum et heart. La fin dont le seuil atteint est le plus haut est retenue. La difficulté affichée doit correspondre aux seuils choisis. Le cœur donne une seule fois les récompenses prévues par le moteur.
- Le test `tests/library44.py` donne un exemple complet de données fictives. Les mécanismes nouveaux, comme un type de tarot inédit, demandent une évolution du moteur Android. Les nouvelles histoires à points n’ont pas automatiquement les mécanismes propres aux 21 récits d’origine.

Pour corriger un récit intégré, fournir l’ensemble des corrections à conserver pour ce récit. Exemple de structure fictive de correction de titre, sans effet tant qu’elle reste dans ce document.

```json
{
  "card": {"id":"R","level":4},
  "book": {
    "id":"R",
    "pictures":{},
    "scenes":{"R00":{"title":{"fr":"Le billet","en":"The note"}}}
  }
}
```

Dans pictures, associer une clé d’image du personnage à son remplacement. Dans scenes, fournir les champs à remplacer parmi title, body et choices. Chaque entrée de choices utilise la lettre du choix et peut préciser label, success, failure ou dc pour le seuil de tarot. Changer level ajuste le classement affiché. Pour modifier la difficulté effectivement jouée, modifier aussi les seuils correspondants. Remplacer un texte entier masque les variations de ce champ liées aux choix antérieurs. Réserver ces substitutions aux passages fixes. Les intrigues complexes intégrées restent dans le moteur.
