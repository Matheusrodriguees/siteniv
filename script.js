/* ==========================================
   PARTE 1
   CONFIGURAÇÕES GERAIS
========================================== */

document.addEventListener("DOMContentLoaded", () => {
    initLoader();
    initTypewriter();
    initMusic();
    initStartButton();
    initSmoothScroll();
    initRevealAnimations();
});

/* ==========================================
   LOADER CINEMATOGRÁFICO
========================================== */

function initLoader() {
    const loader = document.getElementById("loader");
    if (!loader) return;

    window.addEventListener("load", () => {
        setTimeout(() => {
            loader.style.opacity = "0";
            loader.style.pointerEvents = "none";

            setTimeout(() => {
                loader.style.display = "none";
            }, 1000);
        }, 2500);
    });
}

/* ==========================================
   TEXTO DE ABERTURA
========================================== */

const introTexts = [
    "Para uma mulher extraordinária...",
    "Uma mãe.",
    "Uma guerreira.",
    "Uma inspiração.",
    "Feliz Aniversário ❤️"
];

let currentTextIndex = 0;
let currentCharIndex = 0;

/* ==========================================
   MÁQUINA DE ESCREVER
========================================== */

function initTypewriter() {
    const element = document.getElementById("typewriter");
    if (!element) return;
    typeCurrentText(element);
}

function typeCurrentText(element) {
    const currentText = introTexts[currentTextIndex];

    if (currentCharIndex < currentText.length) {
        element.textContent += currentText.charAt(currentCharIndex);
        currentCharIndex++;

        setTimeout(() => {
            typeCurrentText(element);
        }, 80);
    } else {
        setTimeout(() => {
            eraseCurrentText(element);
        }, 1800);
    }
}

function eraseCurrentText(element) {
    const currentText = element.textContent;

    if (currentText.length > 0) {
        element.textContent = currentText.slice(0, -1);

        setTimeout(() => {
            eraseCurrentText(element);
        }, 30);
    } else {
        currentTextIndex++;
        currentCharIndex = 0;

        if (currentTextIndex >= introTexts.length) {
            currentTextIndex = introTexts.length - 1;
            typeFinalText(element);
            return;
        }

        setTimeout(() => {
            typeCurrentText(element);
        }, 400);
    }
}

function typeFinalText(element) {
    const finalText = introTexts[introTexts.length - 1];
    element.textContent = "";

    let index = 0;

    const interval = setInterval(() => {
        element.textContent += finalText[index];
        index++;

        if (index >= finalText.length) {
            clearInterval(interval);
        }
    }, 90);
}

/* ==========================================
   MÚSICA
========================================== */

let musicStarted = false;

function initMusic() {
    const music = document.getElementById("bgMusic");
    const button = document.getElementById("musicButton");

    if (!music || !button) return;

    button.addEventListener("click", () => {
        toggleMusic(music, button);
    });

    document.addEventListener(
        "click",
        () => {
            if (musicStarted) return;
            startMusic(music, button);
        },
        { once: true }
    );
}

function startMusic(music, button) {
    music.volume = 0.4;

    music.play()
        .then(() => {
            musicStarted = true;
            button.classList.add("playing");
        })
        .catch(() => {});
}

function toggleMusic(music, button) {
    if (music.paused) {
        music.play();
        button.classList.add("playing");
    } else {
        music.pause();
        button.classList.remove("playing");
    }
}

/* ==========================================
   BOTÃO COMEÇAR
========================================== */

function initStartButton() {
    const button = document.getElementById("startButton");
    if (!button) return;

    button.addEventListener("click", () => {
        const hero = document.getElementById("hero");
        if (!hero) return;

        hero.scrollIntoView({ behavior: "smooth" });

        const music = document.getElementById("bgMusic");
        const musicButton = document.getElementById("musicButton");

        if (music && !musicStarted) {
            startMusic(music, musicButton);
        }
    });
}

/* ==========================================
   SMOOTH SCROLL LINKS
========================================== */

function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener("click", e => {
            const targetId = link.getAttribute("href");
            const target = document.querySelector(targetId);
            if (!target) return;

            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        });
    });
}

/* ==========================================
   REVEAL ANIMATION
========================================== */

