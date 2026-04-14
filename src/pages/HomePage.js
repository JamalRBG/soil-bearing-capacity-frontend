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

  if (loading) {
    return (
      <div className="home-loading">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="home-page">
      <div className="home-container">
        <section className="home-hero">
          <div>
            <h1 className="home-hero-title">
              Good Evening, {user ? user.username : "User"}!
            </h1>
            <p className="home-hero-subtitle">
              Welcome to your geotechnical analysis dashboard
            </p>
          </div>

          <div className="home-user-box">👤</div>
        </section>

        <section className="stats-section">
          <div className="stat-card">
            <div className="stat-icon">📄</div>
            <h3>Total Analyses</h3>
            <p className="stat-value">0</p>
            <p className="stat-note">Start your first calculation</p>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🛡️</div>
            <h3>Safe Sites</h3>
            <p className="stat-value">0</p>
            <p className="stat-note">No data yet</p>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📈</div>
            <h3>Avg. Safe Capacity</h3>
            <p className="stat-value">0</p>
            <p className="stat-note">No data available</p>
          </div>
        </section>

        <section className="quick-actions-section">
          <h2>Quick Actions</h2>

          <div className="quick-actions-grid">
            <div
              className="action-card action-card-primary"
              onClick={() => navigate("/calculate")}
            >
              <div className="action-icon">🧮</div>
              <div>
                <h3>New Calculation</h3>
                <p>Calculate soil bearing capacity for a new site analysis</p>
              </div>
              <span className="action-arrow">→</span>
            </div>

            <div
              className="action-card action-card-secondary"
              onClick={() => navigate("/history")}
            >
              <div className="action-icon">🕘</div>
              <div>
                <h3>View History</h3>
                <p>Access and review all your past calculations</p>
              </div>
              <span className="action-arrow">→</span>
            </div>
          </div>
        </section>

        <section className="empty-state-card">
          <div className="empty-state-icon">🧮</div>
          <h3>No Calculations Yet</h3>
          <p>
            Get started by performing your first soil bearing capacity analysis
          </p>
          <button onClick={() => navigate("/calculate")}>
            Start Calculator
          </button>
        </section>
      </div>
    </div>
  );
}

export default HomePage;