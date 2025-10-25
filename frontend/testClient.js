import { io } from "socket.io-client";
const socket = io("http://localhost:5000");

socket.on("connect", () => {
  console.log("Connected as", socket.id);
  socket.emit("joinChannel", 1);
  socket.emit("sendMessage", { text: "Hello World!", channel_id: 1 });
});

socket.on("message", (msg) => console.log("Received:", msg));
