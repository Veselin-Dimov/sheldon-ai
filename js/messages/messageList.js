const chatContent = document.getElementById("chatContent");
const messageList = document.getElementById("messageList");
const messageListEmpty = document.getElementById("messageListEmpty");
const messageListError = document.getElementById("messageListError");
const messageTemplate = document.getElementById("messageTemplate");

let messagesLoading = Promise.resolve();
let isUserScrolling = false;

function isMessageShown(message) {
    return document.getElementById(message.message_id) !== null;
}

function getMessageDate(message) {
    const hasTimeZone = /(Z|[+-]\d{2}:\d{2})$/.test(message.created_at);

    if (hasTimeZone) {
        return new Date(message.created_at);
    }

    return new Date(message.created_at + "Z");
}

function scrollToLastMessage() {
    messageList.lastElementChild.scrollIntoView();
}

function scrollAfterFileLoading() {
    if (!isUserScrolling) {
        scrollToLastMessage();
    }
}

function rememberUserScrolling() {
    isUserScrolling = true;
}

function showMessage(message) {
    if (isMessageShown(message)) {
        return;
    }

    const messageElement = messageTemplate.content.firstElementChild.cloneNode(true);
    const messageTime = messageElement.querySelector(".message-time");
    const messageDate = getMessageDate(message);

    messageElement.id = message.message_id;
    messageElement.classList.add(message.message_type + "-message");
    messageElement.querySelector(".message-text").textContent = message.content;
    messageTime.dateTime = messageDate.toISOString();
    messageTime.textContent = messageDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    if (message.file_url) {
        const messageFile = createMessageFile(message);
        messageFile.addEventListener("load", scrollAfterFileLoading);
        messageFile.addEventListener("loadedmetadata", scrollAfterFileLoading);
        messageElement.prepend(messageFile);
    }

    messageListEmpty.remove();
    messageList.append(messageElement);
    isUserScrolling = false;
    scrollToLastMessage();
}

function clearMessages() {
    messageList.replaceChildren(messageListEmpty);
    messageListEmpty.hidden = false;
    messageListError.hidden = true;
}

async function loadMessages(chatId) {
    messageListEmpty.hidden = true;

    try {
        const response = await sendAuthorizedRequest("GET", "/messages/all/" + chatId);

        if (!response.ok) {
            throw new Error("Loading messages failed with status " + response.status);
        }

        const answer = await response.json();

        if (chatId === openChatId) {
            messageListEmpty.hidden = false;
            answer.data.reverse().forEach(showMessage);
        }
    } catch (error) {
        console.error(error);

        if (chatId === openChatId) {
            messageListError.hidden = false;
        }
    }
}

async function addMessage(chatId, content, file) {
    const messageData = new FormData();
    messageData.append("chat_id", chatId);
    messageData.append("content", content);
    messageData.append("message_type", "request");

    if (file !== null) {
        messageData.append("file", file);
    }

    const response = await sendAuthorizedRequest("POST", "/messages/add", messageData);

    if (!response.ok) {
        throw new Error("Adding message failed with status " + response.status);
    }

    const answer = await response.json();
    return answer.data;
}

chatContent.addEventListener("wheel", rememberUserScrolling);
chatContent.addEventListener("pointerdown", rememberUserScrolling);
chatContent.addEventListener("keydown", rememberUserScrolling);