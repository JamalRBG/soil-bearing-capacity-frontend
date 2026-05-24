import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getCalculationDetails,
  downloadCalculationPdf,
} from "../services/historyService";
import "./CalculationDetail.css";

function CalculationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [calculation, setCalculation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const data = await getCalculationDetails(id);
        setCalculation(data);
      } catch (error) {
        alert("Failed to load calculation details.");
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="detail-page">
        <div className="detail-container">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  const isSafe =
    calculation.builtDecision?.toLowerCase().includes("safe");

  const handleDownloadPdf = async () => {
    try {
      await downloadCalculationPdf(id);
    } catch (error) {
      alert("Failed to download PDF.");
    }
  };

  return (
    <div className="detail-page">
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
      
      <div className="detail-container">
        {/* HEADER */}
        <div className="detail-header">
          <h1>Calculation Details</h1>
          <p>Full breakdown of your soil analysis</p>
        </div>

        {/* BASIC INFO */}
        <div className="detail-card">
          <h3>Project Information</h3>
          <p><strong>Location:</strong> {calculation.location}</p>
          <p><strong>Method:</strong> {calculation.method}</p>
          <p><strong>Footing Type:</strong> {calculation.footingType}</p>

          {calculation.width !== null && calculation.width !== undefined && (
            <p><strong>Width:</strong> {calculation.width} m</p>
          )}

          {calculation.length !== null && calculation.length !== undefined && (
            <p><strong>Length:</strong> {calculation.length} m</p>
          )}

          {calculation.diameter !== null && calculation.diameter !== undefined && (
            <p><strong>Diameter:</strong> {calculation.diameter} m</p>
          )}

          <p><strong>Depth:</strong> {calculation.depth} m</p>
          <p><strong>Safety Factor:</strong> {calculation.safetyFactor}</p>
          <p>
            <strong>Applied Pressure:</strong>{" "}
            {calculation.appliedFoundationPressure} kPa
          </p>
        </div>

        {/* RESULTS */}
        <div className="detail-card">
          <h3>Results</h3>

          <div className={`result-decision ${isSafe ? "safe" : "unsafe"}`}>
            {calculation.builtDecision}
          </div>

          <p>
            <strong>Ultimate Bearing Capacity:</strong>{" "}
            {calculation.ultimate_bearing_capacity} kPa
          </p>
          <p>
            <strong>Safe Bearing Capacity:</strong>{" "}
            {calculation.safe_bearing_capacity} kPa
          </p>

          <p>
            <strong>Nc:</strong>{" "}
            {calculation.Nc !== undefined && calculation.Nc !== null
            ? calculation.Nc : "N/A"}
          </p>

          <p>
            <strong>Nq:</strong>{" "}
            {calculation.Nq !== undefined && calculation.Nq !== null
            ? calculation.Nq : "N/A"}
          </p>

          <p>
            <strong>Nγ:</strong>{" "}
            {calculation.Ngamma !== undefined && calculation.Ngamma !== null
            ? calculation.Ngamma : "N/A"}
          </p>

          <p>
            <strong>Selected Critical Layer:</strong>{" "}
            {calculation.selected_layer_number ?? "N/A"}
          </p>
          <p>
            <strong>Recommended Founding Depth:</strong>{" "}
            {calculation.recommended_foundation_depth !== undefined &&
            calculation.recommended_foundation_depth !== null
              ? `${calculation.recommended_foundation_depth} m`
              : "N/A"}
          </p>
        </div>

        {/* SOIL LAYERS */}
        <div className="detail-card">
          <h3>Soil Layers</h3>

          {calculation.soil_layers && calculation.soil_layers.length > 0 ? (
            calculation.soil_layers.map((layer) => (
              <div key={layer.id || layer.layer_number} className="layer-item">
                <p><strong>Layer {layer.layer_number}</strong></p>
                <p>Depth: {layer.start_depth} m → {layer.end_depth} m</p>
                <p>γ: {layer.gamma} kN/m³</p>
                <p>c: {layer.cohesion} kPa</p>
                <p>φ: {layer.phi}°</p>
                <p>Unit Weight Type: {layer.unit_weight_type}</p>
              </div>
            ))
          ) : (
            <p>No soil layers available.</p>
          )}
        </div>

        {/* ACTIONS */}
        <div className="detail-actions">
          <button className="primary-button" onClick={handleDownloadPdf}>
            Download PDF
          </button>

          <button
            className="secondary-outline-button"
            onClick={() => navigate("/history")}
          >
            Back to History
          </button>
        </div>
      </div>
    </div>
  );
}

export default CalculationDetail;