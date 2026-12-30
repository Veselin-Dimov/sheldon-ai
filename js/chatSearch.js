const chatSearchInput = document.getElementById("chatSearchInput");
const chatSearchEmpty = document.getElementById("chatSearchEmpty");

function searchChats() {
    const searchText = chatSearchInput.value.trim().toLowerCase();
    let foundChatCount = 0;

    for (const chatItem of chatList.children) {
        const title = chatItem.querySelector(".chat-button").title.toLowerCase();
        const isFound = title.includes(searchText);

        chatItem.hidden = !isFound;

        if (isFound) {
            foundChatCount++;
        }
    }

    chatSearchEmpty.hidden = searchText === "" || foundChatCount > 0;
}

chatSearchInput.addEventListener("input", searchChats);