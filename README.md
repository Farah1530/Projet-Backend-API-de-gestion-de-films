# API Films

Projet Backend – CPNV, classe SI-CA2a – 2026-2027

Cette API REST permet de consulter un catalogue de films, leurs réalisateurs, leurs genres et les avis des utilisateurs. Elle est développée avec Node.js, Express et MySQL. Les requêtes se font avec Postman.

**Avancement au 16 décembre 2026** — Les fonctionnalités de S1 à S11 sont en place. Les visiteurs peuvent lire les avis. L'ajout, la modification et la suppression des avis sont prévus pour S12.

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

## Livrables

| Livrable | Semaine | État |
|---|---|---|
| [Cahier des charges](docs/Cahier_des_charges.pdf) | 1 | Rendu |
| [MCD](MCD_API_Films.pdf) et lien GitHub | 2 | Rendu |
| [MLD](docs/MLD_API_Films.pdf) et [schéma MySQL Workbench](docs/MLD_Workbench.pdf) | 3 | Rendu |
| Version 1.0 testable avec Postman et publiée sur GitHub | 8 | En préparation |

Après S12, il restera à vérifier la gestion des erreurs (S13), à documenter les routes avec Swagger (S14), puis à exporter la collection Postman et à publier la version `v1.0` (S15).

Le [journal de travail](docs/Journal_de_travail.md) décrit les séances, les problèmes rencontrés et leurs solutions.
