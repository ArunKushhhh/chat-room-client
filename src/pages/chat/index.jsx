import React from "react";
import Messages from "./Messages";
import SendMessage from "./SendMessage";
import RoomInfo from "./RoomInfo";

const Chat = ({ username, room, socket, messages, messagesColumnRef }) => {
  return (
    <div className="h-screen w-full bg-[#1c1c1c] flex flex-col justify-between px-4 py-6 overflow-hidden">
      <div className="flex w-full flex-col gap-4 overflow-hidden">
        <RoomInfo socket={socket} username={username} room={room} />
        <Messages messages={messages} messagesColumnRef={messagesColumnRef} username={username} />
      </div>
      <SendMessage username={username} room={room} socket={socket} />
    </div>
  );
};

export default Chat;
