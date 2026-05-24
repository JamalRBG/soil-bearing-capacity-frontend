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
      <header className="home-navbar">
        <div className="home-logo" onClick={() => navigate("/home")}>
          SoilBearingPro
        </div>

        <nav className="home-nav-links">
          <button onClick={() => navigate("/calculate")}>New Calculation</button>
          <button onClick={() => navigate("/history")}>History</button>
          <button onClick={() => {
            localStorage.removeItem("authToken");
            navigate("/login");
          }}>
            Logout
          </button>
        </nav>
      </header>

      <main className="home-main">
        <section className="home-hero">
          <p className="home-welcome">
            Welcome, {user ? user.username : "User"}
          </p>

          <h1>Soil Bearing Capacity Analysis</h1>

          <p className="home-description">
            A simple geotechnical tool for estimating soil bearing capacity
            using footing dimensions, soil properties, and layered soil
            conditions.
          </p>

          <div className="home-actions">
            <button
              className="home-primary-button"
              onClick={() => navigate("/calculate")}
            >
              Start New Calculation
            </button>

            <button
              className="home-secondary-button"
              onClick={() => navigate("/history")}
            >
              View History
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default HomePage;