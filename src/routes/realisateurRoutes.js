/**
 * Fichier      : src/routes/realisateurRoutes.js
 * Auteur       : Farah1530
 * Date         : 18.11.2026
 * Description  : Liste des routes pour les réalisateurs.
 *                Chaque URL est reliée à une fonction du controller.
 */

// On importe Express
const express = require('express');
// On importe le controller des réalisateurs (les fonctions à appeler)
const realisateurController = require('../controllers/realisateurController');
// On importe les middlewares de sécurité (token obligatoire + rôle admin)
const { verifierToken, estAdmin } = require('../middlewares/auth');

// On crée un "router" : un petit groupe de routes qu'on branche dans app.js
const router = express.Router();

// Lire (GET) est ouvert à tous. Ajouter, modifier et supprimer demandent
// d'être connecté (verifierToken) ET admin (estAdmin), dans cet ordre.

// Les chemins ci-dessous s'ajoutent à /api/realisateurs (défini dans app.js)

/**
 * @openapi
 * /api/realisateurs:
 *   get:
 *     tags: [Réalisateurs]
 *     summary: Liste des réalisateurs
 *     responses:
 *       200:
 *         description: Liste
 */
// GET /api/realisateurs : liste de tous les réalisateurs
router.get('/', realisateurController.getAll);
/**
 * @openapi
 * /api/realisateurs/{id}:
 *   get:
 *     tags: [Réalisateurs]
 *     summary: Détail d'un élément (réalisateurs)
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
// GET /api/realisateurs/3 : le réalisateur numéro 3
router.get('/:id', realisateurController.getOne);
/**
 * @openapi
 * /api/realisateurs:
 *   post:
 *     tags: [Réalisateurs]
 *     summary: Ajouter (admin)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           example:
 *             nom: Nolan
 *             prenom: Christopher
 *             date_naissance: 1970-07-30
 *             nationalite: Britannique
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
// POST /api/realisateurs : ajouter un réalisateur
router.post('/', verifierToken, estAdmin, realisateurController.create);
/**
 * @openapi
 * /api/realisateurs/{id}:
 *   put:
 *     tags: [Réalisateurs]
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
 *             nom: Nolan
 *             prenom: Christopher
 *             date_naissance: 1970-07-30
 *             nationalite: Britannique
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
// PUT /api/realisateurs/3 : modifier le réalisateur numéro 3
router.put('/:id', verifierToken, estAdmin, realisateurController.update);
/**
 * @openapi
 * /api/realisateurs/{id}:
 *   delete:
 *     tags: [Réalisateurs]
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
 *       200:
 *         description: Supprimé
 *       401:
 *         description: Token manquant ou invalide
 *       403:
 *         description: Pas le droit
 *       404:
 *         description: Introuvable
 *       409:
 *         description: Encore utilisé
 */
// DELETE /api/realisateurs/3 : supprimer le réalisateur numéro 3
router.delete('/:id', verifierToken, estAdmin, realisateurController.remove);

// On exporte le router pour l'utiliser dans app.js
module.exports = router;
