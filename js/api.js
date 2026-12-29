const API_ADDRESS = "http://127.0.0.1:8000";

function sendRequest(method, path, data, accessToken) {
    const headers = { "Content-Type": "application/json" };

    if (accessToken) {
        headers.Authorization = "Bearer " + accessToken;
    }

    return fetch(API_ADDRESS + path, {
        method: method,
        headers: headers,
        body: JSON.stringify(data)
    });
}