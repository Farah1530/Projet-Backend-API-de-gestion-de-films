/**
 * Fichier      : src/models/avisModel.js
 * Auteur       : Farah1530
 * Date         : 16.12.2026
 * Description  : Requêtes SQL sur la table avis
 *                (consulter, ajouter, modifier et supprimer un avis).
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

// Récupère un seul avis grâce à son id
async function findById(id) {
    // On cherche l'avis qui a cet id
    const [rows] = await pool.query('SELECT * FROM avis WHERE id_avis = ?', [id]);
    // On renvoie la première ligne, ou undefined si l'avis n'existe pas
    return rows[0];
}

// Ajoute un avis. Renvoie l'id du nouvel avis.
async function create(note, commentaire, idFilm, idUtilisateur) {
    // On insère l'avis. La date est mise automatiquement par MySQL.
    const [result] = await pool.query(
        'INSERT INTO avis (note, commentaire, id_film, id_utilisateur) VALUES (?, ?, ?, ?)',
        [note, commentaire, idFilm, idUtilisateur]
    );
    // On renvoie l'id créé par MySQL
    return result.insertId;
}

// Modifie la note et le commentaire d'un avis
async function update(id, note, commentaire) {
    // On met à jour l'avis qui a cet id
    const [result] = await pool.query(
        'UPDATE avis SET note = ?, commentaire = ? WHERE id_avis = ?',
        [note, commentaire, id]
    );
    // Nombre de lignes trouvées : 0 veut dire que l'avis n'existe pas
    return result.affectedRows;
}

// Supprime un avis
async function remove(id) {
    // On supprime l'avis qui a cet id
    const [result] = await pool.query('DELETE FROM avis WHERE id_avis = ?', [id]);
    // Nombre de lignes supprimées
    return result.affectedRows;
}

// On rend ces fonctions utilisables dans le controller.
module.exports = { findByFilm, findById, create, update, remove };
