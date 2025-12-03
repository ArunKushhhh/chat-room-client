import React, { useEffect, useRef, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import io from "socket.io-client";
import Chat from "./pages/chat";
import { useChatMessages } from "./hooks/useChatMessages.js";
import useAutoScroll from "./hooks/useAutoScroll.js";

const socket = io.connect(import.meta.env.BACKEND_URL || "http://localhost:8000", {
  withCredentials: true,
});

const App = () => {
  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("");
  const { messages, setMessages } = useChatMessages(socket);
  const messagesColumnRef = useRef(null);

  useAutoScroll(messagesColumnRef, [messages]);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Home
              username={username}
              setUsername={setUsername}
              room={room}
              setRoom={setRoom}
              socket={socket}
            />
          }
        />
        <Route
          path="/chat"
          element={
            <Chat
              username={username}
              room={room}
              socket={socket}
              messages={messages}
              messagesColumnRef={messagesColumnRef}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
