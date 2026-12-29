function getEmailError(input) {
    const email = input.value;

    if (email === "") {
        return "Enter your email.";
    }

    if (email.includes(" ")) {
        return "The email can't have spaces.";
    }

    const emailParts = email.split("@");

    if (emailParts.length !== 2) {
        return "The email must have one @ sign.";
    }

    const emailName = emailParts[0];
    const emailDomain = emailParts[1];

    if (emailName === "") {
        return "Write something before the @ sign.";
    }

    if (!emailDomain.includes(".") || !/[a-z]{2}$/i.test(emailDomain)) {
        return "Add a full domain, like gmail.com.";
    }

    if (emailName.split(".").includes("") || emailDomain.split(".").includes("")) {
        return "Check the dots in the email.";
    }

    if (emailName.length > 64 || email.length > 254) {
        return "The email is too long.";
    }

    if (!input.validity.valid) {
        return "The email has a wrong character.";
    }

    return "";
}

function getPasswordError(input) {
    const password = input.value;

    if (password === "") {
        return "Enter your password.";
    }

    if (input.autocomplete === "current-password") {
        return "";
    }

    if (password.length < input.minLength) {
        return "Use at least 8 characters.";
    }

    if (password.length > 72) {
        return "Use no more than 72 characters.";
    }

    if (!/[A-Z]/.test(password)) {
        return "Add a capital letter (A-Z).";
    }

    if (!/[a-z]/.test(password)) {
        return "Add a small letter (a-z).";
    }

    if (!/[0-9]/.test(password)) {
        return "Add a number (0-9).";
    }

    if (!/[^A-Za-z0-9 ]/.test(password)) {
        return "Add a symbol, like ! or ?";
    }

    return "";
}