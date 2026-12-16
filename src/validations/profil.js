/**
 * Fichier      : src/validations/profil.js
 * Auteur       : Farah1530
 * Date         : 16.12.2026
 * Description  : Vérifications communes à l'inscription et à la modification du profil.
 */

// Vérifie si une valeur reçue est un texte non vide.
function estTexte(valeur) {
    // On vérifie le type avant d'enlever les espaces pour repérer un texte vide.
    return typeof valeur === 'string' && valeur.trim() !== '';
}

// Vérifie le pseudo et l'email envoyés dans le corps de la requête.
function checkProfil(data) {
    // Le pseudo doit contenir au moins un caractère autre qu'un espace.
    if (!estTexte(data.pseudo)) {
        return 'Le pseudo est obligatoire';
    }
    // La colonne pseudo accepte au maximum 50 caractères.
    if (data.pseudo.length > 50) {
        return 'Le pseudo ne doit pas dépasser 50 caractères';
    }
    // Comme à l'inscription, on demande un email avec un @ et un point.
    if (!estTexte(data.email) || !data.email.includes('@') || !data.email.includes('.')) {
        return "L'email n'est pas valide";
    }
    // On vérifie la taille de l'adresse avant de l'envoyer à MySQL.
    if (data.email.trim().length > 255) {
        return "L'email ne doit pas dépasser 255 caractères";
    }
    // Aucun message à renvoyer : les deux champs sont valides.
    return null;
}

// Les deux controllers peuvent réutiliser ces vérifications.
module.exports = { estTexte, checkProfil };
