let currentPhrase = 0;
let currentChar = 0;
let isDeleting = false;
let typingAnimationFrameId = null;
let lastStepTime = 0;
let nextDelay = 100;
let isTypingVisible = true;
let isInteracting = false;
let interactionTimeout = null;

const phrases = [
    "Laravel Engineer",
    "Open Source Maintainer",
    "Core Team @ Pinkary",
    "Core Team @ Pest",
    "Community Builder",
    "Speaker",
    "Content Creator",
];

function stepTyping(timestamp) {
    if (!isTypingVisible || isInteracting) {
        typingAnimationFrameId = requestAnimationFrame(stepTyping);
        return;
    }

    const typingText = document.getElementById('typingText');
    if (!typingText) {
        return;
    }

    if (!lastStepTime) lastStepTime = timestamp;
    const elapsed = timestamp - lastStepTime;

    if (elapsed >= nextDelay) {
        lastStepTime = timestamp;
        const fullText = phrases[currentPhrase];

        if (isDeleting) {
            currentChar = Math.max(0, currentChar - 1);
        } else {
            currentChar = Math.min(fullText.length, currentChar + 1);
        }

        typingText.textContent = fullText.substring(0, currentChar);

        nextDelay = isDeleting ? 50 : 100;

        if (!isDeleting && currentChar === fullText.length) {
            nextDelay = 2000;
            isDeleting = true;
        } else if (isDeleting && currentChar === 0) {
            isDeleting = false;
            currentPhrase = (currentPhrase + 1) % phrases.length;
            nextDelay = 500;
        }
    }

    typingAnimationFrameId = requestAnimationFrame(stepTyping);
}

function initTypingAnimation() {
    const typingText = document.getElementById('typingText');
    if (!typingText) return;

    currentChar = phrases[0].length;
    isDeleting = true;
    nextDelay = 3000;

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            isTypingVisible = entries[0].isIntersecting;
        }, { threshold: 0.1 });
        observer.observe(typingText);
    }

    const handleUserInteraction = () => {
        isInteracting = true;
        clearTimeout(interactionTimeout);
        interactionTimeout = setTimeout(() => {
            isInteracting = false;
        }, 600);
    };

    window.addEventListener('pointerdown', handleUserInteraction, { passive: true });
    window.addEventListener('touchstart', handleUserInteraction, { passive: true });

    typingAnimationFrameId = requestAnimationFrame(stepTyping);
}

