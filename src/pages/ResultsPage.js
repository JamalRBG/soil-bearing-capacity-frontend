import { useLocation, useNavigate } from "react-router-dom";
import "./ResultsPage.css";

function ResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const resultData = location.state;

  if (!resultData) {
    return (
      <div className="results-page">
        <div className="results-container">
          <h2>No Results Available</h2>
          <button onClick={() => navigate(-1)}>Go Back</button>
        </div>
      </div>
    );
  }

  const isSafe = resultData.builtDecision === "Safe to build";

  const handleViewDetails = (id) => {
    navigate(`/history/${id}`);
  };

  return (
    <div className="results-page">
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
            <button onClick={() => navigate("/history")}>History</button>
            <button onClick={() => {
            localStorage.removeItem("authToken");
            navigate("/login");
          }}>
            Logout
          </button>
          </nav>

        </header>
      <div className="results-container">

        {/* HEADER */}
        <div className="results-header">
          <h1>Calculation Results</h1>
          <p>Review the output of your soil analysis</p>
        </div>

        {/* DECISION */}
        <div className={`result-decision ${isSafe ? "safe" : "unsafe"}`}>
          {resultData.builtDecision}
        </div>

        {/* RESULTS LIST */}
        <div className="results-list">

          <div className="result-item">
            <span>Ultimate Bearing Capacity</span>
            <strong>{resultData.ultimate_bearing_capacity} kPa</strong>
          </div>

          <div className="result-item">
            <span>Safe Bearing Capacity</span>
            <strong>{resultData.safe_bearing_capacity} kPa</strong>
          </div>

          <div className="result-item">
            <span>Selected Critical Layer</span>
            <strong>{resultData.selected_layer_number ?? "N/A"}</strong>
          </div>

          <div className="result-item">
            <span>Recommended Founding Depth</span>
            <strong>
              {resultData.recommended_foundation_depth !== undefined
                ? `${resultData.recommended_foundation_depth} m`
                : "N/A"}
            </strong>
          </div>

        </div>

        {/* ACTIONS */}
        <div className="results-actions">
          <button
            className="primary-button"
            onClick={() => navigate("/calculate")}
          >
            New Calculation
          </button>

          <button
            className="secondary-outline-button"
            onClick={() => navigate("/history")}
          >
            View History
          </button>

          <button
            className="secondary-outline-button"
            onClick={() => handleViewDetails(resultData.id)}
          >
            View Detailed Results
          </button>
        </div>

      </div>
    </div>
  );
}

export default ResultsPage;