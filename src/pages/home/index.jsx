import { useNavigate } from "react-router-dom";

const Home = ({ username, setUsername, room, setRoom, socket }) => {
  const navigate = useNavigate();

  const joinRoom = () => {
  // Simple validation
  if (!username || !room || room === "--Select Room--") {
    alert("Please enter a username and select a room.");
    return; // ❗ Don't navigate if invalid
  }

  console.log("Emitting join_room with:", { username, room });

  socket.emit("join_room", { username, room });

  navigate("/chat");
};

  return (
    <div className="bg-[#1c1c1c] w-full min-h-screen text-white flex justify-center items-center ">
      <div className="px-8 py-6 bg-white/10 flex flex-col items-center justify-center shadow-2xl gap-4 rounded-2xl">
        <h1 className="text-center text-4xl text-blue-400 font-bold">{`<>DevRooms</>`}</h1>
        {/* username */}
        <div className="flex flex-col w-full">
          <label htmlFor="" className="text-sm font-semibold">
            Username
          </label>
          <input
            type="text"
            onChange={(e) => setUsername(e.target.value)}
            className="placeholder-gray-300 px-2 py-1 border border-blue-300 rounded-sm focus:border-blue-400 outline-none"
            placeholder="Enter your username"
          />
        </div>
        {/* room type */}
        <div className="text-left w-full flex flex-col">
          <label htmlFor="" className="text-sm font-semibold">
            Room Type
          </label>
          <select
            onChange={(e) => setRoom(e.target.value)}
            className="placeholder-gray-300 px-2 py-1 border border-blue-300 rounded-sm focus:border-blue-400 outline-none focus:bg-black/20"
          >
            <option value="" className="text-gray-800">--Select Room--</option>
            <option value="free" className="text-gray-800">
              Free
            </option>
            <option value="frontend" className="text-gray-800">
              Frontend
            </option>
            <option value="backend" className="text-gray-800">
              Backend
            </option>
          </select>
        </div>
        {/* btn */}
        <button
          onClick={joinRoom}
          className="w-full bg-blue-400 font-bold flex justify-center items-center py-2 rounded-md cursor-pointer"
        >
          Create Room
        </button>
      </div>
    </div>
  );
};

export default Home;
