// src/components/Content.jsx
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Content = () => {
  const { theme } = useContext(ThemeContext);

  const styles = {
    background: theme === "light" ? "#fff" : "#222",
    color: theme === "light" ? "#000" : "#fff",
    padding: "30px",
    borderRadius: "10px",
    width: "80%",
    margin: "20px auto",
  };

  return (
    <div style={styles}>
      <h3>Welcome to Theme Context Example!</h3>
      <p>
        This is a simple demonstration of React Context API.  
        You can switch between light and dark themes using the button above.
      </p>
    </div>
  );
};

export default Content;
