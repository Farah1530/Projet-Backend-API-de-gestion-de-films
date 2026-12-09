/**
 * Fichier      : src/middlewares/auth.js
 * Auteur       : Farah1530
 * Date         : 09.12.2026
 * Description  : Middlewares de sécurité.
 *                verifierToken : la route demande d'être connecté (sinon 401).
 *                estAdmin      : la route demande d'être admin (sinon 403).
 */

// jsonwebtoken : librairie pour vérifier les tokens
const jwt = require('jsonwebtoken');

// Crée une erreur avec un code HTTP
function httpError(status, message) {
    // On crée une erreur normale avec le message
    const err = new Error(message);
    // On lui ajoute le code HTTP, que errorHandler lira
    err.status = status;
    // On renvoie l'erreur
    return err;
}

// Vérifie que la requête contient un token valide
function verifierToken(req, res, next) {
    // Le token est envoyé dans l'en-tête Authorization sous la forme : "Bearer abc123..."
    const entete = req.headers.authorization;

    // S'il n'y a pas d'en-tête, ou qu'il ne commence pas par "Bearer "
    if (!entete || !entete.startsWith('Bearer ')) {
        // on passe une erreur 401 (pas connecté) à errorHandler
        return next(httpError(401, 'Token manquant : connectez-vous'));
    }

    // On coupe le texte à l'espace : ["Bearer", "abc123..."], et on garde la 2e partie (le token)
    const token = entete.split(' ')[1];

    // On essaie de vérifier le token
    try {
        // jwt.verify vérifie la signature avec la clé secrète et la date d'expiration.
        // S'il est bon, on garde les infos (id et rôle) dans req.utilisateur
        req.utilisateur = jwt.verify(token, process.env.JWT_SECRET);
        // Tout est bon : on passe à la suite (la fonction de la route)
        next();
    } catch (err) {
        // Token faux, modifié ou expiré : erreur 401
        next(httpError(401, 'Token invalide ou expiré'));
    }
}

// Vérifie que l'utilisateur connecté est admin.
// À utiliser APRÈS verifierToken (qui remplit req.utilisateur).
function estAdmin(req, res, next) {
    // Si le rôle n'est pas "admin"
    if (req.utilisateur.role !== 'admin') {
        // on passe une erreur 403 (connecté, mais pas le droit)
        return next(httpError(403, 'Accès réservé aux administrateurs'));
    }
    // C'est un admin : on passe à la suite
    next();
}

// On rend ces deux middlewares utilisables dans les fichiers de routes
module.exports = { verifierToken, estAdmin };
