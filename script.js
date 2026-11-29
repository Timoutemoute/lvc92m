// Initialisation au chargement
document.addEventListener("DOMContentLoaded", function() {
    let isLightMode = false;
    try { isLightMode = localStorage.getItem('theme') === 'light'; } catch (error) { /* stockage désactivé */ }
    if (isLightMode) document.body.classList.add("light");
    const themeIcon = document.getElementById("themeIcon");
    if (themeIcon) themeIcon.textContent = document.body.classList.contains('light') ? "☀️" : "🌙";

    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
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

function toggleTheme() {
    const body = document.body;
    body.classList.toggle("light");
    const theme = body.classList.contains("light") ? 'light' : 'dark';
    try { localStorage.setItem('theme', theme); } catch (error) { /* stockage désactivé */ }
    const themeIcon = document.getElementById("themeIcon");
    if (themeIcon) themeIcon.textContent = theme === 'light' ? "☀️" : "🌙";
}

function openEmailClient() {
    window.location.href = "mailto:contact@les-voix-claires-92.fr?subject=Contact%20-%20Les%20Voix%20Claires%2092&body=Bonjour%2C%0A%0AJe%20souhaite%20vous%20contacter%20pour%20%3A%0A%0A";
}
