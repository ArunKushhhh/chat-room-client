import { formatDateFromTimestamp } from "../../utils/formatDate";

const Messages = ({ messages, messagesColumnRef, username }) => {
  const CHAT_BOT = "ChatBot";

  const getMessageStyle = (msgSender) => {
    if (msgSender === username) return "bg-linear-to-b from-blue-400 to-violet-600 text-white self-end ml-32";
    if (msgSender === CHAT_BOT)
      return "text-gray-400 self-center text-sm";
    return "bg-blue-400 text-white self-start";
  };

  const getWrapperStyle = (msgSender) => {
    if (msgSender === username) return "items-end";
    if (msgSender === CHAT_BOT) return "items-center";
    return "items-start";
  };
  return (
    <div
      className="text-white w-full flex-1 overflow-y-scroll"
      ref={messagesColumnRef}
    >
      {messages.map((msg, i) => (
        <div
          className={`flex flex-col mb-2 ${getWrapperStyle(
            msg.username
          )}`}
          key={i}
        >
          <div className="text-sm text-gray-300 flex justify-between w-full px-1">
            <span>{msg.username}</span>
            <span className="text-xs">{formatDateFromTimestamp(msg.__createdTime__)}</span>
          </div>
          <div
            className={`rounded-xl px-4 py-2 ${getMessageStyle(msg.username)}`}
          >
            {msg.message}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Messages;
