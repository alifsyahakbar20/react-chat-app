import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";

const SERVER_URL = "http://localhost:5000";

function App() {
  const [socket, setSocket] = useState(null);
  const [channels, setChannels] = useState([]);
  const [currentChannel, setCurrentChannel] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState("");

  useEffect(() => {
    const s = io(SERVER_URL);
    setSocket(s);

    s.on("connected", (data) => {
      console.log("Connected:", data.socketId);
    });

    s.on("channelUpdate", (updated) => {
      setChannels((prev) =>
        prev.map((c) =>
          c.id === updated.id ? { ...c, participants: updated.participants } : c
        )
      );
    });

    s.on("message", (msg) => {
      if (msg.channel_id === currentChannel?.id) {
        setMessages((prev) => [...prev, msg]);
      }
    });

    fetch(`${SERVER_URL}/channels`)
      .then((res) => res.json())
      .then((data) => setChannels(data));

    return () => {
      s.disconnect();
    };
  }, [currentChannel?.id]);

  const joinChannel = (channelId) => {
    if (!socket) return;
    setCurrentChannel(channels.find((c) => c.id === channelId));
    socket.emit("joinChannel", channelId);
    setMessages([]);
  };

  const sendMessage = () => {
    if (!socket || !currentChannel || !messageInput.trim()) return;
    const msg = {
      id: Date.now(),
      text: messageInput,
      channel_id: currentChannel.id,
      senderName: socket.id,
    };
    socket.emit("sendMessage", msg);
    setMessageInput("");
  };

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <aside className="w-1/4 md:w-1/5 border-r border-gray-700 bg-gray-800 flex flex-col">
        <h2 className="text-lg font-semibold px-4 py-3 border-b border-gray-700">
          Channels
        </h2>
        <div className="flex-1 overflow-y-auto">
          {channels.map((c) => (
            <button
              key={c.id}
              onClick={() => joinChannel(c.id)}
              className={`w-full text-left px-4 py-2 transition-colors ${
                currentChannel?.id === c.id
                  ? "bg-gray-700 text-blue-400"
                  : "hover:bg-gray-700"
              }`}
            >
              <div className="flex justify-between items-center">
                <span>#{c.name}</span>
                <span className="text-xs text-gray-400">
                  {c.participants ?? 0}
                </span>
              </div>
            </button>
          ))}
        </div>
      </aside>

      {/* Chat Area */}
      <main className="flex-1 flex flex-col">
        {currentChannel ? (
          <>
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700 bg-gray-850">
              <h3 className="text-lg font-semibold text-blue-400">
                #{currentChannel.name}
              </h3>
              <span className="text-sm text-gray-400">
                {currentChannel.participants ?? 0} online
              </span>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-gray-900">
              {messages.length === 0 ? (
                <div className="flex justify-center items-center h-full text-gray-500">
                  Belum ada pesan
                </div>
              ) : (
                messages.map((m) => (
                  <div key={m.id} className="flex flex-col">
                    <span className="text-xs text-gray-400 mb-1">
                      {m.senderName}
                    </span>
                    <div className="bg-gray-800 rounded-lg px-3 py-2 max-w-fit">
                      {m.text}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Input Area */}
            <div className="p-3 border-t border-gray-700 flex bg-gray-850">
              <input
                type="text"
                placeholder="Ketik pesan..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-500"
              />
              <button
                onClick={sendMessage}
                className="ml-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg font-medium"
              >
                Send
              </button>
            </div>
          </>
        ) : (
          <div className="flex flex-1 justify-center items-center text-gray-500 text-lg">
            Pilih channel untuk memulai chat 💬
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
