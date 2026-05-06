/**
 * LOGIQUE DE LA BARRE DE NAVIGATION (NAVBAR)
 * 1. Initialisation des variables globales
 * 2. Fonction d'affichage et masquage automatique
 * 3. Gestionnaires d'événements (Scroll, Click, Touch)
 * 4. Exécution initiale
 */

// 1. Sélection de la navbar et définition du délai de masquage
let navbar = document.querySelector('.navbar');
let timeout;

/**
 * 2. Fonction showNavbar : Gère l'apparition de la barre
 * Elle supprime la classe de masquage et réinitialise le compte à rebours.
 */
function showNavbar() {
    // Affiche la barre
    navbar.classList.remove('navbar--hidden');
    
    // Annule le délai précédent pour éviter les conflits
    clearTimeout(timeout);
    
    // 2.1 Masque la barre après 2.5 secondes d'inactivité
    timeout = setTimeout(() => {
        // Condition : Ne pas masquer si l'utilisateur est tout en haut (scrollY < 50)
        if (window.scrollY > 50) {
            navbar.classList.add('navbar--hidden');
        }
    }, 2500);
}

// 3. Écouteurs d'événements pour détecter toute interaction utilisateur
window.addEventListener('scroll', showNavbar);     // Lors du défilement de la page
window.addEventListener('mousedown', showNavbar);  // Lors d'un clic avec la souris
window.addEventListener('touchstart', showNavbar); // Lors d'un toucher sur écran mobile

// 4. Appel de la fonction au chargement pour garantir la visibilité initiale
showNavbar();
