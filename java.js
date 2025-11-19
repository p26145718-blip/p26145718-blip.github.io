// ========== COUNTDOWN (CUENTA REGRESIVA) ==========
// Fecha del evento: 13 de Diciembre 2025 a las 5:30 PM
const fechaEvento = new Date('December 13, 2025 17:30:00').getTime();
function actualizarCountdown() {
    const ahora = new Date().getTime();
    const diferencia = fechaEvento - ahora;

    // Cálculos de tiempo
    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    // Actualizar el DOM
    document.getElementById('dias').textContent = dias.toString().padStart(2, '0');
    document.getElementById('horas').textContent = horas.toString().padStart(2, '0');
    document.getElementById('minutos').textContent = minutos.toString().padStart(2, '0');
    document.getElementById('segundos').textContent = segundos.toString().padStart(2, '0');

    // Si el evento ya pasó
    if (diferencia < 0) {
        document.getElementById('countdown').innerHTML = '<p style="font-size: 24px; color: #c9a961;">¡El evento ha comenzado! 🎉</p>';
    }
}

// Actualizar cada segundo
setInterval(actualizarCountdown, 1000);
actualizarCountdown();


// ========== CONTROL DE MÚSICA ==========
const audioPlayer = document.getElementById('audioPlayer');
const musicControl = document.getElementById('musicControl');
const musicIcon = document.getElementById('musicIcon');
let isPlaying = false;

// Función para reproducir/pausar música
musicControl.addEventListener('click', function() {
    if (isPlaying) {
        audioPlayer.pause();
        musicIcon.textContent = '🎵';
        musicControl.classList.remove('playing');
        isPlaying = false;
    } else {
        audioPlayer.play();
        musicIcon.textContent = '🎶';
        musicControl.classList.add('playing');
        isPlaying = true;
    }
});

// Reproducir automáticamente cuando el usuario interactúe con la página
document.body.addEventListener('click', function autoPlay() {
    if (!isPlaying) {
        audioPlayer.play();
        musicIcon.textContent = '🎶';
        musicControl.classList.add('playing');
        isPlaying = true;
    }
    // Remover el listener después de la primera interacción
    document.body.removeEventListener('click', autoPlay);
}, { once: true });


// ========== SCROLL SUAVE PARA NAVEGACIÓN ==========
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


// ========== CARGAR IMÁGENES DE LA GALERÍA ==========
document.addEventListener('DOMContentLoaded', function() {
    // Cargar foto principal de la quinceañera
    const fotoPrincipal = document.getElementById('fotoPrincipal');
    if (fotoPrincipal) {
        fotoPrincipal.addEventListener('load', function() {
            this.classList.add('loaded');
            const placeholder = this.nextElementSibling;
            if (placeholder && placeholder.classList.contains('foto-placeholder')) {
                placeholder.style.display = 'none';
            }
        });
        
        if (fotoPrincipal.complete) {
            fotoPrincipal.classList.add('loaded');
            const placeholder = fotoPrincipal.nextElementSibling;
            if (placeholder && placeholder.classList.contains('foto-placeholder')) {
                placeholder.style.display = 'none';
            }
        }
    }
    
    // Cargar imágenes de la galería
    const galeriaItems = document.querySelectorAll('.galeria-item img');
    
    galeriaItems.forEach(img => {
        img.addEventListener('load', function() {
            this.classList.add('loaded');
            // Ocultar el placeholder cuando la imagen cargue
            const placeholder = this.nextElementSibling;
            if (placeholder && placeholder.classList.contains('galeria-placeholder')) {
                placeholder.style.display = 'none';
            }
        });
        
        // Si la imagen ya está cargada (cache)
        if (img.complete) {
            img.classList.add('loaded');
            const placeholder = img.nextElementSibling;
            if (placeholder && placeholder.classList.contains('galeria-placeholder')) {
                placeholder.style.display = 'none';
            }
        }
    });
});


// ========== ANIMACIÓN AL HACER SCROLL ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar las tarjetas de información
document.querySelectorAll('.info-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});

// Observar items de la galería
document.querySelectorAll('.galeria-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'scale(0.9)';
    item.style.transition = 'all 0.5s ease-out';
    observer.observe(item);
});


// ========== EFECTO DE PARTÍCULAS (OPCIONAL) ==========
function crearConfeti() {
    const confeti = document.createElement('div');
    confeti.style.position = 'fixed';
    confeti.style.width = '10px';
    confeti.style.height = '10px';
    confeti.style.backgroundColor = ['#c9a961', '#e89bb5', '#ffd700'][Math.floor(Math.random() * 3)];
    confeti.style.left = Math.random() * 100 + '%';
    confeti.style.top = '-10px';
    confeti.style.borderRadius = '50%';
    confeti.style.pointerEvents = 'none';
    confeti.style.zIndex = '9999';
    confeti.style.opacity = '0.8';
    
    document.body.appendChild(confeti);
    
    let pos = -10;
    const velocidad = Math.random() * 3 + 2;
    const movimientoLateral = (Math.random() - 0.5) * 100;
    
    const intervalo = setInterval(function() {
        pos += velocidad;
        confeti.style.top = pos + 'px';
        confeti.style.left = `calc(${confeti.style.left} + ${movimientoLateral / 100}px)`;
        
        if (pos > window.innerHeight) {
            clearInterval(intervalo);
            confeti.remove();
        }
    }, 20);
}

// Crear confeti cada cierto tiempo (descomenta si quieres el efecto)
// setInterval(crearConfeti, 300);


// ========== MENSAJES DE CONSOLA ==========
console.log('%c¡Bienvenido a los XV Años de María Isabela! 🎉', 'color: #c9a961; font-size: 20px; font-weight: bold;');
console.log('%cGracias por visitar esta invitación especial 💖', 'color: #e89bb5; font-size: 14px;');


// ========== PREVENIR CLICK DERECHO EN IMÁGENES (OPCIONAL) ==========
// Descomenta si quieres proteger las imágenes
/*
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        alert('¡Las imágenes están protegidas! 📸');
    });
});
*/