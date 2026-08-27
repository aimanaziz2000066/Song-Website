import React from "react";
import { FiSearch, FiBell } from "react-icons/fi";

export default function Navbar({ search, setSearch }) {
  return (
    <nav className="navbar">
      <div className="logo">
        Sound<span>Wave</span>
      </div>

      <div className="search-box">
        <FiSearch />

        <input
          type="text"
          placeholder="Search songs, artists..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="nav-right">
        <button className="icon-btn">
          <FiBell />
        </button>

        <div className="profile">
          <div className="profile-img">A</div>
          <span>Aiman</span>
        </div>
      </div>
    </nav>
  );
}