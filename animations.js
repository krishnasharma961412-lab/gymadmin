/* ==========================================
   Dream Fit - Premium Animations Controller
   Powered by GSAP + Lenis Smooth Scroll
   ========================================== */

// ===== Initialize GSAP & Plugins =====
gsap.registerPlugin(ScrollTrigger);

// ===== Smooth Scrolling with Lenis =====
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Sync Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

// ===== Preloader Animation =====
function initPreloader() {
    const preloader = document.createElement('div');
    preloader.className = 'preloader';
    preloader.innerHTML = `
    <div class="preloader-content">
      <img src="logo.png" alt="Dream Fit" class="preloader-logo">
      <div class="preloader-bar">
        <div class="preloader-progress"></div>
      </div>
    </div>
  `;
    document.body.prepend(preloader);

    // Animate preloader
    const tl = gsap.timeline();

    tl.to('.preloader-logo', {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out'
    })
        .to('.preloader-progress', {
            width: '100%',
            duration: 1.5,
            ease: 'power2.inOut'
        }, '-=0.3')
        .to('.preloader', {
            opacity: 0,
            duration: 0.6,
            ease: 'power2.inOut',
            onComplete: () => {
                preloader.remove();
                document.body.style.overflow = '';
            }
        }, '+=0.3');

    document.body.style.overflow = 'hidden';
}

// ===== Hero Section Animations =====
function initHeroAnimations() {
    const heroTl = gsap.timeline({
        defaults: { ease: 'power3.out' }
    });

    // Animate hero content in sequence
    heroTl
        .from('.hero-title', {
            y: 100,
            opacity: 0,
            duration: 1,
            ease: 'power4.out'
        })
        .from('.hero-subtitle', {
            y: 50,
            opacity: 0,
            duration: 0.8
        }, '-=0.5')
        .from('.hero-tagline', {
            y: 30,
            opacity: 0,
            duration: 0.8
        }, '-=0.5')
        .from('.cta-button', {
            y: 30,
            opacity: 0,
            scale: 0.9,
            duration: 0.8
        }, '-=0.4');

    // Hero zoom-out effect on scroll
    gsap.to('.hero-content', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        },
        y: -200,
        opacity: 0,
        scale: 0.8,
        ease: 'power2.inOut'
    });

    // Three.js canvas parallax
    gsap.to('#three-canvas', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        },
        y: 200,
        opacity: 0.5,
        ease: 'power2.inOut'
    });
}

// ===== Section Reveal Animations =====
function initSectionReveals() {
    // Animate section titles
    gsap.utils.toArray('.section-title h2').forEach((title) => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: 'top 80%',
                end: 'top 50%',
                scrub: 1
            },
            y: 50,
            opacity: 0,
            scale: 0.9,
            ease: 'power2.out'
        });
    });

    // Animate scroll-reveal elements with stagger
    gsap.utils.toArray('.scroll-reveal').forEach((element, index) => {
        gsap.from(element, {
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                end: 'top 60%',
                toggleActions: 'play none none reverse'
            },
            y: 80,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
            delay: index * 0.1 // Stagger delay
        });
    });
}

// ===== Stats Counter Animation =====
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');

    statNumbers.forEach((stat) => {
        const text = stat.textContent;
        const hasPlus = text.includes('+');
        const num = parseInt(text.replace(/\D/g, ''));

        // Set to 0 initially
        stat.textContent = '0';

        ScrollTrigger.create({
            trigger: stat,
            start: 'top 80%',
            onEnter: () => {
                gsap.to(stat, {
                    duration: 2,
                    textContent: num,
                    roundProps: 'textContent',
                    ease: 'power1.inOut',
                    snap: { textContent: 1 },
                    onUpdate: function () {
                        stat.textContent = Math.ceil(this.targets()[0].textContent) + (hasPlus ? '+' : '');
                    }
                });
            }
        });
    });
}

// ===== Plans Cards Animation =====
function initPlansAnimations() {
    gsap.utils.toArray('.plan-card').forEach((card, index) => {
        // Card reveal
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'top 50%',
                toggleActions: 'play none none reverse'
            },
            y: 100,
            opacity: 0,
            rotationX: -15,
            duration: 1,
            delay: index * 0.15,
            ease: 'power3.out'
        });

        // Hover tilt effect
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                scale: 1.05,
                rotationY: 5,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                scale: 1,
                rotationY: 0,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        // Magnetic effect on mouse move
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            gsap.to(card, {
                rotationX: rotateX,
                rotationY: rotateY,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });
}

// ===== Offers Cards Animation =====
function initOffersAnimations() {
    gsap.utils.toArray('.offer-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            x: index % 2 === 0 ? -100 : 100,
            opacity: 0,
            duration: 1,
            delay: index * 0.1,
            ease: 'power3.out'
        });
    });
}

// ===== Contact Section Animation =====
function initContactAnimations() {
    // Contact items slide in
    gsap.utils.toArray('.contact-item').forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            x: -50,
            opacity: 0,
            duration: 0.8,
            delay: index * 0.15,
            ease: 'power3.out'
        });
    });

    // Map reveal
    gsap.from('.map-container', {
        scrollTrigger: {
            trigger: '.map-container',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        scale: 0.9,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
}

// ===== Footer Animation =====
function initFooterAnimations() {
    gsap.from('.footer-section', {
        scrollTrigger: {
            trigger: '.footer',
            start: 'top 90%',
            toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
    });
}

// ===== Parallax Background Elements =====
function initParallaxEffects() {
    // Add subtle parallax to sections
    gsap.utils.toArray('.section').forEach((section) => {
        const bg = section;

        gsap.to(bg, {
            scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            },
            yPercent: -10,
            ease: 'none'
        });
    });
}

// ===== Scroll Progress Indicator =====
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);

    gsap.to('.scroll-progress', {
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.3
        },
        scaleX: 1,
        transformOrigin: 'left center',
        ease: 'none'
    });
}

// ===== Header Show/Hide on Scroll =====
function initHeaderScroll() {
    let lastScroll = 0;
    const header = document.getElementById('header');

    lenis.on('scroll', ({ scroll }) => {
        if (scroll > 100) {
            if (scroll > lastScroll) {
                // Scrolling down - hide header
                gsap.to(header, {
                    y: -100,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            } else {
                // Scrolling up - show header
                gsap.to(header, {
                    y: 0,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            }
        } else {
            gsap.to(header, { y: 0, duration: 0.3 });
        }
        lastScroll = scroll;
    });
}

// ===== Initialize All Animations =====
function initAnimations() {
    initPreloader();
    initHeroAnimations();
    initSectionReveals();
    initStatsCounter();
    initParallaxEffects();
    initScrollProgress();
    initHeaderScroll();
    initContactAnimations();
    initFooterAnimations();
}

// ===== Refresh Animations (for dynamically loaded content) =====
export function refreshAnimations() {
    ScrollTrigger.refresh();
    initPlansAnimations();
    initOffersAnimations();
}

// ===== Initialize on DOM Load =====
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAnimations);
} else {
    initAnimations();
}

// ===== Export for use in main.js =====
export { initAnimations, refreshAnimations };
