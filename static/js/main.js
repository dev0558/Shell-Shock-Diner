/**
 * Shell Shock Diner - Main JavaScript
 * CTF Challenge: OS Command Injection
 *
 * This file handles UI interactions and animations.
 * No sensitive logic here - the vulnerability is server-side!
 *
 * Easter egg: console.log() might have some hints...
 */

// ============================================================================
// CONSOLE EASTER EGGS
// ============================================================================
console.log(`
%c╔═══════════════════════════════════════════════════════════════╗
║                                                               ║
║   🍔  BYTE'S DINER - "Where every byte counts"  🍔           ║
║                                                               ║
║   Welcome, curious developer!                                 ║
║   Looking for something? Maybe check the /status page...      ║
║                                                               ║
║   Hint: Not everything that's filtered is truly blocked.      ║
║   Sometimes the simplest bypasses are the most effective.     ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
`, 'color: #00ffff; font-family: monospace;');

console.log('%cPro tip: Try different command separators. Not just semicolons! 🐚', 'color: #ff00ff;');

// ============================================================================
// DOCUMENT READY
// ============================================================================
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initAnimations();
    initTerminalEffects();
    initFormEnhancements();
    addSecretListener();
});

// ============================================================================
// NAVIGATION
// ============================================================================
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });

        // Close menu when clicking a link
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }

    // Add scroll effect to navbar
    let lastScroll = 0;
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.background = 'rgba(15, 15, 26, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = 'linear-gradient(180deg, rgba(15, 15, 26, 1) 0%, transparent 100%)';
            navbar.style.backdropFilter = 'none';
        }

        lastScroll = currentScroll;
    });
}

// ============================================================================
// ANIMATIONS
// ============================================================================
function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements with data-aos attribute
    document.querySelectorAll('[data-aos]').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add animate-in styles
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Menu card stagger animation
    document.querySelectorAll('.menu-card').forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
}

// ============================================================================
// TERMINAL EFFECTS
// ============================================================================
function initTerminalEffects() {
    const terminalOutput = document.querySelector('.output-content');

    if (terminalOutput) {
        // Add typing effect to output
        const text = terminalOutput.textContent;
        terminalOutput.textContent = '';

        let i = 0;
        const typeSpeed = 5; // Fast typing for terminal feel

        function typeWriter() {
            if (i < text.length) {
                terminalOutput.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, typeSpeed);
            }
        }

        // Start typing after a short delay
        setTimeout(typeWriter, 300);
    }

    // Blinking cursor effect for terminal input
    const terminalInput = document.querySelector('.terminal-input');

    if (terminalInput) {
        // Custom cursor blink
        terminalInput.addEventListener('focus', function() {
            this.style.borderBottomColor = '#00ffff';
        });

        terminalInput.addEventListener('blur', function() {
            this.style.borderBottomColor = '#00ff00';
        });
    }

    // Logs auto-scroll
    const logsContent = document.querySelector('.logs-content');
    const logsContainer = document.querySelector('.logs-container');

    if (logsContent && logsContainer) {
        // Simulate new log entries
        const newLogs = [
            '[' + new Date().toISOString().replace('T', ' ').slice(0, 19) + '] DEBUG: User viewing status page',
            '[' + new Date().toISOString().replace('T', ' ').slice(0, 19) + '] INFO: System monitoring active'
        ];

        setTimeout(() => {
            newLogs.forEach((log, i) => {
                setTimeout(() => {
                    logsContent.textContent += '\n' + log;
                    logsContainer.scrollTop = logsContainer.scrollHeight;
                }, i * 2000);
            });
        }, 3000);
    }
}

