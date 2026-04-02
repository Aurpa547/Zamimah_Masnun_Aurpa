/* ============================================
   Dr. Zamimah Masnun Aurpa — Portfolio Scripts
   Interactive & Beautiful Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    initCustomCursor();
    initFloatingElements();
    initHeroParticles();
    initTypingEffect();
    initNavbar();
    initScrollReveal();
    initSkillBars();
    initCounterAnimation();
    initContactForm();
    initBackToTop();
    initTiltEffect();
});

/* ============================================
   Custom Stethoscope Cursor
   ============================================ */
function initCustomCursor() {
    const cursor = document.getElementById('customCursor');
    const trailContainer = document.getElementById('cursorTrail');
    
    // Only show custom cursor on non-touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
        cursor.style.display = 'none';
        document.body.style.cursor = 'auto';
        return;
    }
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let trailCount = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.classList.add('active');
        
        // Create trail dots occasionally
        trailCount++;
        if (trailCount % 3 === 0) {
            createTrailDot(e.clientX, e.clientY);
        }
    });
    
    document.addEventListener('mouseleave', () => {
        cursor.classList.remove('active');
    });
    
    // Smooth cursor follow
    function animateCursor() {
        const dx = mouseX - cursorX;
        const dy = mouseY - cursorY;
        
        cursorX += dx * 0.15;
        cursorY += dy * 0.15;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
    
    function createTrailDot(x, y) {
        const dot = document.createElement('div');
        dot.className = 'trail-dot';
        dot.style.left = x + 'px';
        dot.style.top = y + 'px';
        
        // Random color from theme
        const colors = ['#e8a4b8', '#b8a4e8', '#a4d4e8', '#f5d0dc'];
        dot.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        trailContainer.appendChild(dot);
        
        setTimeout(() => {
            dot.remove();
        }, 600);
    }
    
    // Add hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .glass-card, .btn, .expertise-tag, .contact-link');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.3)';
            cursor.style.filter = 'drop-shadow(0 0 15px rgba(232, 164, 184, 0.8))';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.style.filter = 'drop-shadow(0 0 8px rgba(232, 164, 184, 0.5))';
        });
    });
}

/* ============================================
   Floating Background Elements
   ============================================ */
function initFloatingElements() {
    const container = document.getElementById('floatingElements');
    const emojis = ['💝', '🌸', '🩺', '✨', '💕', '🌿', '💖', '🌟', '🌺', '🫀', '💉', '🩹', '🌡️', '🩺'];
    
    function createFloatingElement() {
        const el = document.createElement('div');
        el.className = 'floating-heart';
        el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        el.style.left = Math.random() * 100 + '%';
        el.style.fontSize = (Math.random() * 20 + 12) + 'px';
        el.style.animationDuration = (Math.random() * 15 + 10) + 's';
        el.style.animationDelay = Math.random() * 5 + 's';
        
        container.appendChild(el);
        
        // Remove after animation
        setTimeout(() => {
            el.remove();
        }, 25000);
    }
    
    // Create initial elements
    for (let i = 0; i < 15; i++) {
        setTimeout(() => createFloatingElement(), i * 800);
    }
    
    // Continuously create new elements
    setInterval(createFloatingElement, 2000);
}

/* ============================================
   Hero Particles
   ============================================ */
function initHeroParticles() {
    const container = document.getElementById('heroParticles');
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.width = (Math.random() * 4 + 2) + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDuration = (Math.random() * 6 + 4) + 's';
        particle.style.animationDelay = Math.random() * 4 + 's';
        
        const colors = ['#e8a4b8', '#b8a4e8', '#a4d4e8', '#f5d0dc', '#d0c4f5'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        container.appendChild(particle);
    }
}

/* ============================================
   Typing Effect
   ============================================ */
function initTypingEffect() {
    const titleElement = document.getElementById('heroTitle');
    const titles = [
        'MBBS | Intern Doctor 👩‍⚕️',
        'Shaheed Suhrawardy Medical College 🏥',
        'Healing with Faith & Compassion 🤲',
        'Guided by Quran & Sunnah 📖',
        'Serving Humanity for Allah \ufdfa 🌟',
        'Dedicated to Patient Care 💝'
    ];
    
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 80;
    
    function type() {
        const currentTitle = titles[titleIndex];
        
        if (isDeleting) {
            titleElement.textContent = currentTitle.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 40;
        } else {
            titleElement.textContent = currentTitle.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 80;
        }
        
        if (!isDeleting && charIndex === currentTitle.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            typingSpeed = 500; // Pause before new word
        }
        
        setTimeout(type, typingSpeed);
    }
    
    setTimeout(type, 1500);
}

/* ============================================
   Navbar Effects
   ============================================ */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update active nav link based on scroll position
        updateActiveNav();
    });
    
    // Mobile toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Close menu on outside click
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
    
    function updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.scrollY + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
}

/* ============================================
   Scroll Reveal Animations
   ============================================ */
function initScrollReveal() {
    // Add reveal class to elements
    const revealElements = [
        ...document.querySelectorAll('.about-card'),
        ...document.querySelectorAll('.stat-item'),
        ...document.querySelectorAll('.timeline-item'),
        ...document.querySelectorAll('.journey-card'),
        ...document.querySelectorAll('.skill-item'),
        ...document.querySelectorAll('.highlight-card'),
        ...document.querySelectorAll('.contact-card'),
        ...document.querySelectorAll('.contact-message'),
        ...document.querySelectorAll('.expertise-tag'),
        ...document.querySelectorAll('.quote-container'),
        ...document.querySelectorAll('.inspiration-card'),
        ...document.querySelectorAll('.section-header')
    ];
    
    revealElements.forEach((el, index) => {
        el.classList.add('reveal');
        el.style.transitionDelay = `${(index % 6) * 0.1}s`;
    });
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => observer.observe(el));
}

