/**
 * Fichier      : src/config/swagger.js
 * Auteur       : Farah1530
 * Date         : 23.12.2026
 * Description  : Configuration de la documentation Swagger.
 *                La documentation est générée à partir des commentaires
 *                @openapi écrits au-dessus des routes (dossier src/routes).
 */

// swagger-jsdoc lit les commentaires @openapi et fabrique la documentation
const swaggerJsdoc = require('swagger-jsdoc');

// Les informations générales de la documentation
const options = {
    definition: {
        openapi: '3.0.0',                       // version du format de documentation
        info: {
            title: 'API Films',                 // titre affiché en haut de la page
            version: '1.0.0',                   // version de l'API
            description: 'API de gestion de films, réalisateurs, genres, utilisateurs et avis'
        },
        servers: [
            { url: 'http://localhost:3000' }    // adresse de l'API sur notre ordinateur
        ],
        components: {
            securitySchemes: {
                // On explique à Swagger que certaines routes demandent un token "Bearer"
                bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
            }
        }
    },
    // Les fichiers où Swagger va chercher les commentaires @openapi
    apis: ['./src/routes/*.js']
};

// On génère la documentation une seule fois au démarrage
const swaggerSpec = swaggerJsdoc(options);

// On rend la documentation utilisable dans app.js
module.exports = swaggerSpec;
