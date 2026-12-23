/**
 * Fichier      : src/routes/authRoutes.js
 * Auteur       : Farah1530
 * Date         : 09.12.2026
 * Description  : Routes d'inscription et de connexion.
 */

// On importe Express
const express = require('express');
// On importe le controller d'authentification
const authController = require('../controllers/authController');

// On crée un "router" : un petit groupe de routes qu'on branche dans app.js
const router = express.Router();

/**
 * @openapi
 * /api/auth/register:
 *   post:
 *     tags: [Authentification]
 *     summary: Créer un compte
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           example:
 *             pseudo: farah
 *             email: farah@mail.com
 *             mot_de_passe: motdepasse1
 *     responses:
 *       201:
 *         description: Compte créé
 *       400:
 *         description: Données invalides
 *       409:
 *         description: Doublon
 */
// POST /api/auth/register : créer un compte
router.post('/register', authController.register);
/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     tags: [Authentification]
 *     summary: Se connecter et recevoir un token
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           example:
 *             email: farah@mail.com
 *             mot_de_passe: motdepasse1
 *     responses:
 *       200:
 *         description: Token renvoyé
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Email ou mot de passe incorrect
 */
// POST /api/auth/login : se connecter et recevoir un token
router.post('/login', authController.login);

// On exporte le router pour l'utiliser dans app.js
module.exports = router;
