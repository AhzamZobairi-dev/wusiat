/* ===================================
   LOVE BIRTHDAY WEBSITE — SCRIPTS
   Interactivity, Animations, Countdown
   =================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Enable heart cursor
    document.body.classList.add('heart-cursor');

    initFloatingHearts();
    initSparkles();
    initNavbar();
    initCountdown();
    initLoveLetter();
    initCarousel();
    initTypewriter();
    initSurprise();
    initScrollReveal();
    initCursorTrail();
    initPetals();
});

/* ---------- FLOATING HEARTS BACKGROUND ---------- */
function initFloatingHearts() {
    const container = document.getElementById('floating-hearts');
    const hearts = ['❤', '♥', '💕', '💗', '♡'];
    const total = 15;

    for (let i = 0; i < total; i++) {
        const heart = document.createElement('span');
        heart.classList.add('bg-heart');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 16 + 10) + 'px';
        heart.style.animationDuration = (Math.random() * 10 + 12) + 's';
        heart.style.animationDelay = (Math.random() * 10) + 's';
        container.appendChild(heart);
    }
}

/* ---------- SPARKLE PARTICLES ---------- */
function initSparkles() {
    const container = document.getElementById('sparkles');
    const total = 25;

    for (let i = 0; i < total; i++) {
        const sparkle = document.createElement('span');
        sparkle.classList.add('sparkle');
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDuration = (Math.random() * 3 + 2) + 's';
        sparkle.style.animationDelay = (Math.random() * 5) + 's';
        sparkle.style.width = (Math.random() * 4 + 2) + 'px';
        sparkle.style.height = sparkle.style.width;
        container.appendChild(sparkle);
    }
}

/* ---------- CURSOR HEART TRAIL ---------- */
function initCursorTrail() {
    const trail = document.getElementById('cursor-trail');
    let throttle = false;

    document.addEventListener('mousemove', (e) => {
        if (throttle) return;
        throttle = true;
        setTimeout(() => throttle = false, 120);

        const heart = document.createElement('span');
        heart.classList.add('trail-heart');
        heart.textContent = '❤';
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
        trail.appendChild(heart);

        setTimeout(() => heart.remove(), 800);
    });
}

/* ---------- NAVBAR ---------- */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');

    // Scroll effect
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Mobile toggle
    toggle.addEventListener('click', () => {
        links.classList.toggle('open');
    });

    // Close on link click
    links.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            links.classList.remove('open');
        });
    });
}

/* ---------- COUNTDOWN TIMER ---------- */
function initCountdown() {
    const section = document.getElementById('countdown');
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    const messageEl = document.getElementById('countdownMessage');

    function getTargetDate() {
        const now = new Date();
        let target = new Date(now.getFullYear(), 2, 2); // March 2 this year

        // If March 2 has passed this year, use next year
        if (now > target) {
            target = new Date(now.getFullYear() + 1, 2, 2);
        }

        return target;
    }

    function update() {
        const now = new Date();
        const target = getTargetDate();
        const diff = target - now;

        if (diff <= 0) {
            // It's the birthday!
            daysEl.textContent = '🎂';
            hoursEl.textContent = '🎉';
            minutesEl.textContent = '❤️';
            secondsEl.textContent = '🥳';
            messageEl.textContent = '🎉 Today is the day! Happy Birthday! 🎉';
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        daysEl.textContent = String(days).padStart(2, '0');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
        messageEl.textContent = `Until 2nd March — your special day 💕`;
    }

    update();
    setInterval(update, 1000);
}

/* ---------- LOVE LETTER REVEAL ---------- */
function initLoveLetter() {
    const btn = document.getElementById('openHeart');
    const letter = document.getElementById('loveLetter');

    btn.addEventListener('click', () => {
        letter.classList.toggle('open');

        if (letter.classList.contains('open')) {
            btn.innerHTML = '<span class="cta-icon">💝</span> Close My Heart';
            // Smooth scroll to letter
            setTimeout(() => {
                letter.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 200);
        } else {
            btn.innerHTML = '<span class="cta-icon">💌</span> Open My Heart';
        }
    });
}

/* ---------- GALLERY CAROUSEL ---------- */
function initCarousel() {
    const track = document.getElementById('carouselTrack');
    const cards = track.querySelectorAll('.carousel-card');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    const dotsContainer = document.getElementById('carouselDots');
    let currentIndex = 0;
    const total = cards.length;

    // Create dots
    for (let i = 0; i < total; i++) {
        const dot = document.createElement('button');
        dot.classList.add('carousel-dot');
        if (i === 0) dot.classList.add('active');
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => goTo(i));
        dotsContainer.appendChild(dot);
    }

    function goTo(index) {
        currentIndex = index;
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        updateDots();
    }

    function updateDots() {
        dotsContainer.querySelectorAll('.carousel-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + total) % total;
        goTo(currentIndex);
    });

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % total;
        goTo(currentIndex);
    });

    // Auto-play
    let autoPlay = setInterval(() => {
        currentIndex = (currentIndex + 1) % total;
        goTo(currentIndex);
    }, 5000);

    // Pause on hover
    track.addEventListener('mouseenter', () => clearInterval(autoPlay));
    track.addEventListener('mouseleave', () => {
        autoPlay = setInterval(() => {
            currentIndex = (currentIndex + 1) % total;
            goTo(currentIndex);
        }, 5000);
    });

    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                currentIndex = (currentIndex + 1) % total;
            } else {
                currentIndex = (currentIndex - 1 + total) % total;
            }
            goTo(currentIndex);
        }
    }, { passive: true });
}