function initRevealAnimations() {
    const elements = document.querySelectorAll(
        ".message-block p, .card, .counter-card, .promise-text p, .letter, .featured-photo"
    );

    elements.forEach(element => {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                }
            });
        },
        { threshold: 0.15 }
    );

    elements.forEach(element => {
        observer.observe(element);
    });
}

/* ==========================================
   FADE SEQUENCIAL
========================================== */

function revealSequential(selector, delay = 300) {
    const items = document.querySelectorAll(selector);

    items.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add("active");
        }, index * delay);
    });
}

window.addEventListener("load", () => {
    revealSequential(".message-block p", 400);
    revealSequential(".promise-text p", 900);
});

/* ==========================================
   HERO FLOATING EFFECT
========================================== */

window.addEventListener("mousemove", e => {
    const heroContent = document.querySelector(".hero-content");
    if (!heroContent) return;

    const x = (window.innerWidth / 2 - e.clientX) / 50;
    const y = (window.innerHeight / 2 - e.clientY) / 50;

    heroContent.style.transform = `translate(${x}px, ${y}px)`;
});

/* ==========================================
   PARALLAX SUAVE
========================================== */

window.addEventListener("scroll", () => {
    const hero = document.getElementById("hero");
    if (!hero) return;

    const scrollY = window.scrollY;
    hero.style.backgroundPositionY = `${scrollY * 0.3}px`;
});

/* ==========================================
   PREPARAÇÃO DOS EFEITOS
========================================== */

const Effects = {
    petalsEnabled: true,
    heartsEnabled: true,
    cursorFlowersEnabled: true,
    slideshowEnabled: true,
    starsEnabled: true
};

console.log("Projeto Aniversário Mamãe ❤️ iniciado.");

/* ==========================================
   PARTE 2
   CONTADOR + SLIDESHOW + ESTRELAS
========================================== */

/* ==========================================
   CONFIGURAÇÃO DO CONTADOR
   COLOQUE A DATA DE NASCIMENTO DA MAMÃE AQUI
========================================== */

const birthDate = new Date("2000-01-01T00:00:00");

/* ==========================================
   INICIALIZAÇÃO
========================================== */

document.addEventListener("DOMContentLoaded", () => {
    initMotherCounter();
    initSlideshow();
    createStars();
    createParticles();
    initAdvancedReveal();
});

/* ==========================================
   CONTADOR TEMPO COMO MÃE
========================================== */

function initMotherCounter() {
    updateMotherCounter();

    setInterval(() => {
        updateMotherCounter();
    }, 1000);
}

function updateMotherCounter() {
    const now = new Date();
    const diff = now.getTime() - birthDate.getTime();

    const totalHours = Math.floor(diff / 1000 / 60 / 60);
    const totalDays = Math.floor(totalHours / 24);

    const years = Math.floor(totalDays / 365.25);
    const months = Math.floor((totalDays % 365.25) / 30.44);
    const days = Math.floor(totalDays - years * 365.25 - months * 30.44);
    const hours = totalHours % 24;

    updateCounterValue("years", years);
    updateCounterValue("months", months);
    updateCounterValue("days", days);
    updateCounterValue("hours", hours);
}

function updateCounterValue(id, value) {
    const element = document.getElementById(id);
    if (!element) return;
    element.textContent = value;
}

/* ==========================================
   SLIDESHOW PREMIUM
========================================== */

let currentSlide = 0;

function initSlideshow() {
    const slides = document.querySelectorAll(".slide");
    if (!slides.length) return;

    slides[0].classList.add("active");

    setInterval(() => {
        nextSlide();
    }, 7000);
}

function nextSlide() {
    const slides = document.querySelectorAll(".slide");

    slides[currentSlide].classList.remove("active");

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    slides[currentSlide].classList.add("active");
}

/* ==========================================
   ESTRELAS
========================================== */

function createStars() {
    const finalSection = document.getElementById("carta-final");
    if (!finalSection) return;

    const totalStars = 120;

    for (let i = 0; i < totalStars; i++) {
        const star = document.createElement("div");
        star.classList.add("star");

        const size = Math.random() * 3 + 1;

        star.style.width = size + "px";
        star.style.height = size + "px";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.animationDuration = 2 + Math.random() * 6 + "s";

        finalSection.appendChild(star);
    }
}

/* ==========================================
   PARTÍCULAS
========================================== */

