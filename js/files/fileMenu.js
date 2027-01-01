const filePicker = document.getElementById("filePicker");
const addFileButton = document.getElementById("addFileButton");
const fileMenu = document.getElementById("fileMenu");
const mediaButton = document.getElementById("mediaButton");
const documentButton = document.getElementById("documentButton");
const mediaInput = document.getElementById("mediaInput");
const documentInput = document.getElementById("documentInput");

function openFileMenu() {
    fileMenu.hidden = false;
    addFileButton.setAttribute("aria-expanded", "true");
}

function closeFileMenu() {
    fileMenu.hidden = true;
    addFileButton.setAttribute("aria-expanded", "false");
}

function switchFileMenu() {
    if (fileMenu.hidden) {
        openFileMenu();
    } else {
        closeFileMenu();
    }
}

function chooseFile(fileInput) {
    closeFileMenu();
    addFileButton.focus();
    fileInput.click();
}

function closeFileMenuFromOutside(event) {
    if (!filePicker.contains(event.target)) {
        closeFileMenu();
    }
}

function closeFileMenuWithEscape(event) {
    if (event.key === "Escape" && !fileMenu.hidden) {
        closeFileMenu();
        addFileButton.focus();
    }
}

addFileButton.addEventListener("click", switchFileMenu);
mediaButton.addEventListener("click", () => chooseFile(mediaInput));
documentButton.addEventListener("click", () => chooseFile(documentInput));
document.addEventListener("pointerdown", closeFileMenuFromOutside);
document.addEventListener("focusin", closeFileMenuFromOutside);
document.addEventListener("keydown", closeFileMenuWithEscape);