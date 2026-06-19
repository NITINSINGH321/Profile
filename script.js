/* ============================================================
   PORTFOLIO JAVASCRIPT — Nitin Singh
   All 10 Interactive Features
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initTypingEffect();
    initNavbar();
    initScrollReveal();
    initSkillBars();
    initCounters();
    initContactForm();
    initCustomCursor();
    initMouseGlow();
    initThemeSwitcher();
    initBackToTop();
    initTiltCards();
    initParallax();
    initProjectFlip();
    initHoverSounds();
});

/* ============================================================
   1. PARTICLE BACKGROUND
   ============================================================ */
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function createParticles() {
        particles = [];
        const count = Math.floor((canvas.width * canvas.height) / 18000);
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                radius: Math.random() * 1.5 + 0.5,
                opacity: Math.random() * 0.4 + 0.1,
            });
        }
    }

    function drawParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p, i) => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(99, 102, 241, ${p.opacity})`;
            ctx.fill();

            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(99, 102, 241, ${0.06 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        });
        requestAnimationFrame(drawParticles);
    }

    resize();
    createParticles();
    drawParticles();
    window.addEventListener('resize', () => { resize(); createParticles(); });
}

/* ============================================================
   2. TYPING EFFECT
   ============================================================ */
function initTypingEffect() {
    const el = document.getElementById('typed-text');
    if (!el) return;

    const phrases = [
        'AI/ML Solutions',
        'NLP Pipelines',
        'RAG Systems',
        'Intelligent Chatbots',
        'Full-Stack ML Apps',
        'Deep Learning Models',
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 80;

    function type() {
        const current = phrases[phraseIndex];
        if (isDeleting) {
            el.textContent = current.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 40;
        } else {
            el.textContent = current.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 80;
        }
        if (!isDeleting && charIndex === current.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 400;
        }
        setTimeout(type, typeSpeed);
    }
    setTimeout(type, 1000);
}

/* ============================================================
   3. NAVBAR (scroll + mobile + active tracking)
   ============================================================ */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');
    const links = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        const current = window.scrollY;
        navbar.classList.toggle('scrolled', current > 50);

        let currentSection = '';
        sections.forEach(section => {
            if (current >= section.offsetTop - 120) {
                currentSection = section.getAttribute('id');
            }
        });
        links.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
        });
    });

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navLinks.classList.toggle('open');
        });
        links.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navLinks.classList.remove('open');
            });
        });
    }
}

/* ============================================================
   4. SCROLL REVEAL (IntersectionObserver)
   ============================================================ */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    reveals.forEach((el, index) => {
        el.style.transitionDelay = `${(index % 4) * 0.1}s`;
        observer.observe(el);
    });
}

/* ============================================================
   5. SKILL BARS
   ============================================================ */
function initSkillBars() {
    const pills = document.querySelectorAll('.skill-pill');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const level = entry.target.getAttribute('data-level');
                const fill = entry.target.querySelector('.skill-pill__fill');
                if (fill && level) {
                    setTimeout(() => { fill.style.width = level + '%'; }, 200);
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    pills.forEach((pill) => observer.observe(pill));
}

/* ============================================================
   6. ANIMATED COUNTERS
   ============================================================ */
function initCounters() {
    const counters = document.querySelectorAll('.stat-card__number[data-target]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach((counter) => observer.observe(counter));
}

function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 2000;
    const startTime = performance.now();
    function easeOutQuart(t) { return 1 - Math.pow(1 - t, 4); }
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        el.textContent = Math.round(easeOutQuart(progress) * target);
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

/* ============================================================
   7. CONTACT FORM
   ============================================================ */
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('.btn');
        const originalHTML = btn.innerHTML;
        btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg><span>Message Sent!</span>`;
        btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        setTimeout(() => { btn.innerHTML = originalHTML; btn.style.background = ''; form.reset(); }, 3000);
    });
}

/* ============================================================
   8. CUSTOM INTERACTIVE CURSOR
   ============================================================ */
