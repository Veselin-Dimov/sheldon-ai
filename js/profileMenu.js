const profileButton = document.getElementById("profileButton");
const profileMenu = document.getElementById("profileMenu");
const profileEmail = document.getElementById("profileEmail");

function openProfileMenu() {
    profileMenu.hidden = false;
    profileButton.setAttribute("aria-expanded", "true");
}

function closeProfileMenu() {
    profileMenu.hidden = true;
    profileButton.setAttribute("aria-expanded", "false");
}

function switchProfileMenu() {
    if (profileMenu.hidden) {
        openProfileMenu();
    } else {
        closeProfileMenu();
    }
}

function closeProfileMenuWithOutsideClick(event) {
    if (!profile.contains(event.target)) {
        closeProfileMenu();
    }
}

function closeProfileMenuWithEscape(event) {
    if (event.key === "Escape" && !profileMenu.hidden) {
        closeProfileMenu();
        profileButton.focus();
    }
}

async function loadProfile() {
    await chatsLoading;

    if (!isLoggedIn()) {
        return;
    }

    try {
        const response = await sendAuthorizedRequest("GET", "/auth/me");

        if (!response.ok) {
            throw new Error("Loading profile failed with status " + response.status);
        }

        const user = await response.json();
        profileButton.textContent = user.email[0].toUpperCase();
        profileEmail.textContent = user.email;
    } catch (error) {
        console.error(error);
        profileEmail.textContent = "The email can't be loaded.";
    }
}

loadProfile();
profileButton.addEventListener("click", switchProfileMenu);
document.addEventListener("click", closeProfileMenuWithOutsideClick);
document.addEventListener("keydown", closeProfileMenuWithEscape);