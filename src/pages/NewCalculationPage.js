import { useState } from "react";
import { calculateBearingCapacity } from "../services/calculationService";
import { useNavigate } from "react-router-dom";

function NewCalculationPage() {
   const navigate = useNavigate();

    const [formData, setFormData] = useState({
    location: "",
    width: "",
    depth: "",
    length: "",
    footingType: "",
    method: "",
    safetyFactor: "",
    appliedFoundationPressure: "",
    soil_layers: [
        {
          layerName: "",
          start_depth: "",
          end_depth: "",
          gamma: "",
          cohesion: "",
          phi: "",
          soil_condition: "",
      },
    ],
    
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };


  const handleLayerChange = (index, e) => {
    const { name, value } = e.target;
    
    const updatedLayers = [...formData.soil_layers];
    updatedLayers[index] = {
      ...updatedLayers[index],
      [name]: value,
    };

    setFormData(prev => ({
      ...prev,
      soil_layers: updatedLayers,
    }));
  };

  const addSoilLayer = () => {
    setFormData(prev => ({
      ...prev,
      soil_layers: [
        ...prev.soil_layers, {
          layer_name: prev.soil_layers.length + 1,
          start_depth: "",
          end_depth: "",
          gamma: "",
          cohesion: "",
          phi: "",
          soil_condition: "",
        }
      ],
    }));
  };

  const removeSoilLayer = (index) => {
    const updatedLayers = formData.soil_layers
      .filter((_, i) => i !== index)
      .map((layer, i) => ({
        ...layer,
        layer_name: i + 1
      }));
    
    setFormData(prev => ({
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
        footingType,
        method,
        safetyFactor,
        appliedFoundationPressure,
        soil_layers,
      } = formData;

      if (
        location === "" ||
        width === "" ||
        depth === "" ||
        length === "" ||
        footingType === "" ||
        method === "" ||
        safetyFactor === "" ||
        appliedFoundationPressure === ""
      ) {
        alert("Please fill in all required fields.");
        return;
      }

      for (let layer of soil_layers) {
        if (
          layer.start_depth === "" ||
          layer.end_depth === "" ||
          layer.gamma === "" ||
          layer.cohesion === "" ||
          layer.phi === "" ||
          layer.soil_condition === ""
        ) {
          alert("Please fill in all soil layer fields.");
          return;
        }
      }

      const payload = {
        ...formData,
        width: Number(formData.width),
        depth: Number(formData.depth),
        length: Number(formData.length),
        safetyFactor: Number(formData.safetyFactor),
        appliedFoundationPressure: Number(formData.appliedFoundationPressure),
        soil_layers: formData.soil_layers.map(layer => ({
          ...layer,
          start_depth: Number(layer.start_depth),
          end_depth: Number(layer.end_depth),
          gamma: Number(layer.gamma),
          cohesion: Number(layer.cohesion),
          phi: Number(layer.phi)
        })),
      };

      const result = await calculateBearingCapacity(payload);
      navigate("/results", { state: result });
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };
      

  return (
    <div>
      <h1>Soil Bearing Capacity Calculator</h1>

      <h2>Project Information</h2>
      <input name="location" placeholder="Location"  value={formData.location} onChange={handleChange} />

      <h2>Soil Parameters</h2>
      <input name="gamma" placeholder="Unit Weight (γ)" value={formData.gamma} onChange={handleChange} />
      <input name="cohesion" placeholder="Cohesion (c)" value={formData.cohesion} onChange={handleChange} />
      <input name="phi" placeholder="Friction Angle (φ)" value={formData.phi} onChange={handleChange} />
      <select name="soilCondition" value={formData.soilCondition} onChange={handleChange}>
        <option value="">Select Soil Condition</option>
        <option value="dry">Dry</option>
        <option value="saturated">Saturated</option>
      </select>

      <h2>Foundation Geometry</h2>
      <input name="width" placeholder="Width (B)" value={formData.width} onChange={handleChange} />
      <input name="depth" placeholder="Depth (Df)" value={formData.depth} onChange={handleChange} />
      <input name="length" placeholder="Length (L)" value={formData.length} onChange={handleChange} />

      <select name="footingType" value={formData.footingType} onChange={handleChange}>
        <option value="">Select Footing Type</option>
        <option value="strip">Strip</option>
        <option value="square">Square</option>
        <option value="circular">Circular</option>
        <option value="rectangular">Rectangular</option>
      </select>

      <h2>Calculation Settings</h2>
      <select name="method" value={formData.method} onChange={handleChange}>

        <option value="">Select Method</option>
        <option value="terzaghi">Terzaghi</option>
        <option value="meyerhof">Meyerhof</option>
        <option value="hansen">Hansen</option>
        <option value="vesic">Vesic</option>
      </select>

      <input name="safetyFactor" placeholder="Safety Factor" value={formData.safetyFactor} onChange={handleChange} />
      <input name="appliedFoundationPressure" placeholder="Applied Foundation Pressure" value={formData.appliedFoundationPressure} onChange={handleChange} />

      <h2>Soil Layers</h2>

      {formData.soil_layers.map((layer, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "10px",
          }}
        >
          <input name="start_depth" placeholder="Start Depth" value={layer.start_depth} onChange={handleLayerChange} />
          <input name="end_depth" placeholder="End Depth" value={layer.end_depth} onChange={handleLayerChange} />
          <input name="gamma" placeholder="Unit Weight (γ)" value={layer.gamma} onChange={handleLayerChange} />
          <input name="cohesion" placeholder="Cohesion (c)" value={layer.cohesion} onChange={handleLayerChange} />
          <input name="phi" placeholder="Friction Angle (φ)" value={layer.phi} onChange={handleLayerChange} />

          <select name="soil_condition" value={layer.soil_condition} onChange={handleLayerChange}>
            <option value="">Select Soil Condition</option>
            <option value="dry">Dry</option>
            <option value="saturated">Saturated</option>
          </select>

          {formData.soil_layers.length > 1 && (
            <div>
              <br />
              <button type="button" onClick={() => removeSoilLayer(index)}>
                Remove Layer
              </button>
            </div>
          )}
        </div>
      ))}

      <button type="button" onClick={addSoilLayer}>
        Add Soil Layer
      </button>

      <br /> <br />

      <button onClick={handleCalculate}>Calculate</button>
      <button onClick={() => navigate("/history")}>View History</button>
    </div>
  );
}

export default NewCalculationPage;
