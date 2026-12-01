// LIGHT / DARK MODE (dark is the default)
const themeButton = document.getElementById("theme-toggle");

function setTheme(theme) {
    if (theme === "light") {
        document.body.classList.add("light-mode");
        themeButton.textContent = "Dark Mode";
    } else {
        document.body.classList.remove("light-mode");
        themeButton.textContent = "Light Mode";
    }
}

// Use the choice saved on the last visit
setTheme(localStorage.getItem("theme"));

themeButton.addEventListener("click", function () {
    let newTheme = "light";

    if (document.body.classList.contains("light-mode")) {
        newTheme = "dark";
    }

    localStorage.setItem("theme", newTheme);
    setTheme(newTheme);
});

// MOBILE MENU
const menuButton = document.getElementById("menu-button");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function () {
    navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", navigation.classList.contains("open"));
});

// PROJECT FILTER (only finds buttons on the Projects page)
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const emptyMessage = document.getElementById("empty-message");

function filterProjects(category) {
    let visibleProjects = 0;

    for (let i = 0; i < projectCards.length; i++) {
        if (category === "all" || projectCards[i].getAttribute("data-category") === category) {
            projectCards[i].classList.remove("hidden");
            visibleProjects++;
        } else {
            projectCards[i].classList.add("hidden");
        }
    }

    // Show "Projects coming soon" if nothing matches
    if (visibleProjects === 0) {
        emptyMessage.classList.remove("hidden");
    } else {
        emptyMessage.classList.add("hidden");
    }
}

for (let i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {
        for (let j = 0; j < filterButtons.length; j++) {
            filterButtons[j].classList.remove("active");
        }

        filterButtons[i].classList.add("active");
        filterProjects(filterButtons[i].getAttribute("data-filter"));
    });
}

// EXPANDABLE PROJECT CARDS
const detailsButtons = document.querySelectorAll(".details-button");

for (let i = 0; i < detailsButtons.length; i++) {
    detailsButtons[i].addEventListener("click", function () {
        const card = detailsButtons[i].parentElement;
        const details = card.querySelector(".project-details");

        details.classList.toggle("hidden");

        if (details.classList.contains("hidden")) {
            detailsButtons[i].textContent = "View Details";
            detailsButtons[i].setAttribute("aria-expanded", "false");
        } else {
            detailsButtons[i].textContent = "Hide Details";
            detailsButtons[i].setAttribute("aria-expanded", "true");
        }
    });
}

// CONTACT FORM VALIDATION (only on the Home page)
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault(); // stop the page from reloading

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const formMessage = document.getElementById("form-message");
        const emailLink = document.getElementById("email-link");

        emailLink.classList.add("hidden");

        if (name === "" || email === "" || message === "") {
            formMessage.textContent = "Please fill in all the fields.";
        } else if (email.indexOf("@") < 1 || email.lastIndexOf(".") < email.indexOf("@") + 2 || email.endsWith(".") || email.includes(" ")) {
            formMessage.textContent = "Please enter a valid email address.";
        } else {
            formMessage.textContent = "Your details look good. The message has not been sent yet.";

            // Put the message into an email draft
            const text = message + "\n\nFrom: " + name + " (" + email + ")";
            emailLink.href = "mailto:mauriciopaqu@gmail.com?subject=Portfolio%20message&body=" + encodeURIComponent(text);
            emailLink.classList.remove("hidden");
        }
    });
}

// IMAGE POP-UP (only on the Projects page)
const popup = document.getElementById("popup");

if (popup) {
    const popupImage = document.getElementById("popup-image");
    const popupTitle = document.getElementById("popup-title");
    const popupText = document.getElementById("popup-text");
    const popupClose = document.getElementById("popup-close");

    for (let i = 0; i < projectCards.length; i++) {
        const image = projectCards[i].querySelector("img");

        image.addEventListener("click", function () {
            // Copy the image and title from the card that was clicked
            popupImage.src = image.src;
            popupImage.alt = image.alt;
            popupTitle.textContent = projectCards[i].querySelector("h2").textContent;

            // Empty the old text, then copy each paragraph from the card
            popupText.textContent = "";
            const paragraphs = projectCards[i].querySelectorAll(".project-details p");

            for (let j = 0; j < paragraphs.length; j++) {
                const paragraph = document.createElement("p");
                paragraph.textContent = paragraphs[j].textContent;
                popupText.appendChild(paragraph);
            }

            popup.classList.remove("hidden");
        });
    }

    popupClose.addEventListener("click", function () {
        popup.classList.add("hidden");
    });
}
