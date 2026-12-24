
// 1. Select HTML elements from the page
const contactForm = document.getElementById("contactForm");

const messageBox = document.getElementById("formMessage");

const resetBtn = document.querySelector(".btn-reset");

const messageInput = document.getElementById("message");

const charCount = document.getElementById("charCount");

// 2. Listen for when the user clicks "Send Message"
contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();

    const email = document.getElementById("email").value.trim();

    const purposeSelect = document.getElementById("purpose");

    const purposeText = purposeSelect.options[purposeSelect.selectedIndex].text;

    const message = document.getElementById("message").value.trim();

    messageBox.className = "";

    // Check 1: Required fields
    if (fullname === "" || email === "" || message === "") {

        messageBox.textContent = "Please fill in your full name, email, and message.";

        messageBox.className = "msg-error";

        return;
    }

    // Check 2: Email validation
    if (!email.includes("@") || !email.includes(".")) {

        messageBox.textContent = "Please enter a valid email address (e.g., name@email.com).";

        messageBox.className = "msg-error";

        return;
    }

    // Check 3: Minimum message length
    if (message.length < 10) {

        messageBox.textContent = "Your message must be at least 10 characters long.";

        messageBox.className = "msg-error";

        return;
    }

    // Success
    messageBox.textContent = `Thank you, ${fullname}! Your "${purposeText}" message has been received.`;

    messageBox.className = "msg-success";

    contactForm.reset();

    charCount.textContent = "0 / 300 characters";

});

// 3. Clear feedback message
resetBtn.addEventListener("click", function () {

    messageBox.textContent = "";

    messageBox.className = "";

    charCount.textContent = "0 / 300 characters";

});

// 4. Live character counter
messageInput.addEventListener("input", function () {

    charCount.textContent = `${messageInput.value.length} / 300 characters`;

});
