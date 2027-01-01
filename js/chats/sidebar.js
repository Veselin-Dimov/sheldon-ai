const chatArea = document.getElementById("chatArea");
const openSidebarButton = document.getElementById("openSidebarButton");
const closeSidebarButton = document.getElementById("closeSidebarButton");

function openSidebar() {
    document.body.classList.add("sidebar-open");
    closeSidebarButton.focus();
}

function closeSidebar() {
    document.body.classList.remove("sidebar-open");
}

function closeSidebarAndFocusButton() {
    closeSidebar();
    openSidebarButton.focus();
}

function closeSidebarWithOutsideClick(event) {
    if (event.target === chatArea) {
        closeSidebar();
    }
}

function closeSidebarWithChatClick(event) {
    if (event.target.classList.contains("chat-button")) {
        closeSidebar();
    }
}

function closeSidebarWithEscape(event) {
    const isSidebarOpen = document.body.classList.contains("sidebar-open");

    if (event.key === "Escape" && isSidebarOpen && !deleteDialog.open) {
        closeSidebarAndFocusButton();
    }
}

openSidebarButton.addEventListener("click", openSidebar);
closeSidebarButton.addEventListener("click", closeSidebarAndFocusButton);
chatArea.addEventListener("click", closeSidebarWithOutsideClick);
chatArea.addEventListener("focusin", closeSidebar);
chatList.addEventListener("click", closeSidebarWithChatClick);
newChatButton.addEventListener("click", closeSidebar);
document.addEventListener("keydown", closeSidebarWithEscape);