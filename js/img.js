// --- VARIABLES ---
const mMenu = document.getElementById('mobile-menu');
const mBtnOpen = document.getElementById('mobile-menu-button');
const mBtnClose = document.getElementById('close-menu');
const overlay = document.getElementById('menu-overlay');

// --- LÓGICA MENÚ LATERAL ---
function openMenu() {
    if (mMenu && overlay) {
        mMenu.classList.remove('-translate-x-full');
        overlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Bloquea scroll
    }
}

function closeMenu() {
    if (mMenu && overlay) {
        mMenu.classList.add('-translate-x-full');
        overlay.classList.add('hidden');
        document.body.style.overflow = 'auto'; // Habilita scroll
    }
}

// Eventos
if (mBtnOpen) mBtnOpen.addEventListener('click', openMenu);
if (mBtnClose) mBtnClose.addEventListener('click', closeMenu);
if (overlay) overlay.addEventListener('click', closeMenu);

// Cerrar menú si se presiona ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
});

// --- LÓGICA DE BÚSQUEDA ---
const sModal = document.getElementById('search-modal');
const sBtnDesk = document.getElementById('search-button');
const sBtnMob = document.getElementById('mobile-search-button'); // NUEVO: Referencia al botón móvil
const sClose = document.getElementById('close-search');

function showSearch() { 
    if (sModal) {
        sModal.classList.remove('none'); 
        document.body.style.overflow = 'hidden'; 
    }
}

function hideSearch() { 
    if (sModal) {
        sModal.classList.add('none'); 
        document.body.style.overflow = 'auto'; 
    }
}

// Eventos para abrir (Escritorio y Móvil)
if (sBtnDesk) sBtnDesk.addEventListener('click', showSearch);
if (sBtnMob) sBtnMob.addEventListener('click', showSearch); // NUEVO: Activa modal en móvil

// Evento para cerrar
if (sClose) sClose.addEventListener('click', hideSearch);

// --- CARRUSEL (Asegurar que existan los elementos) ---
let index = 0;
const carousel = document.getElementById("carousel");
const images = carousel ? carousel.querySelectorAll("img") : [];

function updateCarousel() {
    if (carousel) {
        carousel.style.transform = `translateX(-${index * 100}%)`;
    }
}

function next() {
    if (images.length > 0) {
        index = (index + 1) % images.length;
        updateCarousel();
    }
}

function prev() {
    if (images.length > 0) {
        index = (index - 1 + images.length) % images.length;
        updateCarousel();
    }
}