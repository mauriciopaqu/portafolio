// LIGHT / DARK MODE
const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeButton.textContent = "Dark Mode";
    } else {
        themeButton.textContent = "Light Mode";
    }
});

// MOBILE MENU
const menuButton = document.getElementById("menu-button");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function () {
    navigation.classList.toggle("open");
});

// PROJECT FILTERS
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const emptyMessage = document.getElementById("empty-message");

for (let i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {
        const selectedCategory = filterButtons[i].getAttribute("data-filter");
        let visibleProjects = 0;

        // Highlight the selected filter button.
        for (let j = 0; j < filterButtons.length; j++) {
            filterButtons[j].classList.remove("active");
        }
        filterButtons[i].classList.add("active");

        // Show projects that match the selected category.
        for (let j = 0; j < projectCards.length; j++) {
            const projectCategory = projectCards[j].getAttribute("data-category");

            if (selectedCategory === "all" || selectedCategory === projectCategory) {
                projectCards[j].classList.remove("hidden");
                visibleProjects++;
            } else {
                projectCards[j].classList.add("hidden");
            }
        }

        if (emptyMessage) {
            if (visibleProjects === 0) {
                emptyMessage.classList.remove("hidden");
            } else {
                emptyMessage.classList.add("hidden");
            }
        }
    });
}

// SHOW OR HIDE PROJECT DETAILS
const detailsButtons = document.querySelectorAll(".details-button");

for (let i = 0; i < detailsButtons.length; i++) {
    detailsButtons[i].addEventListener("click", function () {
        const projectCard = detailsButtons[i].parentElement;
        const projectDetails = projectCard.querySelector(".project-details");

        projectDetails.classList.toggle("hidden");

        if (projectDetails.classList.contains("hidden")) {
            detailsButtons[i].textContent = "View Details";
        } else {
            detailsButtons[i].textContent = "Hide Details";
        }
    });
}

// CONTACT FORM
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;
        const formMessage = document.getElementById("form-message");
        const emailLink = document.getElementById("email-link");

        formMessage.textContent = "Your details look good. Your email app will open so you can send the message.";

        const emailText = message + "\n\nFrom: " + name + " (" + email + ")";
        emailLink.href = "mailto:mauriciopaqu@gmail.com?subject=Portfolio%20message&body=" + encodeURIComponent(emailText);
        emailLink.classList.remove("hidden");
    });
}
