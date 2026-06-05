import React from "react";
import search from "../assets/sistrix-brands-solid-full.svg";

function Search({ searchTerm, setSearchTerm }) {
  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  return (
    <div>
      <img className="icon" src={search} alt="search" />
      <input
        type="text"
        placeholder="Search training plans..."
        value={searchTerm}
        onChange={handleSearchChange}
        className="search-input"
      />
    </div>
  );
}

export default Search;
