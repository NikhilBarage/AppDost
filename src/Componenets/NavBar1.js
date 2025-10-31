// src/Components/NavBar1.js
import React, { useState } from "react";

function NavBar1({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() !== "") {
      onSearch(query);
      setQuery("");
    }
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <a className="navbar-brand fw-bold text-light" href="/">
        📰 News Geek
      </a>

      <form className="d-flex" onSubmit={handleSubmit}>
        <input
          className="form-control me-2"
          type="search"
          placeholder="Search topics (e.g. Tesla, AI)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="btn btn-outline-light" type="submit">
          Search
        </button>
      </form>
    </nav>
  );
}

export default NavBar1;
