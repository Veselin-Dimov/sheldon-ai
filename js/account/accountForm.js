const accountForm = document.getElementById("accountForm");
const emailInput = document.getElementById("emailInput");
const emailError = document.getElementById("emailError");
const passwordInput = document.getElementById("passwordInput");
const passwordError = document.getElementById("passwordError");
const accountError = document.getElementById("accountError");
const accountSubmitButton = document.getElementById("accountSubmitButton");

function showInputError(input, errorText, message) {
    errorText.textContent = message;
    input.classList.toggle("wrong-input", message !== "");
}

function showAccountError(message) {
    accountError.textContent = message;
    accountError.hidden = message === "";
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

    return isCaptchaPassed();
}

function openChatPageWhenLoggedIn() {
    if (isLoggedIn()) {
        window.location.replace("index.html");
    }
}

async function submitAccountForm(event) {
    event.preventDefault();
    showAccountError("");

    if (!isAccountFormValid()) {
        return;
    }

    accountSubmitButton.disabled = true;

    try {
        await sendAccount({ email: emailInput.value, password: passwordInput.value });
    } catch (error) {
        console.error(error);
        showAccountError("The server is not available. Try again later.");
    }

    accountSubmitButton.disabled = false;
}

openChatPageWhenLoggedIn();
accountForm.addEventListener("submit", submitAccountForm);
accountForm.addEventListener("input", () => showAccountError(""));
emailInput.addEventListener("input", () => showInputError(emailInput, emailError, ""));
passwordInput.addEventListener("input", () => showInputError(passwordInput, passwordError, ""));
emailInput.addEventListener("change", () => showInputError(emailInput, emailError, getEmailError(emailInput)));
passwordInput.addEventListener("change", () => showInputError(passwordInput, passwordError, getPasswordError(passwordInput)));
window.addEventListener("pageshow", openChatPageWhenLoggedIn);
window.addEventListener("storage", openChatPageWhenLoggedIn);