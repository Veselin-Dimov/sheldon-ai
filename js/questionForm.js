const questionForm = document.getElementById("questionForm");
const questionInput = document.getElementById("questionInput");
const sendButton = document.getElementById("sendButton");
const sendError = document.getElementById("sendError");
const loginDialog = document.getElementById("loginDialog");
const GUEST_MESSAGE_LIMIT = 3;

let isWaiting = false;
let guestMessageCount = 0;

function updateSendButton() {
    sendButton.disabled = isWaiting || questionInput.value.trim() === "";
}

function showSendError(message) {
    sendError.textContent = message;
    sendError.hidden = false;
}

function hideSendError() {
    sendError.hidden = true;
}

function setWaiting(isStarted) {
    isWaiting = isStarted;
    questionInput.readOnly = isStarted;
    addFileButton.disabled = isStarted;
    removeFileButton.disabled = isStarted;
    updateSendButton();
}

function getChatTitle(question) {
    const title = question.split(/\s+/).join(" ");
    const characters = Array.from(title);

    if (characters.length < 3) {
        return "New chat";
    }

    if (characters.length > 60) {
        const titleStart = characters.slice(0, 60).join("");
        const lastSpaceIndex = titleStart.lastIndexOf(" ");

        if (lastSpaceIndex === -1) {
            return titleStart + "…";
        }

        return titleStart.slice(0, lastSpaceIndex) + "…";
    }

    return title;
}

function showGuestMessage(question) {
    const message = {
        message_id: "guest-message-" + guestMessageCount,
        content: question,
        message_type: "request",
        created_at: new Date().toISOString()
    };

    if (attachedFile !== null) {
        message.content_type = getContentType(attachedFile);
        message.file_name = attachedFile.name;
        message.file_url = URL.createObjectURL(attachedFile);
    }

    showMessage(message);
}

async function sendQuestion(question) {
    if (!isLoggedIn()) {
        guestMessageCount++;
        openGuestChat();
        showGuestMessage(question);
        return;
    }

    if (openChatId === null) {
        await createChat(getChatTitle(question));
    }

    const chatId = openChatId;
    const message = await addMessage(chatId, question, attachedFile);
    await messagesLoading;

    if (chatId === openChatId) {
        showMessage(message);
    }
}

async function submitQuestionForm(event) {
    event.preventDefault();

    if (sendButton.disabled) {
        return;
    }

    if (!isLoggedIn() && guestMessageCount >= GUEST_MESSAGE_LIMIT) {
        loginDialog.showModal();
        return;
    }

    hideSendError();
    setWaiting(true);
    attachedFileStatus.hidden = false;

    try {
        await sendQuestion(questionInput.value.trim());
        questionInput.value = "";
        removeAttachedFile();
    } catch (error) {
        console.error(error);
        showSendError("The message was not sent. Try again later.");
    }

    setWaiting(false);
    attachedFileStatus.hidden = true;
    questionInput.focus();
}

function submitOnEnter(event) {
    if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
        event.preventDefault();
        questionForm.requestSubmit();
    }
}

questionForm.addEventListener("submit", submitQuestionForm);
questionInput.addEventListener("input", updateSendButton);
questionInput.addEventListener("input", hideSendError);
questionInput.addEventListener("keydown", submitOnEnter);
newChatButton.addEventListener("click", hideSendError);
newChatButton.addEventListener("click", () => questionInput.focus());
chatList.addEventListener("click", hideSendError);
window.addEventListener("pageshow", updateSendButton);