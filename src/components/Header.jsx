import { useContext } from "react";
import { UserContext } from "../context/UserContext";

const Header = () => {
  const { users } = useContext(UserContext);

  return (
    <header className="bg-gray-800 text-white p-4 text-center shadow-md">
      <h2 className="text-2xl font-bold">User Manager App</h2>
      <p className="text-sm mt-1">Total Users: {users.length}</p>
    </header>
  );
};

export default Header;
