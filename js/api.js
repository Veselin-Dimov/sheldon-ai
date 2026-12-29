const API_ADDRESS = "http://127.0.0.1:8000";

function sendRequest(method, path, data) {
    return fetch(API_ADDRESS + path, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
}