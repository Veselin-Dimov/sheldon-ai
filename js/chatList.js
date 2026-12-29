const newChatButton = document.getElementById("newChatButton");
const chatList = document.getElementById("chatList");
const chatListEmpty = document.getElementById("chatListEmpty");
const chatTemplate = document.getElementById("chatTemplate");
const chatTitle = document.getElementById("chatTitle");

let openChatId = null;

function closeChat() {
    openChatId = null;
    chatTitle.textContent = "";
    chatList.querySelector(".open-chat")?.classList.remove("open-chat");
    document.body.classList.add("new-chat");
}

function openChat(chat, chatItem) {
    if (chat.chat_id === openChatId) {
        return;
    }

    closeChat();
    openChatId = chat.chat_id;
    chatTitle.textContent = chat.title;
    chatItem.classList.add("open-chat");
    document.body.classList.remove("new-chat");
}

function createChatItem(chat) {
    const chatItem = chatTemplate.content.firstElementChild.cloneNode(true);
    const chatButton = chatItem.querySelector(".chat-button");

    chatButton.textContent = chat.title;
    chatButton.addEventListener("click", () => openChat(chat, chatItem));
    return chatItem;
}

async function loadChats() {
    if (!isLoggedIn()) {
        return;
    }

    try {
        const response = await sendAuthorizedRequest("GET", "/chats/all");

        if (!response.ok) {
            throw new Error("Loading chats failed with status " + response.status);
        }

        const answer = await response.json();
        answer.data.forEach((chat) => chatList.append(createChatItem(chat)));
        chatListEmpty.hidden = answer.data.length > 0;
    } catch (error) {
        console.error(error);
        chatListEmpty.textContent = "The chats can't be loaded. Try again later.";
    }
}

loadChats();
newChatButton.addEventListener("click", closeChat);