/* ---------- TYPEWRITER EFFECT ---------- */
function initTypewriter() {
    const textEl = document.getElementById('typewriterText');
    const cursorEl = document.getElementById('typewriterCursor');
    const message = `Happy Birthday, my love! 🎂 Today, I celebrate the most amazing person in my life — you. Every moment with you is a gift, every smile you share fills my world with color. When you said "I love you," I felt the best feeling I've ever known. And when I heard those words in your voice... that was the best day of my life. ❤️ You are my everything, my always, my forever. Here's to another beautiful year together! 💕`;

    let index = 0;
    let started = false;

    function type() {
        if (index < message.length) {
            textEl.textContent += message.charAt(index);
            index++;
            setTimeout(type, message.charAt(index - 1) === '.' ? 200 : 35);
        } else {
            // Hide cursor after typing completes
            setTimeout(() => {
                cursorEl.style.display = 'none';
            }, 2000);
        }
    }

    // Start when section comes into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !started) {
                started = true;
                setTimeout(type, 500);
                observer.disconnect();
            }
        });
    }, { threshold: 0.3 });

    observer.observe(document.getElementById('message'));
}

/* ---------- SURPRISE / CONFETTI ---------- */
function initSurprise() {
    const btn = document.getElementById('surpriseBtn');
    const msg = document.getElementById('surpriseMessage');
    let triggered = false;

    btn.addEventListener('click', () => {
        if (triggered) return;
        triggered = true;

        // Reveal message
        msg.classList.add('show');

        // Fire confetti!
        if (typeof confetti === 'function') {
            // Initial burst
            confetti({
                particleCount: 150,
                spread: 100,
                origin: { y: 0.6 },
                colors: ['#E04060', '#B76E79', '#FFD1DC', '#FFF5F5', '#FFB6C1']
            });

            // Side cannons
            setTimeout(() => {
                confetti({
                    particleCount: 80,
                    angle: 60,
                    spread: 55,
                    origin: { x: 0 },
                    colors: ['#E04060', '#B76E79', '#FFD1DC']
                });
                confetti({
                    particleCount: 80,
                    angle: 120,
                    spread: 55,
                    origin: { x: 1 },
                    colors: ['#E04060', '#B76E79', '#FFD1DC']
                });
            }, 300);

            // Heart-shaped confetti
            setTimeout(() => {
                const heart = confetti.shapeFromText({ text: '❤️', scalar: 2 });
                confetti({
                    shapes: [heart],
                    particleCount: 40,
                    spread: 120,
                    origin: { y: 0.5 },
                    scalar: 2,
                    ticks: 200
                });
            }, 600);
        }

        // Change button
        btn.innerHTML = '<span class="surprise-btn-text">🎉 Surprise Unlocked!</span>';
        btn.style.opacity = '0.6';
        btn.style.pointerEvents = 'none';
    });
}

/* ---------- SCROLL REVEAL ANIMATIONS ---------- */
function initScrollReveal() {
    const elements = document.querySelectorAll('.scroll-reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, parseInt(delay));
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(el => observer.observe(el));
}

/* ---------- FALLING PETALS ON SCROLL ---------- */
function initPetals() {
    let lastScroll = 0;
    let petalThrottle = false;
    const petals = ['🌸', '🌺', '💮', '🏵️'];

    window.addEventListener('scroll', () => {
        if (petalThrottle) return;

        const currentScroll = window.scrollY;
        const scrollDiff = Math.abs(currentScroll - lastScroll);

        if (scrollDiff > 80) {
            petalThrottle = true;
            setTimeout(() => petalThrottle = false, 600);

            // Create 1-3 petals
            const count = Math.min(3, Math.floor(scrollDiff / 60));
            for (let i = 0; i < count; i++) {
                createPetal(petals[Math.floor(Math.random() * petals.length)]);
            }
            lastScroll = currentScroll;
        }
    });
}

function createPetal(emoji) {
    const petal = document.createElement('span');
    petal.classList.add('petal');
    petal.textContent = emoji;
    petal.style.left = Math.random() * 100 + '%';
    petal.style.top = '-20px';
    petal.style.fontSize = (Math.random() * 12 + 10) + 'px';
    petal.style.animationDuration = (Math.random() * 3 + 3) + 's';
    document.body.appendChild(petal);

    // Clean up after animation
    setTimeout(() => petal.remove(), 6000);
}
