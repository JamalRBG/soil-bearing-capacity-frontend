import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser } from "../services/authService";
import "./HomePage.css";

function HomePage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await getCurrentUser();
        setUser(data);
      } catch (error) {
        console.error("Failed to fetch user");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  if (loading) {
    return (
      <div className="home-loading">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="home-page">
      <section className="home-hero-section">
        <div className="home-container">
          <div className="home-hero">
            <div className="home-hero-text">
              <h1 className="home-hero-title">
                {getGreeting()}, {user ? user.username : "User"}!
              </h1>
              <p className="home-hero-subtitle">
                Welcome to your geotechnical analysis dashboard
              </p>
            </div>

            <div className="home-user-box">👤</div>
          </div>
        </div>
      </section>

      <div className="home-container">
        <section className="stats-section">
          <div className="stat-card">
            <div className="stat-card-top">
              <div className="stat-icon stat-icon-blue">📄</div>
              <span className="stat-top-mark stat-top-mark-green">↗</span>
            </div>
            <p className="stat-label">Total Analyses</p>
            <p className="stat-value stat-value-blue">0</p>
            <p className="stat-note">Start your first calculation</p>
          </div>

          <div className="stat-card">
            <div className="stat-card-top">
              <div className="stat-icon stat-icon-green">🛡</div>
              <span className="stat-top-mark stat-top-mark-green">📊</span>
            </div>
            <p className="stat-label">Safe Sites</p>
            <p className="stat-value stat-value-green">0</p>
            <p className="stat-note">No data yet</p>
          </div>

          <div className="stat-card">
            <div className="stat-card-top">
              <div className="stat-icon stat-icon-blue">📈</div>
              <span className="stat-top-mark stat-top-mark-blue">🧮</span>
            </div>
            <p className="stat-label">Avg. Safe Capacity</p>
            <p className="stat-value stat-value-blue">0</p>
            <p className="stat-note stat-note-mono">No data available</p>
          </div>
        </section>

        <section className="quick-actions-section">
          <h2 className="section-title">Quick Actions</h2>

          <div className="quick-actions-grid">
            <div
              className="action-card action-card-primary"
              onClick={() => navigate("/calculate")}
            >
              <div className="action-card-top">
                <div className="action-icon action-icon-primary">🧮</div>
                <span className="action-arrow action-arrow-primary">→</span>
              </div>

              <h3 className="action-title">New Calculation</h3>
              <p className="action-description">
                Calculate soil bearing capacity for a new site analysis
              </p>
            </div>

            <div
              className="action-card action-card-secondary"
              onClick={() => navigate("/history")}
            >
              <div className="action-card-top">
                <div className="action-icon action-icon-secondary">🕘</div>
                <span className="action-arrow action-arrow-secondary">→</span>
              </div>

              <h3 className="action-title secondary-text">View History</h3>
              <p className="action-description action-description-secondary">
                Access and review all your past calculations
              </p>
            </div>
          </div>
        </section>

        <section className="empty-state-card">
          <div className="empty-state-icon">🧮</div>
          <h3 className="empty-state-title">No Calculations Yet</h3>
          <p className="empty-state-text">
            Get started by performing your first soil bearing capacity analysis
          </p>
          <button
            className="empty-state-button"
            onClick={() => navigate("/calculate")}
          >
            🧮 Start Calculator
          </button>
        </section>
      </div>
    </div>
  );
}

export default HomePage;