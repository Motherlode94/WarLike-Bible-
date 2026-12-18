# 5. Travail

Comment un changement arrive dans un dépôt, qu'il soit écrit par une personne ou par un agent (ChatGPT, Codex, Claude…). Les deux premières règles viennent de WarLike-Engine et de WarLike-Image-to-3D, où elles sont déjà en vigueur ; elles sont résumées ici, le texte complet reste dans `AGENTS.md` de ces dépôts.

## WL-PR-005 — Cinq pull requests ouvertes au plus par dépôt (repris)

- Avant d'ouvrir une PR, on compte les PR ouvertes du dépôt, tous auteurs confondus, brouillons compris. À cinq, on n'en ouvre pas : on aide à finir celles qui existent.
- Un créneau ne se libère que lorsque GitHub confirme une fusion ou une fermeture.
- Si le compte est incertain, on n'ouvre pas.

```sh
gh pr list --repo Motherlode94/<dépôt> --state open --limit 5 --json number,title,isDraft
```

## WL-PR-006 — Le propriétaire autorise toute publication (repris)

Sans autorisation explicite du propriétaire, un agent ne peut pas : ouvrir une PR, fusionner, modifier `main`, modifier la branche d'un autre, déployer ou toucher à l'infrastructure (Cloudflare, R2), lancer volontairement une série de workflows lourds.

Il peut librement : analyser, créer une branche dédiée, y faire des commits, lancer les tests, préparer la description de la future PR.

Dans Engine, un « go » ou un « next » ne vaut pas autorisation d'ouvrir une PR. Chaque dépôt dit dans son `AGENTS.md` si cette règle s'y applique telle quelle ou si le propriétaire y a donné une autorisation permanente.

## WL-WORK-001 — Une branche, un sujet (proposé)

- Tout changement passe par une branche dédiée, nommée par son type et son sujet : `fix/…`, `feat/…`, `docs/…`, `test/…`.
- Une PR traite un sujet. Un défaut découvert en chemin et sans rapport fait l'objet d'une autre branche, ou d'une note dans la description.
- On ne pousse plus sur une branche dont la PR est fusionnée : on en ouvre une nouvelle.
- Deux PR ouvertes ne modifient pas le même endroit d'un même fichier (voir WL-REPO-005).

## WL-WORK-002 — Une description qui dit ce qui est vérifié (proposé)

La description d'une PR a trois parties, dans la langue du dépôt :

1. **Ce qui change** — pour l'utilisateur d'abord, pour le code ensuite.
2. **À savoir** — limites, choix discutables, ce qui n'est pas fait.
3. **Vérification** — les commandes lancées et leur résultat ; ce qui n'a pas été vérifié.

Modèle : [`templates/pull_request_template.md`](../templates/pull_request_template.md). Voir WL-VERIFY-001.

## WL-WORK-003 — Chaque dépôt porte ses règles (proposé) *(relevé)*

Un fichier `AGENTS.md` à la racine dit, en une page :

- ce que fait le dépôt et ce qu'il ne doit pas devenir ;
- les commandes à lancer avant de proposer un changement ;
- ce qui est interdit ici (données, fichiers, zones à ne pas toucher) ;
- les autorisations (WL-PR-005, WL-PR-006) ;
- les règles de cette bible qu'il adopte, et celles qu'il remplace.

Très peu de dépôts en ont un : voir le [relevé](06-etat-des-depots.md). Modèle : [`templates/AGENTS.md`](../templates/AGENTS.md).

## WL-WORK-004 — Maintenir le README et la version (repris)

Quand les capacités changent, le README, le `CHANGELOG.md` et la version changent dans la même PR.

Origine : WarLike-Image-to-3D (« Maintain README and version when capabilities change »).

## Langue et interface (proposé)

- L'interface et la documentation sont en français ; le code, ses noms et ses commentaires en anglais.
- Les messages disent ce qui s'est passé et ce que l'utilisateur peut faire, sans jargon ni code d'erreur seul.
- Une action destructive demande confirmation ou peut être annulée.
- Toute commande est accessible au clavier et porte un nom lisible par un lecteur d'écran.
