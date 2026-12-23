# API Films

Projet Backend – CPNV, classe SI-CA2a – 2026-2027

Cette API REST permet de consulter un catalogue de films, leurs réalisateurs, leurs genres et les avis des utilisateurs. Elle est développée avec Node.js, Express et MySQL. Les requêtes se font avec Postman.

**Version 1.0** — Les 15 stories sont terminées : CRUD des films, genres, réalisateurs, utilisateurs et avis, sécurité par token JWT, documentation Swagger et collection Postman.

## Démarrer l'API en local

Il faut avoir installé Node.js avec npm et démarré MySQL.

1. Depuis le dossier du projet, lancer `npm ci` pour installer les dépendances.
2. Si la base `api_films` n'existe pas encore, exécuter [le script SQL](database/script.sql) dans MySQL. **Le script supprime la base existante et ses données avant de la recréer.** Une installation neuve contient six tables vides.
3. Copier [`.env.example`](.env.example) dans un fichier `.env` à la racine du projet. Renseigner les paramètres MySQL et choisir une clé secrète aléatoire pour `JWT_SECRET`.
4. Lancer `npm start`. Le serveur démarre une fois la connexion à MySQL établie.
5. Dans Postman, envoyer `GET http://localhost:3000/`. Si tout fonctionne, l'API répond `200` avec `{"message":"API Films opérationnelle"}`. Si le port a été modifié dans `.env`, remplacer `3000` par le port choisi.

## Routes et droits d'accès

Les chemins ci-dessous s'ajoutent à `http://localhost:3000`. Remplacer `:id` par l'identifiant de l'élément concerné.

### Catalogue et avis

Les mêmes opérations sont disponibles pour `/api/films`, `/api/genres` et `/api/realisateurs`. Voici les routes pour les films.

| Méthode | Chemin | Action | Accès |
|---|---|---|---|
| GET | `/api/films` | Lister les films | Public |
| GET | `/api/films/:id` | Voir un film avec son réalisateur et ses genres | Public |
| POST | `/api/films` | Ajouter un film | Admin |
| PUT | `/api/films/:id` | Modifier un film | Admin |
| DELETE | `/api/films/:id` | Supprimer un film | Admin |

Pour **lire les avis d'un film**, envoyer `GET /api/films/:id/avis` sans token. Utiliser un `id_film` obtenu avec `GET /api/films`. Les avis sont classés du plus récent au plus ancien et indiquent le pseudo de l'auteur, la note, le commentaire et la date.

- `200` avec `[]` signifie que le film existe mais n'a pas encore d'avis.
- `404` avec `{"message":"Film introuvable"}` signifie que le film n'existe pas.

Pour **donner, modifier ou supprimer son avis**, il faut être connecté (Bearer Token) :

| Méthode | Chemin | Action | Accès |
|---|---|---|---|
| POST | `/api/films/:id/avis` | Donner son avis : `note` de 1 à 5 et `commentaire` (facultatif) | Connecté |
| PUT | `/api/avis/:id` | Modifier son avis | Auteur de l'avis ou admin |
| DELETE | `/api/avis/:id` | Supprimer son avis | Auteur de l'avis ou admin |

Un utilisateur ne peut donner qu'un seul avis par film (`409` sinon).

### Comptes et connexion

| Méthode | Chemin | Action | Accès |
|---|---|---|---|
| POST | `/api/auth/register` | Créer un compte avec le rôle `user` | Public |
| POST | `/api/auth/login` | Obtenir un token JWT valable 2 heures | Public |
| GET | `/api/utilisateurs` | Lister les comptes sans les mots de passe | Admin |
| PUT | `/api/utilisateurs/:id` | Modifier le pseudo et l'e-mail | Propriétaire du compte ou admin |
| DELETE | `/api/utilisateurs/:id` | Supprimer un compte et ses avis | Admin |

Dans Postman, sélectionner **Body → raw → JSON** pour envoyer les données.

1. À l'inscription, envoyer `pseudo`, `email` et `mot_de_passe` (8 caractères minimum). Le pseudo et l'e-mail doivent être uniques. Le mot de passe est haché avec bcryptjs avant l'enregistrement.
2. À la connexion, envoyer `email` et `mot_de_passe`. Copier la valeur de `token` dans la réponse.
3. Pour une route protégée, choisir **Authorization → Bearer Token** et coller le token. L'API renvoie `401` si le token manque ou n'est plus valide et `403` si le compte n'a pas les droits nécessaires.

Pour modifier un profil, envoyer les deux champs `pseudo` et `email`. Le rôle et le mot de passe restent inchangés.

## Documentation Swagger

Quand l'API est démarrée, la documentation de toutes les routes est disponible sur **http://localhost:3000/api-docs**. Elle est générée automatiquement à partir des commentaires `@openapi` écrits au-dessus des routes (dossier `src/routes`). Le bouton **Authorize** permet de coller un token pour essayer les routes protégées.

## Tests avec Postman

La collection [postman/API_Films.postman_collection.json](postman/API_Films.postman_collection.json) contient 41 requêtes avec leurs tests (codes 200, 201, 204, 400, 401, 403, 404, 409).

1. Dans Postman : **Import** → choisir le fichier de la collection.
2. Dans l'onglet **Variables** de la collection, remplir `emailAdmin` et `motDePasseAdmin` avec un compte admin.
3. Démarrer l'API puis cliquer sur **Run collection**. Les requêtes s'exécutent dans l'ordre : les données de test sont créées puis supprimées à la fin.

Pour passer un compte en admin, exécuter dans MySQL : `UPDATE utilisateur SET role = 'admin' WHERE email = '...';` puis se reconnecter pour recevoir un nouveau token.

## Livrables

| Livrable | Semaine | État |
|---|---|---|
| [Cahier des charges](docs/Cahier_des_charges.pdf) | 1 | Rendu |
| [MCD](docs/MCD_API_Films.pdf) et lien GitHub | 2 | Rendu |
| [MLD](docs/MLD_API_Films.pdf) et [schéma MySQL Workbench](docs/MLD_Workbench.pdf) | 3 | Rendu |
| Version 1.0 testable avec Postman et publiée sur GitHub (release `v1.0`) | 8 | Rendu |

Le [journal de travail](docs/Journal_de_travail.md) décrit les séances, les problèmes rencontrés et leurs solutions.
