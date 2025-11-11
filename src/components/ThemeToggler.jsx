import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const ThemeToggler = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div
      className={`text-center my-6 transition-all duration-300 ${
        theme === "light" ? "bg-white text-gray-800" : "bg-gray-900 text-gray-100"
      }`}
    >
      <p className="text-lg mb-4">
        Current Theme: <b className="capitalize">{theme}</b>
      </p>
      <button
        onClick={toggleTheme}
        className={`px-5 py-2 rounded-lg font-semibold shadow-md transition-all duration-300
          ${
            theme === "light"
              ? "bg-gray-800 text-white hover:bg-gray-700"
              : "bg-yellow-400 text-black hover:bg-yellow-500"
          }`}
      >
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </div>
  );
};

export default ThemeToggler;
