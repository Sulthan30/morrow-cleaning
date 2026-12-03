
console.log("MORROW website is running!");

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function() {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    navLinks.querySelectorAll("a").forEach(function(link) {

        link.addEventListener("click", function() {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });

    });

}


// FAQ ACCORDION

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function(item) {

    const question = item.querySelector(".faq-question");

    if (question) {

        question.addEventListener("click", function() {

            item.classList.toggle("active");

        });

    }

});

// SCROLL REVEAL

const revealElements = document.querySelectorAll(
    ".hero-content, .hero-image, .trust-section, " +
    ".section-heading, .service-card, " +
    ".about-image, .about-content, " +
    ".faq-heading, .faq-item, .contact, " +
    ".process-heading, .process-card "
  );

if ("IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    revealElements.forEach(function(element) {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver(function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(function(element) {
        observer.observe(element);
    });
}

// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        formStatus.textContent =
            "Your form is valid! Email delivery will be connected soon.";

        contactForm.reset();

    });

}
