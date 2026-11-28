
// Animated typing effect

const roles = [
    "Python & Django Developer",
    "Software Engineer",
    "Web Application Developer",
    "Problem Solver"
];

const typingText = document.getElementById("typing-text");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent =
        currentRole.substring(0, charIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === currentRole.length) {
        deleting = true;
        speed = 1500;
    }

    else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();



// Contact form submission with Formspree

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const formStatus = document.getElementById("formStatus");
        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        // Validate fields
        if (!name || !email || !subject || !message) {
            formStatus.textContent = "Please complete all fields.";
            formStatus.style.color = "#ff6b6b";
            return;
        }

        // Prevent repeated submissions
        submitButton.disabled = true;
        submitButton.innerHTML = 'Sending...';

        formStatus.textContent = "Sending your message...";
        formStatus.style.color = "#a855f7";

        try {

            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {

                formStatus.textContent =
                    "Thank you! Your message has been sent successfully.";

                formStatus.style.color = "#28a745";

                contactForm.reset();

            } else {

                const result = await response.json();

                formStatus.textContent =
                    result.errors
                        ? result.errors.map(error => error.message).join(", ")
                        : "Sorry, something went wrong. Please try again.";

                formStatus.style.color = "#ff6b6b";

            }

        } catch (error) {

            formStatus.textContent =
                "Network error. Please check your internet connection and try again.";

            formStatus.style.color = "#ff6b6b";

        } finally {

            submitButton.disabled = false;
            submitButton.innerHTML =
                'Send Message <i class="bi bi-send"></i>';

        }

    });

}

