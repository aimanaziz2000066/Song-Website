import React from "react";
import {
  FiHome,
  FiCompass,
  FiHeart,
  FiList,
  FiDisc,
  FiUser,
  FiSettings,
} from "react-icons/fi";

export default function Sidebar({ active, setActive }) {
  const menu = [
    { name: "Home", icon: <FiHome /> },
    { name: "Discover", icon: <FiCompass /> },
    { name: "Liked Songs", icon: <FiHeart /> },
    { name: "Playlist", icon: <FiList /> },
    { name: "Albums", icon: <FiDisc /> },
    { name: "Artists", icon: <FiUser /> },
  ];

  return (
    <aside className="sidebar">
      <p className="menu-title">MENU</p>

      {menu.map((item) => (
        <button
          key={item.name}
          className={`side-item ${
            active === item.name ? "active" : ""
          }`}
          onClick={() => setActive(item.name)}
        >
          {item.icon}
          <span>{item.name}</span>
        </button>
      ))}

      <p className="menu-title library-title">LIBRARY</p>

      <button className="side-item">
        <FiSettings />
        <span>Settings</span>
      </button>
    </aside>
  );
}