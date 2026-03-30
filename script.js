// Variables globales
const countdownDate = new Date("June 28, 2026 18:00:00").getTime();
const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-toggle');
let isPlaying = false;

// 1. Abrir Invitación
function openInvitation() {
    const envelope = document.getElementById('envelope');
    const container = document.getElementById('envelope-container');
    
    // Iniciar música de inmediato al interactuar, para evitar el bloqueo del navegador
    if (!isPlaying) {
        toggleMusic();
    }

    // Animación del sobre
    envelope.classList.add('open');
    
    // Desaparecer overlay después de la animación
    setTimeout(() => {
        container.style.transform = 'translateY(-100%)';
    }, 800);
}

// 2. Control de Música
function toggleMusic() {
    if (isPlaying) {
        music.pause();
        musicBtn.classList.remove('playing');
        musicBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    } else {
        music.play().catch(e => console.log("Habilita interacción para audio:", e));
        musicBtn.classList.add('playing');
        musicBtn.innerHTML = '<i class="fa-solid fa-music"></i>';
    }
    isPlaying = !isPlaying;
}

// 3. Cuenta Regresiva
function updateCountdown() {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    if (distance < 0) {
        clearInterval(x);
        document.querySelector(".countdown-wrapper").innerHTML = "<h3>¡Llegó el día!</h3>";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days.toString().padStart(2, '0');
    document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
    document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
    document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');
}

// Iniciar contador
const x = setInterval(updateCountdown, 1000);
updateCountdown();

// 4. Animaciones al hacer Scroll (Intersection Observer)
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // observer.unobserve(entry.target); // Dejar para que se repita si se desea
        }
    });
}, {
    threshold: 0.1
});

revealElements.forEach(el => revealOnScroll.observe(el));
