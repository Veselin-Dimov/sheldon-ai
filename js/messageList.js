const messageList = document.getElementById("messageList");
const messageListEmpty = document.getElementById("messageListEmpty");
const messageListError = document.getElementById("messageListError");
const messageTemplate = document.getElementById("messageTemplate");

let messagesLoading = Promise.resolve();

function isMessageShown(message) {
    return document.getElementById(message.message_id) !== null;
}

function showMessage(message) {
    if (isMessageShown(message)) {
        return;
    }

    const messageElement = messageTemplate.content.firstElementChild.cloneNode(true);
    const messageTime = messageElement.querySelector(".message-time");
    const createdAt = new Date(message.created_at);

    messageElement.id = message.message_id;
    messageElement.classList.add(message.message_type + "-message");
    messageElement.querySelector(".message-text").textContent = message.content;
    messageTime.dateTime = message.created_at;
    messageTime.textContent = createdAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    messageListEmpty.remove();
    messageList.append(messageElement);
    messageElement.scrollIntoView();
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
        messageListError.hidden = chatId !== openChatId;
    }
}

async function addMessage(chatId, content) {
    const messageData = new FormData();
    messageData.append("chat_id", chatId);
    messageData.append("content", content);

    const response = await sendAuthorizedRequest("POST", "/messages/add", messageData);

    if (!response.ok) {
        throw new Error("Adding message failed with status " + response.status);
    }

    const answer = await response.json();
    return answer.data;
}