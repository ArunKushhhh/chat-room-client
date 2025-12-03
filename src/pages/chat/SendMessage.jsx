import React, { useState } from "react";
import { Send } from "lucide-react";

const SendMessage = ({ socket, username, room }) => {
  const [message, setMessage] = useState("");

  const sendMessage = () => {
    if (message.trim() !== "") {
      const __createdTime__ = Date.now();
      socket.emit("send_message", { username, room, message, __createdTime__ });
      setMessage("");
    }
  };
  return (
    <div className="w-full md:max-w-sm self-center flex bg-white rounded-full justify-between items-center gap-2 pr-1 py-1 px-3">
      <input
        type="text"
        placeholder="Enter a message"
        onChange={(e) => setMessage(e.target.value)}
        value={message}
        className="border-none outline-none text-base placeholder-gray-500 text-gray-900 w-full"
      />
      <button
        onClick={sendMessage}
        className="p-2 bg-blue-400 rounded-full w-10 h-10 flex justify-center items-center"
      >
        <Send className="text-white" size={20} />
      </button>
    </div>
  );
};

export default SendMessage;
