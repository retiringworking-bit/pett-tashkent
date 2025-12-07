document.addEventListener('DOMContentLoaded', () => {
    // GSAP Hero Animations
    gsap.to(".hero h1", { duration: 1, y: 0, opacity: 1, ease: "power2.out", delay: 0.2 });
    gsap.to(".hero p", { duration: 1, opacity: 1, ease: "power2.out", delay: 0.5 });
    gsap.to(".cta-buttons", { duration: 1, opacity: 1, ease: "power2.out", delay: 0.8 });

    // Particles Configuration
    if (document.getElementById('particles-js')) {
        particlesJS("particles-js", {
            "particles": {
                "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
                "color": { "value": "#00ff55" },
                "shape": { "type": "circle" },
                "opacity": { "value": 0.5, "random": true },
                "size": { "value": 3, "random": true },
                "move": { "enable": true, "speed": 2, "direction": "none", "out_mode": "out" }
            },
            "interactivity": {
                "events": { "onhover": { "enable": true, "mode": "repulse" } }
            }
        });
    }

    // Scroll Reveal for other elements (if any)
    const cards = document.querySelectorAll('.card');
    if (cards.length > 0) {
        gsap.from(cards, {
            duration: 0.8,
            y: 50,
            opacity: 0,
            stagger: 0.2,
            scrollTrigger: {
                trigger: ".grid",
                start: "top 80%"
            }
        });
    }
});
