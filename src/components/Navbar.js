import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { getCurrentUser } from "../services/authService";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await getCurrentUser();
        setUser(data);
      } catch (error) {
        console.error("Failed to fetch current user");
      }
    };

    fetchUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-top">
          <div className="navbar-brand" onClick={() => navigate("/home")}>
            <div className="navbar-logo">◈</div>

            <div className="navbar-brand-text">
              <h1 className="navbar-title">SoilBearingPro</h1>
              <p className="navbar-subtitle">Geotechnical Analysis Tool</p>
            </div>
          </div>

          <div className="navbar-actions">
            <div className="navbar-user-pill">
              <span className="navbar-user-icon">👤</span>
              <span className="navbar-username">
                {user ? user.username : "User"}
              </span>
            </div>

            <button className="navbar-logout" onClick={handleLogout}>
              ⎋
            </button>
          </div>
        </div>

        <div className="navbar-bottom">
          <NavLink
            to="/home"
            className={({ isActive }) =>
              isActive ? "navbar-link active" : "navbar-link"
            }
          >
            <span className="navbar-link-icon">⌂</span>
            <span>Home</span>
          </NavLink>

          <NavLink
            to="/calculate"
            className={({ isActive }) =>
              isActive ? "navbar-link active" : "navbar-link"
            }
          >
            <span className="navbar-link-icon">▦</span>
            <span>Calculator</span>
          </NavLink>

          <NavLink
            to="/history"
            className={({ isActive }) =>
              isActive ? "navbar-link active" : "navbar-link"
            }
          >
            <span className="navbar-link-icon">↺</span>
            <span>History</span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;