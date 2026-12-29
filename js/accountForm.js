const accountForm = document.getElementById("accountForm");
const emailInput = document.getElementById("emailInput");
const emailError = document.getElementById("emailError");
const passwordInput = document.getElementById("passwordInput");
const passwordError = document.getElementById("passwordError");

function getEmailError() {
    if (emailInput.value === "") {
        return "Enter your email.";
    }

    const emailDomain = emailInput.value.split("@")[1];

    if (!emailInput.validity.valid || !emailDomain.includes(".")) {
        return "Enter an email like name@example.com.";
    }

    return "";
}

function getPasswordError() {
    if (passwordInput.value === "") {
        return "Enter your password.";
    }

    if (passwordInput.value.length < passwordInput.minLength) {
        return "The password is too short.";
    }

    return "";
}

function showInputError(input, errorText, message) {
    errorText.textContent = message;
    input.classList.toggle("wrong-input", message !== "");
}

function isAccountFormValid() {
    const emailMessage = getEmailError();
    const passwordMessage = getPasswordError();

    showInputError(emailInput, emailError, emailMessage);
    showInputError(passwordInput, passwordError, passwordMessage);

    if (emailMessage !== "") {
        emailInput.focus();
        return false;
    }

    if (passwordMessage !== "") {
        passwordInput.focus();
        return false;
    }

    return true;
}

function submitAccountForm(event) {
    event.preventDefault();
    isAccountFormValid();
}

accountForm.addEventListener("submit", submitAccountForm);
emailInput.addEventListener("input", () => showInputError(emailInput, emailError, ""));
passwordInput.addEventListener("input", () => showInputError(passwordInput, passwordError, ""));