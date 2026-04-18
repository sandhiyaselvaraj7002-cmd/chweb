// ===================== 🔀 NAVIGATION =====================
function openChat(){ location.href = "chat.html"; }
function goHome(){ location.href = "home.html"; }
function openNotes(){ location.href = "notes.html"; }
function goChat(){ location.href = "chat.html"; }

// ===================== ⏰ TIME =====================
function getTime(){
    return new Date().toLocaleString();
}

// ===================== 💬 CHAT =====================

// Send message
function sendMessage(){
    let input = document.getElementById("message");
    if(!input) return;

    let msg = input.value.trim();
    if(!msg) return;

    let data = {
        text: msg,
        time: getTime(),
        type: "me"
    };

    saveMessage(data);
    displayMessage(data);

    input.value = "";
}

// ❤️ Miss You (chat page)
function missYou(){
    let data = {
        text: "Missing you ❤️",
        time: getTime(),
        type: "me"
    };

    saveMessage(data);
    displayMessage(data);

    setTimeout(autoReply, 1000);
}

// ❤️ Miss You (home page quick button)
function quickMissYou(){
    let data = {
        text: "Missing you ❤️",
        time: getTime(),
        type: "me"
    };

    saveMessage(data);
    alert("Sent ❤️");
}

// 🤖 Auto Reply
function autoReply(){
    let replies = ["Miss you too ❤️","Take care 💜","Thinking of you 💭","always be with you","na eppovum un kuda than irupen","miss you tooo","stay strong one day change everything","na un kuda thana iruken"];
    let reply = replies[Math.floor(Math.random()*replies.length)];

    let data = {
        text: reply,
        time: getTime(),
        type: "other"
    };

    saveMessage(data);
    displayMessage(data);
}

// 💾 Save message
function saveMessage(msg){
    let messages = JSON.parse(localStorage.getItem("messages")) || [];
    messages.push(msg);
    localStorage.setItem("messages", JSON.stringify(messages));
}

// 📥 Load messages
function loadMessages(){
    let chatBox = document.getElementById("chatBox");
    if(!chatBox) return;

    chatBox.innerHTML = "";

    let messages = JSON.parse(localStorage.getItem("messages")) || [];

    messages.forEach(m => displayMessage(m));
}

// 📤 Display message
function displayMessage(msg){
    let chatBox = document.getElementById("chatBox");
    if(!chatBox) return;

    let div = document.createElement("div");
    div.className = "message " + (msg.type === "me" ? "my-msg" : "other-msg");

    div.innerHTML = `${msg.text}<br><small>${msg.time}</small>`;

    chatBox.appendChild(div);

    chatBox.scrollTop = chatBox.scrollHeight;
}

// ===================== 📝 NOTES =====================

// Add note
function addNote(){
    let note = prompt("Enter note:");
    if(!note) return;

    let data = {
        text: note,
        time: getTime()
    };

    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.push(data);
    localStorage.setItem("notes", JSON.stringify(notes));

    displayNote(data);
    loadNotesPreview();
}

// Load notes (full page)
function loadNotes(){
    let list = document.getElementById("notesList");
    if(!list) return;

    list.innerHTML = "";

    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.forEach(n => displayNote(n));
}

// Display note
function displayNote(n){
    let list = document.getElementById("notesList");
    if(!list) return;

    let div = document.createElement("div");
    div.innerHTML = `${n.text}<br><small>${n.time}</small><hr>`;
    list.appendChild(div);
}

// 📝 Notes preview (home)
function loadNotesPreview(){
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    let box = document.getElementById("notesPreviewList");

    if(!box) return;

    box.innerHTML = "";

    let lastNotes = notes.slice(-2);

    lastNotes.forEach(n => {
        let div = document.createElement("div");
        div.innerText = "• " + n.text;
        box.appendChild(div);
    });
}

// ===================== 👤 NAME =====================

function changeName(){
    let name = prompt("Enter name:");
    if(!name) return;

    localStorage.setItem("chatName", name);

    let el = document.getElementById("chatName");
    if(el) el.innerText = name;
}

function loadName(){
    let name = localStorage.getItem("chatName");

    let el = document.getElementById("chatName");
    if(name && el){
        el.innerText = name;
    }
}

// 🏠 Home name
function loadHomeName(){
    let name = localStorage.getItem("chatName");

    let el = document.getElementById("homeName");
    if(name && el){
        el.innerText = name;
    }
}

// ===================== 📩 LAST MESSAGE =====================

function loadLastMessage(){
    let msgs = JSON.parse(localStorage.getItem("messages")) || [];

    let el = document.getElementById("lastMsg");
    if(msgs.length > 0 && el){
        el.innerText = msgs[msgs.length - 1].text;
    }
}

// ===================== 👤 PROFILE =====================

function setProfile(e){
    let file = e.target.files[0];
    if(!file) return;

    let reader = new FileReader();

    reader.onload = function(ev){
        let img = ev.target.result;

        let dp = document.getElementById("profilePic");
        if(dp) dp.src = img;

        localStorage.setItem("profilePic", img);
    };

    reader.readAsDataURL(file);
}

function loadProfile(){
    let img = localStorage.getItem("profilePic");

    let dp = document.getElementById("profilePic");
    if(img && dp){
        dp.src = img;
    }
}

// ===================== 🎨 BACKGROUND =====================

function setBackground(e){
    let file = e.target.files[0];
    if(!file) return;

    let reader = new FileReader();

    reader.onload = function(ev){
        let img = ev.target.result;

        let chatBox = document.querySelector(".chat-box");
        if(chatBox){
            chatBox.style.backgroundImage = `url(${img})`;
            chatBox.style.backgroundSize = "cover";
            chatBox.style.backgroundPosition = "center";
        }

        localStorage.setItem("chatBg", img);
    };

    reader.readAsDataURL(file);
}

function loadBackground(){
    let bg = localStorage.getItem("chatBg");

    let chatBox = document.querySelector(".chat-box");
    if(bg && chatBox){
        chatBox.style.backgroundImage = `url(${bg})`;
        chatBox.style.backgroundSize = "cover";
        chatBox.style.backgroundPosition = "center";
    }
}

// ===================== 🚀 LOAD ALL =====================

window.onload = function(){

    // Chat
    loadMessages();

    // Notes
    loadNotes();
    loadNotesPreview();

    // Names
    loadName();
    loadHomeName();

    // Profile + background
    loadProfile();
    loadBackground();

    // Home preview
    loadLastMessage();
};