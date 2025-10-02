// src/components/Header.js
import React from "react";

const Header = ({ theme, toggleTheme }) => {
  return (
    <header className={`header ${theme}`}>
      <h1>Music Player</h1>
      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === "light" ? "🌙" : "☀️"}
      </button>
    </header>
  );
};

export default Header;
