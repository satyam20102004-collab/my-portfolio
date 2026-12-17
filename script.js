
document.addEventListener("DOMContentLoaded", () => {

    // Mobile Navigation
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("active");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // Dark / Light Theme
    const themeToggle = document.getElementById("themeToggle");

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const currentTheme = document.documentElement.dataset.theme;
            const newTheme = currentTheme === "light" ? "dark" : "light";

            document.documentElement.dataset.theme = newTheme;
            themeToggle.textContent = newTheme === "light" ? "☾" : "☀";

            try {
                localStorage.setItem("portfolio-theme", newTheme);
            } catch (error) {
                console.warn("Theme preference could not be saved.");
            }
        });

        try {
            const savedTheme = localStorage.getItem("portfolio-theme");

            if (savedTheme === "light" || savedTheme === "dark") {
                document.documentElement.dataset.theme = savedTheme;
                themeToggle.textContent = savedTheme === "light" ? "☾" : "☀";
            }
        } catch (error) {
            console.warn("Theme preference could not be loaded.");
        }
    }

    // Current Year
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Scroll Reveal
    const revealElements = document.querySelectorAll(
        ".section-heading, .about-text, .stat-card, .skill-card, .project-card, .timeline-item, .contact-box"
    );

    revealElements.forEach(element => {
        element.classList.add("fade-in");
    });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    obs.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => observer.observe(element));
    } else {
        revealElements.forEach(element => element.classList.add("show"));
    }

    // Custom Cursor
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorRing = document.querySelector(".cursor-ring");

    if (cursorDot && cursorRing && window.matchMedia("(pointer: fine)").matches) {
        let mouseX = 0;
        let mouseY = 0;
        let ringX = 0;
        let ringY = 0;

        document.addEventListener("mousemove", event => {
            mouseX = event.clientX;
            mouseY = event.clientY;

            cursorDot.style.left = mouseX + "px";
            cursorDot.style.top = mouseY + "px";
        });

        function animateCursor() {
            ringX += (mouseX - ringX) * 0.15;
            ringY += (mouseY - ringY) * 0.15;

            cursorRing.style.left = ringX + "px";
            cursorRing.style.top = ringY + "px";

            requestAnimationFrame(animateCursor);
        }

        animateCursor();
    }

    // Background Particle Animation
    const canvas = document.getElementById("bg");

    if (canvas) {
        const ctx = canvas.getContext("2d");

        if (ctx) {
            let particles = [];
            let width = 0;
            let height = 0;
            const particleCount = 45;
            const reducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            function resizeCanvas() {
                const dpr = Math.min(window.devicePixelRatio || 1, 2);

                width = window.innerWidth;
                height = window.innerHeight;

                canvas.width = width * dpr;
                canvas.height = height * dpr;

                canvas.style.width = width + "px";
                canvas.style.height = height + "px";

                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            }

            function createParticles() {
                particles = [];

                for (let i = 0; i < particleCount; i++) {
                    particles.push({
                        x: Math.random() * width,
                        y: Math.random() * height,
                        radius: Math.random() * 1.5 + 0.5,
                        speed: Math.random() * 0.25 + 0.08,
                        opacity: Math.random() * 0.4 + 0.1
                    });
                }
            }

            function drawParticles() {
                ctx.clearRect(0, 0, width, height);

                particles.forEach(particle => {
                    ctx.beginPath();
                    ctx.arc(
                        particle.x,
                        particle.y,
                        particle.radius,
                        0,
                        Math.PI * 2
                    );

                    ctx.fillStyle = `rgba(99, 230, 226, ${particle.opacity})`;
                    ctx.fill();

                    if (!reducedMotion) {
                        particle.y -= particle.speed;

                        if (particle.y < -5) {
                            particle.y = height + 5;
                            particle.x = Math.random() * width;
                        }
                    }
                });

                if (!reducedMotion) {
                    requestAnimationFrame(drawParticles);
                }
            }

            resizeCanvas();
            createParticles();
            drawParticles();

            window.addEventListener("resize", () => {
                resizeCanvas();
                createParticles();

                if (reducedMotion) {
                    drawParticles();
                }
            });
        }
    }

});
