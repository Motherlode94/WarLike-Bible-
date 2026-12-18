# 1. Principes

Quatre principes dont découlent les autres règles. Ils sont déjà écrits, sous une forme ou une autre, dans les dépôts existants.

## WL-HONEST-001 — Ne rien inventer (proposé)

On ne présente jamais comme fait ce qui n'a pas été constaté.

- Pas de résultat simulé, de donnée d'exemple présentée comme réelle, ni de « ça marche » sans l'avoir vu marcher.
- Un mot comme « compatible », « validé », « certifié » ou « jouable » demande une preuve exécutée et citée. Sans elle, on écrit ce qui a été fait, et ce qui ne l'a pas été.
- Une fonction qui n'existe pas encore s'affiche désactivée et annoncée comme telle, ou ne s'affiche pas.
- Une limite connue s'écrit dans le README, pas seulement dans une discussion.

Origine : WarLike-Image-to-3D (« Never fabricate generation results or certification evidence »), WarLike-Engine WL-COMPAT-001 point 6 (« Aucune prétention de compatibilité sans tests »), WarLike-Gaming (« Aucun téléchargement, achat ou lancement n'est annoncé tant qu'une vraie version n'existe pas »).

## WL-DATA-001 — Ne jamais détruire le travail de l'utilisateur (proposé)

Ce que l'utilisateur a créé ou enregistré survit à une mise à jour, à une erreur et à un fichier abîmé.

- Une donnée enregistrée illisible est mise de côté, jamais écrasée ni effacée en silence.
- Un changement de format durable a un numéro de version, une validation et une migration ; en cas d'échec, l'état d'origine est conservé et l'erreur est dite.
- Un changement d'interface ne réécrit pas les données.
- Toute application qui garde des données dans le navigateur offre un export que l'utilisateur peut conserver.

Origine : généralisation de WarLike-Engine WL-COMPAT-001, qui reste la référence complète pour Engine.

## WL-QUALITY-001 — La stabilité passe avant l'évolution

Les corrections d'erreurs, de régressions, de conflits et de CI rouges sont prioritaires sur tout nouveau chantier. On ne fusionne pas une CI rouge.

Origine : WarLike-Engine, repris tel quel.

## WL-LOCAL-001 — Local d'abord, sans dépendance par défaut (proposé)

- Une application fonctionne d'abord dans le navigateur ou sur la machine de l'utilisateur. Un service distant ou un envoi de données est un choix explicite de l'utilisateur, jamais un comportement par défaut.
- Pas de dépendance d'exécution sans raison écrite. Les applications web WarLike sont servies telles quelles, sans étape de compilation, tant que c'est tenable.
- Aucune ressource n'est chargée depuis un autre site (police, script, image) : voir [Sécurité web](04-securite-web.md).
- Ni secret, ni jeton, ni poids de modèle, ni donnée privée dans un dépôt.

Origine : WarLike-Image-to-3D (« Keep local inference available without cloud dependency », « Remote GPU and external transfers require explicit opt-in », « Do not commit weights, tokens, private source images »), et la pratique de Studio, MISC, Gaming.
