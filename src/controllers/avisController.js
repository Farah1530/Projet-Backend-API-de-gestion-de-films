/**
 * Fichier      : src/controllers/avisController.js
 * Auteur       : Farah1530
 * Date         : 16.12.2026
 * Description  : Vérifie le film demandé et renvoie ses avis.
 */

// On utilise le model des films pour vérifier l'id et celui des avis pour lire la liste.
const Film = require('../models/filmModel');
const Avis = require('../models/avisModel');

// GET /api/films/:id/avis : tout le monde peut consulter les avis d'un film.
async function getByFilm(req, res) {
    // On récupère l'identifiant dans l'URL de la requête.
    const idFilm = req.params.id;
    // On vérifie que l'URL contient un entier positif avant d'interroger MySQL.
    if (!/^[0-9]+$/.test(idFilm) || Number(idFilm) < 1) {
        return res.status(400).json({ message: "L'identifiant du film est invalide" });
    }

    // On distingue un film introuvable d'un film qui n'a pas encore reçu d'avis.
    const filmExiste = await Film.existe(idFilm);
    if (!filmExiste) {
        // On arrête la recherche et on signale que le film n'existe pas.
        return res.status(404).json({ message: 'Film introuvable' });
    }

    // Le film existe. On renvoie ses avis en JSON avec le code 200, même si la liste est vide.
    const avis = await Avis.findByFilm(idFilm);
    res.json(avis);
}

// On rend cette fonction utilisable dans les routes des films.
module.exports = { getByFilm };