function createParticles() {
    const container = document.getElementById("particles-container");
    if (!container) return;

    setInterval(() => {
        const particle = document.createElement("div");
        particle.classList.add("particle");

        const size = Math.random() * 8 + 2;

        particle.style.width = size + "px";
        particle.style.height = size + "px";
        particle.style.left = Math.random() * 100 + "%";
        particle.style.top = "100%";
        particle.style.opacity = Math.random();
        particle.style.animation = `sparkleFloat ${6 + Math.random() * 6}s linear forwards`;

        container.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 12000);
    }, 250);
}

/* ==========================================
   REVEAL AVANÇADO
========================================== */

function initAdvancedReveal() {
    const revealElements = document.querySelectorAll(
        ".section h2, .card, .letter, .counter-card, .slide, .final-letter"
    );

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("zoom-in");
                }
            });
        },
        { threshold: 0.2 }
    );

    revealElements.forEach(element => {
        observer.observe(element);
    });
}

/* ==========================================
   SCROLL CINEMATOGRÁFICO
========================================== */

window.addEventListener("scroll", () => {
    const scroll = window.scrollY;
    animateHero(scroll);
    animateCards(scroll);
});

function animateHero(scroll) {
    const hero = document.querySelector(".hero-content");
    if (!hero) return;

    hero.style.transform = `translateY(${scroll * 0.15}px)`;
}

function animateCards(scroll) {
    const cards = document.querySelectorAll(".card");

    cards.forEach((card, index) => {
        const speed = (index + 1) * 0.03;
        card.style.transform = `translateY(${Math.sin(scroll * speed) * 4}px)`;
    });
}

/* ==========================================
   CONTADOR ANIMADO
========================================== */

function animateCounter(element, target) {
    let start = 0;
    const duration = 1000;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        start += increment;

        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
            return;
        }

        element.textContent = Math.floor(start);
    }, 16);
}

/* ==========================================
   OBSERVADOR DOS CONTADORES
========================================== */

const counterObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const value = parseInt(entry.target.textContent);
                animateCounter(entry.target, value);
                counterObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.5 }
);

window.addEventListener("load", () => {
    ["years", "months", "days", "hours"].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            counterObserver.observe(el);
        }
    });
});

/* ==========================================
   FRASES DA GALERIA
========================================== */

const galleryMessages = [
    "Cada fotografia guarda uma lembrança.",
    "Cada sorriso guarda uma história.",
    "Cada abraço guarda amor.",
    "Momentos que jamais esquecerei.",
    "Obrigado por cada ensinamento.",
    "Obrigado por cada cuidado.",
    "Obrigado por cada sacrifício.",
    "Obrigado por nunca desistir.",
    "Você sempre esteve ao meu lado.",
    "Nossa história continua todos os dias."
];

console.log("Parte 2 carregada com sucesso ❤️");

/* ==========================================
   PARTE 3
   PÉTALAS + FLORES + CORAÇÕES + FINALE
========================================== */

document.addEventListener("DOMContentLoaded", () => {
    startPetalRain();
    initCursorFlowers();
    initClickHearts();
    initFinaleEffects();
});

/* ==========================================
   CHUVA INFINITA DE PÉTALAS
========================================== */

function startPetalRain() {
    const container = document.getElementById("petals-container");
    if (!container) return;

    const petals = ["🌸", "🌺", "🌷", "💮"];

    setInterval(() => {
        const petal = document.createElement("div");
        petal.classList.add("petal");
        petal.innerHTML = petals[Math.floor(Math.random() * petals.length)];

        petal.style.left = Math.random() * 100 + "%";
        petal.style.fontSize = 18 + Math.random() * 20 + "px";
        petal.style.animationDuration = 8 + Math.random() * 10 + "s";
        petal.style.opacity = 0.5 + Math.random() * 0.5;

        container.appendChild(petal);

        setTimeout(() => {
            petal.remove();
        }, 18000);
    }, 350);
}

/* ==========================================
   FLORES SEGUINDO O CURSOR
========================================== */

function initCursorFlowers() {
    let lastSpawn = 0;

    document.addEventListener("mousemove", event => {
        createCursorFlower(event.clientX, event.clientY);
    });

    document.addEventListener(
        "touchmove",
        event => {
            const touch = event.touches[0];
            if (!touch) return;

            const now = Date.now();
            if (now - lastSpawn < 60) return;
            lastSpawn = now;

            createCursorFlower(touch.clientX, touch.clientY);
        },
        { passive: true }
    );
}

