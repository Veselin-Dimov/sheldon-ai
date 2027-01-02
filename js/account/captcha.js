const captchaBox = document.getElementById("captchaBox");
const captchaError = document.getElementById("captchaError");

let captchaToken = "";

function setCaptchaTheme() {
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        captchaBox.dataset.theme = "dark";
    }
}

function saveCaptchaToken(token) {
    captchaToken = token;
    captchaError.textContent = "";
}

function clearCaptchaToken() {
    captchaToken = "";
}

function getCaptchaError() {
    if (captchaToken !== "") {
        return "";
    }

    if (window.hcaptcha === undefined) {
        return "The security check can't be loaded. Refresh the page.";
    }

    return "Confirm that you are human.";
}

function isCaptchaPassed() {
    captchaError.textContent = getCaptchaError();
    return captchaToken !== "";
}

async function sendRequestWithCaptcha(path, account) {
    account.captcha_token = captchaToken;

    try {
        return await sendRequest("POST", path, account);
    } finally {
        clearCaptchaToken();
        hcaptcha.reset();
    }
}

setCaptchaTheme();