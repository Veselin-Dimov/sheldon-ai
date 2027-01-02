const repeatPasswordInput = document.getElementById("repeatPasswordInput");
const repeatPasswordError = document.getElementById("repeatPasswordError");
const confirmEmailDialog = document.getElementById("confirmEmailDialog");

function getRepeatPasswordError() {
    if (repeatPasswordInput.value === "") {
        return "Repeat your password.";
    }

    if (repeatPasswordInput.value !== passwordInput.value) {
        return "The passwords don't match.";
    }

    return "";
}

function showRepeatPasswordError() {
    showInputError(repeatPasswordInput, repeatPasswordError, getRepeatPasswordError());
}

function clearRepeatPasswordError() {
    showInputError(repeatPasswordInput, repeatPasswordError, "");
}

function showDataError(error) {
    if (error.loc.includes("email")) {
        showInputError(emailInput, emailError, "This email can't be used.");
        emailInput.focus();
    } else {
        showInputError(passwordInput, passwordError, "Check the password rules above.");
        passwordInput.focus();
    }
}

async function sendAccount(account) {
    if (getRepeatPasswordError() !== "") {
        repeatPasswordInput.focus();
        return;
    }

    const response = await sendRequestWithCaptcha("/auth/signup", account);

    if (response.status === 409) {
        showInputError(emailInput, emailError, "This email already has an account.");
        emailInput.focus();
        return;
    }

    if (response.status === 422) {
        const answer = await response.json();
        answer.detail.reverse().forEach(showDataError);
        return;
    }

    if (response.status === 400) {
        showAccountError("The account was not created. Check your data or try again later.");
        return;
    }

    if (!response.ok) {
        throw new Error("Sign up failed with status " + response.status);
    }

    confirmEmailDialog.showModal();
    playEmailAnimation();
}

function openLoginPage() {
    window.location.href = "login.html";
}

accountForm.addEventListener("submit", showRepeatPasswordError);
repeatPasswordInput.addEventListener("change", showRepeatPasswordError);
repeatPasswordInput.addEventListener("input", clearRepeatPasswordError);
passwordInput.addEventListener("input", clearRepeatPasswordError);
confirmEmailDialog.addEventListener("close", openLoginPage);