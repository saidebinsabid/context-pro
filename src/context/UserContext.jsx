import React, { createContext, useEffect, useState } from "react";

// 1️⃣ Create Context
export const UserContext = createContext();

const UserProvider = ({ children }) => {
  // Shared states
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch data from local JSON or API
  useEffect(() => {
    // Simulate API fetch
    fetch("/users.json")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []); 


  const addUser = (name) => {
    const newUser = { id: users.length + 1, name };
    console.log(newUser);
    setUsers((prev) => [...prev, newUser]);
  };

  const removeUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  // Context value
  const value = {
    users,
    loading,
    addUser,
    removeUser,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
