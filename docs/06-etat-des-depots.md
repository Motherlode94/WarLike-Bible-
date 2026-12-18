# État des dépôts

Relevé du 2026-12-18 sur 56 dépôts, dont 1 vide, par `tools/audit.mjs`. **Page générée : ne pas la modifier à la main.**

Le relevé lit la branche par défaut de chaque dépôt telle qu'elle était ce jour-là. Il ne voit pas les pull requests ouvertes, et ne juge ni la qualité du code ni celle des tests : seulement la présence de ce que les règles demandent.

## Vue d'ensemble

| Règle | Dépôts conformes | Dépôts concernés | Part |
| --- | ---: | ---: | ---: |
| README | 49 | 55 | 89 % |
| Version | 19 | 55 | 35 % |
| Tests | 46 | 55 | 84 % |
| CI | 52 | 55 | 95 % |
| CSP | 8 | 46 | 17 % |
| Règles | 2 | 55 | 4 % |

- **README** : un README d'au moins 400 octets ([règles du dépôt](02-depot.md)).
- **Version** : une version déclarée dans `package.json` ou `pyproject.toml`.
- **Tests** : au moins un fichier de test ([qualité](03-qualite.md)).
- **CI** : au moins un workflow GitHub Actions.
- **CSP** : pour les dépôts qui ont une page `index.html`, une Content-Security-Policy dans `_headers` ou dans la page ([sécurité web](04-securite-web.md)). « — » : pas de page web.
- **Règles** : un fichier `AGENTS.md` ou `CLAUDE.md` ([travail](05-travail.md)).

## Détail

Les dépôts auxquels il manque le plus de choses sont en tête.

