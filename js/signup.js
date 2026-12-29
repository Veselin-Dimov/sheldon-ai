const confirmEmailDialog = document.getElementById("confirmEmailDialog");

async function sendAccount(account) {
    const response = await sendRequest("POST", "/auth/signup", account);

    if (response.status === 409) {
        showInputError(emailInput, emailError, "This email already has an account.");
        return;
    }

    if (response.status === 400 || response.status === 422) {
        showAccountError("The account was not created. Check your data or try again later.");
        return;
    }

    if (!response.ok) {
        throw new Error("Sign up failed with status " + response.status);
    }

    confirmEmailDialog.showModal();
}

function openLoginPage() {
    window.location.href = "login.html";
}

confirmEmailDialog.addEventListener("close", openLoginPage);