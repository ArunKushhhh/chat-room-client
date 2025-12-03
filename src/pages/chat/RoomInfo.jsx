import React, { useEffect, useState } from "react";
import { ChevronsRight, ChevronsLeft } from "lucide-react";
import { motion } from "framer-motion";
import { replace, useNavigate } from "react-router-dom";

const RoomInfo = ({ socket, username, room }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [roomUsers, setRoomUsers] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    socket.on("chatroom_users", (data) => {
      console.log(data);
      setRoomUsers(data);
    });

    return () => socket.off("chatroom_users");
  }, [socket]);

  const leaveRoom = () => {
    const __createdTime__ = Date.now();
    socket.emit("leave_room", { username, room, __createdTime__ });
    navigate("/", { replace: true });
  };

  return (
    <div className="w-full text-blue-400">
      {/* up */}
      <div className="w-full flex justify-between items-center">
        {/* left */}
        <div
          onClick={() => setIsModalOpen(true)}
          className="flex gap-1 items-center justify-center"
        >
          <ChevronsRight size={24} />
          <p className="font-bold text-xl">{`DevRooms`}</p>
        </div>
        {/* right */}
        <button
          onClick={leaveRoom}
          className="px-2 py-1 border border-blue-400 rounded-md flex justify-center items-center"
        >
          Leave Room
        </button>
      </div>

      {/* down */}
      <div className="text-sm font-medium text-white capitalize">
        Room: {room}
      </div>

      {isModalOpen && (
        <motion.div
          animate={{ x: ["-100%", "0%"] }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="absolute w-3/4 md:max-w-sm top-0 left-0 bg-black/75 z-20 h-full backdrop-blur-2xl px-4 py-8 flex flex-col items-start"
        >
          <div
            onClick={() => setIsModalOpen(false)}
            className="flex gap-1 items-center justify-center"
          >
            <ChevronsLeft size={24} />
            <p className="font-bold text-xl">{`DevRooms`}</p>
          </div>
          <div className="text-sm font-medium text-white mt-1 capitalize">
            Room: {room}
          </div>
          <div className="text-white mt-4 text-xl ">
            <h1>Users:</h1>
            {roomUsers.length > 0 && (
              <div>
                {roomUsers.map((user) => (
                  <div
                    className={`text-sm ${
                      user.username === username ? "font-bold" : "font-normal"
                    }`}
                    key={user.id}
                  >
                    {user.username}
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default RoomInfo;
