import { useState, useContext } from "react";
import { UserContext } from "../context/UserContext";
import { BiPlus } from "react-icons/bi";

const AddUser = () => {
  const { addUser } = useContext(UserContext);
  const [name, setName] = useState("");

  const handleAdd = () => {
    if (!name.trim()) return;
    addUser(name);
    setName("");
  };

  return (
    <div className="flex justify-center items-center my-6">
      <input
        type="text"
        placeholder="Enter user name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        onClick={handleAdd}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-r-lg flex items-center gap-1 transition-colors"
      >
        <BiPlus size={20} /> Add User
      </button>
    </div>
  );
};

export default AddUser;
