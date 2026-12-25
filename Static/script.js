
// =====================================
// WEB INTELLIGENCE - JAVASCRIPT
// =====================================


// =====================================
// ELEMENTS
// =====================================

const input = document.getElementById("user-input");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");
const chatArea = document.getElementById("chat-area");
const sendBtn = document.getElementById("send-btn");

let isLoading = false;
let currentMessages = [];


// =====================================
// STORAGE
// =====================================

function getSavedChats() {

    try {
        const chats = JSON.parse(localStorage.getItem("savedChats"));
        return Array.isArray(chats) ? chats : [];
    } catch (error) {
        return [];
    }

}


function getSettings() {

    try {
        return JSON.parse(localStorage.getItem("userSettings")) || {};
    } catch (error) {
        return {};
    }

}


// =====================================
// ADD MESSAGE
// =====================================

function addMessage(text, sender) {

    currentMessages.push({
        text: text,
        sender: sender
    });

    renderMessage(text, sender);

}


// =====================================
// DISPLAY MESSAGE
// =====================================

function renderMessage(text, sender) {

    const div = document.createElement("div");

    div.className = "message " + sender;

    if (sender === "bot") {

        const icon = document.createElement("div");

        icon.className = "bot-icon";
        icon.textContent = "✦";

        div.appendChild(icon);

    }

    const content = document.createElement("div");

    content.className = "message-content";
    content.textContent = text;

    div.appendChild(content);

    messages.appendChild(div);

    chatArea.scrollTop = chatArea.scrollHeight;

}


// =====================================
// SEND MESSAGE TO FLASK API
// =====================================

async function sendMessage() {

    const message = input.value.trim();

    if (message === "" || isLoading) return;

    welcome.style.display = "none";

    addMessage(message, "user");

    input.value = "";
    input.style.height = "auto";

    isLoading = true;
    sendBtn.disabled = true;

    // Loading animation

    const loading = document.createElement("div");

    loading.className = "message bot";

    const icon = document.createElement("div");

    icon.className = "bot-icon";
    icon.textContent = "✦";

    const content = document.createElement("div");

    content.className = "message-content typing";
    content.textContent = "Web Intelligence réfléchit...";

    loading.append(icon, content);

    messages.appendChild(loading);

    chatArea.scrollTop = chatArea.scrollHeight;

    try {

        // Send message to Flask

        const response = await fetch("/api/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Erreur serveur");
        }

        if (typeof data.answer !== "string") {
            throw new Error("Réponse invalide du serveur");
        }

        // Display NLP answer

        addMessage(data.answer, "bot");

        // Debug information

        console.log("Similarity Score:", data.score);
        console.log("Matched Question:", data.matched_question);

    }

    catch (error) {

        console.error("Erreur API:", error);

        addMessage(
            "Une erreur est survenue. Vérifiez le serveur Flask.",
            "bot"
        );

    }

    finally {

        loading.remove();

        isLoading = false;
        sendBtn.disabled = false;

        input.focus();

    }

}


// =====================================
// NEW CHAT
// =====================================

function newChat() {

    if (isLoading) {
        alert("Veuillez attendre la fin de la réponse.");
        return;
    }

    currentMessages = [];

    messages.innerHTML = "";

    welcome.style.display = "flex";

    input.value = "";
    input.style.height = "auto";

    closeModals();

    input.focus();

}


// =====================================
// HOME
// =====================================

function goHome() {

    closeModals();

    document.querySelectorAll(".menu-item").forEach(item => {
        item.classList.remove("active");
    });

    const firstMenuItem = document.querySelector(".menu-item");

    if (firstMenuItem) {
        firstMenuItem.classList.add("active");
    }

    input.focus();

}


// =====================================
// ADMINS
// =====================================

function openAdmins() {

    closeModals();

    const modal = document.getElementById("admins-modal");

    if (modal) {
        modal.style.display = "flex";
    }

}


// =====================================
// SETTINGS
// =====================================

function openSettings() {

    closeModals();

    const settings = getSettings();

    document.getElementById("name-setting").value =
        settings.name || "Utilisateur";

    document.getElementById("accent-setting").value =
        settings.accent || "#ffcc00";

    document.getElementById("chat-setting").value =
        settings.chat || "#ffdf45";

    document.getElementById("background-setting").value =
        settings.background || "#ffffff";

    document.getElementById("settings-modal").style.display = "flex";

}


// =====================================
// APPLY SETTINGS
// =====================================

function applySettings() {

    const name = document.getElementById("name-setting").value.trim();

    const accent = document.getElementById("accent-setting").value;

    const chat = document.getElementById("chat-setting").value;

    const background = document.getElementById("background-setting").value;

    const settings = {

        name: name || "Utilisateur",

        accent: accent,

        chat: chat,

        background: background

    };

    localStorage.setItem(
        "userSettings",
        JSON.stringify(settings)
    );

    applySettingsToPage(settings);

    closeModals();

    alert("Paramètres enregistrés avec succès !");

}


// =====================================
// APPLY SETTINGS TO PAGE
// =====================================

