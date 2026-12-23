/**
 * Fichier      : src/routes/avisRoutes.js
 * Auteur       : Farah1530
 * Date         : 23.12.2026
 * Description  : Routes pour modifier et supprimer un avis.
 *                (Consulter et ajouter un avis se fait dans filmRoutes.js)
 */

// On importe Express
const express = require('express');
// On importe le controller des avis
const avisController = require('../controllers/avisController');
// On importe le middleware qui vérifie le token
const { verifierToken } = require('../middlewares/auth');

// On crée un "router" : un petit groupe de routes qu'on branche dans app.js
const router = express.Router();

// Les chemins ci-dessous s'ajoutent à /api/avis (défini dans app.js).
// Il faut être connecté, et le controller vérifie qu'on est l'auteur (ou admin).

/**
 * @openapi
 * /api/avis/{id}:
 *   put:
 *     tags: [Avis]
 *     summary: Modifier son avis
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
 *             note: 5
 *             commentaire: Super film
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
// PUT /api/avis/3 : modifier l'avis numéro 3
router.put('/:id', verifierToken, avisController.update);
/**
 * @openapi
 * /api/avis/{id}:
 *   delete:
 *     tags: [Avis]
 *     summary: Supprimer son avis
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
// DELETE /api/avis/3 : supprimer l'avis numéro 3
router.delete('/:id', verifierToken, avisController.remove);

// On exporte le router pour l'utiliser dans app.js
module.exports = router;
