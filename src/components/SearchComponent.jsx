// src/components/SearchComponent.js
import React from "react";

const SearchComponent = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="search-section">
      <input
        type="text"
        placeholder="Search by name, artist, or genre..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
};

export default SearchComponent;
