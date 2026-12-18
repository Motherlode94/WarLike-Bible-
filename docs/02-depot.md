# 2. Le dépôt

Ce que tout dépôt contient. Le [relevé](06-etat-des-depots.md) mesure les points marqués *(relevé)*.

## WL-REPO-001 — Un README qui permet de démarrer (proposé) *(relevé)*

Le README répond, dans cet ordre, à quatre questions :

1. **Qu'est-ce que c'est**, en deux phrases, avec la version.
2. **Comment le lancer**, par des commandes qu'on peut copier.
3. **Comment vérifier une modification** : les commandes de test.
4. **Ce qui n'est pas fait ou pas vérifié** : les limites connues.

Le journal des versions vit dans `CHANGELOG.md`, pas dans le README. Un README réduit à son titre ne compte pas : six dépôts étaient dans ce cas lors du premier relevé.

Modèle : [`templates/README.md`](../templates/README.md).

## WL-REPO-002 — Une version, écrite une seule fois (proposé) *(relevé)*

- Le dépôt déclare sa version dans `package.json` (ou `pyproject.toml`).
- Si la version apparaît ailleurs (pied de page, README), un test vérifie qu'elle est identique. Sans ce test, elles divergent : un pied de page annonçait 0.1 pour une application en 0.3.
- La version change quand ce que voit l'utilisateur change. Un ajout de tests ou de documentation ne la change pas.

## WL-REPO-003 — Une organisation prévisible (proposé)

| Chemin | Contenu |
| --- | --- |
| `README.md`, `CHANGELOG.md` | Voir WL-REPO-001 |
| `AGENTS.md` | Les règles du dépôt : voir [Travail](05-travail.md) |
| `src/` | Les règles et calculs, en fonctions pures testables sans navigateur |
| `tests/` | Tests lancés par `npm test` ; `tests/browser/` pour les essais dans un navigateur |
| `docs/` | Notes de conception, mesures, validations |
| `.github/workflows/` | La CI |
| `_headers` | Pour un site statique : politique de sécurité et cache |

Séparer les règles (testables sous Node) de la page (qui affiche et enregistre) est ce qui rend les tests possibles. Les dépôts d'application qui sont un seul gros fichier HTML restent difficiles à vérifier.

## WL-REPO-004 — Propriété et licences dites clairement (proposé)

- Le dépôt dit à qui appartient son contenu et sous quelles conditions (fichier `PROPRIETARY.md` ou `LICENSE`).
- Tout élément tiers (code, sons, images, polices, modèles) est listé avec sa licence dans `THIRD_PARTY_NOTICES.md` avant d'être utilisé.
- On ne recopie pas d'œuvre protégée ; un générateur ou un préréglage n'imite pas un artiste ou un titre précis.

Origine : la pratique de WarLike-Studio (`PROPRIETARY.md`, `THIRD_PARTY_NOTICES.md`) et WarLike-Image-to-3D (« review code/weights/dependency licenses before enabling providers »).

## WL-REPO-005 — Rien de généré ni de lourd dans une pull request (repris)

- Un fichier généré n'est pas commité dans une PR si deux PR peuvent le modifier : la CI le reconstruit.
- Aucun workflow ne nomme une branche de travail ; seule `main` peut être nommée.
- Les gros fichiers binaires passent par un stockage prévu pour, pas par l'historique git.

Origine : WarLike-Engine WL-CI-001.