function createCursorFlower(x, y) {
    const flower = document.createElement("div");
    flower.classList.add("cursor-flower");

    const flowers = ["🌸", "🌷", "🌺"];
    flower.innerHTML = flowers[Math.floor(Math.random() * flowers.length)];

    flower.style.left = x + "px";
    flower.style.top = y + "px";

    document.body.appendChild(flower);

    setTimeout(() => {
        flower.remove();
    }, 1000);
}

/* ==========================================
   CORAÇÕES AO CLICAR
========================================== */

function initClickHearts() {
    document.addEventListener("click", event => {
        explodeHearts(event.clientX, event.clientY);
    });

    document.addEventListener("touchstart", event => {
        const touch = event.touches[0];
        if (!touch) return;
        explodeHearts(touch.clientX, touch.clientY);
    });
}

function explodeHearts(x, y) {
    const total = 12;

    for (let i = 0; i < total; i++) {
        const heart = document.createElement("div");
        heart.classList.add("click-heart");
        heart.innerHTML = "❤️";

        heart.style.left = x + "px";
        heart.style.top = y + "px";

        const randomX = (Math.random() - 0.5) * 300;
        const randomY = (Math.random() - 0.5) * 300;

        heart.style.setProperty("--x", `${randomX}px`);
        heart.style.setProperty("--y", `${randomY}px`);

        heart.style.animation = "explodeHeart 1.5s forwards";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 1500);
    }
}

/* ==========================================
   FOGOS DE BRILHO
========================================== */

function createSparkExplosion(x, y) {
    const amount = 25;

    for (let i = 0; i < amount; i++) {
        const spark = document.createElement("div");
        spark.classList.add("sparkle");

        spark.style.left = x + "px";
        spark.style.top = y + "px";

        const angle = Math.random() * Math.PI * 2;
        const distance = 100 + Math.random() * 150;

        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;

        spark.animate(
            [
                { transform: "translate(0,0)", opacity: 1 },
                { transform: `translate(${dx}px,${dy}px)`, opacity: 0 }
            ],
            {
                duration: 1500 + Math.random() * 1000,
                easing: "ease-out"
            }
        );

        document.body.appendChild(spark);

        setTimeout(() => {
            spark.remove();
        }, 2500);
    }
}

/* ==========================================
   EFEITO FINAL DA CARTA
========================================== */

function initFinaleEffects() {
    const finalSection = document.getElementById("carta-final");
    if (!finalSection) return;

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    triggerFinale();
                    observer.unobserve(finalSection);
                }
            });
        },
        { threshold: 0.5 }
    );

    observer.observe(finalSection);
}

function triggerFinale() {
    setTimeout(() => {
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        createSparkExplosion(centerX, centerY);
    }, 2000);

    setTimeout(() => {
        createSparkExplosion(window.innerWidth * 0.25, window.innerHeight * 0.4);
    }, 3500);

    setTimeout(() => {
        createSparkExplosion(window.innerWidth * 0.75, window.innerHeight * 0.4);
    }, 4500);
}

/* ==========================================
   DIGITAÇÃO DA CARTA FINAL
========================================== */

function animateFinalLetter() {
    const paragraphs = document.querySelectorAll(".final-letter p");
    let delay = 0;

    paragraphs.forEach(paragraph => {
        paragraph.style.opacity = "0";

        setTimeout(() => {
            paragraph.style.transition = "all 1.2s ease";
            paragraph.style.opacity = "1";
            paragraph.style.transform = "translateY(0)";
        }, delay);

        delay += 1200;
    });
}

window.addEventListener("load", () => {
    setTimeout(() => {
        animateFinalLetter();
    }, 1000);
});

/* ==========================================
   EFEITO DE PULSO NA ASSINATURA
========================================== */

setInterval(() => {
    const signature = document.querySelector(".final-content h1");
    if (!signature) return;

    signature.animate(
        [
            { transform: "scale(1)" },
            { transform: "scale(1.03)" },
            { transform: "scale(1)" }
        ],
        { duration: 3000 }
    );
}, 3500);

/* ==========================================
   MENSAGEM NO CONSOLE
========================================== */

console.log("🌸 Projeto Premium Feliz Aniversário Mamãe carregado com sucesso ❤️");
