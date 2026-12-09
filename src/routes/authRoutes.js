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

// POST /api/auth/register : créer un compte
router.post('/register', authController.register);
// POST /api/auth/login : se connecter et recevoir un token
router.post('/login', authController.login);

// On exporte le router pour l'utiliser dans app.js
module.exports = router;
