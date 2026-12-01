document.addEventListener("DOMContentLoaded", function () {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll("nav a");

    navLinks.forEach(function (link) {
        const linkPage = link.getAttribute("href");
        if (linkPage === currentPage) {
            link.classList.add("active");
        }
    });
    const homeHeroBtn = document.querySelector(".hero button");
    if (homeHeroBtn) {
        homeHeroBtn.addEventListener("click", function () {
            window.location.href = "men.html";
        });
    }
    const menHeroBtn = document.querySelector(".jk-content button");
    const collectionSection = document.querySelector(".collection");
    if (menHeroBtn && collectionSection) {
        menHeroBtn.addEventListener("click", function () {
            collectionSection.scrollIntoView({ behavior: "smooth" });
        });
    }
    const shopButtons = document.querySelectorAll(".shop-btn");
    shopButtons.forEach(function (button) {
        button.addEventListener("click", function (event) {
            const target = button.getAttribute("href");
            if (target && target.startsWith("#")) {
                const section = document.querySelector(target);
                if (section) {
                    event.preventDefault();
                    section.scrollIntoView({ behavior: "smooth" });
                }
            }
        });
    });

    const contactForm = document.querySelector(".contact-section form");
    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const nameInput = contactForm.querySelector('input[type="text"]');
            const name = nameInput ? nameInput.value.trim() : "";

            if (name === "") {
                alert("Please enter your name.");
                return;
            }

            alert("Thank you, " + name + "! Your message has been received.");
            contactForm.reset();
        });
    }

    document.documentElement.style.scrollBehavior = "smooth";
});
