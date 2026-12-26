# Silk Society · 0.1.0

Jeu web narratif pour smartphone. Lady Victoria enquête à Blackwood. Ses choix, sa tenue et ses tirages de tarot influencent le cours de la nuit.

## Lancer le jeu

Avec Node 22 ou 24, npm et Python 3, depuis la racine du dépôt, sans installation de dépendances.

```sh
npm test
npm start
```

Ouvrir [la bibliothèque](http://127.0.0.1:8080/) ou [Blackwood](http://127.0.0.1:8080/#blackwood). Seul le dossier public est à servir.

## Relire Blackwood

Ces manuscrits contiennent les révélations et les fins. Chacun retrace une partie possible. Les textes conditionnels varient selon le parcours.

- [La maison ouverte](docs/fin-1.md)
- [Le nom de Victoria](docs/fin-2.md)
- [La trêve de Bath](docs/fin-3.md)
- [Le bal des corbeaux](docs/fin-4.md)

Modifier [le scénario](public/stories/blackwood.js), puis lancer `npm run review` et relire les changements dans docs. Les manuscrits sont générés. Les modifications faites directement dans ces quatre documents seront écrasées.

Une scène associe un identifiant stable, une heure, un titre, une illustration, une narration et plusieurs décisions. Dans novel(), a() décrit un choix avec destination, conséquence, effets et condition optionnelle. r() associe une compétence et une difficulté à deux issues. Préserver les identifiants et l’ordre des options pour les sauvegardes contenant un tirage en cours.

Pour la relecture, vérifier à quel instant Victoria apprend chaque secret, ce que chaque interlocuteur sait déjà et si les échecs offrent une piste intéressante. Rejouer aussi un parcours sans romance et sans achat. Une simulation vérifie la progression technique, la cohérence littéraire demande une lecture humaine.

## Structure et limites

- public/src regroupe la navigation, la sauvegarde, la résolution des choix et le lecteur. Le moteur conserve des conventions propres à Blackwood.
- public/rpg.js et public/tarot.js gèrent les compétences et les tirages. Le boudoir utilise dressing.js, portrait.js et hair.js.
- tests/check.cjs simule 4 000 parcours reproductibles, vérifie le chargement des scripts avec un DOM simulé, la reprise des jets, les relances, les conditions, les illustrations des scènes, les fins et la récompense unique. Le rendu graphique reste à contrôler sur appareils.
- Stockage local par navigateur et par origine. Reprise de silkDemo si présent sur la même origine. Aucun transfert automatique entre domaines. Les achats, les profils sociaux et les missives sont simulés. Aucun paiement, compte distant ou serveur multijoueur.
- Version issue de la maquette privée du 26 décembre 2026. Playfair Display est fourni avec [sa licence](public/OFL.txt).
