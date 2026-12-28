const accountForm = document.getElementById("accountForm");
const emailInput = document.getElementById("emailInput");
const emailError = document.getElementById("emailError");
const passwordInput = document.getElementById("passwordInput");
const passwordError = document.getElementById("passwordError");

function getEmailError() {
    if (emailInput.value === "") {
        return "Enter your email.";
    }

    if (!emailInput.validity.valid) {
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
    input.setAttribute("aria-invalid", message !== "");
}

function isAccountFormValid() {
    showInputError(emailInput, emailError, getEmailError());
    showInputError(passwordInput, passwordError, getPasswordError());

    const firstWrongInput = accountForm.querySelector("[aria-invalid='true']");

    if (firstWrongInput) {
        firstWrongInput.focus();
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