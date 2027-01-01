const showPasswordButton = document.getElementById("showPasswordButton");
const passwordInputs = document.querySelectorAll("input[type='password']");

function setPasswordsType(inputType) {
    for (const input of passwordInputs) {
        input.type = inputType;
    }
}

function showPasswords() {
    setPasswordsType("text");
    showPasswordButton.textContent = "Hide";
    showPasswordButton.setAttribute("aria-label", "Hide password");
}

function hidePasswords() {
    setPasswordsType("password");
    showPasswordButton.textContent = "Show";
    showPasswordButton.setAttribute("aria-label", "Show password");
}

function switchPasswords() {
    if (passwordInput.type === "password") {
        showPasswords();
    } else {
        hidePasswords();
    }
}

function clearPasswords() {
    for (const input of passwordInputs) {
        input.value = "";
    }
}

function keepCursorInField(event) {
    event.preventDefault();
}

showPasswordButton.addEventListener("click", switchPasswords);
showPasswordButton.addEventListener("mousedown", keepCursorInField);
accountForm.addEventListener("submit", hidePasswords);
window.addEventListener("pagehide", hidePasswords);
window.addEventListener("pagehide", clearPasswords);