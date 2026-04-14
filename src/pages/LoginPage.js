import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/authService";
import "./AuthPage.css";

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const credentials = {
      username,
      password,
    };

    try {
      await loginUser(credentials);
      alert("Login successful!");
      navigate("/home");
    } catch (error) {
      alert("Login failed. Please check your credentials.");
      console.error("Login Error:", error);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-logo">◈</div>
        <h1 className="auth-title">SoilBearingPro</h1>
        <p className="auth-subtitle">Precision Geotechnical Analysis</p>

        <div className="auth-card">
          <div className="auth-tabs">
            <Link to="/login" className="auth-tab active">
              Sign In
            </Link>
            <Link to="/register" className="auth-tab">
              Sign Up
            </Link>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="auth-form-group">
              <label>Username</label>
              <input
                type="text"
                className="auth-input"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="auth-form-group">
              <label>Password</label>
              <input
                type="password"
                className="auth-input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="auth-button">
              Sign In
            </button>
          </form>

          <p className="auth-footer-text">
            Don’t have an account? <Link to="/register">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;