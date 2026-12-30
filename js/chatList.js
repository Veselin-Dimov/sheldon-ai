const newChatButton = document.getElementById("newChatButton");
const chatList = document.getElementById("chatList");
const chatListEmpty = document.getElementById("chatListEmpty");
const chatListError = document.getElementById("chatListError");
const chatTemplate = document.getElementById("chatTemplate");
const chatTitle = document.getElementById("chatTitle");

let openChatId = null;

function closeChat() {
    openChatId = null;
    chatTitle.textContent = "";
    chatList.querySelector(".open-chat")?.classList.remove("open-chat");
    clearMessages();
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

function openGuestChat() {
    document.body.classList.remove("new-chat");
}

function createChatItem(chat) {
    const chatItem = chatTemplate.content.firstElementChild.cloneNode(true);
    const chatButton = chatItem.querySelector(".chat-button");
    const deleteChatButton = chatItem.querySelector(".delete-chat-button");

    chatButton.textContent = chat.title;
    chatButton.addEventListener("click", () => openChat(chat, chatItem));
    deleteChatButton.addEventListener("click", () => askToDeleteChat(chat, chatItem));
    return chatItem;
}

function removeChatItem(chat, chatItem) {
    if (chat.chat_id === openChatId) {
        closeChat();
    }

    chatItem.remove();
    chatListEmpty.hidden = chatList.children.length > 0;
}

async function loadChats() {
    await profileLoading;

    if (!isLoggedIn()) {
        chatListEmpty.textContent = "Guest chats are not saved.";
        return;
    }

    chatListEmpty.hidden = true;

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
        chatListError.hidden = false;
    }
}

async function createChat(title) {
    await chatsLoading;
    const response = await sendAuthorizedRequest("POST", "/chats/create", { title: title });

    if (!response.ok) {
        throw new Error("Creating chat failed with status " + response.status);
    }

    const answer = await response.json();
    const chatItem = createChatItem(answer.data);

    chatList.prepend(chatItem);
    chatListEmpty.hidden = true;
    openChat(answer.data, chatItem);
}

const chatsLoading = loadChats();

newChatButton.addEventListener("click", closeChat);