function applySettingsToPage(settings) {

    document.documentElement.style.setProperty(
        "--accent",
        settings.accent || "#ffcc00"
    );

    document.documentElement.style.setProperty(
        "--chat-color",
        settings.chat || "#ffdf45"
    );

    document.documentElement.style.setProperty(
        "--page-bg",
        settings.background || "#ffffff"
    );

    const profileName = document.getElementById("profile-name");

    if (profileName) {
        profileName.textContent = settings.name || "Utilisateur";
    }

}


// =====================================
// LOAD SETTINGS
// =====================================

function loadSettings() {

    const settings = getSettings();

    applySettingsToPage(settings);

}


// =====================================
// CLOSE MODALS
// =====================================

function closeModals() {

    document.querySelectorAll(".modal").forEach(modal => {

        modal.style.display = "none";

    });

}


// =====================================
// SAVE CHAT
// =====================================

function saveChat() {

    if (isLoading) {

        alert("Veuillez attendre la fin de la réponse.");

        return;

    }

    if (currentMessages.length === 0) {

        alert("Aucune conversation à enregistrer !");

        return;

    }

    const savedChats = getSavedChats();

    const title = currentMessages[0].text.substring(0, 35);

    const chat = {

        id: Date.now(),

        title: title,

        date: new Date().toLocaleString("fr-FR"),

        messages: [...currentMessages]

    };

    savedChats.push(chat);

    localStorage.setItem(
        "savedChats",
        JSON.stringify(savedChats)
    );

    alert("Conversation enregistrée avec succès !");

}


// =====================================
// SHOW HISTORY
// =====================================

function showHistory() {

    if (isLoading) {

        alert("Veuillez attendre la fin de la réponse.");

        return;

    }

    closeModals();

    const historyList = document.getElementById("history-list");

    historyList.innerHTML = "";

    const savedChats = getSavedChats();

    if (savedChats.length === 0) {

        const empty = document.createElement("p");

        empty.className = "empty-history";

        empty.textContent = "Aucune conversation enregistrée.";

        historyList.appendChild(empty);

    }

    else {

        savedChats.slice().reverse().forEach(chat => {

            const item = document.createElement("div");

            item.className = "history-item";

            const title = document.createElement("div");

            title.className = "history-title";

            title.textContent = chat.title + " - " + chat.date;

            title.onclick = () => loadChat(chat.id);

            const deleteBtn = document.createElement("button");

            deleteBtn.className = "history-delete";

            deleteBtn.textContent = "🗑";

            deleteBtn.title = "Supprimer";

            deleteBtn.onclick = () => deleteChat(chat.id);

            item.append(title, deleteBtn);

            historyList.appendChild(item);

        });

    }

    document.getElementById("history-modal").style.display = "flex";

}


// =====================================
// LOAD SAVED CHAT
// =====================================

function loadChat(id) {

    if (isLoading) return;

    const savedChats = getSavedChats();

    const chat = savedChats.find(item => item.id === id);

    if (!chat) {

        alert("Conversation introuvable.");

        return;

    }

    currentMessages = [...chat.messages];

    messages.innerHTML = "";

    welcome.style.display = "none";

    currentMessages.forEach(message => {

        renderMessage(message.text, message.sender);

    });

    closeModals();

    goHome();

}


// =====================================
// DELETE CHAT
// =====================================

function deleteChat(id) {

    const confirmDelete = confirm(
        "Voulez-vous supprimer cette conversation ?"
    );

    if (!confirmDelete) return;

    const savedChats = getSavedChats().filter(
        chat => chat.id !== id
    );

    localStorage.setItem(
        "savedChats",
        JSON.stringify(savedChats)
    );

    showHistory();

}


// =====================================
// ENTER TO SEND
// =====================================

input.addEventListener("keydown", function(event) {

    if (event.key === "Enter" && !event.shiftKey) {

        event.preventDefault();

        sendMessage();

    }

});


// =====================================
// AUTO RESIZE
// =====================================

input.addEventListener("input", function() {

    this.style.height = "auto";

    this.style.height =
        Math.min(this.scrollHeight, 120) + "px";

});


// =====================================
// CLOSE MODAL ON OUTSIDE CLICK
// =====================================

document.querySelectorAll(".modal").forEach(modal => {

    modal.addEventListener("click", function(event) {

        if (event.target === modal) {

            closeModals();

        }

    });

});


// =====================================
// ESCAPE KEY
// =====================================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeModals();

    }

});


// =====================================
// RESET SETTINGS
// =====================================

function resetSettings() {

    const confirmReset = confirm(
        "Voulez-vous vraiment restaurer les couleurs originales ?"
    );

    if (!confirmReset) return;

    const defaultSettings = {

        name: "Utilisateur",

        accent: "#ffcc00",

        chat: "#ffdf45",

        background: "#ffffff"

    };

    localStorage.setItem(
        "userSettings",
        JSON.stringify(defaultSettings)
    );

    applySettingsToPage(defaultSettings);

    alert("Les paramètres originaux ont été restaurés !");

}


// =====================================
// START APPLICATION
// =====================================

loadSettings();