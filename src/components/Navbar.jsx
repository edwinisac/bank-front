import "./navbar.css";
import { useState } from "react";
import avatar from "../assets/avatar.png";

// icons

import { FcSearch } from "react-icons/fc";
import { NavLink } from "react-router-dom";
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <>
      <div className="navbar">
        {/* LEFT */}
        <div className="nav-left">
          <div className="logo">E</div>

          <div className="search-box">
            <input type="text" placeholder="Search..." />
            <span className="search-icon">
              <FcSearch className="search-icon" />
            </span>
          </div>
        </div>

        {/* RIGHT (DESKTOP) */}
        <div className="nav-right">
          <ul className="nav-links">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Dashboard
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/agents"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Agents
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/reports"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Reports
              </NavLink>
            </li>
          </ul>

          <div className="profile" onClick={() => setProfileOpen(!profileOpen)}>
            <img src={avatar} alt="profile" />

            {profileOpen && (
              <div className="profile-dropdown">
                <button className="signout-btn">Log Out</button>
              </div>
            )}
          </div>

          {/* BURGER ICON */}
          <div className="burger" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="mobile-menu">
          <ul>
            <li>Dashboard</li>
            <li>Loans</li>
            <li>Agents</li>
            {/* <li>Reports</li> */}
          </ul>
        </div>
      )}
    </>
  );
}
