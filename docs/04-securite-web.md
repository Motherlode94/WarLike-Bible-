# 4. Sécurité web

Pour tout dépôt qui sert une page. Ces règles protègent l'utilisateur contre un fichier piégé, une donnée abîmée ou un script injecté.

## WL-WEB-001 — Une Content-Security-Policy (proposé) *(relevé)*

La page n'exécute que son propre code. La politique est envoyée par l'hébergeur (`_headers` sur Cloudflare Pages) ou portée par la page (`<meta http-equiv>`).

- `script-src 'self'` quand le code est dans des fichiers. Un script écrit dans la page est autorisé par son empreinte, jamais par `'unsafe-inline'`.
- `default-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`.
- Pas de gestionnaire dans le HTML (`onclick="…"`), pas d'`eval`.
- Si des empreintes sont utilisées, un outil les recalcule et un test échoue quand elles ne correspondent plus à la page.
- `frame-ancestors` n'est fixé qu'après avoir vérifié qu'aucune autre application WarLike n'affiche celle-ci dans un cadre.

C'est la règle la moins suivie parmi les dépôts qui servent une page : voir le [relevé](06-etat-des-depots.md). Modèle : [`templates/_headers`](../templates/_headers).

## WL-WEB-002 — Le texte reste du texte (proposé)

- Ce qui vient d'un utilisateur, d'un fichier ou d'un autre site est écrit avec `textContent` ou des fonctions qui échappent, jamais inséré comme HTML.
- Un lien fourni par une donnée n'est suivi que s'il est en `http:` ou `https:`.
- Un lien ouvert dans un nouvel onglet porte `rel="noopener noreferrer"`.

## WL-WEB-003 — Toute donnée relue est revérifiée (proposé)

Ce qui a été enregistré dans le navigateur, importé d'un fichier ou reçu d'un autre site est traité comme non fiable à la lecture.

- On contrôle le schéma, les types, les bornes et les tailles ; ce qui est mal formé est écarté ou refusé avec un message.
- Un fichier est jugé sur son contenu, pas sur son extension.
- Les tailles et les nombres d'éléments sont plafonnés.
- En cas de donnée illisible : voir WL-DATA-001, on la met de côté.

## WL-WEB-004 — Rien ne vient d'un autre site (proposé)

Aucun script, style, police ou image n'est chargé depuis une autre origine. Les ressources tierces nécessaires sont copiées dans le dépôt, avec leur licence. Un échange avec une autre application WarLike passe par une origine nommée et vérifiée.

## WL-WEB-005 — Un module, une adresse (proposé)

Un navigateur traite `./module.js` et `./module.js?v=2` comme deux modules distincts, avec deux copies de leur état. Les fichiers locaux sont référencés sans suffixe de version ; la fraîcheur est assurée par `Cache-Control: no-cache`.

Origine : des modules chargés sous deux adresses dans WarLike-Studio, où ces suffixes ont été retirés.

## WL-WEB-006 — Les exports sont sûrs à ouvrir (proposé)

- Un export CSV neutralise les cellules qui commenceraient une formule (`=`, `+`, `-`, `@`).
- Un SVG ou un HTML produit échappe tout le texte saisi.
- Un nom de fichier proposé au téléchargement ne contient que des lettres sans accent, des chiffres, espaces, tirets et points.

## WL-WEB-007 — Les autorisations se demandent au moment de s'en servir (proposé)

Microphone, MIDI, caméra, fichiers : la demande suit un geste de l'utilisateur, l'usage s'arrête quand il quitte la fonction, et un refus laisse l'application utilisable. L'en-tête `Permissions-Policy` ferme ce que l'application n'utilise pas.

## WL-AUTH-001 — WarLike Server décide des identités et des droits (proposé)

- WarLike Server est la seule autorité : comptes, rôles, permissions et révocations sont relus dans sa base à chaque requête. Une identité, un rôle ou une liste de projets envoyés par un navigateur ne valent rien.
- **Refus par défaut** : une action absente de la liste des actions connues est refusée, quel que soit le rôle. Les droits se vérifient par utilisateur, par projet et par action, côté serveur.
- Personne ne s'attribue de droits : seul le propriétaire attribue un accès, jamais à lui-même, et la base l'interdit aussi.
- Un changement de mot de passe, de suspension ou de droits révoque les sessions et les codes en attente.

Origine : AGENTS.md de WarLike-Server (« les rôles se relisent en base à chaque requête »), étendu par CC.01 de WarLike Control Center.

## WL-AUTH-002 — Aucun secret dans un navigateur ou dans Git (proposé)

- Une application qui se connecte à Server le fait par **PKCE** : un code à usage unique de courte durée, échangé contre un jeton propre à l'application, gardé **en mémoire seulement** et envoyé sans cookie. Seuls le verifier et le state temporaires passent par `sessionStorage`.
- Les clés des fournisseurs (GitHub, Linear, Slack, Cloudflare, OpenAI, Anthropic, Meshy) sont des secrets de déploiement de Server. Elles n'apparaissent ni dans une page, ni dans le stockage du navigateur, ni dans une réponse d'API, ni dans un journal.
- Le CORS n'autorise que l'origine exacte de l'application, sans `Allow-Credentials` ; la politique `connect-src` d'une page ne liste que les origines dont elle a besoin.
- Un jeton d'une application n'ouvre pas une autre application, ni le relais MCP.

Origine : `docs/suite-app-api.md` de WarLike-Server (Academy, Business), CC.01 de WarLike Control Center.

## WL-AUTH-003 — Une action sensible demande l'accord d'une autre personne (proposé)

Fusionner, déployer, supprimer, dépenser ou configurer un connecteur demande une **approbation** :

- **nominative** : l'auteur et l'approbateur sont enregistrés, et ce ne sont jamais la même personne ;
- **limitée dans le temps** : la demande et l'approbation expirent ;
- **à usage unique** : consommée de façon atomique, elle ne se rejoue pas ;
- **liée à l'action exacte** : même action, même projet, même empreinte des paramètres ; l'approbateur doit avoir encore ses droits au moment de l'exécution.

Le journal de ces décisions ne contient aucun secret.

Origine : CC.01 de WarLike Control Center ; complète WL-PR-006, qui reste la règle pour les dépôts.
