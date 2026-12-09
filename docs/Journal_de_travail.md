# Journal de travail – API de gestion de films

Projet Backend – CPNV SI-CA2a – 2026-2027
Auteur : Farah1530 (projet réalisé seul)
Période : du 4 novembre 2026 au 13 janvier 2027 (≈ 27 h prévues)

> À remplir à chaque séance : ce qui a été fait, le temps passé, les problèmes et leurs solutions.
> Le but est qu'une autre personne puisse refaire le même chemin en lisant ce journal.

## Récapitulatif du temps

| Sprint | Période | Temps prévu | Temps réel |
|---|---|---|---|
| Analyse | 4 – 11 nov. | 4 h | 7 h 10 |
| Sprint 1 | 11 – 24 nov. | 7 h | 7 h 10 |
| Sprint 2 | 25 nov. – 8 déc. | 5 h | 4 h 45 |
| Sprint 3 | 9 – 22 déc. | 7 h | 3 h 20 (en cours) |
| Sprint 4 | 23 déc. – 13 janv. | 4 h | … |
| **Total** | | **27 h** | **22 h 25** (en cours) |

---

## Semaine 1 – 4 novembre 2026

| Tâche | Durée | Story / livrable |
|---|---|---|
| Lecture du cahier des charges de la prof et de la grille d'évaluation | 30 min | – |
| Choix du sujet : API de gestion de films | 15 min | – |
| Rédaction du cahier des charges du projet | 1 h 45 | Livrable semaine 1 |
| Création du dépôt GitHub, du README et du `.gitignore` | 30 min | – |

**Problèmes rencontrés :** aucun.
**Livré :** cahier des charges (PDF sur Teams).

---

## Semaine 2 – 11 novembre 2026

| Tâche | Durée | Story / livrable |
|---|---|---|
| Conception du MCD : 5 entités (film, réalisateur, genre, utilisateur, avis) et 4 associations | 1 h 15 | Livrable semaine 2 |
| Vérification des cardinalités et des règles de gestion | 20 min | – |
| Première version du MLD (6 tables dont la table de liaison `film_genre`) | 45 min | Livrable semaine 3 |
| Version modifiable du MCD dans draw.io | 20 min | – |
| Rédaction des 15 stories avec leurs tests d'acceptation | 1 h | – |
| Création du GitHub Project : tableau Todo / In Progress / Done, champ Sprint (4 sprints de 2 semaines), une issue par story | 30 min | – |

**Problèmes rencontrés :** aucun.

**Livré :** MCD (PDF) et lien GitHub sur Teams.

**Utilisation de l'IA :** aide pour vérifier le MCD, proposer une première version du MLD et des stories. Tout a été relu et validé par moi.

---

## Semaine 3 – 18 novembre 2026

| Tâche | Durée | Story / livrable |
|---|---|---|
| Mise en place de l'API : Node.js, Express, connexion MySQL (pool), gestion des erreurs, route 404 | 1 h 30 | S1 |
| Script SQL de création de la base `api_films` (6 tables) exécuté dans HeidiSQL | 45 min | S1 |
| Commit de la story S1 | 10 min | S1 |
| MLD mis en PDF : détail des colonnes + schéma généré avec MySQL Workbench (Reverse Engineer) | 30 min | Livrable semaine 3 |
| CRUD des genres : model, controller, routes (`/api/genres`) | 1 h 45 | S2 / S3 |
| Tests des routes des genres dans Postman (201, 200, 400, 404, 409) | 30 min | S2 / S3 |
| CRUD des réalisateurs : model, controller, routes (`/api/realisateurs`), refus de suppression si le réalisateur a des films (409) | 1 h 30 | S4 / S5 |
| Tests des routes des réalisateurs dans Postman (201, 200, 400, 404, 409) | 30 min | S4 / S5 |

**Problèmes rencontrés :**
- Un POST envoyé sans body dans Postman renvoyait une erreur 500.
- Les dates de naissance revenaient décalées d'un jour (`1970-07-29T23:00:00.000Z` au lieu de `1970-07-30`).
- En ajoutant un film à la main dans HeidiSQL, erreur SQL 1452 (« foreign key constraint fails »).

