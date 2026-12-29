const accountForm = document.getElementById("accountForm");
const emailInput = document.getElementById("emailInput");
const emailError = document.getElementById("emailError");
const passwordInput = document.getElementById("passwordInput");
const passwordError = document.getElementById("passwordError");

function showInputError(input, errorText, message) {
    errorText.textContent = message;
    input.classList.toggle("wrong-input", message !== "");
}

function isAccountFormValid() {
    const emailMessage = getEmailError(emailInput);
    const passwordMessage = getPasswordError(passwordInput);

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
emailInput.addEventListener("change", () => showInputError(emailInput, emailError, getEmailError(emailInput)));
passwordInput.addEventListener("change", () => showInputError(passwordInput, passwordError, getPasswordError(passwordInput)));