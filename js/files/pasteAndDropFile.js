function attachSingleFile(files) {
    if (isWaiting || files.length === 0) {
        return;
    }

    if (files.length > 1) {
        showSendError("You can add only one file to a message.");
        return;
    }

    attachFile(files[0]);
}

function attachPastedFile(event) {
    const files = event.clipboardData.files;
    const types = event.clipboardData.types;
    const isFormattedText = types.includes("text/plain") && types.includes("text/html");

    if (files.length === 0 || isFormattedText) {
        return;
    }

    event.preventDefault();
    attachSingleFile(files);
}

function hasDraggedFile(event) {
    return event.dataTransfer.types.includes("Files");
}

function allowFileDrop(event) {
    if (hasDraggedFile(event)) {
        event.preventDefault();
    }
}

function attachDroppedFile(event) {
    if (hasDraggedFile(event)) {
        event.preventDefault();
        attachSingleFile(event.dataTransfer.files);
    }
}

questionInput.addEventListener("paste", attachPastedFile);
document.addEventListener("dragover", allowFileDrop);
document.addEventListener("drop", attachDroppedFile);