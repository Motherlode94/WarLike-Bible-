# WarLike — Bible de production

Les règles communes aux dépôts de l'écosystème WarLike : ce qu'un dépôt doit contenir, comment on vérifie un changement, comment on protège une application web, comment on travaille à plusieurs (personnes et agents). Avec un relevé chiffré de l'état réel des dépôts.

**Statut : proposition, version 0.2.0.** Ces règles sont tirées de deux sources : les règles déjà écrites par le propriétaire dans `AGENTS.md` de WarLike-Engine et de WarLike-Image-to-3D, et les pratiques relevées dans les dépôts les plus avancés. Elles ne s'imposent à un dépôt que lorsque son propriétaire les y adopte. Quand un dépôt a ses propres règles, ce sont elles qui priment.

## Les règles

| Page | Contenu |
| --- | --- |
| [1. Principes](docs/01-principes.md) | Ne rien inventer, ne rien détruire, la stabilité d'abord, local d'abord |
| [2. Le dépôt](docs/02-depot.md) | README, version, organisation, propriété et licences |
| [3. Qualité](docs/03-qualite.md) | Tests, essai dans un vrai navigateur, CI, ce que « vérifié » veut dire, indicateurs et périmètres fiables |
| [4. Sécurité web](docs/04-securite-web.md) | Politique de sécurité, texte et HTML, données relues, liens, exports, identités, secrets et approbations |
| [5. Travail](docs/05-travail.md) | Branches, pull requests, autorisations, description d'une PR |
| [6. État des dépôts](docs/06-etat-des-depots.md) | Relevé généré : où en est chaque dépôt face à ces règles |

Les règles portent un identifiant (`WL-…`). Celles qui viennent de WarLike-Engine gardent le leur ; les nouvelles sont marquées « proposé ».

## Changements

- **0.2.0** — Règles proposées à la suite des lots CC.01 à CC.03 du Control Center : WL-AUTH-001 à 003 (identités, secrets, approbations) et WL-STATUS-001, WL-STATUS-002, WL-INV-001 (indicateurs et périmètres).

## Modèles à copier

Dans [`templates/`](templates/) : un README, un fichier de règles `AGENTS.md`, une CI (tests et navigateur), un `_headers`, un modèle de description de pull request.

## Mesurer l'état des dépôts

`tools/audit.mjs` lit des clones locaux et vérifie ce qu'une machine peut vérifier. Il ne lance, ne télécharge et ne modifie rien.

```sh
node tools/audit.mjs <dossier contenant un clone par dépôt>           # tableau
node tools/audit.mjs <dossier> --doc > docs/06-etat-des-depots.md     # met la page à jour
npm test                                                              # tests de l'outil et des liens de cette bible
```

Node.js 22 ou plus récent, aucune dépendance.

## Ce que cette bible n'est pas

- Pas une certification : le relevé constate la présence d'un README, de tests, d'une CI ; il ne dit pas s'ils sont bons.
- Pas un guide d'architecture d'un dépôt particulier : les règles propres à Engine (rétrocompatibilité des sauvegardes, délégation à Godot, gel des genres…) restent dans Engine.
- Pas figée : une règle se change par pull request sur ce dépôt.
