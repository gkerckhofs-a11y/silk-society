# Silk Society · Économie de la V0.15

**Simulation du 26 décembre 2026** · Les gains sont en perles et les profils sont fictifs. L’essai utilise le même moteur de récompenses que la simulation.

## Le rythme de publication change l’équilibre

Avec vingt visites et cinq lectures complètes du livre offert, la moyenne de janvier est de **219 perles**. Le même groupe ne gagne plus que **147 perles** en février sur ce livre. Dans une variante où il dispose d’une nouvelle aventure gratuite avec une nouvelle conquête, la moyenne remonte à **205 perles**. Pour la cible de 200 à 250, cette cadence est prometteuse si chaque joueur peut accéder à la nouveauté. Une publication alternant entre deux personnages risque de laisser un joueur qui n’en possède qu’un sans nouveau récit certains mois.

## Janvier 2027 · 1 000 profils par scénario

| Visites | Lectures complètes | Gains moyens | P10 à P90 | Solde final moyen |
|---:|---|---:|---:|---:|
| 4 | 1 | 64,4 | 57 à 77 | 164,4 |
| 20 | 5 | 219,4 | 200 à 235 | 319,4 |
| 31 | 12 | 269,8 | 253 à 288 | 369,8 |
| 31 | 0 | 108,0 | 108 à 108 | 208,0 |
| 20 | 5, avec achat de la suite dès que possible | 267,0 | 245 à 290 | 117,0 |

Les gains excluent les 100 perles de départ. Le solde les inclut et déduit les 250 perles de l’épisode II dans le dernier scénario. Les percentiles P10 et P90 encadrent approximativement les 80 % centraux des résultats. Les quatre premiers profils restent sur le premier livre. Dans le dernier, les lectures suivant l’achat portent sur la suite. Cette dépense donne donc accès à des récompenses inédites. Les fonds disponibles permettent l’achat de la suite pour les 1 000 profils réguliers simulés. Cela ne mesure pas leur envie de l’acheter.

## Décomposition et hypothèses

- Les 20 visites du profil régulier donnent 60 perles, auxquelles s’ajoutent 15 perles au septième jour. Les défis donnent 73,8 en moyenne et les découvertes 70,6. Total moyen de 219,4.
- Avec 15 perles pour chacun des quatre défis chaque semaine, à choix identiques, ce total passerait à 280,7. Le plafond commun de 15 par semaine évite ce dépassement. Les semaines commencent le lundi à minuit à Bruxelles. Janvier 2027 recoupe cinq semaines et février quatre.
- Une fin inédite rapporte 30 pour la première du livre et 10 pour les autres. Une première conquête par partenaire rapporte 20, la découverte de tous les secrets d’un livre 15, et chaque niveau gagné 10. Les secrets s’accumulent au fil des lectures.
- Chaque scénario utilise 500 Victoria et 500 Julian. Les visites et lectures sont réparties à intervalles réguliers. Les choix autorisés sont équiprobables, les tirages suivent les statistiques et les spécialités sont réparties aléatoirement. Le prologue n’influe pas sur ces probabilités. Les lectures sont achevées sans abandon. Aucun pack, achat de personnage, entraînement au tarot ou changement d’équipement dans ces simulations.
- En février, la variante avec un inédit réutilise la structure du premier livre avec un nouvel identifiant et un autre partenaire. C’est une hypothèse éditoriale. Les défis calendaires et le rythme des visites diffèrent entre janvier et février.
- Revente séparée du calcul des gains. Une paire de bijoux achetée 75 et reprise 30 entraîne une dépense nette de 45. Un achat suivi d’une revente ne crée donc aucun bénéfice. Le stock est personnel.

## À vérifier en test humain

Mesurer combien de joueurs rejouent réellement cinq fois, combien dépensent leurs perles en équipement avant la suite et combien continuent après la première semaine. La simulation n’estime ni le taux d’achat réel, ni la rentabilité, ni la rétention.

Reproduction dans le dépôt Silk Society, avec Node.js et la graine 15027. Lancer `node tests/month.cjs` pour les scénarios, `node tests/rewards.cjs` pour les règles et `python tests/market.py` pour la revente et les passages secrets. Les données proviennent des quatre aventures de la V0.15, du moteur `public/src/story-core.js` et du barème `public/src/rewards.js`.
