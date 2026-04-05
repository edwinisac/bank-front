import "./navbar.css";
import { useState } from "react";
import avatar from "../assets/avatar.png";
import { useAuth } from "../context/AuthContext";
import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const { currentUser, logOut } = useAuth();
  const navigate = useNavigate();

  const handleClick = () => {
    logOut();
    navigate("/login");
  };

  return (
    <>
      <div className="navbar">
        <div className="nav-left">
          <div className="logo">E</div>
        </div>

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

          <div
            className="profile"
            onClick={() => setProfileOpen(!profileOpen)}
          >
            <img src={currentUser?.profileImage || avatar} alt="profile" />

            {profileOpen && (
              <div className="profile-dropdown">
                <div className="profile-header">
                  <img
                    src={currentUser?.profileImage || avatar}
                    alt="profile"
                    className="dropdown-avatar"
                  />
                  <div className="profile-header-text">
                    <h4>{currentUser?.username || "Branch Manager"}</h4>
                    <p>{currentUser?.email || "manager@examplebank.com"}</p>
                  </div>
                </div>

                <div className="profile-info">
                  <div className="info-row">
                    <span className="info-label">Bank</span>
                    <span className="info-value">Example Bank</span>
                  </div>

                  <div className="info-row">
                    <span className="info-label">Branch</span>
                    <span className="info-value">001</span>
                  </div>

                  <div className="info-row">
                    <span className="info-label">Location</span>
                    <span className="info-value">Kannur</span>
                  </div>

                  <div className="info-row">
                    <span className="info-label">Role</span>
                    <span className="info-value">Recovery Officer</span>
                  </div>

                  <div className="info-row">
                    <span className="info-label">Employee ID</span>
                    <span className="info-value">EMP-2045</span>
                  </div>
                </div>

                <button
                  className="signout-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleClick();
                  }}
                >
                  Log Out
                </button>
              </div>
            )}
          </div>

          <div className="burger" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <ul>
            <li>
              <NavLink to="/" onClick={() => setMenuOpen(false)}>
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to="/agents" onClick={() => setMenuOpen(false)}>
                Agents
              </NavLink>
            </li>
            <li>
              <NavLink to="/reports" onClick={() => setMenuOpen(false)}>
                Reports
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </>
  );
}