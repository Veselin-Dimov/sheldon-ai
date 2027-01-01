const API_ADDRESS = "http://127.0.0.1:8000";

function sendRequest(method, path, data, accessToken) {
    const headers = {};
    let body = data;

    if (accessToken) {
        headers.Authorization = "Bearer " + accessToken;
    }

    if (!(data instanceof FormData)) {
        headers["Content-Type"] = "application/json";
        body = JSON.stringify(data);
    }

    return fetch(API_ADDRESS + path, {
        method: method,
        headers: headers,
        body: body
    });
}