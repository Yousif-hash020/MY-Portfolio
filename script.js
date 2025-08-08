// GSAP Loader Animation
function initLoader() {
    const loaderWrapper = document.querySelector('.loader-wrapper');
    
    if (typeof gsap === 'undefined') {
        // Fallback loader without GSAP
        setTimeout(() => {
            if (loaderWrapper) {
                loaderWrapper.style.opacity = '0';
                loaderWrapper.style.transition = 'opacity 0.5s ease';
                setTimeout(() => {
                    loaderWrapper.style.display = 'none';
                    document.body.classList.remove('loading');
                }, 500);
            }
        }, 2000);
        return;
    }
    
    if (!loaderWrapper) return;

    const progressFill = document.querySelector('.progress-fill');
    const progressPercentage = document.querySelector('.progress-percentage');
    const progressLabel = document.querySelector('.progress-label');
    const logoText = document.querySelector('.logo-text');
    const logoSubtitle = document.querySelector('.logo-subtitle');
    const particles = document.querySelectorAll('.particle');
    const mainContent = document.querySelector('.main-content');
    const skipButton = document.querySelector('.skip-loader');
    
    if (!progressFill || !progressPercentage || !progressLabel || !logoText || !logoSubtitle || !mainContent) {
        return;
    }

    // Add loading class to body and prevent scrolling
    document.body.classList.add('loading');
    
    // Prevent scrolling during loading
    const preventScroll = (e) => {
        e.preventDefault();
        e.stopPropagation();
        return false;
    };
    
    document.addEventListener('wheel', preventScroll, { passive: false });
    document.addEventListener('touchmove', preventScroll, { passive: false });
    document.addEventListener('keydown', (e) => {
        if ([32, 33, 34, 35, 36, 37, 38, 39, 40].includes(e.keyCode)) {
            preventScroll(e);
        }
    });

    // Create GSAP timeline for loader
    const loaderTL = gsap.timeline();

    // Initial setup - hide elements
    gsap.set([logoText, logoSubtitle, progressFill, progressPercentage, progressLabel, skipButton], {
        opacity: 0,
        y: 30
    });

    gsap.set(particles, {
        opacity: 0,
        scale: 0
    });
    
    // Skip button functionality
    if (skipButton) {
        skipButton.addEventListener('click', () => {
            completeLoader();
        });
    }

    // Animate loader entrance
    loaderTL
        .to(logoText, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out"
        })
        .to(logoSubtitle, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out"
        }, "-=0.4")
        .to([progressPercentage, progressLabel], {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power3.out"
        }, "-=0.3")
        .to(particles, {
            opacity: 1,
            scale: 1,
            duration: 0.4,
            stagger: 0.1,
            ease: "back.out(1.7)"
        }, "-=0.2")
        .to(skipButton, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power3.out"
        }, "-=0.1");

    // Initialize progress display
    progressPercentage.textContent = '0%';
    progressLabel.textContent = 'Initializing...';
    
    // Simulate loading progress
    let progress = 0;
    const loadingMessages = [
        "Initializing...",
        "Loading Assets...",
        "Preparing Experience...",
        "Almost Ready...",
        "Welcome!"
    ];

    setTimeout(() => {
        const progressInterval = setInterval(() => {
            progress += Math.random() * 12 + 8;
            if (progress > 100) progress = 100;

            // Update progress bar
            gsap.to(progressFill, {
                width: progress + '%',
                duration: 0.3,
                ease: "power2.out"
            });

            // Update percentage text
            const currentValue = parseInt(progressPercentage.textContent.replace('%', '')) || 0;
            gsap.to({ value: currentValue }, {
                value: Math.floor(progress),
                duration: 0.3,
                ease: "power2.out",
                onUpdate: function() {
                    progressPercentage.textContent = Math.floor(this.targets()[0].value) + '%';
                }
            });

            // Update loading message
            const messageIndex = Math.floor((progress / 100) * (loadingMessages.length - 1));
            progressLabel.textContent = loadingMessages[messageIndex];

            // Complete loading when progress is 100%
            if (progress >= 100) {
                clearInterval(progressInterval);
                setTimeout(() => {
                    completeLoader();
                }, 800);
            }
        }, 120);
    }, 100);

    function completeLoader() {
        const exitTL = gsap.timeline({
            onComplete: () => {
                loaderWrapper.style.display = 'none';
                document.body.classList.remove('loading');
                
                // Re-enable scrolling
                document.removeEventListener('wheel', preventScroll);
                document.removeEventListener('touchmove', preventScroll);
                document.removeEventListener('keydown', preventScroll);
                
                // Ensure we're at the top and animate main content entrance
                window.scrollTo(0, 0);
                gsap.fromTo(mainContent, {
                    opacity: 0,
                    y: 50
                }, {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: "power3.out"
                });
            }
        });

        exitTL
            .to(particles, {
                scale: 0,
                opacity: 0,
                duration: 0.3,
                stagger: 0.05
            })
            .to([progressFill, progressPercentage, progressLabel], {
                opacity: 0,
                y: -20,
                duration: 0.4,
                ease: "power3.in"
            }, "-=0.2")
            .to(logoSubtitle, {
                opacity: 0,
                y: -30,
                duration: 0.5,
                ease: "power3.in"
            }, "-=0.3")
            .to(logoText, {
                opacity: 0,
                scale: 1.2,
                duration: 0.6,
                ease: "power3.in"
            }, "-=0.4")
            .to(loaderWrapper, {
                opacity: 0,
                scale: 1.1,
                duration: 0.8,
                ease: "power3.inOut"
            }, "-=0.5");
    }
}

