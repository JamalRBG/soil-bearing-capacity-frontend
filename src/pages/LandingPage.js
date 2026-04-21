import React from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <div className="landing-container">

        {/* HERO SECTION */}
        <section className="landing-hero">
          <h1 className="landing-title">
            Soil Bearing Capacity Estimator
          </h1>

          <p className="landing-subtitle">
            A modern engineering tool to analyze soil bearing capacity using
            established geotechnical methods like Terzaghi, Meyerhof, Hansen, and Vesic.
          </p>

          <div className="landing-actions">
            <button
              className="primary-button"
              onClick={() => navigate("/register")}
            >
              Get Started
            </button>

            <button
              className="secondary-outline-button"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="landing-features">
          <div className="feature-card">
            <h3>Accurate Calculations</h3>
            <p>
              Compute soil bearing capacity using industry-standard methods
              with support for multiple footing types and layered soils.
            </p>
          </div>

          <div className="feature-card">
            <h3>Soil Layer Analysis</h3>
            <p>
              Model real-world conditions with multiple soil layers,
              including dry and saturated conditions.
            </p>
          </div>

          <div className="feature-card">
            <h3>Save & Track Results</h3>
            <p>
              Store previous calculations, review results, and track your
              engineering decisions over time.
            </p>
          </div>

          <div className="feature-card">
            <h3>Export Reports</h3>
            <p>
              Download professional PDF reports for documentation and
              project use.
            </p>
          </div>
        </section>

      </div>
    </div>
  );
}

export default LandingPage;