function trackEvent(event, details) {
    if (typeof window !== 'undefined') {
        const host = window.location.hostname;
        if (host === 'localhost' || host === '127.0.0.1' || host === '0.0.0.0' || host.endsWith('.local') || host.endsWith('.test')) {
            return;
        }
    }
    if (typeof gtag !== 'undefined') {
        gtag('event', event, details);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    initTypingAnimation();
    
    document.querySelectorAll('a[target="_blank"]').forEach(link => {
        link.addEventListener('click', function() {
            const url = this.href;
            const text = this.textContent.trim();
            requestAnimationFrame(() => {
                trackEvent('external_link_click', {
                    url: url,
                    text: text
                });
            });
        });
    });
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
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
    
    // Standing PHP Elephpant Interaction System
    const elephpantSpot = document.getElementById('elephpant-spot');
    const desktopPlaceholder = document.getElementById('desktop-door-placeholder');
    const mobilePlaceholder = document.getElementById('mobile-door-placeholder');
    let isPartyMode = false;
    let sharedAudioContext = null;

    function getElephpantBurstCenter() {
        if (!elephpantSpot) {
            return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        }
        const rect = elephpantSpot.getBoundingClientRect();
        if (!rect.width && !rect.height) {
            return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        }
        return {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2
        };
    }

    // Confetti burst localized around the elephpant area
    function createConfetti() {
        requestAnimationFrame(() => {
            const { x: cx, y: cy } = getElephpantBurstCenter();
            const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7', '#a29bfe'];
            const fragment = document.createDocumentFragment();
            const created = [];
            for (let i = 0; i < 30; i++) {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                const size = 6 + Math.floor(Math.random() * 4);
                const startX = cx + (Math.random() - 0.5) * 44;
                const startY = cy + (Math.random() - 0.5) * 26;
                confetti.style.cssText = `
                    position: fixed;
                    width: ${size}px;
                    height: ${size}px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    top: ${startY}px;
                    left: ${startX}px;
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 9998;
                    animation: confettiFall ${0.9 + Math.random() * 1.1}s ease-out forwards;
                    transform: translate(-50%, -50%) rotate(${Math.random() * 360}deg);
                `;
                confetti.style.setProperty('--tx', (Math.random() - 0.5) * 260 + 'px');
                confetti.style.setProperty('--ty', (-70 + Math.random() * 200) + 'px');
                confetti.style.setProperty('--rz', Math.random() * 720 + 'deg');
                fragment.appendChild(confetti);
                created.push(confetti);
            }
            document.body.appendChild(fragment);
            setTimeout(() => {
                created.forEach(c => c.remove());
            }, 2200);
        });
    }

    // Fireworks cracker bursts localized around the elephpant area
    function createFireworks() {
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7'];
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                requestAnimationFrame(() => {
                    const { x: cx, y: cy } = getElephpantBurstCenter();
                    const x = Math.min(window.innerWidth - 24, Math.max(24, cx + (Math.random() - 0.5) * 180));
                    const y = Math.min(window.innerHeight - 24, Math.max(24, cy + (Math.random() - 0.5) * 110));
                    const fragment = document.createDocumentFragment();
                    const created = [];
                    for (let j = 0; j < 20; j++) {
                        const particle = document.createElement('div');
                        particle.className = 'elephpant-cracker';
                        particle.style.cssText = `
                            position: fixed;
                            width: 5px;
                            height: 5px;
                            background: ${colors[Math.floor(Math.random() * colors.length)]};
                            top: ${y}px;
                            left: ${x}px;
                            border-radius: 50%;
                            pointer-events: none;
                            z-index: 9998;
                            box-shadow: 0 0 8px currentColor;
                        `;
                        const angle = (j / 20) * Math.PI * 2;
                        const velocity = 50 + Math.random() * 65;
                        const tx = Math.cos(angle) * velocity;
                        const ty = Math.sin(angle) * velocity;
                        particle.style.animation = `fireworkParticle 0.9s ease-out forwards`;
                        particle.style.setProperty('--tx', tx + 'px');
                        particle.style.setProperty('--ty', ty + 'px');
                        fragment.appendChild(particle);
                        created.push(particle);
                    }
                    document.body.appendChild(fragment);
                    setTimeout(() => {
                        created.forEach(p => p.remove());
                    }, 1000);
                });
            }, i * 260);
        }
    }

    // Shared AudioContext for trumpet sound to avoid instantiation latency
    function playTrumpetSound() {
        setTimeout(() => {
            if (typeof AudioContext !== 'undefined' || typeof webkitAudioContext !== 'undefined') {
                try {
                    const AudioCtx = window.AudioContext || window.webkitAudioContext;
                    if (!sharedAudioContext) {
                        sharedAudioContext = new AudioCtx();
                    }
                    if (sharedAudioContext.state === 'suspended') {
                        sharedAudioContext.resume();
                    }
                    const oscillator = sharedAudioContext.createOscillator();
                    const gainNode = sharedAudioContext.createGain();

                    oscillator.connect(gainNode);
                    gainNode.connect(sharedAudioContext.destination);

                    oscillator.type = 'sine';
                    oscillator.frequency.setValueAtTime(200, sharedAudioContext.currentTime);
                    oscillator.frequency.exponentialRampToValueAtTime(400, sharedAudioContext.currentTime + 0.1);
                    oscillator.frequency.exponentialRampToValueAtTime(150, sharedAudioContext.currentTime + 0.3);

                    gainNode.gain.setValueAtTime(0.3, sharedAudioContext.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, sharedAudioContext.currentTime + 0.5);

                    oscillator.start(sharedAudioContext.currentTime);
                    oscillator.stop(sharedAudioContext.currentTime + 0.5);
                } catch (e) {
                    // AudioContext unavailable or autoplay restricted
                }
            }
        }, 60);
    }

    function positionElephpant() {
        if (!desktopPlaceholder || !mobilePlaceholder || !elephpantSpot) return;
        const targetParent = window.innerWidth < 768 ? mobilePlaceholder : desktopPlaceholder;
        if (elephpantSpot.parentElement !== targetParent) {
            targetParent.appendChild(elephpantSpot);
        }
    }

    positionElephpant();
    window.addEventListener('resize', positionElephpant);

    if (elephpantSpot) {
        elephpantSpot.addEventListener('click', function() {
            isPartyMode = !isPartyMode;
            elephpantSpot.classList.toggle('party-mode', isPartyMode);
            elephpantSpot.setAttribute('aria-pressed', isPartyMode ? 'true' : 'false');

            if (isPartyMode) {
                requestAnimationFrame(() => {
                    createConfetti();
                    createFireworks();
                    playTrumpetSound();
                    trackEvent('elephpant_interaction', {
                        action: 'party_mode_enabled'
                    });
                });
            }
        });
    }

    function warmAudioOnIdle() {
        const warmAudio = () => {
            try {
                const AudioCtx = window.AudioContext || window.webkitAudioContext;
                if (!sharedAudioContext && AudioCtx) {
                    sharedAudioContext = new AudioCtx();
                }
            } catch (e) {}
        };
        if ('requestIdleCallback' in window) {
            requestIdleCallback(warmAudio, { timeout: 2500 });
        } else {
            setTimeout(warmAudio, 2000);
        }
    }

    if (document.readyState === 'complete') {
        warmAudioOnIdle();
    } else {
        window.addEventListener('load', warmAudioOnIdle);
    }
});