// Prevent scroll restoration and initialize loader
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

// Force scroll to top immediately
document.documentElement.scrollTop = 0;
document.body.scrollTop = 0;
window.scrollTo(0, 0);

// Initialize loader immediately
initLoader();

// Wait for DOM to load and initialize other features
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize Particles.js for background effect
    if (typeof particlesJS !== 'undefined') {
        const particlesContainer = document.getElementById('particles-js');
        if (particlesContainer) {
            particlesJS('particles-js', {
                particles: {
                    number: {
                        value: 250,
                        density: {
                            enable: true,
                            value_area: 800
                        }
                    },
                    color: {
                        value: '#6e57ff'
                    },
                    shape: {
                        type: 'circle',
                        stroke: {
                            width: 0,
                            color: '#000000'
                        },
                        polygon: {
                            nb_sides: 8
                        }
                    },
                    opacity: {
                        value: 0.5,
                        random: true,
                        anim: {
                            enable: true,
                            speed: 1,
                            opacity_min: 0.1,
                            sync: false
                        }
                    },
                    size: {
                        value: 6,
                        random: true,
                        anim: {
                            enable: true,
                            speed: 2,
                            size_min: 0.1,
                            sync: false
                        }
                    },
                    line_linked: {
                        enable: true,
                        distance: 150,
                        color: '#6e57ff',
                        opacity: 0.4,
                        width: 1
                    },
                    move: {
                        enable: true,
                        speed: 2,
                        direction: 'none',
                        random: true,
                        straight: false,
                        out_mode: 'out',
                        bounce: false,
                        attract: {
                            enable: false,
                            rotateX: 1800,
                            rotateY: 800
                        }
                    }
                },
                interactivity: {
                    detect_on: 'canvas',
                    events: {
                        onhover: {
                            enable: true,
                            mode: 'grab'
                        },
                        onclick: {
                            enable: true,
                            mode: 'push'
                        },
                        resize: true
                    },
                    modes: {
                        grab: {
                            distance: 140,
                            line_linked: {
                                opacity: 1
                            }
                        },
                        push: {
                            particles_nb: 4
                        }
                    }
                },
                retina_detect: true
            });
        }
    }

    // Custom cursor effect
    const cursor = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-dot-outline');

    if (cursor && cursorOutline) {
        let mouseX = 0;
        let mouseY = 0;
        let outlineX = 0;
        let outlineY = 0;
        
        // Show cursors initially
        cursor.style.opacity = '1';
        cursorOutline.style.opacity = '1';
        
        // Update mouse position
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Update cursor dot immediately
            cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
        });
        
        // Smooth animation for cursor outline
        function animateOutline() {
            const distX = mouseX - outlineX;
            const distY = mouseY - outlineY;
            
            outlineX += distX * 0.2;
            outlineY += distY * 0.2;
            
            cursorOutline.style.transform = `translate(${outlineX}px, ${outlineY}px) translate(-50%, -50%)`;
            
            requestAnimationFrame(animateOutline);
        }
        
        animateOutline();

        // Hide cursor when leaving window
        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
            cursorOutline.style.opacity = '0';
        });

        document.addEventListener('mouseenter', () => {
            cursor.style.opacity = '1';
            cursorOutline.style.opacity = '1';
        });
        
        // Enhanced cursor effects for interactive elements
        const interactiveElements = document.querySelectorAll('.btn, .nav-link, .social-icon, .project-card, .skill-card');
        
        interactiveElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%) scale(1.5)`;
                cursorOutline.style.transform = `translate(${outlineX}px, ${outlineY}px) translate(-50%, -50%) scale(1.5)`;
                cursorOutline.style.borderColor = 'var(--accent-primary)';
            });
            
            element.addEventListener('mouseleave', () => {
                cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%) scale(1)`;
                cursorOutline.style.transform = `translate(${outlineX}px, ${outlineY}px) translate(-50%, -50%) scale(1)`;
                cursorOutline.style.borderColor = 'rgba(110, 87, 255, 0.2)';
            });
        });
    }

    // Header scroll effect
    const header = document.querySelector('header');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const handleScroll = () => {
        // Header scroll effect
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
        
        // Active nav link based on scroll position
        if (navLinks.length > 0) {
            const sections = document.querySelectorAll('section');
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                const sectionHeight = section.clientHeight;
                if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        }
    };
    
    window.addEventListener('scroll', handleScroll);

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('nav');
    
    if (hamburger && nav) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            nav.classList.toggle('active');
        });
        
        // Close mobile menu when clicking a nav link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                nav.classList.remove('active');
            });
        });
    }

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Back to top button
    const backToTopBtn = document.querySelector('.back-to-top');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Simple hero text reveal animation
    setTimeout(() => {
        const revealElements = document.querySelectorAll('.reveal-text');
        revealElements.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('active');
            }, 300 * index);
        });
    }, 500);

    // GSAP Scroll Animations
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Section headers animation
        gsap.utils.toArray('.section-header').forEach(header => {
            gsap.fromTo(header, {
                opacity: 0,
                y: 50
            }, {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: header,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            });
        });

        // About section animations
        gsap.fromTo('.about-image', {
            opacity: 0,
            x: -100,
            scale: 0.8
        }, {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: '.about-content',
                start: "top 70%",
                toggleActions: "play none none reverse"
            }
        });

        gsap.fromTo('.about-text', {
            opacity: 0,
            x: 100
        }, {
            opacity: 1,
            x: 0,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: '.about-content',
                start: "top 70%",
                toggleActions: "play none none reverse"
            }
        });

        // About details animation
        gsap.fromTo('.about-details .detail', {
            opacity: 0,
            y: 50
        }, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: '.about-details',
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });

        // Skills section animations
        gsap.fromTo('.skill-card', {
            opacity: 0,
            y: 80,
            scale: 0.8
        }, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.4,
            stagger: 0.15,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: '.skills-container',
                start: "top 75%",
                toggleActions: "play none none reverse"
            }
        });

        // Skill bars animation
        gsap.utils.toArray('.skill-bar').forEach((bar, index) => {
            const width = bar.style.width;
            gsap.fromTo(bar, {
                width: '0%'
            }, {
                width: width,
                duration: 0.5,
                ease: "power2.out",
                delay: index * 0.1,
                scrollTrigger: {
                    trigger: bar,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            });
        });

        // Projects section animations
        gsap.fromTo('.project-card', {
            opacity: 0,
            y: 100,
            rotationX: 45
        }, {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: '.projects-container',
                start: "top 70%",
                toggleActions: "play none none reverse"
            }
        });

        // Contact section animations
        gsap.fromTo('.contact-info', {
            opacity: 0,
            x: -80
        }, {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: '.contact-container',
                start: "top 70%",
                toggleActions: "play none none reverse"
            }
        });

        gsap.fromTo('.contact-form', {
            opacity: 0,
            x: 80
        }, {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: '.contact-container',
                start: "top 70%",
                toggleActions: "play none none reverse"
            }
        });

        // Contact items stagger animation
        gsap.fromTo('.contact-item', {
            opacity: 0,
            y: 30
        }, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
                trigger: '.contact-info',
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });

        // Footer animations
        gsap.fromTo('.footer-column', {
            opacity: 0,
            y: 50
        }, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: 'footer',
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });

        // Parallax effect for hero section
        gsap.to('#particles-js', {
            yPercent: -1,
            ease: "none",
            scrollTrigger: {
                trigger: '.hero',
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });

    } else {
        // Fallback CSS animations for browsers without GSAP
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        document.querySelectorAll('.section-header, .about-image, .about-text, .skill-card, .project-card, .contact-info, .contact-form').forEach(el => {
            observer.observe(el);
        });
    }
});

