// src/context/ThemeContext.jsx
import { createContext, useState } from "react";

// 1️⃣ Create Context
export const ThemeContext = createContext();

// 2️⃣ Provider Component
const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  // Toggle function
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const value = { theme, toggleTheme };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