function initCustomCursor() {
    const cursor = document.getElementById('custom-cursor');
    const dot = document.getElementById('custom-cursor-dot');
    if (!cursor || !dot) return;

    // Check for touch device
    if ('ontouchstart' in window) return;

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        // Dot and cursor both snap immediately — no perceived lag
        dot.style.left = mouseX + 'px';
        dot.style.top = mouseY + 'px';
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
        cursorX = mouseX;
        cursorY = mouseY;
    });

    // Hover detection on interactive elements
    const hoverables = 'a, button, .btn, .glass-card, .project-card, .stat-card, .tag, .nav-link, .floating-icon, input, textarea, .achievement-card, .contact__link, .skill-pill';

    document.querySelectorAll(hoverables).forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
    });

    // Click effect
    document.addEventListener('mousedown', () => cursor.classList.add('clicking'));
    document.addEventListener('mouseup', () => cursor.classList.remove('clicking'));

    // Hide default cursor
    document.body.style.cursor = 'none';
    document.querySelectorAll('a, button, input, textarea').forEach(el => {
        el.style.cursor = 'none';
    });
}

/* ============================================================
   9. MOUSE-FOLLOW GLOW EFFECT
   ============================================================ */
function initMouseGlow() {
    const glow = document.getElementById('mouse-glow');
    if (!glow || 'ontouchstart' in window) return;

    let glowX = 0, glowY = 0, targetX = 0, targetY = 0;

    document.addEventListener('mousemove', (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        glow.classList.add('active');
    });

    document.addEventListener('mouseleave', () => {
        glow.classList.remove('active');
    });

    function animate() {
        glowX += (targetX - glowX) * 0.05;
        glowY += (targetY - glowY) * 0.05;
        glow.style.left = glowX + 'px';
        glow.style.top = glowY + 'px';
        requestAnimationFrame(animate);
    }
    animate();
}

/* ============================================================
   10. THEME SWITCHER (Dark → Light → Cyberpunk)
   ============================================================ */
function initThemeSwitcher() {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    const themes = ['dark', 'light', 'cyber'];
    let currentIndex = 0;

    // Load saved theme
    const saved = localStorage.getItem('portfolio-theme');
    if (saved && themes.includes(saved)) {
        currentIndex = themes.indexOf(saved);
        document.documentElement.setAttribute('data-theme', saved);
    }

    toggle.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % themes.length;
        const newTheme = themes[currentIndex];
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);

        // Add a subtle transition flash
        toggle.style.transform = 'scale(0.85) rotate(180deg)';
        setTimeout(() => {
            toggle.style.transform = 'scale(1) rotate(0deg)';
        }, 300);
    });
}

/* ============================================================
   11. BACK-TO-TOP with SCROLL PROGRESS RING
   ============================================================ */
function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    const ring = document.getElementById('progress-ring');
    if (!btn || !ring) return;

    const circumference = 2 * Math.PI * 20; // r=20

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = scrollTop / docHeight;

        // Show/hide button
        btn.classList.toggle('visible', scrollTop > 300);

        // Update progress ring
        const offset = circumference - (scrollPercent * circumference);
        ring.style.strokeDashoffset = offset;
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ============================================================
   12. 3D TILT on PROJECT CARDS
   ============================================================ */
