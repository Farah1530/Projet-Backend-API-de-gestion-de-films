/**
 * Fichier      : src/models/filmModel.js
 * Auteur       : Farah1530
 * Date         : 02.12.2026
 * Description  : Requêtes SQL sur la table film et sur la table de liaison
 *                film_genre (les genres d'un film).
 *                Ce fichier parle uniquement à la base de données.
 */

// On récupère le pool de connexions MySQL créé dans db.js
const { pool } = require('../config/db');

// Récupère tous les films avec le nom de leur réalisateur
async function findAll() {
    // JOIN : on relie chaque film à son réalisateur grâce à id_realisateur
    // pour pouvoir afficher son nom et son prénom avec le film
    const [rows] = await pool.query(
        'SELECT f.*, r.nom AS realisateur_nom, r.prenom AS realisateur_prenom ' +
        'FROM film f JOIN realisateur r ON f.id_realisateur = r.id_realisateur ' +
        'ORDER BY f.titre'
    );
    // On renvoie la liste des films
    return rows;
}

// Récupère un seul film avec son réalisateur et ses genres
async function findById(id) {
    // On cherche le film qui a cet id
    const [films] = await pool.query('SELECT * FROM film WHERE id_film = ?', [id]);
    // On garde la première ligne (ou undefined si le film n'existe pas)
    const film = films[0];
    // Si le film n'existe pas, on s'arrête là
    if (!film) return undefined;

    // On cherche son réalisateur
    const [realisateurs] = await pool.query(
        'SELECT * FROM realisateur WHERE id_realisateur = ?',
        [film.id_realisateur]
    );
    // On ajoute le réalisateur dans l'objet film
    film.realisateur = realisateurs[0];

    // On cherche ses genres en passant par la table de liaison film_genre
    const [genres] = await pool.query(
        'SELECT g.* FROM genre g JOIN film_genre fg ON g.id_genre = fg.id_genre ' +
        'WHERE fg.id_film = ? ORDER BY g.nom',
        [id]
    );
    // On ajoute la liste des genres dans l'objet film
    film.genres = genres;

    // On renvoie le film complet
    return film;
}

// Vérifie si un film existe sans charger son réalisateur et ses genres.
async function existe(idFilm) {
    // On cherche seulement l'identifiant du film demandé dans l'URL.
    const [rows] = await pool.query('SELECT id_film FROM film WHERE id_film = ?', [idFilm]);
    // Si MySQL a trouvé une ligne, le film existe, même s'il n'a aucun avis.
    return rows.length > 0;
}

// Vérifie si un réalisateur existe (renvoie true ou false)
async function realisateurExiste(idRealisateur) {
    // On cherche le réalisateur avec cet id
    const [rows] = await pool.query(
        'SELECT id_realisateur FROM realisateur WHERE id_realisateur = ?',
        [idRealisateur]
    );
    // S'il y a au moins une ligne, il existe
    return rows.length > 0;
}

// Compte combien de genres de la liste existent vraiment dans la base
async function compterGenres(idsGenres) {
    // IN (?) : MySQL remplace ? par la liste, par exemple IN (1, 2, 3)
    const [rows] = await pool.query(
        'SELECT COUNT(*) AS total FROM genre WHERE id_genre IN (?)',
        [idsGenres]
    );
    // On renvoie le nombre trouvé
    return rows[0].total;
}

// Ajoute les genres d'un film dans la table de liaison film_genre
async function ajouterGenres(connection, idFilm, idsGenres) {
    // Pour chaque id de genre de la liste...
    for (const idGenre of idsGenres) {
        // ...on ajoute une ligne (id_film, id_genre)
        await connection.query(
            'INSERT INTO film_genre (id_film, id_genre) VALUES (?, ?)',
            [idFilm, idGenre]
        );
    }
}

// Ajoute un film et ses genres. Renvoie l'id du nouveau film.
async function create(film, idsGenres) {
    // On emprunte une connexion au pool pour faire une "transaction" :
    // soit tout est enregistré (le film ET ses genres), soit rien du tout
    const connection = await pool.getConnection();
    // try : on essaie, catch : on annule si ça rate, finally : on rend la connexion
    try {
        // On démarre la transaction
        await connection.beginTransaction();
        // On ajoute le film
        const [result] = await connection.query(
            'INSERT INTO film (titre, annee_sortie, duree, synopsis, affiche, id_realisateur) ' +
            'VALUES (?, ?, ?, ?, ?, ?)',
            [film.titre, film.annee_sortie, film.duree, film.synopsis, film.affiche, film.id_realisateur]
        );
        // On ajoute ses genres avec l'id que MySQL vient de créer
        await ajouterGenres(connection, result.insertId, idsGenres);
        // Tout s'est bien passé : on valide la transaction
        await connection.commit();
        // On renvoie l'id du nouveau film
        return result.insertId;
    } catch (err) {
        // Un problème : on annule tout ce qui a été fait dans la transaction
        await connection.rollback();
        // On relance l'erreur pour que le controller la gère
        throw err;
    } finally {
        // Dans tous les cas, on rend la connexion au pool
        connection.release();
    }
}

// Modifie un film et remplace ses genres. Renvoie le nombre de films trouvés.
async function update(id, film, idsGenres) {
    // On emprunte une connexion pour faire une transaction
    const connection = await pool.getConnection();
    // On essaie de tout modifier
    try {
        // On démarre la transaction
        await connection.beginTransaction();
        // On modifie les informations du film
        const [result] = await connection.query(
            'UPDATE film SET titre = ?, annee_sortie = ?, duree = ?, synopsis = ?, affiche = ?, id_realisateur = ? ' +
            'WHERE id_film = ?',
            [film.titre, film.annee_sortie, film.duree, film.synopsis, film.affiche, film.id_realisateur, id]
        );
        // Si le film existe, on remplace ses genres
        if (result.affectedRows > 0) {
            // On supprime les anciens genres du film
            await connection.query('DELETE FROM film_genre WHERE id_film = ?', [id]);
            // On ajoute les nouveaux genres
            await ajouterGenres(connection, id, idsGenres);
        }
        // On valide la transaction
        await connection.commit();
        // On renvoie le nombre de films trouvés (0 = n'existe pas)
        return result.affectedRows;
    } catch (err) {
        // Un problème : on annule tout
        await connection.rollback();
        // On relance l'erreur
        throw err;
    } finally {
        // On rend la connexion au pool
        connection.release();
    }
}

// Supprime un film. Ses avis et ses liens film_genre sont supprimés
// automatiquement par MySQL (ON DELETE CASCADE).
async function remove(id) {
    // On supprime le film qui a cet id
    const [result] = await pool.query('DELETE FROM film WHERE id_film = ?', [id]);
    // Nombre de films supprimés : 0 veut dire qu'il n'existait pas
    return result.affectedRows;
}

// On rend ces fonctions utilisables dans le controller
module.exports = { findAll, findById, existe, realisateurExiste, compterGenres, create, update, remove };
