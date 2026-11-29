// Initialisation au chargement
document.addEventListener("DOMContentLoaded", function() {
    // Thème partagé par toutes les pages du site
    let isLightMode = false;
    try { isLightMode = localStorage.getItem('theme') === 'light'; } catch (error) { /* stockage désactivé */ }
    if (isLightMode) document.body.classList.add("light");
    const themeIcon = document.getElementById("themeIcon");
    if (themeIcon) themeIcon.textContent = document.body.classList.contains('light') ? "☀️" : "🌙";

    // Ajoute un accès au hub dans la navigation commune, sans éditer chaque page séparément.
    const navLinks = document.querySelector('.nav-links');
    if (navLinks && !navLinks.querySelector('a[href="formulaires.html"]')) {
        const formsLink = document.createElement('a');
        formsLink.href = 'formulaires.html';
        formsLink.textContent = 'Formulaires';
        if (location.pathname.endsWith('/formulaires.html') || location.pathname === 'formulaires.html') {
            formsLink.classList.add('active');
            formsLink.setAttribute('aria-current', 'page');
        }
        const themeSwitch = navLinks.querySelector('.theme-switch');
        navLinks.insertBefore(formsLink, themeSwitch || null);
    }

    // Menu mobile
    const menuToggle = document.querySelector('.menu-toggle');
    const overlay = document.querySelector('.menu-overlay');
    if (menuToggle && navLinks && overlay) {
        menuToggle.addEventListener('click', function() {
            const open = !navLinks.classList.contains('active');
            menuToggle.classList.toggle('active', open);
            navLinks.classList.toggle('active', open);
            overlay.classList.toggle('active', open);
            menuToggle.setAttribute('aria-expanded', String(open));
            document.body.style.overflow = open ? 'hidden' : '';
        });
        const closeMenu = function() {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
            overlay.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        };
        overlay.addEventListener('click', closeMenu);
        navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    }
});

// Bascule du thème
function toggleTheme() {
    const body = document.body;
    body.classList.toggle("light");
    const theme = body.classList.contains("light") ? 'light' : 'dark';
    try { localStorage.setItem('theme', theme); } catch (error) { /* stockage désactivé */ }
    const themeIcon = document.getElementById("themeIcon");
    if (themeIcon) themeIcon.textContent = theme === 'light' ? "☀️" : "🌙";
}

// Email
function openEmailClient() {
    window.location.href = "mailto:les.voix.claires.92@gmail.com?subject=Contact%20-%20Les%20Voix%20Claires%2092&body=Bonjour%2C%0A%0AJe%20souhaite%20vous%20contacter%20pour%20%3A%0A%0A";
}
