document.addEventListener('DOMContentLoaded', () => {
    // 1. Register Plugin
    gsap.registerPlugin(ScrollTrigger);

    // 2. Initial state - Hide elements for entrance animations
    gsap.set('.package-card', { opacity: 0, y: 50 });
    gsap.set('.extra-item', { opacity: 0, x: -30 });
    gsap.set('.gallery-grid img', { opacity: 0, scale: 0.9 });
    gsap.set('.info-image', { opacity: 0, x: -50 });
    gsap.set('.info-content', { opacity: 0, x: 50 });

    // 3. Hero Animation on load
    const tlHero = gsap.timeline();
    tlHero.from(".hero-content", {
        opacity: 0,
        y: -50,
        duration: 1,
        ease: "power3.out"
    }).from(".hero-logo", {
        opacity: 0,
        scale: 0.8,
        duration: 1.2,
        ease: "elastic.out(1, 0.5)"
    }, "-=0.5").from(".hero p", {
        opacity: 0,
        y: 20,
        stagger: 0.2,
        duration: 0.8,
        ease: "power2.out"
    }, "-=1");

    // 4. Scroll animations for Packages
    ScrollTrigger.batch(".package-card", {
        interval: 0.1,
        batchMax: 3,
        onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, stagger: 0.15, overwrite: true, duration: 0.8, ease: "power2.out" }),
        start: "top 85%",
    });

    // 5. Package cards dynamic GSAP hover effect
    const cards = document.querySelectorAll('.package-card');
    cards.forEach(card => {
        // Disable CSS transition to prevent conflicts
        card.style.transition = 'none';

        card.addEventListener('mouseenter', () => {
            gsap.to(card, { 
                y: -15, 
                scale: 1.02, 
                boxShadow: "0 25px 50px rgba(197, 160, 89, 0.2)", // Gold tinted shadow
                borderColor: "#c5a059",
                duration: 0.4, 
                ease: "power2.out" 
            });
            gsap.to(card.querySelector('.package-icon'), { 
                scale: 1.1, 
                rotation: 5, // Dynamic wiggle
                duration: 0.4, 
                ease: "back.out(1.5)" 
            });
        });
        
        card.addEventListener('mouseleave', () => {
            const isFeatured = card.classList.contains('featured');
            gsap.to(card, { 
                y: 0, 
                scale: 1, 
                boxShadow: "0 10px 30px rgba(0,0,0,0.05)", 
                borderColor: isFeatured ? "#c5a059" : "#f0f0f0", // Return gold border if featured
                duration: 0.4, 
                ease: "power2.out" 
            });
            gsap.to(card.querySelector('.package-icon'), { 
                scale: 1, 
                rotation: 0,
                duration: 0.4, 
                ease: "power2.out" 
            });
        });
    });

    // 6. Extras grid animations
    ScrollTrigger.batch(".extra-item", {
        interval: 0.1,
        onEnter: batch => gsap.to(batch, { opacity: 1, x: 0, stagger: 0.05, duration: 0.6, ease: "back.out(1.2)" }),
        start: "top 90%",
    });

    // Extras hover
    const extras = document.querySelectorAll('.extra-item');
    extras.forEach(item => {
        item.style.transition = 'none';
        item.addEventListener('mouseenter', () => {
            gsap.to(item, { scale: 1.03, backgroundColor: "#fffdf9", boxShadow: "0 8px 25px rgba(197, 160, 89, 0.15)", duration: 0.3 });
            gsap.to(item.querySelector('.extra-price'), { scale: 1.1, color: "#d4af37", duration: 0.3 });
        });
        item.addEventListener('mouseleave', () => {
            gsap.to(item, { scale: 1, backgroundColor: "#ffffff", boxShadow: "0 4px 20px rgba(0,0,0,0.02)", duration: 0.3 });
            gsap.to(item.querySelector('.extra-price'), { scale: 1, color: "#c5a059", duration: 0.3 });
        });
    });

    // 7. Info Section Reveal
    const tlInfo = gsap.timeline({
        scrollTrigger: {
            trigger: ".info-section",
            start: "top 70%",
        }
    });
    tlInfo.to(".info-image", { opacity: 1, x: 0, duration: 1, ease: "power3.out" })
          .to(".info-content", { opacity: 1, x: 0, duration: 1, ease: "power3.out" }, "-=0.6");

    // 8. Gallery Grid Stagger Reveal
    ScrollTrigger.batch(".gallery-grid img", {
        interval: 0.1,
        batchMax: 3,
        onEnter: batch => gsap.to(batch, { opacity: 1, scale: 1, stagger: 0.15, duration: 0.8, ease: "power2.out" }),
        start: "top 85%",
    });

    // Gallery Parallax on scroll and hover
    gsap.utils.toArray('.gallery-grid img').forEach(img => {
        // Subtle parallax
        gsap.to(img, {
            yPercent: 10,
            ease: "none",
            scrollTrigger: {
                trigger: img,
                start: "top bottom", 
                end: "bottom top",
                scrub: true
            }
        });
        
        // Dynamic hover
        img.style.transition = 'none';
        img.addEventListener('mouseenter', () => {
            gsap.to(img, { scale: 1.05, filter: "brightness(1.1)", zIndex: 10, boxShadow: "0 25px 50px rgba(0,0,0,0.3)", duration: 0.4, ease: "power2.out" });
        });
        img.addEventListener('mouseleave', () => {
            gsap.to(img, { scale: 1, filter: "brightness(1)", zIndex: 1, boxShadow: "0 10px 30px rgba(0,0,0,0.05)", duration: 0.4, ease: "power2.out" });
        });
    });

    // 9. Smooth scroll for anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                gsap.to(window, {duration: 1, scrollTo: target, ease: "power2.inOut"});
            }
        });
    });
});
