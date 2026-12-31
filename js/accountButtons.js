const loginButton = document.getElementById("loginButton");
const signupButton = document.getElementById("signupButton");
const profile = document.getElementById("profile");
const logoutButton = document.getElementById("logoutButton");

function showAccountButtons() {
    loginButton.hidden = isLoggedIn();
    signupButton.hidden = isLoggedIn();
    profile.hidden = !isLoggedIn();
}

function logOut() {
    deleteTokens();
    window.location.href = "index.html";
}

function reloadAfterReturn(event) {
    if (event.persisted) {
        window.location.reload();
    }
}

function reloadAfterAccountChange() {
    const isProfileShown = !profile.hidden;

    if (isProfileShown !== isLoggedIn()) {
        window.location.reload();
    }
}

showAccountButtons();
logoutButton.addEventListener("click", logOut);
window.addEventListener("pageshow", reloadAfterReturn);
window.addEventListener("storage", reloadAfterAccountChange);