/**
 * Fichier      : src/models/utilisateurModel.js
 * Auteur       : Farah1530
 * Date         : 09.12.2026
 * Description  : Requêtes SQL sur la table utilisateur.
 *                Ce fichier parle uniquement à la base de données.
 */

// On récupère le pool de connexions MySQL créé dans db.js
const { pool } = require('../config/db');

// Récupère la liste des utilisateurs pour l'administrateur.
async function findAll() {
    // On liste tous les comptes, donc on n'a pas besoin d'un id en paramètre.
    // On choisit les quatre colonnes à afficher pour exclure le mot de passe.
    const [rows] = await pool.query(
        'SELECT id_utilisateur, pseudo, email, role FROM utilisateur ORDER BY pseudo'
    );
    // On renvoie les utilisateurs triés par pseudo, ou une liste vide s'il n'y en a pas.
    return rows;
}

// Cherche un utilisateur avec son email (mot de passe haché compris,
// car on en a besoin pour vérifier la connexion)
async function findByEmail(email) {
    // On cherche l'utilisateur qui a cet email
    const [rows] = await pool.query('SELECT * FROM utilisateur WHERE email = ?', [email]);
    // On renvoie la première ligne, ou undefined s'il n'existe pas
    return rows[0];
}

// Cherche un utilisateur avec son id, SANS le mot de passe
async function findById(id) {
    // On choisit les colonnes une par une pour ne jamais renvoyer le mot de passe
    const [rows] = await pool.query(
        'SELECT id_utilisateur, pseudo, email, role FROM utilisateur WHERE id_utilisateur = ?',
        [id]
    );
    // On renvoie la première ligne, ou undefined s'il n'existe pas
    return rows[0];
}

// Ajoute un utilisateur. Le mot de passe reçu ici est déjà haché.
async function create(pseudo, email, motDePasseHache) {
    // On insère l'utilisateur. Le rôle n'est pas donné : MySQL met "user" par défaut.
    const [result] = await pool.query(
        'INSERT INTO utilisateur (pseudo, email, mot_de_passe) VALUES (?, ?, ?)',
        [pseudo, email, motDePasseHache]
    );
    // On renvoie l'id créé par MySQL
    return result.insertId;
}

// Modifie le pseudo et l'email du compte qui correspond à l'id demandé.
async function update(id, pseudo, email) {
    // Les trois valeurs remplacent les ? dans l'ordre : pseudo, email puis id.
    // Le rôle et le mot de passe ne font pas partie des colonnes modifiées.
    const [result] = await pool.query(
        'UPDATE utilisateur SET pseudo = ?, email = ? WHERE id_utilisateur = ?',
        [pseudo, email, id]
    );
    // Si aucune ligne ne correspond à cet id, le controller renverra une erreur 404.
    return result.affectedRows;
}

// Supprime un compte et laisse MySQL supprimer ses avis avec ON DELETE CASCADE.
async function remove(id) {
    // Le ? correspond à l'id du seul compte à supprimer.
    const [result] = await pool.query('DELETE FROM utilisateur WHERE id_utilisateur = ?', [id]);
    // On renvoie 1 si le compte a été supprimé et 0 si l'id n'existait pas.
    return result.affectedRows;
}

// On rend ces fonctions utilisables dans les controllers
module.exports = { findAll, findByEmail, findById, create, update, remove };
