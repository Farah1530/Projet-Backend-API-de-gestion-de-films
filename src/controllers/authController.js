/**
 * Fichier      : src/controllers/authController.js
 * Auteur       : Farah1530
 * Date         : 09.12.2026
 * Description  : Inscription et connexion des utilisateurs.
 *                À la connexion, l'API renvoie un token (JWT) qui sert
 *                ensuite à prouver qui on est sur les routes protégées.
 */

// bcryptjs : librairie pour hacher les mots de passe (les rendre illisibles)
const bcrypt = require('bcryptjs');
// jsonwebtoken : librairie pour créer et vérifier les tokens
const jwt = require('jsonwebtoken');
// On importe le model des utilisateurs (les fonctions qui font le SQL)
const Utilisateur = require('../models/utilisateurModel');

// Crée une erreur avec un code HTTP (400, 401, 409...)
function httpError(status, message) {
    // On crée une erreur normale avec le message
    const err = new Error(message);
    // On lui ajoute le code HTTP, que errorHandler lira
    err.status = status;
    // On renvoie l'erreur pour pouvoir la lancer avec throw
    return err;
}

// Vérifie que la valeur est un texte non vide
function estTexte(valeur) {
    // C'est du texte et il ne contient pas que des espaces
    return typeof valeur === 'string' && valeur.trim() !== '';
}

// Vérifie les données de l'inscription. Renvoie un message d'erreur ou null.
function checkInscription(data) {
    // Le pseudo est obligatoire
    if (!estTexte(data.pseudo)) {
        // on renvoie le message d'erreur
        return 'Le pseudo est obligatoire';
    }
    // Le pseudo fait 50 caractères maximum
    if (data.pseudo.length > 50) {
        // on renvoie le message d'erreur
        return 'Le pseudo ne doit pas dépasser 50 caractères';
    }
    // L'email doit ressembler à un email : du texte, un @, du texte, un point, du texte
    if (!estTexte(data.email) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        // on renvoie le message d'erreur
        return "L'email n'est pas valide";
    }
    // Le mot de passe doit faire au moins 8 caractères
    if (!estTexte(data.mot_de_passe) || data.mot_de_passe.length < 8) {
        // on renvoie le message d'erreur
        return 'Le mot de passe doit faire au moins 8 caractères';
    }
    // Tout est bon
    return null;
}

// POST /api/auth/register : créer un compte
async function register(req, res) {
    // On récupère les données du body (ou {} si aucun body n'est envoyé)
    const data = req.body || {};

    // On vérifie les données
    const erreur = checkInscription(data);
    // S'il y a un problème
    if (erreur) {
        // on lance une erreur 400
        throw httpError(400, erreur);
    }

    // On hache le mot de passe. Le 10 = la difficulté du hachage (plus c'est haut, plus c'est lent à casser).
    const motDePasseHache = await bcrypt.hash(data.mot_de_passe, 10);

    // On essaie d'ajouter l'utilisateur
    try {
        // On l'ajoute avec le mot de passe haché (jamais en clair dans la base)
        const id = await Utilisateur.create(data.pseudo.trim(), data.email.trim().toLowerCase(), motDePasseHache);
        // On relit l'utilisateur créé (sans le mot de passe)
        const utilisateur = await Utilisateur.findById(id);
        // On le renvoie avec le code 201 (créé)
        res.status(201).json(utilisateur);
    } catch (err) {
        // Si le pseudo ou l'email existe déjà (colonnes UNIQUE)
        if (err.code === 'ER_DUP_ENTRY') {
            // on lance une erreur 409 (conflit)
            throw httpError(409, 'Ce pseudo ou cet email est déjà utilisé');
        }
        // Autre problème : erreur 500
        throw err;
    }
}

// POST /api/auth/login : se connecter et recevoir un token
async function login(req, res) {
    // On récupère l'email et le mot de passe du body
    const { email, mot_de_passe } = req.body || {};

    // Les deux champs sont obligatoires
    if (!estTexte(email) || !estTexte(mot_de_passe)) {
        // on lance une erreur 400
        throw httpError(400, "L'email et le mot de passe sont obligatoires");
    }

    // On cherche l'utilisateur avec cet email
    const utilisateur = await Utilisateur.findByEmail(email.trim().toLowerCase());
    // On compare le mot de passe reçu avec le mot de passe haché de la base.
    // Si l'utilisateur n'existe pas, le résultat est false.
    const motDePasseOk = utilisateur && await bcrypt.compare(mot_de_passe, utilisateur.mot_de_passe);

    // Si l'email ou le mot de passe est faux
    if (!motDePasseOk) {
        // on lance une erreur 401. On ne dit pas lequel des deux est faux (sécurité).
        throw httpError(401, 'Email ou mot de passe incorrect');
    }

    // On crée le token. Il contient l'id et le rôle de l'utilisateur,
    // il est signé avec la clé secrète du .env et il expire après 2 heures.
    const token = jwt.sign(
        { id: utilisateur.id_utilisateur, role: utilisateur.role },
        process.env.JWT_SECRET,
        { expiresIn: '2h' }
    );

    // On renvoie le token (code 200)
    res.json({ token: token });
}

// On rend ces fonctions utilisables dans le fichier des routes
module.exports = { register, login };
