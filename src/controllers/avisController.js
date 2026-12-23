/**
 * Fichier      : src/controllers/avisController.js
 * Auteur       : Farah1530
 * Date         : 16.12.2026
 * Description  : Logique des avis : consulter les avis d'un film,
 *                donner, modifier et supprimer son avis.
 */

// On utilise le model des films pour vérifier l'id et celui des avis pour le SQL.
const Film = require('../models/filmModel');
const Avis = require('../models/avisModel');

// Crée une erreur avec un code HTTP (400, 403, 404, 409...)
function httpError(status, message) {
    // On crée une erreur normale avec le message
    const err = new Error(message);
    // On lui ajoute le code HTTP, que errorHandler lira
    err.status = status;
    // On renvoie l'erreur pour pouvoir la lancer avec throw
    return err;
}

// Transforme l'id de l'URL en nombre et vérifie qu'il est correct
function lireId(valeur, message) {
    // On transforme le texte de l'URL en nombre
    const id = Number(valeur);
    // L'id doit être un nombre entier plus grand que 0
    if (!Number.isInteger(id) || id < 1) {
        // sinon on lance une erreur 400
        throw httpError(400, message);
    }
    // On renvoie l'id sous forme de nombre
    return id;
}

// Vérifie la note et le commentaire. Renvoie un message d'erreur ou null.
function checkAvis(data) {
    // La note doit être un nombre entier entre 1 et 5
    if (!Number.isInteger(data.note) || data.note < 1 || data.note > 5) {
        // on renvoie le message d'erreur
        return 'La note doit être un nombre entier entre 1 et 5';
    }
    // Le commentaire est facultatif, mais s'il est donné ce doit être du texte
    if (data.commentaire && typeof data.commentaire !== 'string') {
        // on renvoie le message d'erreur
        return 'Le commentaire doit être du texte';
    }
    // Tout est bon
    return null;
}

// Vérifie que l'avis existe et que la personne connectée a le droit d'y toucher
async function checkDroitAvis(req) {
    // On lit l'id de l'avis dans l'URL
    const id = lireId(req.params.id, "L'identifiant de l'avis est invalide");
    // On cherche l'avis dans la base
    const avis = await Avis.findById(id);
    // S'il n'existe pas
    if (!avis) {
        // on lance une erreur 404
        throw httpError(404, 'Avis introuvable');
    }
    // Seul l'auteur de l'avis ou un admin peut le modifier ou le supprimer
    if (avis.id_utilisateur !== req.utilisateur.id && req.utilisateur.role !== 'admin') {
        // sinon on lance une erreur 403
        throw httpError(403, 'Vous pouvez modifier ou supprimer uniquement votre propre avis');
    }
    // On renvoie l'id de l'avis
    return id;
}

// GET /api/films/:id/avis : tout le monde peut consulter les avis d'un film.
async function getByFilm(req, res) {
    // On lit l'id du film dans l'URL
    const idFilm = lireId(req.params.id, "L'identifiant du film est invalide");
    // On vérifie que le film existe
    const filmExiste = await Film.existe(idFilm);
    // S'il n'existe pas
    if (!filmExiste) {
        // on lance une erreur 404
        throw httpError(404, 'Film introuvable');
    }
    // On récupère ses avis (la liste peut être vide)
    const avis = await Avis.findByFilm(idFilm);
    // On renvoie la liste en JSON (code 200)
    res.json(avis);
}

// POST /api/films/:id/avis : la personne connectée donne son avis sur un film
async function create(req, res) {
    // On lit l'id du film dans l'URL
    const idFilm = lireId(req.params.id, "L'identifiant du film est invalide");
    // On récupère les données du body (ou {} si aucun body n'est envoyé)
    const data = req.body || {};
    // On vérifie la note et le commentaire
    const erreur = checkAvis(data);
    // S'il y a un problème
    if (erreur) {
        // on lance une erreur 400
        throw httpError(400, erreur);
    }
    // On vérifie que le film existe
    const filmExiste = await Film.existe(idFilm);
    // S'il n'existe pas
    if (!filmExiste) {
        // on lance une erreur 404
        throw httpError(404, 'Film introuvable');
    }
    // On essaie d'ajouter l'avis
    try {
        // L'auteur est la personne connectée (son id vient du token)
        const id = await Avis.create(data.note, data.commentaire || null, idFilm, req.utilisateur.id);
        // On relit l'avis créé
        const avis = await Avis.findById(id);
        // On le renvoie avec le code 201 (créé)
        res.status(201).json(avis);
    } catch (err) {
        // MySQL refuse un deuxième avis du même utilisateur sur le même film
        if (err.code === 'ER_DUP_ENTRY') {
            // on lance une erreur 409
            throw httpError(409, 'Vous avez déjà donné un avis sur ce film');
        }
        // Les autres erreurs vont à errorHandler
        throw err;
    }
}

// PUT /api/avis/:id : modifie son propre avis
async function update(req, res) {
    // On vérifie que l'avis existe et qu'on a le droit de le modifier
    const id = await checkDroitAvis(req);
    // On récupère les données du body (ou {} si aucun body n'est envoyé)
    const data = req.body || {};
    // On vérifie la note et le commentaire
    const erreur = checkAvis(data);
    // S'il y a un problème
    if (erreur) {
        // on lance une erreur 400
        throw httpError(400, erreur);
    }
    // On modifie l'avis
    await Avis.update(id, data.note, data.commentaire || null);
    // On relit l'avis modifié
    const avis = await Avis.findById(id);
    // On le renvoie en JSON (code 200)
    res.json(avis);
}

// DELETE /api/avis/:id : supprime son propre avis
async function remove(req, res) {
    // On vérifie que l'avis existe et qu'on a le droit de le supprimer
    const id = await checkDroitAvis(req);
    // On supprime l'avis
    await Avis.remove(id);
    // 204 = "supprimé, pas de contenu à renvoyer"
    res.status(204).end();
}

// On rend ces fonctions utilisables dans les fichiers de routes.
module.exports = { getByFilm, create, update, remove };
