/**
 * Fichier      : src/controllers/filmController.js
 * Auteur       : Farah1530
 * Date         : 02.12.2026
 * Description  : Logique des routes /api/films.
 *                Vérifie les données reçues, appelle le model,
 *                puis renvoie la bonne réponse (code HTTP + JSON).
 */

// On importe le model des films (les fonctions qui font le SQL)
const Film = require('../models/filmModel');

// Crée une erreur avec un code HTTP (400, 404...)
function httpError(status, message) {
    // On crée une erreur normale avec le message
    const err = new Error(message);
    // On lui ajoute le code HTTP, que errorHandler lira
    err.status = status;
    // On renvoie l'erreur pour pouvoir la lancer avec throw
    return err;
}

// Vérifie que la valeur est un nombre entier positif (1, 2, 3...)
function estEntierPositif(valeur) {
    // Number.isInteger vérifie que c'est un nombre entier, et on veut plus que 0
    return Number.isInteger(valeur) && valeur > 0;
}

// Vérifie toutes les données d'un film. Renvoie un message d'erreur ou null.
function checkFilm(data) {
    // Le titre est obligatoire et doit être du texte
    if (!data.titre || typeof data.titre !== 'string' || data.titre.trim() === '') {
        // on renvoie le message d'erreur
        return 'Le titre est obligatoire';
    }
    // Le titre fait 255 caractères maximum
    if (data.titre.length > 255) {
        // on renvoie le message d'erreur
        return 'Le titre ne doit pas dépasser 255 caractères';
    }
    // L'année de sortie doit être un nombre entier entre 1888 (premier film) et 2100
    if (!Number.isInteger(data.annee_sortie) || data.annee_sortie < 1888 || data.annee_sortie > 2100) {
        // on renvoie le message d'erreur
        return "L'année de sortie doit être un nombre entre 1888 et 2100";
    }
    // La durée (en minutes) doit être un nombre entier plus grand que 0
    if (!estEntierPositif(data.duree)) {
        // on renvoie le message d'erreur
        return 'La durée doit être un nombre de minutes plus grand que 0';
    }
    // Le réalisateur est obligatoire (son id)
    if (!estEntierPositif(data.id_realisateur)) {
        // on renvoie le message d'erreur
        return 'Le réalisateur (id_realisateur) est obligatoire';
    }
    // genres doit être une liste avec au moins un élément
    if (!Array.isArray(data.genres) || data.genres.length === 0) {
        // on renvoie le message d'erreur
        return 'Le film doit avoir au moins un genre (genres : [1, 2...])';
    }
    // On regarde chaque genre de la liste un par un
    for (const idGenre of data.genres) {
        // Si ce genre n'est pas un id valide
        if (!estEntierPositif(idGenre)) {
            // on renvoie le message d'erreur
            return 'Les genres doivent être des id (nombres entiers)';
        }
    }
    // Tout est bon
    return null;
}

// Vérifie dans la base que le réalisateur et les genres existent vraiment
async function checkLiens(data) {
    // On vérifie que le réalisateur existe
    const realisateurOk = await Film.realisateurExiste(data.id_realisateur);
    // S'il n'existe pas
    if (!realisateurOk) {
        // on lance une erreur 400
        throw httpError(400, "Le réalisateur indiqué n'existe pas");
    }
    // On fait une nouvelle liste des genres sans doublons (ex : [1, 1, 2] devient [1, 2])
    const genres = [];
    // On parcourt les genres reçus un par un
    for (const idGenre of data.genres) {
        // Si ce genre n'est pas encore dans la nouvelle liste
        if (!genres.includes(idGenre)) {
            // on l'ajoute
            genres.push(idGenre);
        }
    }
    // On compte combien de ces genres existent dans la base
    const total = await Film.compterGenres(genres);
    // S'il en manque, au moins un genre n'existe pas
    if (total !== genres.length) {
        // on lance une erreur 400
        throw httpError(400, "Un ou plusieurs genres indiqués n'existent pas");
    }
    // On renvoie la liste des genres sans doublons
    return genres;
}

// Prépare l'objet film à enregistrer à partir des données reçues
function preparerFilm(data) {
    // On renvoie seulement les champs de la table film
    return {
        titre: data.titre.trim(),               // titre sans espaces au début et à la fin
        annee_sortie: data.annee_sortie,        // année de sortie
        duree: data.duree,                      // durée en minutes
        synopsis: data.synopsis || null,        // résumé (facultatif)
        affiche: data.affiche || null,          // lien de l'affiche (facultatif)
        id_realisateur: data.id_realisateur     // id du réalisateur
    };
}

// GET /api/films : renvoie tous les films
async function getAll(req, res) {
    // On demande la liste des films au model
    const films = await Film.findAll();
    // On renvoie la liste en JSON (code 200)
    res.json(films);
}

// GET /api/films/:id : renvoie un film avec son réalisateur et ses genres
async function getOne(req, res) {
    // On cherche le film avec l'id de l'URL
    const film = await Film.findById(req.params.id);
    // Si on ne l'a pas trouvé
    if (!film) {
        // on lance une erreur 404
        throw httpError(404, 'Film introuvable');
    }
    // Sinon on le renvoie en JSON
    res.json(film);
}

// POST /api/films : ajoute un film
async function create(req, res) {
    // On récupère les données du body (ou {} si aucun body n'est envoyé)
    const data = req.body || {};

    // On vérifie les données
    const erreur = checkFilm(data);
    // S'il y a un problème
    if (erreur) {
        // on lance une erreur 400
        throw httpError(400, erreur);
    }

    // On vérifie que le réalisateur et les genres existent
    const genres = await checkLiens(data);
    // On ajoute le film et ses genres dans la base
    const id = await Film.create(preparerFilm(data), genres);
    // On relit le film complet
    const film = await Film.findById(id);
    // On le renvoie avec le code 201 (créé)
    res.status(201).json(film);
}

// PUT /api/films/:id : modifie un film et ses genres
async function update(req, res) {
    // On récupère les données du body (ou {} si aucun body n'est envoyé)
    const data = req.body || {};

    // On vérifie les données
    const erreur = checkFilm(data);
    // S'il y a un problème
    if (erreur) {
        // on lance une erreur 400
        throw httpError(400, erreur);
    }

    // On vérifie que le réalisateur et les genres existent
    const genres = await checkLiens(data);
    // On modifie le film et ses genres
    const lignes = await Film.update(req.params.id, preparerFilm(data), genres);
    // Si aucun film n'a été trouvé
    if (lignes === 0) {
        // on lance une erreur 404
        throw httpError(404, 'Film introuvable');
    }
    // On relit le film modifié
    const film = await Film.findById(req.params.id);
    // On le renvoie en JSON
    res.json(film);
}

// DELETE /api/films/:id : supprime un film
async function remove(req, res) {
    // On supprime le film qui a l'id de l'URL
    const lignes = await Film.remove(req.params.id);
    // Si aucun film n'a été supprimé, il n'existait pas
    if (lignes === 0) {
        // on lance une erreur 404
        throw httpError(404, 'Film introuvable');
    }
    // 204 = "supprimé, pas de contenu à renvoyer"
    res.status(204).end();
}

// On rend ces fonctions utilisables dans le fichier des routes
module.exports = { getAll, getOne, create, update, remove };
