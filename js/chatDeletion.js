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

async function submitDeleteForm(event) {
    event.preventDefault();
    deleteError.hidden = true;
    confirmDeleteButton.disabled = true;

    try {
        await deleteChat(chatToDelete, chatItemToDelete);
        deleteDialog.close();
    } catch (error) {
        console.error(error);
        deleteError.hidden = false;
    }

    confirmDeleteButton.disabled = false;
}

deleteForm.addEventListener("submit", submitDeleteForm);
cancelDeleteButton.addEventListener("click", () => deleteDialog.close());