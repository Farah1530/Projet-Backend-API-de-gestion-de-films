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
// Si les deux vérifications passent, le controller renvoie la liste.
router.get('/', verifierToken, estAdmin, utilisateurController.getAll);

// PUT /api/utilisateurs/:id : le controller vérifie si la personne connectée
// est admin ou si elle modifie son propre profil.
router.put('/:id', verifierToken, utilisateurController.update);

// DELETE /api/utilisateurs/:id : seul un administrateur connecté peut supprimer un compte.
router.delete('/:id', verifierToken, estAdmin, utilisateurController.remove);

// On exporte le router pour le brancher dans app.js.
module.exports = router;
