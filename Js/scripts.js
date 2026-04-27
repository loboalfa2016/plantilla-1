/**
 * Lógica Integral: Menú Animado y Navegación Suave
 * Festival Gastronómico "Sabores de la Noche"
 */

const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('#nav-menu a');

// --- 1. FUNCIONES DE ANIMACIÓN (ARRIBA HACIA ABAJO) ---

function abrirMenu() {
    navMenu.style.display = 'block'; // Asegura visibilidad para la animación
    navMenu.animate([
        { transform: 'translateY(-100%)', opacity: 0 }, // Inicio: oculto arriba
        { transform: 'translateY(0)', opacity: 1 }      // Fin: posición natural
    ], {
        duration: 400,
        easing: 'ease-out',
        fill: 'forwards'
    });
}

function cerrarMenu() {
    const animacionCierre = navMenu.animate([
        { transform: 'translateY(0)', opacity: 1 },
        { transform: 'translateY(-100%)', opacity: 0 }
    ], {
        duration: 300,
        easing: 'ease-in',
        fill: 'forwards'
    });

    // Oculta el display al terminar para no interferir con el diseño
    animacionCierre.onfinish = () => {
        if (!navMenu.classList.contains('active')) {
            navMenu.style.display = 'none';
        }
    };
}

// --- 2. EVENTO CLIC DEL BOTÓN HAMBURGUESA ---

menuToggle.addEventListener('click', () => {
    const estaActivo = navMenu.classList.toggle('active');
    const icono = menuToggle.querySelector('i'); // Selecciona el icono de 3 rayas

    if (estaActivo) {
        icono.classList.replace('fa-bars', 'fa-times'); // Cambia a 'X'
        abrirMenu();
    } else {
        icono.classList.replace('fa-times', 'fa-bars'); // Cambia a barras
        cerrarMenu();
    }
});

// --- 3. NAVEGACIÓN SUAVE (SMOOTH SCROLL) ---

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault(); // Evita el salto brusco

        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        // Si el menú está abierto en móvil, cerrarlo con animación antes de movernos
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            menuToggle.querySelector('i').classList.replace('fa-times', 'fa-bars');
            cerrarMenu();
        }

        // Desplazamiento fluido hacia la sección
        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 70, // Ajuste para el header fijo
                behavior: 'smooth'
            });
        }
    });
});