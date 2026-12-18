const contactForm = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");

const characterCount = document.getElementById("characterCount");
const successMessage = document.getElementById("successMessage");


// Check the name
function validateName() {
    const name = nameInput.value.trim();

    if (name === "") {
        nameError.textContent = "Please enter your name.";
        return false;
    } else if (!name.includes(" ")) {
        nameError.textContent = "Please enter your first and last name.";
        return false;
    } else {
        nameError.textContent = "";
        return true;
    }
}


// Check the email
function validateEmail() {
    const email = emailInput.value.trim();

    if (email === "") {
        emailError.textContent = "Please enter your email.";
        return false;
    } else if (!emailInput.checkValidity()) {
        emailError.textContent = "Please enter a valid email address.";
        return false;
    } else {
        emailError.textContent = "";
        return true;
    }
}


// Check the message
function validateMessage() {
    const message = messageInput.value.trim();

    if (message === "") {
        messageError.textContent = "Please enter a message.";
        return false;
    } else if (messageInput.value.length > 300) {
        messageError.textContent = "Your message cannot be longer than 300 characters.";
        return false;
    } else {
        messageError.textContent = "";
        return true;
    }
}


// Update the character count
function updateCharacterCount() {
    characterCount.textContent = messageInput.value.length + " / 300 characters";
}


// Check the name when the user types
nameInput.addEventListener("input", function() {
    validateName();
    successMessage.textContent = "";
});


// Check the email when the user types
emailInput.addEventListener("input", function() {
    validateEmail();
    successMessage.textContent = "";
});


// Check the message when the user types
messageInput.addEventListener("input", function() {
    validateMessage();
    updateCharacterCount();
    successMessage.textContent = "";
});


// Check everything when the form is submitted
contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const nameIsValid = validateName();
    const emailIsValid = validateEmail();
    const messageIsValid = validateMessage();

    if (nameIsValid && emailIsValid && messageIsValid) {
        successMessage.textContent =
            "Your message passed the validation! This is an example and won't actually send an email though.";
    } else {
        successMessage.textContent = "";
    }
});
