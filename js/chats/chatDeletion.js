const deleteDialog = document.getElementById("deleteDialog");
const deleteForm = document.getElementById("deleteForm");
const deletedChatTitle = document.getElementById("deletedChatTitle");
const deleteError = document.getElementById("deleteError");
const cancelDeleteButton = document.getElementById("cancelDeleteButton");
const confirmDeleteButton = document.getElementById("confirmDeleteButton");

let chatToDelete = null;
let chatItemToDelete = null;

function askToDeleteChat(chat, chatItem) {
    chatToDelete = chat;
    chatItemToDelete = chatItem;
    deletedChatTitle.textContent = chat.title;
    deleteError.hidden = true;
    deleteDialog.showModal();
}

async function deleteChat(chat, chatItem) {
    const response = await sendAuthorizedRequest("DELETE", "/chats/" + chat.chat_id);

    if (!response.ok) {
        throw new Error("Deleting chat failed with status " + response.status);
    }

    removeChatItem(chat, chatItem);
}

function isDeleteDialogOpenFor(chat) {
    return deleteDialog.open && chat === chatToDelete;
}

async function submitDeleteForm(event) {
    event.preventDefault();
    const chat = chatToDelete;
    const chatItem = chatItemToDelete;

    deleteError.hidden = true;
    confirmDeleteButton.disabled = true;

    try {
        await deleteChat(chat, chatItem);

        if (isDeleteDialogOpenFor(chat)) {
            deleteDialog.close();
            newChatButton.focus();
        }
    } catch (error) {
        console.error(error);
        deleteError.hidden = !isDeleteDialogOpenFor(chat);
    }

    confirmDeleteButton.disabled = false;
}

deleteForm.addEventListener("submit", submitDeleteForm);
cancelDeleteButton.addEventListener("click", () => deleteDialog.close());