import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const ToggleHeader = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <header
      className={`text-center p-4 transition-all duration-300 ${
        theme === "light" ? "bg-gray-100 text-black" : "bg-gray-800 text-white"
      }`}
    >
      <h2 className="text-2xl font-semibold">Theme Toggle App</h2>
      <p className="text-sm opacity-80">
        Using React Context + Tailwind CSS
      </p>
    </header>
  );
};

export default ToggleHeader;
