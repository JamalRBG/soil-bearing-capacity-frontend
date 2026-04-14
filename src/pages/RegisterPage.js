import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../services/authService";
import "./AuthPage.css";


function RegisterPage() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const userData = {
            username,
            email,
            password
        };

        try {
            await registerUser(userData);
            alert("Registration successful! Please log in.");
            navigate("/login");
        } catch (error) {
            alert("Registration failed. Please try again.");
            console.error("Registration Error:", error);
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
            <Link to="/login" className="auth-tab">
              Sign In
            </Link>
            <Link to="/register" className="auth-tab active">
              Sign Up
            </Link>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="auth-form-group">
              <label>Full Name</label>
              <input
                type="text"
                className="auth-input"
                placeholder="Enter your name"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="auth-form-group">
              <label>Email Address</label>
              <input
                type="email"
                className="auth-input"
                placeholder="engineer@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
              Create Account
            </button>
          </form>

          <p className="auth-footer-text">
            Already have an account? <Link to="/login">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );

    
    

}
export default RegisterPage;