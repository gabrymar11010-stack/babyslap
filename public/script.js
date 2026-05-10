const socket = io();

const username = prompt("Nome utente");
socket.emit("join", {name: username});

const messages = document.getElementById("messages");
const usersDiv = document.getElementById("users");

function sendMessage(){
    const input = document.getElementById("msg");

    socket.emit("message", {
        user: username,
        text: input.value
    });

    input.value = "";
}

socket.on("message", (data)=>{
    const div = document.createElement("div");
    div.className = "message";
    div.innerHTML = `<b>${data.user}</b><br>${data.text}`;
    messages.appendChild(div);
});

socket.on("users", (users)=>{
    usersDiv.innerHTML = users.map(u=>`<div>${u.name}</div>`).join("");
});