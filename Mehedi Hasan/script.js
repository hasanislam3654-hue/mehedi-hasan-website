
console.log("Welcome to Mehedi Hasan's Website!");


// =========================
// 1. TYPING ANIMATION
// =========================

const typingElement = document.getElementById("typing");

const words = [
    "Student",
    "Dreamer",
    "Creative Mind",
    "Artist",
    "Photography Lover",
    "Lifelong Learner"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingElement) return;

    const currentWord = words[wordIndex];

    typingElement.textContent =
        currentWord.substring(0, charIndex);

    if (!deleting) {

        charIndex++;

        if (charIndex > currentWord.length) {
            deleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }

    } else {

        charIndex--;

        if (charIndex < 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            charIndex = 0;
        }
    }

    setTimeout(typeEffect, deleting ? 60 : 110);
}

typeEffect();


// =========================
// 2. SCROLL REVEAL
// =========================

const revealSections = document.querySelectorAll(
    ".about, .journey, .gallery, .social, .contact"
);

revealSections.forEach(section => {
    section.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});

revealSections.forEach(section => {
    revealObserver.observe(section);
});


// =========================
// 3. ACTIVE NAVIGATION
// =========================

const navLinks = document.querySelectorAll(".nav-links a");

const sections = document.querySelectorAll(
    "#home, #about, #journey, #gallery, #social, #contact"
);

const navObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navLinks.forEach(link => {

                link.classList.toggle(
                    "active",
                    link.getAttribute("href") ===
                    "#" + entry.target.id
                );

            });

        }

    });

}, {
    threshold: 0.25
});

sections.forEach(section => {
    navObserver.observe(section);
});


/* =========================
   GALLERY FILTER
========================= */

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryCards = document.querySelectorAll(".gallery-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const filter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        galleryCards.forEach(card => {

            const category = card.dataset.category;

            if (filter === "all" || category === filter) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }

        });

    });

});


// =========================
// IMAGE LIGHTBOX
// =========================

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll(".gallery-image img").forEach(img => {

    img.addEventListener("click", () => {

        lightboxImage.src = img.src;
        lightboxImage.alt = img.alt;

        lightbox.classList.add("show");

    });

});

function closeLightbox() {
    lightbox.classList.remove("show");
    lightboxImage.src = "";
}

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeLightbox();
    }

});


/* =========================
   SCROLL TO TOP
========================= */

const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 350) {
        scrollTopBtn.classList.add("show");
    } else {
        scrollTopBtn.classList.remove("show");
    }

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================
   WELCOME LOADER
========================= */

const pageLoader = document.getElementById("pageLoader");

function hidePageLoader() {
    if (pageLoader) {
        pageLoader.classList.add("loader-hidden");
    }
}

window.addEventListener("load", () => {
    setTimeout(hidePageLoader, 700);
});

// Fallback: loader যেন আটকে না থাকে
setTimeout(hidePageLoader, 4000);
