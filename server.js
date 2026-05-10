const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

let users = [];

io.on("connection", (socket) => {
    socket.on("join", (user) => {
        users.push(user);
        io.emit("users", users);
    });

    socket.on("message", (data) => {
        io.emit("message", data);
    });

    socket.on("disconnect", () => {
        users = users.filter(u => u.id !== socket.id);
        io.emit("users", users);
    });
});

server.listen(process.env.PORT || 3000, () => {
    console.log("SlapBaby online");
});