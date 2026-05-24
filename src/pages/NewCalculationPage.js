import { useState } from "react";
import { calculateBearingCapacity } from "../services/calculationService";
import { useNavigate } from "react-router-dom";
import FoundationSoilPreview from "../components/FoundationSoilPreview";
import "./NewCalculationPage.css";

function NewCalculationPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    location: "",
    width: "",
    depth: "",
    length: "",
    diameter: "",
    footingType: "",
    method: "",
    safetyFactor: "",
    appliedFoundationPressure: "",
    soil_layers: [
      {
        layer_number: 1,
        start_depth: "",
        end_depth: "",
        gamma: "",
        cohesion: "",
        phi: "",
        unit_weight_type: "",
      },
    ],
  });

  const isSquareFooting = formData.footingType === "square";
  const isRectangularFooting = formData.footingType === "rectangular";
  const isStripFooting = formData.footingType === "strip";
  const isCircularFooting = formData.footingType === "circular";
  const isMatFooting = formData.footingType === "mat_foundation";

  const squareDimensionsMatch =
    formData.width !== "" &&
    formData.length !== "" &&
    Number(formData.width) === Number(formData.length);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const updated = {
        ...prev,
        [name]: value,
      };

      if (name === "footingType") {
        if (value === "strip") {
          updated.length = "";
          updated.diameter = "";
        } else if (value === "circular") {
          updated.width = "";
          updated.length = "";
        } else if (
          value === "square" ||
          value === "rectangular" ||
          value === "mat_foundation"
        ) {
          updated.diameter = "";
        }
      }

      return updated;
    });
  };

  const handleLayerChange = (index, e) => {
    const { name, value } = e.target;

    const updatedLayers = [...formData.soil_layers];
    updatedLayers[index] = {
      ...updatedLayers[index],
      [name]: value,
    };

    setFormData((prev) => ({
      ...prev,
      soil_layers: updatedLayers,
    }));
  };

  const addSoilLayer = () => {
    if (formData.soil_layers.length >= 3) {
      alert("You can only add up to 3 soil layers.");
      return;
    }

    setFormData((prev) => ({
      ...prev,
      soil_layers: [
        ...prev.soil_layers,
        {
          layer_number: prev.soil_layers.length + 1,
          start_depth: "",
          end_depth: "",
          gamma: "",
          cohesion: "",
          phi: "",
          unit_weight_type: "",
        },
      ],
    }));
  };

  const removeSoilLayer = (index) => {
    const updatedLayers = formData.soil_layers
      .filter((_, i) => i !== index)
      .map((layer, i) => ({
        ...layer,
        layer_number: i + 1,
      }));

    setFormData((prev) => ({
      ...prev,
      soil_layers: updatedLayers,
    }));
  };

  const handleCalculate = async () => {
    try {
      const {
        location,
        width,
        depth,
        length,
        diameter,
        footingType,
        method,
        safetyFactor,
        appliedFoundationPressure,
        soil_layers,
      } = formData;

      if (
        location === "" ||
        depth === "" ||
        footingType === "" ||
        method === "" ||
        safetyFactor === "" ||
        appliedFoundationPressure === ""
      ) {
        alert("Please fill in all required fields.");
        return;
      }

      if (
        (isStripFooting ||
          isSquareFooting ||
          isRectangularFooting ||
          isMatFooting) &&
        width === ""
      ) {
        alert("Please enter the width.");
        return;
      }

      if (
        (isSquareFooting || isRectangularFooting || isMatFooting) &&
        length === ""
      ) {
        alert("Please enter the length.");
        return;
      }

      if (isCircularFooting && diameter === "") {
        alert("Please enter the diameter.");
        return;
      }

      if (isSquareFooting && Number(width) !== Number(length)) {
        alert("For square footing, width and length must be equal.");
        return;
      }

      if (soil_layers.length > 3) {
        alert("You can only add up to 3 soil layers.");
        return;
      }

      for (let layer of soil_layers) {
        if (
          layer.start_depth === "" ||
          layer.end_depth === "" ||
          layer.gamma === "" ||
          layer.cohesion === "" ||
          layer.phi === "" ||
          layer.unit_weight_type === ""
        ) {
          alert("Please fill in all soil layer fields.");
          return;
        }

        if (Number(layer.end_depth) <= Number(layer.start_depth)) {
          alert(
            `Layer ${layer.layer_number}: End depth must be greater than start depth.`
          );
          return;
        }
      }

      for (let i = 1; i < soil_layers.length; i++) {
        if (
          Number(soil_layers[i].start_depth) !==
          Number(soil_layers[i - 1].end_depth)
        ) {
          alert(
            `Layer ${soil_layers[i].layer_number} must start where Layer ${
              soil_layers[i].layer_number - 1
            } ends.`
          );
          return;
        }
      }

      const payload = {
        ...formData,
        width: width === "" ? null : Number(width),
        depth: Number(depth),
        length: length === "" ? null : Number(length),
        diameter: diameter === "" ? null : Number(diameter),
        safetyFactor: Number(safetyFactor),
        appliedFoundationPressure: Number(appliedFoundationPressure),
        soil_layers: soil_layers.map((layer) => ({
          ...layer,
          layer_number: Number(layer.layer_number),
          start_depth: Number(layer.start_depth),
          end_depth: Number(layer.end_depth),
          gamma: Number(layer.gamma),
          cohesion: Number(layer.cohesion),
          phi: Number(layer.phi),
        })),
      };

      console.log("Payload to be sent:", payload);

      const result = await calculateBearingCapacity(payload);
      navigate("/results", { state: result });
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="calculation-page">
      <header className="home-navbar">
          <div
            className="home-logo"
            onclick={() => navigate("/home")}
          >
            SoilBearingPro
          </div>

          <nav className="home-nav-links">
            <button onClick={() => navigate("/home")}>Home</button>
            <button onClick={() => navigate("/history")}>History</button>
            <button onClick={() => {
            localStorage.removeItem("authToken");
            navigate("/login");
          }}>
            Logout
          </button>
          </nav>

        </header>
      <div className="calculation-container">
        
        <section className="calculation-hero">
          <div>
            <h1 className="calculation-title">New Calculation</h1>
            <p className="calculation-subtitle">
              Enter the project, footing, and soil layer details for analysis
            </p>
            <p className="unit-note">
              Use SI units: length/depth in meters (m), unit weight in kN/m³,
              cohesion in kPa, friction angle in degrees (°), and applied
              pressure in kPa.
            </p>
          </div>
        </section>

        <section className="calculation-form-card">
          <div className="form-section">
            <h2 className="form-section-title">Project Information</h2>

            <div className="form-grid form-grid-one">
              <div className="form-group">
                <label className="form-label">Location</label>
                <input
                  className="form-input"
                  name="location"
                  placeholder="Enter project location"
                  value={formData.location}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2 className="form-section-title">Foundation Geometry</h2>

            <div className="form-grid form-grid-two">
              <div className="form-group">
                <label className="form-label">Footing Type</label>
                <select
                  className="form-input"
                  name="footingType"
                  value={formData.footingType}
                  onChange={handleChange}
                >
                  <option value="">Select footing type</option>
                  <option value="strip">Strip</option>
                  <option value="square">Square</option>
                  <option value="circular">Circular</option>
                  <option value="rectangular">Rectangular</option>
                  <option value="mat_foundation">Mat Foundation</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Depth (Df) [m]</label>
                <input
                  type="number"
                  className="form-input"
                  name="depth"
                  placeholder="Enter depth"
                  value={formData.depth}
                  onChange={handleChange}
                />
              </div>

              {(isStripFooting ||
                isSquareFooting ||
                isRectangularFooting ||
                isMatFooting) && (
                <div className="form-group">
                  <label className="form-label">Width (B) [m]</label>
                  <input
                    type="number"
                    className="form-input"
                    name="width"
                    placeholder="Enter width"
                    value={formData.width}
                    onChange={handleChange}
                  />
                </div>
              )}

              {(isSquareFooting || isRectangularFooting || isMatFooting) && (
                <div className="form-group">
                  <label className="form-label">Length (L) [m]</label>
                  <input
                    type="number"
                    className="form-input"
                    name="length"
                    placeholder="Enter length"
                    value={formData.length}
                    onChange={handleChange}
                  />
                </div>
              )}

              {isCircularFooting && (
                <div className="form-group">
                  <label className="form-label">Diameter (D) [m]</label>
                  <input
                    type="number"
                    className="form-input"
                    name="diameter"
                    placeholder="Enter diameter in meters"
                    value={formData.diameter}
                    onChange={handleChange}
                  />
                </div>
              )}
            </div>
          </div>

          {isSquareFooting && (
            <div
              className={`square-footing-note ${
                formData.width !== "" && formData.length !== ""
                  ? squareDimensionsMatch
                    ? "success"
                    : "warning"
                  : ""
              }`}
            >
              <strong>Square footing selected:</strong> Width (B) and length
              (L) must be equal.
              {formData.width !== "" && formData.length !== "" && (
                <span>
                  {" "}
                  Current values: B = {formData.width} m, L ={" "}
                  {formData.length} m.
                </span>
              )}
            </div>
          )}

          {isStripFooting && (
            <div className="footing-help-note">
              <strong>Strip footing selected:</strong> Only width and depth are
              required.
            </div>
          )}

          {isCircularFooting && (
            <div className="footing-help-note">
              <strong>Circular footing selected:</strong> Enter the diameter.
              Only diameter and depth are required.
            </div>
          )}

          <div className="form-section">
            <h2 className="form-section-title">Calculation Settings</h2>

            <div className="form-grid form-grid-three">
              <div className="form-group">
                <label className="form-label">Method</label>
                <select
                  className="form-input"
                  name="method"
                  value={formData.method}
                  onChange={handleChange}
                >
                  <option value="">Select method</option>
                  <option value="terzaghi">Terzaghi</option>
                  <option value="meyerhof">Meyerhof</option>
                  <option value="hansen">Hansen</option>
                  <option value="vesic">Vesic</option>
                  <option value="general_bearing_capacity">
                    General Bearing Capacity
                  </option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Safety Factor</label>
                <input
                  type="number"
                  className="form-input"
                  name="safetyFactor"
                  placeholder="Enter safety factor"
                  value={formData.safetyFactor}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  Applied Foundation Pressure [kPa]
                </label>
                <input
                  type="number"
                  className="form-input"
                  name="appliedFoundationPressure"
                  placeholder="Enter applied pressure"
                  value={formData.appliedFoundationPressure}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <div className="soil-layers-header">
              <h2 className="form-section-title">Soil Layers</h2>
              <p className="unit-note">
                You can add up to 3 layers. Each layer must connect to the next
                one, for example: 0–3 m, 3–7 m, 7–10 m.
              </p>
            </div>

            <div className="soil-layers-list">
              {formData.soil_layers.map((layer, index) => (
                <div key={index} className="soil-layer-card">
                  <div className="soil-layer-top">
                    <h3 className="soil-layer-title">
                      Layer {layer.layer_number}
                    </h3>

                    {formData.soil_layers.length > 1 && (
                      <button
                        type="button"
                        className="remove-layer-button"
                        onClick={() => removeSoilLayer(index)}
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="form-grid form-grid-layer">
                    <div className="form-group">
                      <label className="form-label">Start Depth [m]</label>
                      <input
                        type="number"
                        className="form-input"
                        name="start_depth"
                        placeholder="Enter start depth"
                        value={layer.start_depth}
                        onChange={(e) => handleLayerChange(index, e)}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">End Depth [m]</label>
                      <input
                        type="number"
                        className="form-input"
                        name="end_depth"
                        placeholder="Enter end depth"
                        value={layer.end_depth}
                        onChange={(e) => handleLayerChange(index, e)}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">
                        Unit Weight (γ) [kN/m³]
                      </label>
                      <input
                        type="number"
                        className="form-input"
                        name="gamma"
                        placeholder="Enter unit weight"
                        value={layer.gamma}
                        onChange={(e) => handleLayerChange(index, e)}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Cohesion (c) [kPa]</label>
                      <input
                        type="number"
                        className="form-input"
                        name="cohesion"
                        placeholder="Enter cohesion"
                        value={layer.cohesion}
                        onChange={(e) => handleLayerChange(index, e)}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">
                        Friction Angle (φ) [°]
                      </label>
                      <input
                        type="number"
                        className="form-input"
                        name="phi"
                        placeholder="Enter friction angle"
                        value={layer.phi}
                        onChange={(e) => handleLayerChange(index, e)}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Unit Weight Type</label>
                      <select
                        className="form-input"
                        name="unit_weight_type"
                        value={layer.unit_weight_type}
                        onChange={(e) => handleLayerChange(index, e)}
                      >
                        <option value="">Select unit weight type</option>
                        <option value="dry">Dry</option>
                        <option value="saturated">Saturated</option>
                        <option value="bulk">Bulk</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={addSoilLayer}
              disabled={formData.soil_layers.length >= 3}
            >
              Add Soil Layer
            </button>

            <button className="primary-button" onClick={handleCalculate}>
              Calculate
            </button>

            <button
              className="secondary-outline-button"
              onClick={() => navigate("/history")}
            >
              View History
            </button>
          </div>
        </section>

        <section className="preview-placeholder">
          <FoundationSoilPreview
            footingType={formData.footingType}
            width={formData.width}
            length={formData.length}
            depth={formData.depth}
            diameter={formData.diameter}
            soilLayers={formData.soil_layers}
          />
        </section>
      </div>
    </div>
  );
}

export default NewCalculationPage;