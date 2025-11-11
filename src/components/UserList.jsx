import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { BiTrash } from "react-icons/bi";

const UserList = () => {
  const { users, loading, removeUser } = useContext(UserContext);

  if (loading) return <p className="text-center mt-6">Fetching users...</p>;

  return (
    <div className="w-4/5 max-w-lg mx-auto my-4">
      <h3 className="text-xl font-semibold mb-4 text-gray-700">User List</h3>
      {users.map((u) => (
        <div
          key={u.id}
          className="flex justify-between items-center p-3 mb-3 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow bg-white"
        >
          <span className="text-gray-800 font-medium">{u.name}</span>
          <button
            onClick={() => removeUser(u.id)}
            className="text-red-500 hover:text-red-700 transition-colors"
          >
            <BiTrash size={22} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default UserList;
