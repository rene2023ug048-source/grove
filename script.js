document.addEventListener('DOMContentLoaded', () => {

    // Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-up, .fade-in-slow, .fade-right, .fade-left, .fade-in');

    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Hero Interaction - Organic Drift
    const heroSection = document.getElementById('hero');
    const heroGlow = document.querySelector('.hero-glow');

    if (heroSection && heroGlow) {
        let currentX = window.innerWidth / 2;
        let currentY = window.innerHeight / 2;
        let targetX = window.innerWidth / 2;
        let targetY = window.innerHeight / 2;

        // Configuration
        const ease = 0.05; // Lower = slower, "heavier" drift
        let isHovering = false;
        let animationFrameId;

        // Mouse Move - Update Target only
        heroSection.addEventListener('mousemove', (e) => {
            targetX = e.clientX;
            targetY = e.clientY;

            if (!isHovering) {
                isHovering = true;
                heroGlow.style.opacity = '1';
            }
        });

        heroSection.addEventListener('mouseleave', () => {
            isHovering = false;
            heroGlow.style.opacity = '0';
        });

        // Animation Loop
        const animate = () => {
            // Linear Interpolation (Lerp)
            // current = current + (target - current) * factor
            currentX += (targetX - currentX) * ease;
            currentY += (targetY - currentY) * ease;

            // Apply position
            heroGlow.style.left = `${currentX}px`;
            heroGlow.style.top = `${currentY}px`;

            animationFrameId = requestAnimationFrame(animate);
        };

        // Start loop
        animate();
    }

    // Technology Section Tabs
    const techTabs = document.querySelectorAll('.tech-tab');
    const techItems = document.querySelectorAll('.tech-item');

    techTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            techTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');

            // Hide all items
            techItems.forEach(item => {
                item.classList.remove('active');
                item.style.display = 'none'; // Ensure display none is applied immediately for layout
            });

            // Show target item
            const targetId = tab.getAttribute('data-target');
            const targetItem = document.getElementById(targetId);

            if (targetItem) {
                targetItem.style.display = 'block'; // Reset display for animation
                // Slight delay to allow display block to render before opacity transition
                requestAnimationFrame(() => {
                    targetItem.classList.add('active');
                });


            }
        });
    });

    // Ambient LED Lighting Interaction
    const lightingCard = document.querySelector('.orange-card');
    const colorDots = document.querySelectorAll('.color-dots .dot');
    const productImages = document.querySelectorAll('.product-img'); // Get all product images

    if (lightingCard && colorDots) {
        colorDots.forEach(dot => {
            dot.addEventListener('mouseenter', () => {
                // Get the color from the dot's data-color attribute (more reliable than inline style)
                const color = dot.getAttribute('data-color');

                // 1. Update Card Background
                lightingCard.style.setProperty('--gradient-color', color);
                lightingCard.classList.add('active-simulation');
                lightingCard.classList.add('light-theme');
                lightingCard.style.background = color; // Fallback/Base

                // 2. Switch Product Image
                if (productImages.length > 0) {
                    productImages.forEach(img => {
                        if (img.getAttribute('data-color') === color) {
                            img.classList.add('active');
                        } else {
                            img.classList.remove('active');
                        }
                    });
                }
            });

            dot.addEventListener('mouseleave', () => {
                // Optional: We can choose to revert to default (Yellow) or stay on selection.
                // Staying on selection feels more premium/persistent. 
                // But we should reset the card simulation styles if desired, or keep them.

                // Existing logic removed active classes from card, let's keep that for the "Momentary" feel of the card,
                // BUT, maybe the image should stay? 
                // Let's reset card style but keep image. 

                lightingCard.classList.remove('active-simulation');
                lightingCard.classList.remove('light-theme');
                // Note: We are NOT resetting the product image here, letting the last hovered color persist.
            });
        });
    }

    // App Showcase Parallax & Fluid Motion
    const initAppParallax = () => {
        const appSection = document.getElementById('app');
        const phone1 = document.querySelector('.phone-1');
        const phone2 = document.querySelector('.phone-2');

        if (!appSection || !phone1 || !phone2) return;

        // State
        let scrollY = 0;
        let mouseX = 0;
        let mouseY = 0;

        // Damping (Current Values)
        let currentScrollY = 0;
        let currentMouseX = 0;
        let currentMouseY = 0;

        // Configuration
        const ease = 0.05; // 5% catchup per frame = heavy, fluid feel

        // Event Listeners
        window.addEventListener('scroll', () => {
            const rect = appSection.getBoundingClientRect();
            const viewHeight = window.innerHeight;

            // Calculate how far into the section we are (0 to 1 approx)
            // When rect.top is viewHeight, we are just entering (0)
            // When rect.top is 0, we can say we are fully in (1) for entrance purposes

            // Actually, let's map entrance offset:
            // When app is below viewport, offset is high (e.g. 200px)
            // When app is centered, offset is 0

            const startOffset = viewHeight * 0.8; // Start animating when it's 80% down
            const distance = rect.top - (viewHeight / 2) + (rect.height / 2); // Distance from center

            scrollY = distance * 0.15; // Parallax intensity scroll
        });

        appSection.addEventListener('mousemove', (e) => {
            const rect = appSection.getBoundingClientRect();
            // Center-based coordinates (-1 to 1)
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            mouseX = x * 30; // Max tilt/move amount in px/deg
            mouseY = y * 30;
        });

        appSection.addEventListener('mouseleave', () => {
            mouseX = 0;
            mouseY = 0;
        });

        const animate = () => {
            // Smoothly interpolate current values to target
            currentScrollY += (scrollY - currentScrollY) * ease;
            currentMouseX += (mouseX - currentMouseX) * ease;
            currentMouseY += (mouseY - currentMouseY) * ease;

            // Phone 1 (Back) - Moves slower, reacts less
            // Base: rotate(-15deg)
            // Scroll: Adds Y offset
            // Mouse: Adds tilt
            phone1.style.transform = `
                translate3d(${currentMouseX * -0.5}px, ${currentScrollY * 0.5 + currentMouseY * -0.5}px, 0) 
                rotate(calc(-15deg + ${currentMouseX * 0.2}deg))
            `;

            // Phone 2 (Front) - Moves faster, reacts more (depth)
            phone2.style.transform = `
                translate3d(${currentMouseX * 0.8}px, ${currentScrollY * 0.8 + currentMouseY * 0.8}px, 0) 
                rotate(calc(-15deg + ${currentMouseX * 0.4}deg))
            `;

            requestAnimationFrame(animate);
        };

        animate();
    };

    initAppParallax();

    // Design Section Parallax
    const initDesignParallax = () => {
        const designSection = document.getElementById('design');
        // We target the image card for the parallax movement
        const designCard = document.querySelector('.design-image-card');

        if (!designSection || !designCard) return;

        let currentScrollY = 0;
        let targetScrollY = 0;
        const ease = 0.08; // Slightly tighter response than app section

        window.addEventListener('scroll', () => {
            const rect = designSection.getBoundingClientRect();
            const viewHeight = window.innerHeight;

            // Calculate center deviation
            const distanceFromCenter = rect.top - (viewHeight / 2) + (rect.height / 2);

            // Parallax factor: Move slightly slower/offset against scroll
            // Negative factor means it moves UP as you scroll DOWN (or lags behind)
            targetScrollY = distanceFromCenter * -0.1;
        });

        const animate = () => {
            currentScrollY += (targetScrollY - currentScrollY) * ease;

            // Apply transform. Note: We must ensure this doesn't conflict with other transforms if any.
            // Currently .design-image-card only has fade-in (opacity) transition.
            designCard.style.transform = `translate3d(0, ${currentScrollY}px, 0)`;

            requestAnimationFrame(animate);
        };

        animate();
    };

    initDesignParallax();


    // Simple smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
