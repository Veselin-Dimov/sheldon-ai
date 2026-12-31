const LOG_OUT_TIME_LIMIT = 5000;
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

async function endSession() {
    logoutButton.disabled = true;
    logoutButton.textContent = "Logging out...";
    setTimeout(logOut, LOG_OUT_TIME_LIMIT);

    try {
        const response = await sendAuthorizedRequest("POST", "/auth/signout");

        if (!response.ok) {
            throw new Error("Log out failed with status " + response.status);
        }
    } catch (error) {
        console.error(error);
    }

    logOut();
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
logoutButton.addEventListener("click", endSession);
window.addEventListener("pageshow", reloadAfterReturn);
window.addEventListener("storage", reloadAfterAccountChange);