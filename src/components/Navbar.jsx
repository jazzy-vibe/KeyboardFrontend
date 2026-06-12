import { useContext, useState } from "react";
import "./Navbar.css";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";

function Navbar({ onClearText }) {
  const { logout } = useContext(AuthContext);
  const { darkMode, setDarkMode } = useContext(ThemeContext);
  const [clearDisabled, setClearDisabled] = useState(false);
  const [themeDisabled, setThemeDisabled] = useState(false);
  const handleClearClick = () => {
    setClearDisabled(true);
    onClearText();
    setTimeout(() => setClearDisabled(false), 500);
  };
  const handleThemeClick = () => {
    setThemeDisabled(true);
    setDarkMode(!darkMode);
    setTimeout(() => setThemeDisabled(false), 500);
  };

  return (
    <nav className="navbar">
      <h1 className="
        navbar-title
      ">
        Keyboard App
      </h1>
      <div className="
        navbar-actions
      ">
        <button
          className="
            navbar-button
            clear-button
          "
          onClick={handleClearClick}
          disabled={clearDisabled}
        >
          Clear Text
        </button>
        <button
          className="
            navbar-button
          "
          onClick={handleThemeClick}
          disabled={themeDisabled}
        >
          {darkMode ? "Light" : "Dark"}
        </button>
        <button
          className="
            navbar-button
            logout-button
          "
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;