**Solutions :**
- Avec Express 5, `req.body` est vide quand aucun body n'est envoyé : ajout de `req.body || {}` pour renvoyer une erreur 400 claire à la place.
- Dans Postman, toujours choisir Body → raw → JSON.
- Ajout de `dateStrings: ['DATE']` dans la connexion MySQL pour recevoir les dates en texte, sans fuseau horaire.
- Le réalisateur avec l'id 1 n'existait plus (MySQL ne réutilise pas les id supprimés) : vérifier l'id avec `SELECT * FROM realisateur;` puis utiliser le bon `id_realisateur`.

**Livré / terminé :** MLD (PDF) sur Teams, stories S1 à S5 (sprint 1 terminé).
**Prochaine étape :** sprint 2, CRUD des films (S6 / S7) avec leurs genres.

**Utilisation de l'IA :** je me suis aidée de l'IA pour déboguer le code qui ne marchait pas et pour comprendre où j'avais fait des fautes.

---

## Semaines 4 et 5 – 25 novembre et 2 décembre 2026

| Tâche | Durée | Story / livrable |
|---|---|---|
| Analyse des stories S6 / S7 : film avec son réalisateur et ses genres (table de liaison `film_genre`) | 30 min | S6 / S7 |
| Model des films : liste avec le nom du réalisateur (JOIN), détail avec réalisateur et genres | 1 h | S6 |
| Ajout et modification d'un film avec ses genres dans une transaction (tout est enregistré ou rien) | 1 h 15 | S7 |
| Controller des films : vérification des données (titre, année, durée, réalisateur, au moins un genre) | 1 h | S7 |
| Routes `/api/films` (GET, POST, PUT, DELETE) | 15 min | S6 / S7 |
| Tests des routes des films dans Postman (201, 200, 204, 400, 404) | 45 min | S6 / S7 |

**Problèmes rencontrés :**
- Dans Postman, erreur 404 « Route POST /api/film introuvable ».
- Dans HeidiSQL, l'année s'affichait `2'010` au lieu de `2010`.

**Solutions :**
- Il manquait le « s » dans l'URL : la bonne route est `/api/films`.
- Ce n'est qu'un affichage de HeidiSQL (séparateur de milliers suisse) : la valeur dans la base est bien 2010, comme le montre la réponse de l'API.

**Livré / terminé :** stories S6 et S7 (sprint 2 terminé).
**Prochaine étape :** sprint 3, création de compte, connexion avec token, utilisateurs et avis (S8 à S12).

---

## Semaine 6 – 9 décembre 2026

| Tâche | Durée | Story / livrable |
|---|---|---|
| Installation de `bcryptjs` et `jsonwebtoken`, ajout de `JWT_SECRET` dans le `.env` | 10 min | S8 / S9 |
| Model des utilisateurs : recherche par email, par id, création | 25 min | S8 |
| Inscription (`/api/auth/register`) : vérification des données, mot de passe haché, email unique (409) | 45 min | S8 |
| Connexion (`/api/auth/login`) : vérification du mot de passe et création d'un token JWT valable 2 h | 35 min | S9 |
| Middlewares `verifierToken` (401) et `estAdmin` (403) | 35 min | S9 |
| Protection des POST / PUT / DELETE des genres, réalisateurs et films (admin seulement) | 15 min | S9 |
| Tests dans Postman (201, 200, 401, 403, 409) | 35 min | S8 / S9 |

**Problèmes rencontrés :**
- Avec le token admin, l'ajout d'un genre renvoyait 409 « Ce genre existe déjà ».
- Après avoir passé mon compte en admin, les routes protégées renvoyaient encore 403.

**Solutions :**
- Le nom du genre était déjà dans la base : il suffisait d'en choisir un autre (Thriller → 201).
- L'ancien token contenait encore le rôle « user » : se reconnecter pour recevoir un nouveau token avec le rôle « admin ».

**Livré / terminé :** stories S8 et S9.
**Prochaine étape :** S10 (gestion des utilisateurs), S11 et S12 (avis sur les films).

---

## Modèle pour les prochaines séances

```
## Semaine X – JJ mois 2026

| Tâche | Durée | Story / livrable |
|---|---|---|
| … | … | S… |

**Problèmes rencontrés :** …
**Solutions :** …
**Livré / terminé :** …
**Prochaine étape :** …
```
