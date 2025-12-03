// client/src/hooks/useChatMessages.js
import { useEffect, useState } from "react";
import { sortMessagesByDate } from "../utils/sortMessagesByDate";

export function useChatMessages(socket) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const handleReceiveMessage = (data) => {
      setMessages((prev) => [
        ...prev,
        {
          message: data.message,
          username: data.username,
          __createdTime__: data.__createdTime__,
        },
      ]);
    };

    socket.on("receive_message", handleReceiveMessage);

    return () => {
      socket.off("receive_message", handleReceiveMessage);
    };
  }, [socket]);

  useEffect(() => {
    const handleLast100Messages = (last100Messages) => {
      // backend currently sends JSON string; keep that behavior
      let parsed = JSON.parse(last100Messages);
      parsed = sortMessagesByDate(parsed);
      setMessages((state) => [...parsed, ...state]);
    };

    socket.on("last_100_messages", handleLast100Messages);

    return () => {
      socket.off("last_100_messages", handleLast100Messages);
    };
  }, [socket]);

  return { messages, setMessages };
}
