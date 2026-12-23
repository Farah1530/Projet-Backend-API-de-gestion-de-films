/**
 * Fichier      : src/routes/utilisateurRoutes.js
 * Auteur       : Farah1530
 * Date         : 16.12.2026
 * Description  : Routes de gestion des utilisateurs et droits d'accès.
 */

// On importe Express, le controller et les deux vérifications de sécurité.
const express = require('express');
const utilisateurController = require('../controllers/utilisateurController');
const { verifierToken, estAdmin } = require('../middlewares/auth');

// On regroupe ici les routes qui commencent par /api/utilisateurs.
const router = express.Router();

// GET /api/utilisateurs : on vérifie d'abord le token, puis le rôle admin.
/**
 * @openapi
 * /api/utilisateurs:
 *   get:
 *     tags: [Utilisateurs]
 *     summary: Liste des comptes (admin)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste
 *       401:
 *         description: Token manquant ou invalide
 *       403:
 *         description: Pas le droit
 */
// Si les deux vérifications passent, le controller renvoie la liste.
router.get('/', verifierToken, estAdmin, utilisateurController.getAll);

// PUT /api/utilisateurs/:id : le controller vérifie si la personne connectée
/**
 * @openapi
 * /api/utilisateurs/{id}:
 *   put:
 *     tags: [Utilisateurs]
 *     summary: Modifier son profil (ou n'importe lequel si admin)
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
 *             pseudo: farah
 *             email: farah@mail.com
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
 *       409:
 *         description: Doublon
 */
// est admin ou si elle modifie son propre profil.
router.put('/:id', verifierToken, utilisateurController.update);

/**
 * @openapi
 * /api/utilisateurs/{id}:
 *   delete:
 *     tags: [Utilisateurs]
 *     summary: Supprimer un compte (admin)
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
// DELETE /api/utilisateurs/:id : seul un administrateur connecté peut supprimer un compte.
router.delete('/:id', verifierToken, estAdmin, utilisateurController.remove);

// On exporte le router pour le brancher dans app.js.
module.exports = router;
