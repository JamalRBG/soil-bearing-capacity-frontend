import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCalculationHistory } from "../services/historyService";
import "./HistoryPage.css";

function HistoryPage() {
  const navigate = useNavigate();

  const [calculations, setCalculations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const data = await getCalculationHistory();
        setCalculations(data);
      } catch (error) {
        alert("Failed to load calculation history.");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const handleClick = (id) => {
    navigate(`/history/${id}`);
  };

  if (loading) {
    return (
      <div className="history-page">
        <div className="history-container">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="history-page">
      <header className="home-navbar">
          <div
            className="home-logo"
            onclick={() => navigate("/home")}
          >
            SoilBearingPro
          </div>

          <nav className="home-nav-links">
          <button onClick={() => navigate("/home")}>Home</button>
          <button onClick={() => navigate("/calculate")}>New Calculation</button>
          <button onClick={() => {
            localStorage.removeItem("authToken");
            navigate("/login");
          }}>
            Logout
          </button>
          </nav>

        </header>
      <div className="history-container">

        {/* HEADER */}
        <div className="history-header">
          <h1>Calculation History</h1>
          <p>View and manage your previous analyses</p>
        </div>

        {/* EMPTY STATE */}
        {calculations.length === 0 ? (
          <div className="history-empty">
            <p>No calculations found.</p>
            <button onClick={() => navigate("/calculate")}>
              Start New Calculation
            </button>
          </div>
        ) : (
          <div className="history-list">
            {calculations.map((calc) => (
              <div key={calc.id} className="history-item">

                <div className="history-info">
                  <p className="history-location">{calc.location}</p>
                  <p className="history-meta">
                    {calc.method} •{" "}
                    {new Date(calc.created_at).toLocaleString()}
                  </p>
                </div>

                <button
                  className="history-button"
                  onClick={() => handleClick(calc.id)}
                >
                  View
                </button>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default HistoryPage;