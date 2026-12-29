const messageList = document.getElementById("messageList");
const messageListEmpty = document.getElementById("messageListEmpty");
const messageTemplate = document.getElementById("messageTemplate");

function showMessage(message) {
    const messageElement = messageTemplate.content.firstElementChild.cloneNode(true);
    const messageTime = messageElement.querySelector(".message-time");
    const createdAt = new Date(message.created_at);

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
}