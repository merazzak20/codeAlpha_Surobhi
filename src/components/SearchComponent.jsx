// src/components/SearchComponent.jsx
import React from "react";

const SearchComponent = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="p-4">
      <input
        type="text"
        placeholder="Search by name, artist, or genre..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
      />
    </div>
  );
};

export default SearchComponent;