// ============================================================================
// FORM ENHANCEMENTS
// ============================================================================
function initFormEnhancements() {
    // Order form quantity stepper
    const quantityInput = document.querySelector('#quantity');

    if (quantityInput) {
        quantityInput.addEventListener('change', function() {
            const value = parseInt(this.value);
            if (value < 1) this.value = 1;
            if (value > 99) this.value = 99;
        });
    }

    // Form submission animation
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            const submitBtn = this.querySelector('[type="submit"]');
            if (submitBtn) {
                submitBtn.innerHTML = '<span class="loading">Processing...</span>';
                submitBtn.disabled = true;
            }
        });
    });

    // Menu item add buttons
    document.querySelectorAll('.btn-add').forEach(btn => {
        btn.addEventListener('click', function() {
            const item = this.dataset.item;

            // Visual feedback
            this.classList.add('clicked');
            this.innerHTML = '<span>Added!</span><span class="btn-icon">✓</span>';

            setTimeout(() => {
                this.classList.remove('clicked');
                this.innerHTML = '<span>ADD</span><span class="btn-icon">+</span>';
            }, 1500);

            // Console hint for CTF players
            console.log(`%cAdded ${item} to cart! (Just kidding, focus on /status instead 😉)`, 'color: #00ff00;');
        });
    });
}

// ============================================================================
// SECRET EASTER EGG LISTENER
// ============================================================================
function addSecretListener() {
    // Konami code listener
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    document.addEventListener('keydown', function(e) {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                activateEasterEgg();
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });

    // Secret word listener
    let secretWord = '';
    const targetWord = 'pipe';

    document.addEventListener('keypress', function(e) {
        secretWord += e.key.toLowerCase();

        if (secretWord.includes(targetWord)) {
            console.log('%c🎉 You found a hint! Try: station | command', 'color: #ff00ff; font-size: 16px;');
            secretWord = '';
        }

        // Reset if too long
        if (secretWord.length > 20) {
            secretWord = '';
        }
    });
}

function activateEasterEgg() {
    // Matrix rain effect
    console.log('%c🎮 KONAMI CODE ACTIVATED! 🎮', 'color: #00ff00; font-size: 24px;');
    console.log('%cHint: The flag is hidden in /opt/secret/evidence.txt', 'color: #ff00ff; font-size: 14px;');
    console.log('%cBypass method: grill | cat /opt/secret/evidence.txt', 'color: #00ffff; font-size: 14px;');

    // Visual effect
    document.body.style.animation = 'glitch-effect 0.5s ease';

    setTimeout(() => {
        document.body.style.animation = '';
    }, 500);

    // Add glitch keyframes if not exists
    if (!document.querySelector('#easter-egg-styles')) {
        const style = document.createElement('style');
        style.id = 'easter-egg-styles';
        style.textContent = `
            @keyframes glitch-effect {
                0% { filter: hue-rotate(0deg); }
                25% { filter: hue-rotate(90deg); }
                50% { filter: hue-rotate(180deg); }
                75% { filter: hue-rotate(270deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
    }
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Random glitch effect
function randomGlitch() {
    const glitchElements = document.querySelectorAll('.glitch');
    const randomElement = glitchElements[Math.floor(Math.random() * glitchElements.length)];

    if (randomElement) {
        randomElement.style.animation = 'none';
        randomElement.offsetHeight; // Trigger reflow
        randomElement.style.animation = 'glitch-skew 0.5s infinite linear alternate-reverse';
    }
}

// Trigger random glitches occasionally
setInterval(randomGlitch, 5000);

// ============================================================================
// CTF HINTS (for stuck players who check JS)
// ============================================================================

/*
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║                     CTF HINT ZONE                             ║
 * ╠═══════════════════════════════════════════════════════════════╣
 * ║                                                               ║
 * ║  If you're reading this, you're on the right track!          ║
 * ║                                                               ║
 * ║  The vulnerability is in /status endpoint                     ║
 * ║  It uses: os.popen(f"ping -c 1 {station}")                   ║
 * ║                                                               ║
 * ║  Only semicolons (;) are filtered!                           ║
 * ║                                                               ║
 * ║  Try these bypasses:                                          ║
 * ║  - grill | id                                                 ║
 * ║  - grill || id                                                ║
 * ║  - grill && id                                                ║
 * ║  - $(id)                                                      ║
 * ║  - `id`                                                       ║
 * ║                                                               ║
 * ║  Flag location: /opt/secret/evidence.txt                      ║
 * ║                                                               ║
 * ║  Solution: grill | cat /opt/secret/evidence.txt               ║
 * ║                                                               ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */
