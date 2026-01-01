document.addEventListener("DOMContentLoaded", () => {

    const body = document.body;
    const toggleBtn = document.getElementById("theme-toggle");
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("nav-links");

    /* ===== DARK MODE ===== */
    if (toggleBtn) {

        if (localStorage.getItem("theme") === "dark") {
            body.classList.add("dark");
            toggleBtn.textContent = "☀️";
        }

        toggleBtn.addEventListener("click", () => {
            body.classList.toggle("dark");

            if (body.classList.contains("dark")) {
                toggleBtn.textContent = "☀️";
                localStorage.setItem("theme", "dark");
            } else {
                toggleBtn.textContent = "🌙";
                localStorage.setItem("theme", "light");
            }
        });
    }

    /* ===== HAMBURGER MENU ===== */
    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });
    }

    /* ===== AUTO-CLOSE MENU ON LINK CLICK (THIS IS WHAT YOU ASKED) ===== */
    const navItems = document.querySelectorAll(".nav-links a");

    navItems.forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });

    /* ===== SCROLL REVEAL ===== */
    const reveals = document.querySelectorAll(".reveal, .reveal-card");

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;

        reveals.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const revealPoint = 100;

            if (elementTop < windowHeight - revealPoint) {
                el.classList.add("active");
            }
        });
    };

    window.addEventListener("scroll", revealOnScroll);
    window.addEventListener("load", revealOnScroll);

});
