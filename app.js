/**
 * Fichier      : app.js
 * Auteur       : Farah1530
 * Date         : 11.11.2026
 * Description  : Point d'entrée de l'API Films. Configure Express,
 *                vérifie la connexion à la base et démarre le serveur.
 *                C'est ce fichier qui est lancé par la commande "npm start".
 */

// Charge les variables du fichier .env (mot de passe MySQL, port...)
// dans process.env. Doit être fait en premier, avant d'utiliser ces variables.
require('dotenv').config();

// express : la librairie qui permet de créer le serveur web et les routes
const express = require('express');
// db : notre fichier de connexion à MySQL (src/config/db.js)
const db = require('./src/config/db');
// errorHandler : notre fonction qui transforme les erreurs en réponses JSON propres
const errorHandler = require('./src/middlewares/errorHandler');

// Création de l'application Express (c'est notre serveur)
const app = express();

// Port d'écoute : celui du .env s'il existe, sinon 3000 par défaut
const PORT = process.env.PORT || 3000;

// Middleware : permet à Express de lire le JSON envoyé dans le corps
// des requêtes POST et PUT (par exemple depuis Postman).
// Sans cette ligne, req.body serait vide.
app.use(express.json());

// Documentation de l'API : page Swagger sur http://localhost:3000/api-docs
// swagger-ui-express affiche la documentation générée dans src/config/swagger.js
const swaggerUi = require('swagger-ui-express');
// On branche la page de documentation sur l'adresse /api-docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(require('./src/config/swagger')));

// Route de test : GET http://localhost:3000/
// Sert uniquement à vérifier que l'API répond.
// req = la requête reçue, res = la réponse qu'on renvoie
app.get('/', (req, res) => {
    // On renvoie un petit message en JSON pour dire que l'API marche
    res.json({ message: 'API Films opérationnelle' });
});

// Routes d'inscription et de connexion : /api/auth/register et /api/auth/login
app.use('/api/auth', require('./src/routes/authRoutes'));

// Routes des genres : toutes les URL qui commencent par /api/genres
// sont gérées dans src/routes/genreRoutes.js
app.use('/api/genres', require('./src/routes/genreRoutes'));

// Routes des réalisateurs : toutes les URL qui commencent par /api/realisateurs
// sont gérées dans src/routes/realisateurRoutes.js
app.use('/api/realisateurs', require('./src/routes/realisateurRoutes'));

// Routes des films : toutes les URL qui commencent par /api/films
// sont gérées dans src/routes/filmRoutes.js
app.use('/api/films', require('./src/routes/filmRoutes'));

// Routes des utilisateurs : la liste des comptes est réservée aux admins.
app.use('/api/utilisateurs', require('./src/routes/utilisateurRoutes'));

// Routes des avis : modifier et supprimer son avis (/api/avis/:id)
app.use('/api/avis', require('./src/routes/avisRoutes'));

// Route inconnue : si aucune route au-dessus ne correspond,
// Express arrive ici. On renvoie une erreur 404 en JSON
// au lieu de la page HTML par défaut d'Express.
// Elle doit être placée APRÈS toutes les autres routes.
app.use((req, res) => {
    // On renvoie 404 avec la méthode (GET, POST...) et l'URL demandée
    res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} introuvable` });
});

// Gestion des erreurs : si une route lève une erreur, Express l'envoie ici.
// Ce middleware doit être déclaré en tout dernier.
app.use(errorHandler);

/**
 * Démarre le serveur après avoir vérifié la connexion à MySQL.
 * "async" permet d'utiliser "await" pour attendre la réponse de la base.
 * Si la base est inaccessible, on affiche un message clair et on arrête
 * le programme proprement, au lieu de laisser l'API planter plus tard.
 */
async function startServer() {
    // On essaie de se connecter à la base
    try {
        // On attend que la base réponde avant d'aller plus loin
        await db.testConnection();
        // Ça a marché : on l'affiche dans la console
        console.log('Connexion à la base de données réussie');
    } catch (error) {
        // La connexion a échoué : MySQL éteint, mauvais mot de passe, base inexistante...
        // On affiche l'erreur dans la console
        console.error('Impossible de se connecter à la base de données :', error.message);
        // On donne une piste pour corriger le problème
        console.error('Vérifie que MySQL est démarré et que le fichier .env est correct.');
        // Arrête le programme avec le code 1 (= erreur)
        process.exit(1);
    }

    // La base est OK : le serveur commence à écouter les requêtes sur le port
    app.listen(PORT, () => {
        // On affiche l'adresse du serveur dans la console
        console.log(`Serveur démarré sur http://localhost:${PORT}`);
    });
}

// Lancement du serveur
startServer();
