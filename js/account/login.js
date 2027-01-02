async function sendAccount(account) {
    const response = await sendRequestWithCaptcha("/auth/login", account);

    if (response.status === 401 || response.status === 422) {
        showAccountError("Wrong email or password, or the email is not confirmed yet.");
        passwordInput.focus();
        return;
    }

    if (!response.ok) {
        throw new Error("Login failed with status " + response.status);
    }

    saveTokens(await response.json());
    window.location.href = "index.html";
}