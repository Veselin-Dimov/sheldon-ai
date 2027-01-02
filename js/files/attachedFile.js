const attachedFilePanel = document.getElementById("attachedFilePanel");
const attachedFileName = document.getElementById("attachedFileName");
const attachedFileStatus = document.getElementById("attachedFileStatus");
const removeFileButton = document.getElementById("removeFileButton");
const FILE_SIZE_LIMIT = 512 * 1024 * 1024;
const FILE_FORMATS = {
    image: ["image/png", "image/jpeg", "image/webp"],
    video: ["video/mp4", "video/quicktime", "video/webm"],
    audio: ["audio/mpeg", "audio/mp4", "audio/x-m4a", "audio/wav", "audio/x-wav", "audio/vnd.wave"],
    pdf: ["application/pdf"]
};

let attachedFile = null;

function getContentType(file) {
    const contentTypes = Object.keys(FILE_FORMATS);
    return contentTypes.find((contentType) => FILE_FORMATS[contentType].includes(file.type));
}

async function getFileError(file) {
    const contentType = getContentType(file);

    if (contentType === undefined) {
        return "Choose a PNG, JPEG, WebP, MP4, MOV, WebM, MP3, M4A, WAV or PDF file.";
    }

    if (file.size === 0) {
        return "The file is empty.";
    }

    if (file.size > FILE_SIZE_LIMIT) {
        return "The file can be up to 512 MB.";
    }

    return getLengthError(file, contentType);
}

async function attachFile(file) {
    hideSendError();
    setWaiting(true);
    const fileError = await getFileError(file);
    setWaiting(false);

    if (fileError !== "") {
        showSendError(fileError);
        addFileButton.focus();
        return;
    }

    attachedFile = file;
    attachedFilePanel.hidden = false;
    showTitle(attachedFileName, file.name);
    questionInput.focus();
}

function attachChosenFile(event) {
    const file = event.target.files[0];

    if (file === undefined) {
        return;
    }

    event.target.value = "";
    attachFile(file);
}

function removeAttachedFile() {
    attachedFile = null;
    attachedFilePanel.hidden = true;
}

function removeFileWithButton() {
    removeAttachedFile();
    hideSendError();
    addFileButton.focus();
}

mediaInput.accept = FILE_FORMATS.image.concat(FILE_FORMATS.video).join(",");
documentInput.accept = FILE_FORMATS.pdf.concat(FILE_FORMATS.audio).join(",");
mediaInput.addEventListener("change", attachChosenFile);
documentInput.addEventListener("change", attachChosenFile);
removeFileButton.addEventListener("click", removeFileWithButton);
window.addEventListener("resize", () => showTitle(attachedFileName, attachedFileName.title));