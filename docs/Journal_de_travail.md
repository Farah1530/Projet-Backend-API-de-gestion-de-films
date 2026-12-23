# Journal de travail – API de gestion de films

Projet Backend – CPNV SI-CA2a – 2026-2027
Auteur : Farah1530 (projet réalisé seul)
Période : du 4 novembre 2026 au 13 janvier 2027 (≈ 27 h prévues)

> À remplir à chaque séance : ce qui a été fait, le temps passé, les problèmes et leurs solutions.
> Le but est qu'une autre personne puisse refaire le même chemin en lisant ce journal.

## Récapitulatif du temps

| Sprint | Période | Temps prévu | Temps comptabilisé |
|---|---|---|---|
| Analyse | 4 – 11 nov. | 4 h | 7 h 10 |
| Sprint 1 | 11 – 24 nov. | 7 h | 7 h 10 |
| Sprint 2 | 25 nov. – 8 déc. | 5 h | 4 h 45 |
| Sprint 3 | 9 – 22 déc. | 7 h | 6 h 40 |
| Sprint 4 | 23 déc. – 13 janv. | 4 h | 3 h 20 |
| **Total** | | **27 h** | **29 h 05** |

Pour le 16 décembre, j'ai compté la séance entière de 13 h 20 à 16 h 40. Je n'ai pas chronométré chaque tâche séparément.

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

## Semaine 7 – 16 décembre 2026

**Horaire de la séance :** 13 h 20 – 16 h 40 (3 h 20).

La semaine passée, je pouvais déjà créer un compte et me connecter. Aujourd'hui, j'ai repris le sprint 3 avec la gestion des utilisateurs, puis la consultation des avis.

| Tâche | Story / livrable |
|---|---|
| Liste des utilisateurs sans les mots de passe, réservée aux admins | S10 |
| Modification du pseudo et de l'email de son propre compte. Un admin peut aussi modifier les autres profils | S10 |
| Suppression d'un compte et de ses avis par un admin | S10 |
| Affichage des avis d'un film avec le pseudo, la note, le commentaire et la date, du plus récent au plus ancien | S11 |
| Mise à jour du README avec les étapes pour démarrer l'API et les routes à utiliser dans Postman | README |

**Problèmes rencontrés :**
- Un token reste valable 2 h. Si un admin supprime un compte entre-temps, comment empêcher la personne de continuer à utiliser son token ?
- Si la recherche des avis renvoie une liste vide, on ne sait pas si le film existe ou si personne ne l'a encore noté.

**Solutions :**
- Après la vérification du token, `verifierToken` recherche le compte dans MySQL. Si le compte n'existe plus, l'API renvoie 401. Sinon, elle utilise le rôle actuel du compte.
- Pour `GET /api/films/:id/avis`, l'API vérifie d'abord si le film existe. Par exemple, pour le film 6, la réponse était 200 avec `[]` car il n'avait pas encore d'avis. Pour un film inexistant, l'API renvoie 404 « Film introuvable ».

**Vérifications avec des comptes fictifs :**
- Avec le token d'un utilisateur, `PUT /api/utilisateurs/:id` a renvoyé 200 pour son propre profil et 403 pour celui d'un autre compte.
- Après la suppression d'un compte par l'admin (204), seul l'avis de l'autre compte est resté dans la base de test. L'ancien token du compte supprimé a bien renvoyé 401.
- Pour consulter les avis sans me connecter, je peux reprendre un `id_film` de la liste `GET /api/films` et le mettre à la place de `:id` dans `GET /api/films/:id/avis`.

**Utilisation de l'IA :** j'ai demandé à l'IA de coder les routes de S10 et S11, de les vérifier avec des données fictives et de m'expliquer comment refaire les essais dans Postman. Elle m'a aussi aidée à mettre à jour le README et ce journal.

**Livré / terminé :** S10, S11 et le README sur GitHub.

**Prochaine étape :** S12. Il reste à ajouter, modifier et supprimer un avis. Chaque utilisateur pourra donner une seule note de 1 à 5 par film.

---

## Semaine 8 – 23 décembre 2026

**Horaire de la séance :** 13 h 20 – 16 h 40 (3 h 20). Comme pour la semaine 7, j'ai compté la séance entière.

Dernière séance de développement : j'ai terminé S12 puis tout le sprint 4 pour livrer la version 1.0.

| Tâche | Story / livrable |
|---|---|
| Ajouter un avis sur un film (`POST /api/films/:id/avis`), note de 1 à 5, un seul avis par film | S12 |
| Modifier et supprimer son avis (`PUT` / `DELETE /api/avis/:id`), seulement l'auteur ou un admin | S12 |
| Vérification des cas d'erreur : id invalide, JSON mal formé, route inconnue, doublons | S13 |
| Documentation Swagger générée depuis les commentaires `@openapi` des routes, page `/api-docs` | S14 |
| Collection Postman de 41 requêtes avec leurs tests, rangées dans l'ordre (création → tests → suppression) | S15 |
| Vérification des en-têtes de tous les fichiers, mise à jour du README | S15 |
| Release `v1.0` sur GitHub | S15 |

**Problèmes rencontrés :**
- Un JSON mal écrit dans Postman (virgule oubliée) renvoyait un message technique en anglais (« Unexpected end of JSON input »).
- En lançant toute la collection Postman, deux tests échouaient : la suppression d'un genre et d'un réalisateur renvoyait 200 alors que le test attendait 204.

**Solutions :**
- Dans `errorHandler`, si l'erreur vient du JSON (`entity.parse.failed`), l'API renvoie 400 avec « Le JSON envoyé est mal formé ».
- Les routes des genres et des réalisateurs renvoient 200 avec un message de confirmation depuis le sprint 1. J'ai corrigé les tests et la documentation pour qu'ils attendent 200. Après correction : 41 requêtes, 80 tests, 0 échec.

**Utilisation de l'IA :** j'ai demandé à l'IA de coder S12 à S15, de lancer les tests et de m'aider à préparer la présentation. La collection Postman a été lancée en entier pour vérifier toutes les routes.

**Livré / terminé :** S12 à S15, version 1.0 (release GitHub). Tous les sprints sont terminés.

**Prochaine étape :** présentation du projet.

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
