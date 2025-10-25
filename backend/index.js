// index.js
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

// Inisialisasi Socket.IO
const io = new Server(server, {
  cors: {
    origin: "*", // nanti bisa diganti ke domain React Anda
    methods: ["GET", "POST"],
  },
});

// Data dummy channel
let channels = [
  { id: 1, name: "General", participants: 0, sockets: [] },
  { id: 2, name: "Random", participants: 0, sockets: [] },
];

// Endpoint REST sederhana
app.get("/channels", (req, res) => {
  res.json(
    channels.map((c) => ({
      id: c.id,
      name: c.name,
      participants: c.participants,
    }))
  );
});

// Saat client terkoneksi ke socket
io.on("connection", (socket) => {
  console.log("🔌 Client connected:", socket.id);

  // Kirim sinyal bahwa terkoneksi
  socket.emit("connected", { socketId: socket.id });

  // Client memilih channel
  socket.on("joinChannel", (channelId) => {
    console.log(`📢 ${socket.id} joined channel ${channelId}`);
    channels.forEach((c) => {
      if (c.id === channelId) {
        if (!c.sockets.includes(socket.id)) {
          c.sockets.push(socket.id);
          c.participants++;
          io.emit("channelUpdate", { id: c.id, participants: c.participants });
        }
      } else {
        const idx = c.sockets.indexOf(socket.id);
        if (idx !== -1) {
          c.sockets.splice(idx, 1);
          c.participants--;
          io.emit("channelUpdate", { id: c.id, participants: c.participants });
        }
      }
    });
  });

  // Client mengirim pesan
  socket.on("sendMessage", (data) => {
    console.log("💬 Message received:", data);
    io.emit("message", data); // broadcast ke semua client
  });

  // Saat client disconnect
  socket.on("disconnect", () => {
    console.log("❌ Client disconnected:", socket.id);
    channels.forEach((c) => {
      const idx = c.sockets.indexOf(socket.id);
      if (idx !== -1) {
        c.sockets.splice(idx, 1);
        c.participants--;
        io.emit("channelUpdate", { id: c.id, participants: c.participants });
      }
    });
  });
});

// Jalankan server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
