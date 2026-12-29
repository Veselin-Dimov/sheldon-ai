const confirmEmailDialog = document.getElementById("confirmEmailDialog");

function showDataError(error) {
    if (error.loc.includes("email")) {
        showInputError(emailInput, emailError, "This email can't be used.");
    } else {
        showInputError(passwordInput, passwordError, "Check the password rules above.");
    }
}

async function sendAccount(account) {
    const response = await sendRequest("POST", "/auth/signup", account);

    if (response.status === 409) {
        showInputError(emailInput, emailError, "This email already has an account.");
        return;
    }

    if (response.status === 422) {
        const answer = await response.json();
        answer.detail.forEach(showDataError);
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
}

function openLoginPage() {
    window.location.href = "login.html";
}

confirmEmailDialog.addEventListener("close", openLoginPage);