/* ============================================
   Skill Bars Animation
   ============================================ */
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                entry.target.style.width = width + '%';
            }
        });
    }, {
        threshold: 0.5
    });
    
    skillBars.forEach(bar => observer.observe(bar));
}

/* ============================================
   Counter Animation
   ============================================ */
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });
    
    counters.forEach(counter => observer.observe(counter));
    
    function animateCounter(element, target) {
        let current = 0;
        const duration = 2000;
        const increment = target / (duration / 16);
        
        function update() {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                return;
            }
            element.textContent = Math.floor(current);
            requestAnimationFrame(update);
        }
        
        update();
    }
}

/* ============================================
   Contact Form
   ============================================ */
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const btn = form.querySelector('.btn-submit');
        const originalContent = btn.innerHTML;
        
        // Animate button
        btn.innerHTML = '<span>Sending...</span><span class="btn-icon">💫</span>';
        btn.style.pointerEvents = 'none';
        
        setTimeout(() => {
            btn.innerHTML = '<span>Message Sent!</span><span class="btn-icon">✅</span>';
            btn.style.background = 'linear-gradient(135deg, #4ade80, #22c55e)';
            
            // Create confetti effect
            createConfetti();
            
            setTimeout(() => {
                btn.innerHTML = originalContent;
                btn.style.background = '';
                btn.style.pointerEvents = 'auto';
                form.reset();
            }, 3000);
        }, 1500);
    });
}

/* ============================================
   Confetti Effect
   ============================================ */
function createConfetti() {
    const colors = ['#e8a4b8', '#b8a4e8', '#a4d4e8', '#f5d0dc', '#d0c4f5', '#FFD700', '#FF69B4'];
    const emojis = ['💝', '✨', '🌸', '💕', '🎉', '🩺', '💖'];
    
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            font-size: ${Math.random() * 20 + 10}px;
            pointer-events: none;
            z-index: 99999;
            animation: confettiFall ${Math.random() * 2 + 1}s ease forwards;
        `;
        confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        
        // Random direction
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 200 + 100;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance - 100;
        
        confetti.style.setProperty('--tx', tx + 'px');
        confetti.style.setProperty('--ty', ty + 'px');
        
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 3000);
    }
    
    // Add confetti animation dynamically
    if (!document.getElementById('confettiStyle')) {
        const style = document.createElement('style');
        style.id = 'confettiStyle';
        style.textContent = `
            @keyframes confettiFall {
                0% {
                    transform: translate(0, 0) rotate(0deg) scale(1);
                    opacity: 1;
                }
                100% {
                    transform: translate(var(--tx), var(--ty)) rotate(720deg) scale(0);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

/* ============================================
   Back to Top
   ============================================ */
function initBackToTop() {
    const btn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });
    
    btn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ============================================
   3D Tilt Effect for Cards
   ============================================ */
function initTiltEffect() {
    // Only apply on non-touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;
    
    const cards = document.querySelectorAll('[data-tilt]');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / centerY * -8;
            const rotateY = (x - centerX) / centerX * 8;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
        });
    });
}

/* ============================================
   Dynamic Greeting Based on Time
   ============================================ */
(function() {
    const greeting = document.getElementById('heroGreeting');
    if (!greeting) return;
    
    const hour = new Date().getHours();
    let greetText = 'Hello, I\'m';
    let emoji = '👋';
    
    if (hour >= 5 && hour < 12) {
        greetText = 'Assalamu Alaikum! I\'m';
        emoji = '🌅';
    } else if (hour >= 12 && hour < 17) {
        greetText = 'Assalamu Alaikum! I\'m';
        emoji = '☀️';
    } else if (hour >= 17 && hour < 21) {
        greetText = 'Assalamu Alaikum! I\'m';
        emoji = '🌆';
    } else {
        greetText = 'Assalamu Alaikum! I\'m';
        emoji = '🌙';
    }
    
    greeting.textContent = `${emoji} ${greetText}`;
})();

/* ============================================
   Smooth Section Transitions
   ============================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

/* ============================================
   Easter Egg - Konami Code
   ============================================ */
(function() {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;
    
    document.addEventListener('keydown', (e) => {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                // Trigger celebration
                createConfetti();
                createConfetti();
                konamiIndex = 0;
                
                // Flash the page with love
                const overlay = document.createElement('div');
                overlay.style.cssText = `
                    position: fixed;
                    top: 0; left: 0; right: 0; bottom: 0;
                    background: radial-gradient(circle, rgba(232,164,184,0.3), transparent);
                    z-index: 99999;
                    pointer-events: none;
                    animation: fadeOut 2s ease forwards;
                `;
                document.body.appendChild(overlay);
                
                if (!document.getElementById('fadeOutStyle')) {
                    const style = document.createElement('style');
                    style.id = 'fadeOutStyle';
                    style.textContent = `
                        @keyframes fadeOut {
                            0% { opacity: 1; }
                            100% { opacity: 0; }
                        }
                    `;
                    document.head.appendChild(style);
                }
                
                setTimeout(() => overlay.remove(), 2000);
            }
        } else {
            konamiIndex = 0;
        }
    });
})();

/* ============================================
   Page Load Animation
   ============================================ */
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    requestAnimationFrame(() => {
        document.body.style.opacity = '1';
    });
});

console.log('%c🩺 Dr. Zamimah Masnun Aurpa Portfolio', 'color: #e8a4b8; font-size: 20px; font-weight: bold;');
console.log('%cMade with 💖', 'color: #b8a4e8; font-size: 14px;');
