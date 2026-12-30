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

function hideSendError() {
    sendError.hidden = true;
}

function setWaiting(isStarted) {
    isWaiting = isStarted;
    questionInput.readOnly = isStarted;
    updateSendButton();
}

function getChatTitle(question) {
    const characters = Array.from(question);

    if (characters.length < 3) {
        return "New chat";
    }

    if (characters.length > 60) {
        return characters.slice(0, 60).join("") + "…";
    }

    return question;
}

async function sendQuestion(question) {
    if (!isLoggedIn()) {
        guestMessageCount++;
        openGuestChat();
    } else if (openChatId === null) {
        await createChat(getChatTitle(question));
    }

    showMessage({ content: question, message_type: "request", created_at: new Date().toISOString() });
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

    try {
        await sendQuestion(questionInput.value.trim());
        questionInput.value = "";
    } catch (error) {
        console.error(error);
        sendError.hidden = false;
    }

    setWaiting(false);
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