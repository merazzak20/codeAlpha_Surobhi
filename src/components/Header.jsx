// src/components/Header.jsx
import React from "react";

const Header = ({ theme, toggleTheme }) => {
  return (
    <header
      className={`flex justify-between items-center p-5 border-b ${
        theme === "dark"
          ? "bg-gray-800 border-gray-600"
          : "bg-white border-gray-200"
      }`}
    >
      <h1 className="text-2xl font-bold">Music Player</h1>
      <button
        className="text-2xl cursor-pointer p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
        onClick={toggleTheme}
      >
        {theme === "light" ? "🌙" : "☀️"}
      </button>
    </header>
  );
};

export default Header;