function initTiltCards() {
    const cards = document.querySelectorAll('.project-card');
    if ('ontouchstart' in window) return;

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            if (card.classList.contains('flipped')) return;

            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

            // Move glow to follow mouse
            const glow = card.querySelector('.project-card__glow');
            if (glow) {
                glow.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(99, 102, 241, 0.12) 0%, transparent 60%)`;
                glow.style.opacity = '1';
            }
        });

        card.addEventListener('mouseleave', () => {
            if (!card.classList.contains('flipped')) {
                card.style.transform = '';
            }
            const glow = card.querySelector('.project-card__glow');
            if (glow) glow.style.opacity = '0';
        });
    });
}

/* ============================================================
   13. PARALLAX SCROLLING SECTIONS
   ============================================================ */
function initParallax() {
    const sections = document.querySelectorAll('.section');
    const hero = document.querySelector('.hero');

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrollY = window.scrollY;

                // Hero parallax — avatar and text move at different speeds
                if (hero) {
                    const heroImage = hero.querySelector('.hero__image');
                    const heroText = hero.querySelector('.hero__text');
                    if (heroImage) heroImage.style.transform = `translateY(${scrollY * 0.15}px)`;
                    if (heroText) heroText.style.transform = `translateY(${scrollY * 0.08}px)`;
                }

                // Subtle section parallax
                sections.forEach(section => {
                    const rect = section.getBoundingClientRect();
                    const center = rect.top + rect.height / 2;
                    const windowCenter = window.innerHeight / 2;
                    const diff = (center - windowCenter) * 0.02;

                    if (rect.top < window.innerHeight && rect.bottom > 0) {
                        section.style.transform = `translateY(${diff}px)`;
                    }
                });

                ticking = false;
            });
            ticking = true;
        }
    });
}

/* ============================================================
   14. PROJECT CARD FLIP
   ============================================================ */
function initProjectFlip() {
    const cards = document.querySelectorAll('.project-card');

    const flipDetails = {
        'project-insightpdf': {
            title: '🔍 Deep Dive: InsightPDF',
            details: 'Built with a chunked embedding pipeline that splits PDFs into optimal 500-token segments. Uses FAISS vector index for sub-second similarity search across 50+ documents simultaneously. The Gemini API provides contextual answers with source attribution, making it ideal for research and legal document analysis.',
        },
        'project-resume-analyzer': {
            title: '🔍 Deep Dive: AI Resume Analyzer',
            details: 'Uses spaCy NER for entity extraction and Sentence-BERT for semantic similarity scoring. The dashboard provides a breakdown of matched skills, missing competencies, and an overall compatibility score. Designed to handle batch processing of 100+ resumes in under 30 seconds.',
        },
        'project-allocation': {
            title: '🔍 Deep Dive: Smart Faculty Allocator',
            details: 'Implements a multi-round greedy algorithm with CGPA-weighted priority queues. Handles edge cases like oversubscription, faculty capacity limits, and preference ties. The Docker setup includes health checks, volume mounts for data persistence, and auto-restart policies for production reliability.',
        },
    };

    cards.forEach(card => {
        const id = card.id;
        const info = flipDetails[id];
        if (!info) return;

        // Create back face
        const backFace = document.createElement('div');
        backFace.className = 'project-card__back';
        backFace.innerHTML = `
            <h4>${info.title}</h4>
            <p>${info.details}</p>
            <p class="flip-hint">← Click to flip back</p>
        `;
        card.appendChild(backFace);

        // Add flip hint to front
        const flipHint = document.createElement('span');
        flipHint.className = 'project-card__flip-hint';
        flipHint.textContent = 'Click to learn more →';
        card.appendChild(flipHint);

        // Click handler
        card.addEventListener('click', (e) => {
            // Don't flip if clicking a link
            if (e.target.closest('a')) return;

            card.classList.toggle('flipped');

            // Reset tilt when flipped
            if (card.classList.contains('flipped')) {
                card.style.transform = 'perspective(1000px) rotateY(180deg)';
            } else {
                card.style.transform = '';
            }
        });
    });
}

/* ============================================================
   15. HOVER SOUND EFFECTS
   ============================================================ */
function initHoverSounds() {
    let audioCtx = null;
    let soundEnabled = false; // Off by default — user must opt in

    function getAudioContext() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        return audioCtx;
    }

    function playHoverSound() {
        if (!soundEnabled) return;
        try {
            const ctx = getAudioContext();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.frequency.setValueAtTime(800, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.08);
            osc.type = 'sine';
            gain.gain.setValueAtTime(0.03, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 0.1);
        } catch (e) { /* silently fail */ }
    }

    function playClickSound() {
        if (!soundEnabled) return;
        try {
            const ctx = getAudioContext();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.frequency.setValueAtTime(600, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.15);
            osc.type = 'sine';
            gain.gain.setValueAtTime(0.04, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 0.15);
        } catch (e) { /* silently fail */ }
    }

    // Sound toggle button
    const soundBtn = document.getElementById('sound-toggle');
    if (soundBtn) {
        soundBtn.addEventListener('click', () => {
            soundEnabled = !soundEnabled;
            soundBtn.setAttribute('aria-label', soundEnabled ? 'Mute sounds' : 'Enable sounds');
            soundBtn.classList.toggle('sound-on', soundEnabled);
            soundBtn.title = soundEnabled ? 'Click to mute' : 'Click to enable sounds';
            // Play a confirmation beep when turning ON
            if (soundEnabled) playClickSound();
        });
    }

    // Apply listeners to interactive elements
    const soundTargets = document.querySelectorAll('.btn, .nav-link, .glass-card, .project-card, .stat-card, .achievement-card, .contact__link, .theme-toggle');
    soundTargets.forEach(el => {
        el.addEventListener('mouseenter', playHoverSound);
        el.addEventListener('click', playClickSound);
    });
}

/* ============================================================
   SMOOTH SCROLL for all anchor links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
