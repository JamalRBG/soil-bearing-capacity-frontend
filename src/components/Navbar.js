import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      {/* LEFT: LOGO + TITLE */}
      <div className="navbar-left">
        <div className="navbar-logo">◈</div>
        <div>
          <h2 className="navbar-title">SoilBearingPro</h2>
          <p className="navbar-subtitle">Geotechnical Analysis Tool</p>
        </div>
      </div>

      {/* CENTER: NAV LINKS */}
      <div className="navbar-links">
        <Link
          to="/home"
          className={isActive("/home") ? "nav-link active" : "nav-link"}
        >
          Home
        </Link>

        <Link
          to="/calculate"
          className={isActive("/calculate") ? "nav-link" : "nav-link"}
        >
          Calculator
        </Link>

        <Link
          to="/history"
          className={isActive("/history") ? "nav-link" : "nav-link"}
        >
          History
        </Link>
      </div>

      {/* RIGHT: USER + LOGOUT */}
      <div className="navbar-right">
        <div className="navbar-user">👤</div>
        <button className="logout-btn" onClick={handleLogout}>
          ⎋
        </button>
      </div>
    </nav>
  );
}

export default Navbar;