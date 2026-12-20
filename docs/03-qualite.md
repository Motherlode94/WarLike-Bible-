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

## WL-STATUS-001 — Non vérifié n'est pas réussi (proposé)

Un indicateur (CI, connecteur, site, déploiement, règle) a au moins trois états distincts : **vérifié et correct**, **vérifié et en défaut**, **non vérifié**. Ils ne se confondent jamais.

- « 0 en échec » ne s'affiche que si des éléments ont réellement été lus ; on dit combien ne l'ont pas été.
- « Aucune exécution » ou « aucun workflow » (constaté) n'est pas « non vérifié » (pas lu), et aucun des deux n'est une réussite.
- « Opérationnel » exige une preuve réelle, datée et récente, faite avec la configuration actuelle (un secret changé rend la preuve caduque).
- Un état inconnu reçu d'une autre source s'affiche « non vérifié ».
- Une liste lue en partie (pagination interrompue, budget de requêtes atteint) le dit : un élément absent d'une liste incomplète est « non trouvé », pas « absent ».

Origine : CC.03 de WarLike Control Center, où toutes les CI non vérifiées étaient comptées comme « 0 en échec » ; WL-HONEST-001.

## WL-STATUS-002 — Réseau, HTTP, santé et déploiement sont quatre mesures (proposé)

- **Réponse réseau** : un navigateur en `no-cors` reçoit une réponse opaque ; elle ne prouve ni le code HTTP ni que l'application fonctionne.
- **Disponibilité HTTP** : un code de statut réel, obtenu côté serveur.
- **Santé fonctionnelle** : un point de santé déclaré (par exemple `/api/health`) qui répond en JSON ; une page HTML servie à sa place n'est pas une API saine.
- **État du déploiement** : lu chez l'hébergeur (Cloudflare) ; tant qu'il n'est pas lu, il est « non vérifié ».
- L'adresse d'un déploiement vient d'un **registre des déploiements déclarés** (aujourd'hui le catalogue du Hub dans WarLike-Server), jamais du nom du dépôt. Le lien entre un déploiement et un dépôt est une proposition tant que le propriétaire ne l'a pas confirmé.

Origine : CC.03 de WarLike Control Center, où les adresses `*.pages.dev` étaient construites à partir des noms de dépôts (`warlike-bible.pages.dev`, `warlike_desktop.pages.dev`…) alors que le Hub déclare d'autres adresses (`game-hub-v2`, `w-visual-code`, `warlike-asset-stores`).

## WL-INV-001 — Les périmètres se comparent, ils ne se supposent pas (proposé)

Les dépôts GitHub accessibles, les applications déclarées dans le Hub et les dépôts référencés dans Linear sont trois ensembles différents.

- Chaque ensemble est compté séparément, avec sa source et sa date de lecture.
- Une source non lue donne « non vérifié », jamais « absent ».
- L'inventaire GitHub se fait avec une lecture authentifiée : l'API publique ne voit pas les dépôts privés (WarLike_DeskTop) et un filtre sur le préfixe « WarLike » oublie WarScripts et WarWebAssembly.
- Les écarts sont listés (dépôt sans déploiement déclaré, déploiement sans dépôt identifié, dépôt cité par Linear mais inaccessible), pas corrigés automatiquement.

Origine : CC.03 de WarLike Control Center.
