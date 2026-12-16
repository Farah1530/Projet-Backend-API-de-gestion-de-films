/**
 * Fichier      : src/controllers/utilisateurController.js
 * Auteur       : Farah1530
 * Date         : 16.12.2026
 * Description  : Traite les demandes concernant les utilisateurs.
 */

// Le model contient les requêtes SQL sur la table utilisateur.
const Utilisateur = require('../models/utilisateurModel');

// GET /api/utilisateurs : renvoie la liste des comptes à l'administrateur.
async function getAll(req, res) {
    // Les droits ont déjà été vérifiés dans la route.
    // La requête (req) ne demande aucun filtre, on récupère donc toute la liste.
    const utilisateurs = await Utilisateur.findAll();
    // On utilise res pour envoyer la liste en JSON avec le code 200.
    res.json(utilisateurs);
}

// On rend la fonction utilisable dans le fichier des routes.
module.exports = { getAll };
