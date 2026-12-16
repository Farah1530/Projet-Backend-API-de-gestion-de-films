/**
 * Fichier      : src/controllers/utilisateurController.js
 * Auteur       : Farah1530
 * Date         : 16.12.2026
 * Description  : Traite les demandes concernant les utilisateurs.
 */

// Le model contient les requêtes SQL sur la table utilisateur.
const Utilisateur = require('../models/utilisateurModel');
// On réutilise les règles de l'inscription pour le pseudo et l'email.
const { checkProfil } = require('../validations/profil');

// Prépare une erreur pour le middleware errorHandler.
function httpError(status, message) {
    // On associe le message à son code HTTP pour l'envoyer au client.
    const err = new Error(message);
    err.status = status;
    // Le controller pourra lancer cette erreur avec throw.
    return err;
}

// GET /api/utilisateurs : renvoie la liste des comptes à l'administrateur.
async function getAll(req, res) {
    // Les droits ont déjà été vérifiés dans la route.
    // La requête (req) ne demande aucun filtre, on récupère donc toute la liste.
    const utilisateurs = await Utilisateur.findAll();
    // On utilise res pour envoyer la liste en JSON avec le code 200.
    res.json(utilisateurs);
}

// Vérifie l'id reçu dans l'URL avant de modifier ou de supprimer un compte.
function lireId(valeur) {
    // On accepte seulement les chiffres pour éviter de viser un autre compte par erreur.
    const id = Number(valeur);
    if (!/^[0-9]+$/.test(valeur) || !Number.isSafeInteger(id) || id < 1) {
        throw httpError(400, "L'identifiant de l'utilisateur est invalide");
    }
    // On renvoie un nombre entier positif, comme l'id du compte connecté.
    return id;
}

// PUT /api/utilisateurs/:id : modifie un profil et renvoie ses informations.
async function update(req, res) {
    // On récupère l'id du profil à modifier dans la requête.
    const id = lireId(req.params.id);

    // Seul un admin peut modifier un compte différent du sien.
    if (req.utilisateur.role !== 'admin' && req.utilisateur.id !== id) {
        throw httpError(403, 'Vous pouvez modifier uniquement votre propre profil');
    }

    // Si la requête ne contient pas de données, on vérifie un objet vide.
    const data = req.body || {};
    const erreur = checkProfil(data);
    // On arrête la modification si le pseudo ou l'email est incorrect.
    if (erreur) {
        throw httpError(400, erreur);
    }

    // On garde uniquement les deux champs autorisés et on enlève les espaces autour.
    const pseudo = data.pseudo.trim();
    const email = data.email.trim().toLowerCase();
    try {
        // On demande au model de modifier le compte indiqué dans l'URL.
        const lignes = await Utilisateur.update(id, pseudo, email);
        // Si l'id ne correspond à aucun compte, on prévient le client.
        if (lignes === 0) {
            throw httpError(404, 'Utilisateur introuvable');
        }
    } catch (err) {
        // MySQL refuse les doublons sur les deux colonnes uniques.
        if (err.code === 'ER_DUP_ENTRY') {
            throw httpError(409, 'Ce pseudo ou cet email est déjà utilisé');
        }
        // Les autres erreurs sont traitées par errorHandler.
        throw err;
    }

    // On relit le compte sans son mot de passe et on le renvoie en JSON (200).
    const utilisateur = await Utilisateur.findById(id);
    res.json(utilisateur);
}

// DELETE /api/utilisateurs/:id : supprime le compte demandé par l'admin.
async function remove(req, res) {
    // La route a déjà vérifié les droits. On lit l'id du compte à supprimer.
    const id = lireId(req.params.id);
    // Le model renvoie le nombre de comptes supprimés par MySQL.
    const lignes = await Utilisateur.remove(id);
    // Si rien n'a été supprimé, le compte n'existait pas.
    if (lignes === 0) {
        throw httpError(404, 'Utilisateur introuvable');
    }
    // Le code 204 confirme la suppression sans envoyer de contenu.
    res.status(204).end();
}

// On rend les fonctions utilisables dans le fichier des routes.
module.exports = { getAll, update, remove };
