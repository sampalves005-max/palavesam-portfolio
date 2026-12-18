
document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    const header = document.querySelector(".site-header");
    const navLinks = document.querySelectorAll(".nav-link");

    // MOBILE MENU
    menuToggle.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("show");

        menuToggle.classList.toggle("open", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    // CLOSE MENU ON LINK CLICK
    document.querySelectorAll(".nav-menu a").forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("show");
            menuToggle.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");

        });

    });

    // ACTIVE NAVIGATION
    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.forEach(item =>
                item.classList.remove("active")
            );

            link.classList.add("active");

        });

    });

    // HEADER SCROLL SHADOW
    window.addEventListener("scroll", () => {

        header.classList.toggle(
            "scrolled",
            window.scrollY > 40
        );

    }, { passive: true });

    // CLOSE MENU WITH ESCAPE
    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            navMenu.classList.remove("show");
            menuToggle.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

});




























document.addEventListener("DOMContentLoaded", () => {

    const hero = document.querySelector(".hero-section");
    const portrait = document.querySelector(".hero-portrait");

    if (!hero) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // HERO ENTRANCE
    hero.classList.add("hero-loaded");

    // SMOOTH SCROLL
    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function(event) {

            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: reducedMotion ? "auto" : "smooth",
                block: "start"
            });

        });

    });

    // SUBTLE PORTRAIT PARALLAX - DESKTOP ONLY
    if (!reducedMotion && window.innerWidth > 768 && portrait) {

        hero.addEventListener("mousemove", event => {

            const rect = hero.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width;
            const y = (event.clientY - rect.top) / rect.height;

            const moveX = (x - 0.5) * 9;
            const moveY = (y - 0.5) * 7;

            portrait.style.setProperty("--move-x", `${moveX}px`);
            portrait.style.setProperty("--move-y", `${moveY}px`);

        });

        hero.addEventListener("mouseleave", () => {

            portrait.style.setProperty("--move-x", "0px");
            portrait.style.setProperty("--move-y", "0px");

        });

    }

});



































/* ==========================================
   ABOUT SECTION — SCROLL REVEAL
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const aboutSection = document.querySelector(".pm-about");

    if (!aboutSection) return;

    if (!("IntersectionObserver" in window)) {
        aboutSection.classList.add("pm-visible");
        return;
    }

    aboutSection.classList.add("pm-js-ready");

    const aboutObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    aboutSection.classList.add("pm-visible");

                    observer.unobserve(aboutSection);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    aboutObserver.observe(aboutSection);

});































/* ==========================================
   TOOLKIT SECTION — SCROLL REVEAL
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const toolkit = document.querySelector(".toolkit-section");

    if (!toolkit) return;

    // Show content immediately if observer is unavailable
    if (!("IntersectionObserver" in window)) {
        toolkit.classList.add("toolkit-visible");
        return;
    }

    toolkit.classList.add("toolkit-js");

    const toolkitObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    toolkit.classList.add("toolkit-visible");

                    observer.unobserve(toolkit);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    toolkitObserver.observe(toolkit);

});







































/* =====================================================
   PALAVESAM — EXPERIENCE ANIMATION
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const section = document.querySelector(".journey-section");

    if (!section) return;

    const cards = section.querySelectorAll(".journey-card");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
        section.classList.add("is-visible");
        return;
    }

    section.classList.add("journey-js");

    /* Sequential reveal when section enters viewport */

    if (!("IntersectionObserver" in window)) {
        section.classList.add("is-visible");
        return;
    }

    const observer = new IntersectionObserver(

        (entries, currentObserver) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                section.classList.add("is-visible");

                currentObserver.unobserve(section);

            });

        },

        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }

    );

    observer.observe(section);


    /* Check image loading */

    cards.forEach((card, index) => {

        const image = card.querySelector(".journey-image img");

        if (!image) return;

        image.addEventListener("error", () => {

            console.warn(
                `Experience card ${index + 1}: image not found`,
                image.getAttribute("src")
            );

        });

    });

});
































/* =========================================
   SELECTED WORKS – SCROLL ANIMATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const section = document.querySelector("#selected-works");

    if (!section) return;

    const animatedElements = section.querySelectorAll(".work-reveal");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
        animatedElements.forEach(element => {
            element.classList.add("is-visible");
        });
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    animatedElements.forEach(element => {
        observer.observe(element);
    });

});





























/* ==========================================
   PERSONAL INTERESTS – ANIMATION
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const section = document.querySelector("#personal-interests");

    if (!section) return;

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {

        section.classList.add("is-visible");

        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) return;

                section.classList.add("is-visible");

                observer.unobserve(section);

            });

        },
        {
            threshold: 0.15,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    observer.observe(section);

});
































document.addEventListener("DOMContentLoaded", () => {

    // Automatically update copyright year
    const year = document.getElementById("footer-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});
