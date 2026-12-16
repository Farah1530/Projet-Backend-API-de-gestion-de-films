/**
 * Fichier      : src/routes/filmRoutes.js
 * Auteur       : Farah1530
 * Date         : 02.12.2026
 * Description  : Liste des routes pour les films.
 *                Chaque URL est reliée à une fonction du controller.
 */

// On importe Express
const express = require('express');
// On importe le controller des films (les fonctions à appeler)
const filmController = require('../controllers/filmController');
// Le controller des avis s'occupe des avis du film sélectionné.
const avisController = require('../controllers/avisController');
// On importe les middlewares de sécurité (token obligatoire + rôle admin)
const { verifierToken, estAdmin } = require('../middlewares/auth');

// On crée un "router" : un petit groupe de routes qu'on branche dans app.js
const router = express.Router();

// Lire (GET) est ouvert à tous. Ajouter, modifier et supprimer demandent
// d'être connecté (verifierToken) ET admin (estAdmin), dans cet ordre.

// Les chemins ci-dessous s'ajoutent à /api/films (défini dans app.js)

// GET /api/films : liste de tous les films
router.get('/', filmController.getAll);
// GET /api/films/3 : le film numéro 3 avec son réalisateur et ses genres
router.get('/:id', filmController.getOne);
// GET /api/films/3/avis : avis du film numéro 3, accessibles sans connexion
router.get('/:id/avis', avisController.getByFilm);
// POST /api/films : ajouter un film
router.post('/', verifierToken, estAdmin, filmController.create);
// PUT /api/films/3 : modifier le film numéro 3
router.put('/:id', verifierToken, estAdmin, filmController.update);
// DELETE /api/films/3 : supprimer le film numéro 3
router.delete('/:id', verifierToken, estAdmin, filmController.remove);

// On exporte le router pour l'utiliser dans app.js
module.exports = router;