| Dépôt | Lignes de code | Tests | Dernier commit | README | Version | Tests | CI | CSP | Règles | Manques |
| --- | ---: | ---: | --- | :-: | :-: | :-: | :-: | :-: | :-: | ---: |
| WarLike-Designer | 0 | 0 | 2026-12-07 | **non** | **non** | **non** | **non** | — | **non** | 5 |
| WarLike-MISC | 375 | 0 | 2026-11-30 | oui | **non** | **non** | **non** | **non** | **non** | 5 |
| WarLike-Android-Hub | 635 | 0 | 2026-11-23 | oui | **non** | **non** | oui | **non** | **non** | 4 |
| Music-Generator | 1 010 | 0 | 2026-11-01 | **non** | **non** | **non** | oui | — | **non** | 4 |
| DIVINE-SHADOW | 5 142 | 0 | 2026-11-06 | oui | **non** | **non** | oui | **non** | **non** | 4 |
| GAMEdesign-Course | 7 787 | 0 | 2026-11-01 | oui | **non** | **non** | oui | **non** | **non** | 4 |
| GAME_HUB-v2 | 166 747 | 12 | 2026-11-12 | **non** | **non** | oui | oui | **non** | **non** | 4 |
| skills-copilot-codespaces-vscode | 0 | 0 | 2026-11-27 | oui | **non** | **non** | oui | — | **non** | 3 |
| WAR-A-R | 2 | 1 | 2026-11-27 | **non** | **non** | oui | oui | — | **non** | 3 |
| WAR-MASTER-LAB | 26 | 1 | 2026-11-27 | **non** | **non** | oui | oui | — | **non** | 3 |
| WarLike-Experience | 112 | 1 | 2026-12-02 | **non** | oui | oui | **non** | — | **non** | 3 |
| WarLike-Tower | 191 | 1 | 2026-11-27 | oui | **non** | oui | oui | **non** | **non** | 3 |
| WarLike-Networks | 252 | 6 | 2026-11-27 | oui | **non** | oui | oui | **non** | **non** | 3 |
| WarLike-Academy | 325 | 4 | 2026-11-30 | oui | **non** | oui | oui | **non** | **non** | 3 |
| WarLike-Radio | 475 | 2 | 2026-11-27 | oui | **non** | oui | oui | **non** | **non** | 3 |
| WarLike-Records | 483 | 3 | 2026-11-30 | oui | **non** | oui | oui | **non** | **non** | 3 |
| WarLike-OSA | 568 | 0 | 2026-11-23 | oui | **non** | **non** | oui | — | **non** | 3 |
| WarLike-Node | 627 | 3 | 2026-11-30 | oui | **non** | oui | oui | **non** | **non** | 3 |
| WarLike-Music-Industry-Center | 726 | 3 | 2026-11-30 | oui | **non** | oui | oui | **non** | **non** | 3 |
| WarLike-Control-Center | 735 | 4 | 2026-11-30 | oui | **non** | oui | oui | **non** | **non** | 3 |
| WarLike-Hub | 837 | 7 | 2026-11-28 | oui | **non** | oui | oui | **non** | **non** | 3 |
| WarLike-Virtual-Idols | 960 | 8 | 2026-11-27 | oui | **non** | oui | oui | **non** | **non** | 3 |
| WarLike-Online | 1 349 | 4 | 2026-11-23 | oui | **non** | oui | oui | **non** | **non** | 3 |
| WarLike-HelianA | 1 377 | 24 | 2026-12-01 | oui | **non** | oui | oui | **non** | **non** | 3 |
| WARLIKE-ONE | 1 619 | 6 | 2026-11-29 | oui | **non** | oui | oui | **non** | **non** | 3 |
| WarLike-Rig-Studio | 1 731 | 7 | 2026-11-27 | oui | **non** | oui | oui | **non** | **non** | 3 |
| WarLike-OSW | 1 744 | 3 | 2026-11-29 | oui | **non** | oui | oui | **non** | **non** | 3 |
| CodeDuo-Academy | 1 874 | 10 | 2026-11-10 | oui | **non** | oui | oui | **non** | **non** | 3 |
| WarLike-Telecom | 2 000 | 8 | 2026-11-30 | oui | **non** | oui | oui | **non** | **non** | 3 |
| WarLike-Ebook | 2 554 | 15 | 2026-12-17 | oui | **non** | oui | oui | **non** | **non** | 3 |
| WarLike-Modeliser | 3 155 | 14 | 2026-12-13 | oui | **non** | oui | oui | **non** | **non** | 3 |
| WarLike-Chat | 3 167 | 11 | 2026-11-30 | oui | **non** | oui | oui | **non** | **non** | 3 |
| multi-funiverse-adventure | 5 882 | 0 | 2026-11-01 | oui | oui | **non** | oui | **non** | **non** | 3 |
| WarLike-Heart | 6 463 | 143 | 2026-11-27 | oui | **non** | oui | oui | **non** | **non** | 3 |
| WAR-Multiverse. | 8 | 1 | 2026-12-08 | oui | **non** | oui | oui | — | **non** | 2 |
| WarLike-MCP | 262 | 2 | 2026-11-27 | oui | oui | oui | oui | **non** | **non** | 2 |
| WarLike-Crypte | 381 | 4 | 2026-11-30 | oui | **non** | oui | oui | oui | **non** | 2 |
| W-Visual-Code | 503 | 2 | 2026-11-17 | oui | oui | oui | oui | **non** | **non** | 2 |
| WarLike-PDF | 632 | 3 | 2026-11-30 | oui | **non** | oui | oui | oui | **non** | 2 |
| Warlike-Browser | 746 | 2 | 2026-11-27 | oui | oui | oui | oui | **non** | **non** | 2 |
| WarLike-Themes | 781 | 4 | 2026-11-30 | oui | oui | oui | oui | **non** | **non** | 2 |
| WarLike-Monteur | 1 072 | 8 | 2026-11-30 | oui | oui | oui | oui | **non** | **non** | 2 |
| WarLike-Business | 1 307 | 12 | 2026-11-30 | oui | **non** | oui | oui | oui | **non** | 2 |
| WarLike-Library | 2 061 | 22 | 2026-12-07 | oui | oui | oui | oui | **non** | **non** | 2 |
| WarLike-ANIMATED | 2 990 | 7 | 2026-12-04 | oui | oui | oui | oui | **non** | **non** | 2 |
| WarLike-Mail | 11 012 | 10 | 2026-11-23 | oui | oui | oui | oui | **non** | **non** | 2 |
| WarLike-Asset-Stores | 16 667 | 42 | 2026-12-12 | oui | oui | oui | oui | **non** | **non** | 2 |
| WarLike-Server | 19 673 | 44 | 2026-12-11 | oui | oui | oui | oui | **non** | **non** | 2 |
| WarLike-Studio | 44 090 | 387 | 2026-12-15 | oui | oui | oui | oui | **non** | **non** | 2 |
| WarWebAssembly | 66 | 5 | 2026-11-26 | oui | oui | oui | oui | oui | **non** | 1 |
| WAR-Multi-Dimension-Framework | 80 | 1 | 2026-12-08 | oui | oui | oui | oui | — | **non** | 1 |
| WarLike-Gaming | 174 | 3 | 2026-12-11 | oui | oui | oui | oui | oui | **non** | 1 |
| WarScripts | 262 | 7 | 2026-12-12 | oui | oui | oui | oui | oui | **non** | 1 |
| WarLike-Bible- | 0 | 0 | vide | · | · | · | · | · | · | vide |
| WarLike-Image-to-3D | 4 411 | 14 | 2026-12-17 | oui | oui | oui | oui | oui | oui | 0 |
| WarLike-Engine | 151 797 | 622 | 2026-12-17 | oui | oui | oui | oui | oui | oui | 0 |

