# Règles du dépôt — WarLike-Bible-

## Ce dépôt

Les règles communes de l'écosystème WarLike et un relevé de l'état des dépôts. Il ne contient pas de code d'application.

## Avant de proposer un changement

```sh
npm test
```

## Règles

- Une règle se change par pull request, avec sa raison. Une règle nouvelle est marquée « proposé » jusqu'à validation par le propriétaire.
- Une règle reprise d'un autre dépôt garde son identifiant et cite son origine ; on ne la reformule pas au point d'en changer le sens.
- Tout chiffre cité vient du relevé (`docs/06-etat-des-depots.md`) ou d'une mesure nommée. Rien d'inventé (WL-HONEST-001).
- `docs/06-etat-des-depots.md` est généré par `tools/audit.mjs` : on ne le modifie pas à la main.
- `tools/audit.mjs` ne fait que lire : il ne lance, ne télécharge et ne modifie rien dans les dépôts qu'il examine.
- Cinq pull requests ouvertes au plus (WL-PR-005) ; ouvrir une PR, fusionner ou modifier `main` demande l'autorisation du propriétaire (WL-PR-006).
