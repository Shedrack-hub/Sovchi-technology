"use strict";

/* ==========================================
   DOM Ready
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       Lucide Icons
    ========================================== */

    if (window.lucide) {
        lucide.createIcons();
    }

    /* ==========================================
       AOS
    ========================================== */

    if (window.AOS) {
        AOS.init({
            duration: 900,
            easing: "ease-in-out",
            once: true,
            offset: 80
        });
    }

    /* ==========================================
       Navbar Elements
    ========================================== */

    const header = document.getElementById("header");
    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");

    /* ==========================================
       Mobile Menu Toggle
    ========================================== */

    if (menuBtn && mobileMenu) {

        menuBtn.addEventListener("click", () => {

            mobileMenu.classList.toggle("hidden");

            const icon = menuBtn.querySelector("i");

            if (!icon) return;

            if (mobileMenu.classList.contains("hidden")) {

                icon.setAttribute("data-lucide", "menu");

            } else {

                icon.setAttribute("data-lucide", "x");

            }

            lucide.createIcons();

        });

    }

    /* ==========================================
       Close Mobile Menu on Link Click
    ========================================== */

    const mobileLinks = document.querySelectorAll(".mobile-link");

    mobileLinks.forEach(link => {

        link.addEventListener("click", () => {

            if (mobileMenu) {

                mobileMenu.classList.add("hidden");

            }

            const icon = menuBtn.querySelector("i");

            if (icon) {

                icon.setAttribute("data-lucide", "menu");

                lucide.createIcons();

            }

        });

    });

    /* ==========================================
       Sticky Header
    ========================================== */

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 50) {

            header.classList.add(
                "backdrop-blur-xl",
                "bg-black/50",
                "shadow-xl"
            );

        } else {

            header.classList.remove(
                "backdrop-blur-xl",
                "bg-black/50",
                "shadow-xl"
            );

        }

    }

    updateHeader();

    window.addEventListener("scroll", updateHeader);

    /* ==========================================
       Smooth Scroll Offset
    ========================================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (!target) return;

            e.preventDefault();

            window.scrollTo({

                top: target.offsetTop - 100,

                behavior: "smooth"

            });

        });

    });

    /* ==========================================
       Active Navigation
    ========================================== */

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    function activeMenu() {

        let current = "";

        sections.forEach(section => {

            const top = section.offsetTop - 140;
            const height = section.offsetHeight;

            if (scrollY >= top && scrollY < top + height) {

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove(
                "text-emerald-400",
                "font-semibold"
            );

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add(
                    "text-emerald-400",
                    "font-semibold"
                );

            }

        });

    }

    activeMenu();

    window.addEventListener("scroll", activeMenu);

});

/* ==========================================
   SWIPER TESTIMONIALS
========================================== */

const testimonialSwiper = document.querySelector(".testimonialSwiper");

if (testimonialSwiper && typeof Swiper !== "undefined") {

    new Swiper(".testimonialSwiper", {

        loop: true,

        speed: 800,

        spaceBetween: 30,

        grabCursor: true,

        autoplay: {
            delay: 4500,
            disableOnInteraction: false
        },

        pagination: {
            el: ".swiper-pagination",
            clickable: true
        },

        breakpoints: {

            0: {
                slidesPerView: 1
            },

            768: {
                slidesPerView: 2
            },

            1200: {
                slidesPerView: 3
            }

        }

    });

}

/* ==========================================
   COUNTER ANIMATION
========================================== */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = Number(counter.dataset.target);

        let count = 0;

        const increment = Math.ceil(target / 80);

        const updateCounter = () => {

            count += increment;

            if (count >= target) {

                counter.textContent = target + "+";

            } else {

                counter.textContent = count + "+";

                requestAnimationFrame(updateCounter);

            }

        };

        updateCounter();

        counterObserver.unobserve(counter);

    });

}, {

    threshold: 0.5

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});

/* ==========================================
   FAQ ACCORDION
========================================== */

const faqButtons = document.querySelectorAll(".faq-btn");

faqButtons.forEach(button => {

    button.addEventListener("click", () => {

        const item = button.parentElement;

        const content = item.querySelector(".faq-content");

        const icon = button.querySelector(".faq-icon");

        document.querySelectorAll(".faq-item").forEach(faq => {

            if (faq !== item) {

                faq.querySelector(".faq-content").classList.add("hidden");

                const otherIcon = faq.querySelector(".faq-icon");

                otherIcon.setAttribute("data-lucide", "plus");

            }

        });

        content.classList.toggle("hidden");

        if (content.classList.contains("hidden")) {

            icon.setAttribute("data-lucide", "plus");

        } else {

            icon.setAttribute("data-lucide", "minus");

        }

        lucide.createIcons();

    });

});

/* ==========================================
   BACK TO TOP BUTTON
========================================== */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTop.classList.remove("hidden");
        backToTop.classList.add("flex");
    } else {
        backToTop.classList.add("hidden");
        backToTop.classList.remove("flex");
    }
});

/* ==========================================
   IMAGE HOVER EFFECT
========================================== */

document.querySelectorAll("img").forEach(img => {

    img.setAttribute("draggable", "false");

});

/* ==========================================
   REFRESH AOS AFTER LOAD
========================================== */

window.addEventListener("load", () => {

    if (typeof AOS !== "undefined") {

        AOS.refresh();

    }

    if (typeof lucide !== "undefined") {

        lucide.createIcons();

    }

});

const fabBtn = document.getElementById("fabBtn");
const fabMenu = document.getElementById("fabMenu");

fabBtn.addEventListener("click", () => {
    fabMenu.classList.toggle("hidden");
});



/* ==========================================
   END OF FILE
========================================== */

console.log("Sovchi Technology Website Loaded Successfully");