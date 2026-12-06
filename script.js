
/* =================================
   1. TYPING EFFECT
================================= */

const roles = [
    "Mahasiswa Sistem Informasi",
    "Web Designer",
    "Programmer",
    "Creative Learner"
];

const typingText = document.getElementById("typing-text");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {

    const currentRole = roles[roleIndex];

    typingText.textContent =
        currentRole.substring(0, charIndex);

    if (!deleting) {

        charIndex++;

        if (charIndex > currentRole.length) {
            deleting = true;
            setTimeout(typingEffect, 1000);
            return;
        }

    } else {

        charIndex--;

        if (charIndex < 0) {
            charIndex = 0;
            deleting = false;

            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typingEffect, deleting ? 50 : 100);
}

if (typingText) {
    typingEffect();
}


/* =================================
   2. NAVBAR ACTIVE
================================= */

const sections = document.querySelectorAll(
    "header[id], main section[id]"
);

const navLinks = document.querySelectorAll(".nav-link");

function updateNavbar() {

    let current = "home";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.id;
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateNavbar);

updateNavbar();


/* =================================
   3. CLOSE NAVBAR MOBILE
================================= */

const navItems = document.querySelectorAll(".nav-link");

const navbarMenu = document.getElementById("navbarMenu");

navItems.forEach(link => {

    link.addEventListener("click", function() {

        if (navbarMenu.classList.contains("show")) {

            const collapse = bootstrap.Collapse.getOrCreateInstance(
                navbarMenu
            );

            collapse.hide();
        }
    });
});


/* =================================
   4. SCROLL ANIMATION
================================= */

const revealElements = document.querySelectorAll(
    ".section-title, .about-card, .education-item, .skill-card, .project-card, .contact-card"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);
        }
    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);
});


/* =================================
   5. BACK TO TOP
================================= */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {

        backToTop.classList.add("visible");

    } else {

        backToTop.classList.remove("visible");
    }
});

backToTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


/* =================================
   6. BUTTON CLICK ANIMATION
================================= */

const buttons = document.querySelectorAll(
    ".btn-primary-custom, .btn-outline-custom"
);

buttons.forEach(button => {

    button.addEventListener("click", function() {

        this.style.transform = "scale(0.95)";

        setTimeout(() => {

            this.style.transform = "";

        }, 150);
    });
});
