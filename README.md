# Silk Society – V0.42

Jeu narratif de séduction de Le Ludificateur. Cette version constitue le socle technique préparatoire à la V1.0, sans achat réel ni nouvelle aventure. Les 21 aventures de V0.38, leurs identifiants, les choix et les effets sont conservés.

Voir [langues et audit éditorial](docs/EDITORIAL-V042.md) pour la V0.42, [registre des perles et achats de test](docs/ECONOMIE-V041.md) pour la V0.41 et [comptes, synchronisation et effacement](docs/COMPTES-V040.md) pour le fonctionnement et les limites de la V0.40.

## Développement

Prérequis : Python 3, Node 24 (22 minimum). Le jeu web ne demande aucune compilation front et n'a pas besoin de connexion pour jouer localement.

```bash
npm start
# http://127.0.0.1:8080
npm test
python3 tools/build.py --env pilot --out dist/pilot
```

Le dépôt contient les sources HTML/CSS/JavaScript, les illustrations, les polices et leurs licences, le SDK Firebase client 13.5.1, les tests et les modèles des éditions autonomes. Aucun ZIP découpé ni version reconstruite manuellement n'est nécessaire. Les fichiers générés sont ignorés par Git.

```bash
python3 tools/render-editions.py --out .
python3 edition-locale.py
```

Les 17 lectures autonomes et les 3 audits HTML sont reconstruits depuis les modèles et les assets du dépôt. Les lectures historiques gardent leurs versions d'origine.

## Organisation

| Chemin | Responsabilité |
|---|---|
| `public/pilot/` | Jeu web, catalogue, moteur, interface, illustrations, SDK |
| `config/` | Environnements Firebase et règles de recette |
| `tests/` | Régressions du moteur, des parcours, du coffre et tests de règles |
| `templates/` | Lectures et audits reproductibles |
| `tools/` | Construction, recette, préparation et publication contrôlée |
| `.github/workflows/` | CI et publication Hosting à partir de la branche principale |

Voir [architecture et publication](docs/ARCHITECTURE.md), [préparation V1.0](docs/ROADMAP-V1.md) et [historique du pilote](PILOTE.md).

## État de la livraison

Le projet existant `silk-society` demeure le pilote (testeurs, comptes et sauvegardes préexistants). Les projets de recette et de production n'ont pas encore été créés. Ils restent sans identifiant et sans réseau dans le registre. Aucun déploiement, changement IAM, ajout de projet, migration de joueur ou activation commerciale n'est réalisé par la construction V0.42.
