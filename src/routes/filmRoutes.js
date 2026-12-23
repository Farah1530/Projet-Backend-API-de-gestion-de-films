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

/**
 * @openapi
 * /api/films:
 *   get:
 *     tags: [Films]
 *     summary: Liste des films
 *     responses:
 *       200:
 *         description: Liste
 */
// GET /api/films : liste de tous les films
router.get('/', filmController.getAll);
/**
 * @openapi
 * /api/films/{id}:
 *   get:
 *     tags: [Films]
 *     summary: Détail d'un élément (films)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Trouvé
 *       404:
 *         description: Introuvable
 */
// GET /api/films/3 : le film numéro 3 avec son réalisateur et ses genres
router.get('/:id', filmController.getOne);
/**
 * @openapi
 * /api/films/{id}/avis:
 *   get:
 *     tags: [Avis]
 *     summary: Avis d'un film
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Liste des avis
 *       400:
 *         description: Données invalides
 *       404:
 *         description: Introuvable
 */
// GET /api/films/3/avis : avis du film numéro 3, accessibles sans connexion
router.get('/:id/avis', avisController.getByFilm);
/**
 * @openapi
 * /api/films/{id}/avis:
 *   post:
 *     tags: [Avis]
 *     summary: Donner son avis sur un film
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           example:
 *             note: 4
 *             commentaire: Très bon film
 *     responses:
 *       201:
 *         description: Avis créé
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Token manquant ou invalide
 *       404:
 *         description: Introuvable
 *       409:
 *         description: Avis déjà donné
 */
// POST /api/films/3/avis : donner son avis sur le film numéro 3 (il faut être connecté)
router.post('/:id/avis', verifierToken, avisController.create);
/**
 * @openapi
 * /api/films:
 *   post:
 *     tags: [Films]
 *     summary: Ajouter (admin)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           example:
 *             titre: Inception
 *             annee_sortie: 2010
 *             duree: 148
 *             synopsis: Un voleur de rêves
 *             id_realisateur: 1
 *             genres: [1, 2]
 *     responses:
 *       201:
 *         description: Créé
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Token manquant ou invalide
 *       403:
 *         description: Pas le droit
 */
// POST /api/films : ajouter un film
router.post('/', verifierToken, estAdmin, filmController.create);
/**
 * @openapi
 * /api/films/{id}:
 *   put:
 *     tags: [Films]
 *     summary: Modifier (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           example:
 *             titre: Inception
 *             annee_sortie: 2010
 *             duree: 148
 *             synopsis: Un voleur de rêves
 *             id_realisateur: 1
 *             genres: [1, 2]
 *     responses:
 *       200:
 *         description: Modifié
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Token manquant ou invalide
 *       403:
 *         description: Pas le droit
 *       404:
 *         description: Introuvable
 */
// PUT /api/films/3 : modifier le film numéro 3
router.put('/:id', verifierToken, estAdmin, filmController.update);
/**
 * @openapi
 * /api/films/{id}:
 *   delete:
 *     tags: [Films]
 *     summary: Supprimer (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Supprimé
 *       401:
 *         description: Token manquant ou invalide
 *       403:
 *         description: Pas le droit
 *       404:
 *         description: Introuvable
 */
// DELETE /api/films/3 : supprimer le film numéro 3
router.delete('/:id', verifierToken, estAdmin, filmController.remove);

// On exporte le router pour l'utiliser dans app.js
module.exports = router;
