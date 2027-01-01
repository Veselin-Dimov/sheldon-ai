async function refreshTokens() {
    const refreshToken = localStorage.getItem("refreshToken");
    const response = await sendRequest("POST", "/auth/refresh", { refresh_token: refreshToken });

    if (response.status === 401 || response.status === 422) {
        logOut();
    }

    if (!response.ok) {
        return false;
    }

    const tokens = await response.json();

    if (!isLoggedIn()) {
        return false;
    }

    saveTokens(tokens);
    return true;
}

async function sendAuthorizedRequest(method, path, data) {
    const response = await sendRequest(method, path, data, localStorage.getItem("accessToken"));

    if (response.status === 401 && await refreshTokens()) {
        return sendRequest(method, path, data, localStorage.getItem("accessToken"));
    }

    return response;
}