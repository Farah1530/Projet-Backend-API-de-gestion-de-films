/**
 * Fichier      : src/models/avisModel.js
 * Auteur       : Farah1530
 * Date         : 16.12.2026
 * Description  : Requêtes SQL pour consulter les avis des films.
 */

// On utilise la connexion MySQL du projet.
const { pool } = require('../config/db');

// Récupère les avis du film dont on a reçu l'identifiant.
async function findByFilm(idFilm) {
    // La jointure permet d'afficher le pseudo de chaque auteur sans son email ni son mot de passe.
    // Le ? correspond à idFilm. On classe les avis du plus récent au plus ancien.
    const [rows] = await pool.query(
        'SELECT a.id_avis, a.note, a.commentaire, a.date_avis, u.pseudo ' +
        'FROM avis a JOIN utilisateur u ON a.id_utilisateur = u.id_utilisateur ' +
        'WHERE a.id_film = ? ORDER BY a.date_avis DESC, a.id_avis DESC',
        [idFilm]
    );
    // Si personne n'a encore donné son avis, MySQL renvoie une liste vide.
    return rows;
}

// Le controller peut maintenant demander les avis d'un film.
module.exports = { findByFilm };
