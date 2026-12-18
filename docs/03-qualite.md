# 3. Qualité

## WL-TEST-001 — Tout dépôt a des tests lancés par une commande (proposé) *(relevé)*

- `npm test` (ou l'équivalent du langage) lance les tests, sans rien installer quand c'est possible. Node.js fournit `node --test` ; Python, `unittest`.
- Les règles et les calculs sont testés directement. Les tests qui se contentent de chercher une chaîne dans un fichier source ne prouvent pas un comportement.
- Un défaut corrigé gagne un test qui échouait avant la correction.
- Les données d'essai sont fabriquées par les tests. Pas de vrai nom, de vraie adresse ni d'œuvre réelle dans les essais.

## WL-TEST-002 — Une application web est essayée dans un vrai navigateur (proposé)

Les tests sous Node ne voient pas la page. Un essai automatisé dans un navigateur (Playwright) vérifie le parcours principal : ouvrir, faire l'action centrale, recharger, exporter.

- L'essai juge un **résultat** : un fichier exporté relu, une valeur affichée, des pixels comptés. Pas seulement « la page s'ouvre ».
- La page est servie avec sa politique de sécurité réelle, et l'essai échoue à la moindre violation.
- Ce qui ne peut pas être essayé (vrai microphone, vrai GPU, vrai modèle) est remplacé par une doublure **déclarée comme telle**, et le README dit ce que l'essai ne prouve pas.

Deux défauts trouvés dans WarLike-MISC le jour où ses premiers essais ont été écrits : un accordeur qui se trompait d'octave, et un coach qui lisait chaque note un demi-ton trop haut.

## WL-TEST-003 — Mesurer avec une référence extérieure quand elle existe (proposé)

Quand une norme ou des fichiers publics existent, on s'y mesure : signaux d'essai d'une spécification, fichiers d'exemple d'un format, seconde implémentation indépendante. Un test qui ne compare le code qu'à lui-même ne trouve pas ses erreurs de conception.

## WL-CI-002 — Une CI sur chaque pull request (proposé) *(relevé)*

- La CI lance les tests à chaque pull request et à chaque poussée sur `main`.
- Les outils y sont épinglés à une version, et l'image d'exécution aussi quand un outil en dépend (un navigateur d'essai n'existe pas pour toutes les versions d'un système).
- La CI ne dépend pas d'un autre dépôt sans le dire.
- Les workflows lourds ne sont pas multipliés : un dépôt qui installe le même navigateur dans cinquante jobs le met en cache.

Modèle : [`templates/ci.yml`](../templates/ci.yml).

## WL-VERIFY-001 — Dire ce qui a été vérifié, et comment (proposé)

Toute description de changement distingue trois choses :

| Mot | Sens |
| --- | --- |
| **Vérifié** | Une commande ou un essai l'a montré, et on dit lequel |
| **Non vérifié** | Fait, mais pas constaté : on le dit |
| **À savoir** | Ce qui change pour l'utilisateur, les limites, les choix discutables |

Un essai fait à la main une seule fois n'est pas dans la CI : on l'écrit.
