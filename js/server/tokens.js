function saveTokens(tokens) {
    localStorage.setItem("accessToken", tokens.access_token);
    localStorage.setItem("refreshToken", tokens.refresh_token);
}

function deleteTokens() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
}

function isLoggedIn() {
    return localStorage.getItem("accessToken") !== null;
}