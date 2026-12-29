const loginButton = document.getElementById("loginButton");
const signupButton = document.getElementById("signupButton");
const logoutButton = document.getElementById("logoutButton");

function showAccountButtons() {
    loginButton.hidden = isLoggedIn();
    signupButton.hidden = isLoggedIn();
    logoutButton.hidden = !isLoggedIn();
}

function logOut() {
    deleteTokens();
    window.location.href = "login.html";
}

function reloadAfterReturn(event) {
    if (event.persisted) {
        window.location.reload();
    }
}

showAccountButtons();
logoutButton.addEventListener("click", logOut);
window.addEventListener("pageshow", reloadAfterReturn);