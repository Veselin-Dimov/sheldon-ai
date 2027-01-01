const documentTemplate = document.getElementById("documentTemplate");

function createImage(message) {
    const image = document.createElement("img");
    image.className = "message-file";
    image.alt = "Attached photo";
    image.src = message.file_url;
    return image;
}

function createPlayer(message) {
    const player = document.createElement(message.content_type);
    player.className = "message-file";
    player.controls = true;
    player.setAttribute("aria-label", "Attached " + message.content_type);
    player.src = message.file_url;
    return player;
}

function createDocumentLink(message) {
    const link = documentTemplate.content.firstElementChild.cloneNode(true);
    link.href = message.file_url;

    if (message.file_name) {
        link.textContent = message.file_name;
    }

    return link;
}

function createMessageFile(message) {
    if (message.content_type === "image") {
        return createImage(message);
    }

    if (message.content_type === "pdf") {
        return createDocumentLink(message);
    }

    return createPlayer(message);
}