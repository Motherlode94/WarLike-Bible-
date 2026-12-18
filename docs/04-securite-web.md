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
