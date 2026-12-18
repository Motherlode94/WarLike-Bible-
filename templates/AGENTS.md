# Règles du dépôt — Nom du dépôt

## Ce dépôt

Ce qu'il fait, en deux phrases. Ce qu'il ne doit pas devenir.

## Avant de proposer un changement

```sh
npm test
npm run test:browser
```

Les deux doivent passer. Un défaut corrigé gagne un test.

## Interdit ici

- Secret, jeton, donnée privée ou fichier lourd dans le dépôt.
- Résultat inventé ou présenté comme vérifié sans l'être (WL-HONEST-001).
- Effacer ou réécrire les données enregistrées de l'utilisateur (WL-DATA-001). Clés de stockage à protéger : `…`.
- Charger une ressource depuis un autre site (WL-WEB-004).

## Autorisations

- Travail sur branche dédiée ; cinq pull requests ouvertes au plus (WL-PR-005).
- Ouvrir une PR, fusionner, modifier `main`, déployer : autorisation du propriétaire (WL-PR-006).

## Règles communes

Ce dépôt suit la bible de production WarLike (dépôt `WarLike-Bible-`), sauf :

- …
