// Chinchintirapie - Custom Scripts

document.addEventListener('DOMContentLoaded', () => {
    console.log('Chinchintirapie Web cargada correctamente.');

    // Ejemplo de interactividad: Efecto de sonido al hacer clic en el logo (opcional)
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', () => {
            console.log('¡Carnaval!');
        });
    }

    // Cerrar el menú colapsable al hacer clic en un enlace (útil para móviles)
    const navLinks = document.querySelectorAll('.nav-link:not(.dropdown-toggle)');
    const menuToggle = document.getElementById('navbarNavDropdown');
    const bsCollapse = menuToggle ? new bootstrap.Collapse(menuToggle, {toggle: false}) : null;

    navLinks.forEach((l) => {
        l.addEventListener('click', () => {
            if (bsCollapse && menuToggle.classList.contains('show')) {
                bsCollapse.hide();
            }
        });
    });
});
