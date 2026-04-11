import { useState } from "react";
import { calculateBearingCapacity } from "../services/calculationService";
import { useNavigate } from "react-router-dom";

function NewCalculationPage() {
   const navigate = useNavigate();

    const [formData, setFormData] = useState({
    location: "",
    gamma: "",
    cohesion: "",
    phi: "",
    width: "",
    depth: "",
    length: "",
    footingType: "",
    method: "",
    safetyFactor: "",
    soilCondition: "",
    appliedFoundationPressure: "",
    
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

    const handleCalculate = async () => {
        try {
            for (let key in formData) {
                if (formData[key] === "") {
                    alert("Please fill all fields");
                    return;
                }
            }
        
          const result = await calculateBearingCapacity(formData);
           navigate("/results", { state: result });

            
        } catch (error) {
            alert("Something went wrong.");
        }
    };


  return (
    <div>
      <h1>Soil Bearing Capacity Calculator</h1>
      <h2>Project Information</h2>
      <input name="location" placeholder="Location" onChange={handleChange} />

      <h2>Soil Parameters</h2>
      <input name="gamma" placeholder="Unit Weight (γ)" onChange={handleChange} />
      <input name="cohesion" placeholder="Cohesion (c)" onChange={handleChange} />
      <input name="phi" placeholder="Friction Angle (φ)" onChange={handleChange} />
      <select name="soilCondition" onChange={handleChange}>
        <option value="">Select Soil Condition</option>
        <option value="dry">Dry</option>
        <option value="saturated">Saturated</option>
      </select>

      <h2>Foundation Geometry</h2>
      <input name="width" placeholder="Width (B)" onChange={handleChange} />
      <input name="depth" placeholder="Depth (Df)" onChange={handleChange} />
      <input name="length" placeholder="Length (L)" onChange={handleChange} />

      <select name="footingType" onChange={handleChange}>
        <option value="">Select Footing Type</option>
        <option value="strip">Strip</option>
        <option value="square">Square</option>
        <option value="circular">Circular</option>
        <option value="rectangular">Rectangular</option>
      </select>

      <h2>Calculation Settings</h2>
      <select name="method" onChange={handleChange}>
        <option value="">Select Method</option>
        <option value="terzaghi">Terzaghi</option>
        <option value="meyerhof">Meyerhof</option>
        <option value="hansen">Hansen</option>
        <option value="vesic">Vesic</option>
      </select>

      <input name="safetyFactor" placeholder="Safety Factor" onChange={handleChange} />
      <input name="appliedFoundationPressure" placeholder="Applied Foundation Pressure" onChange={handleChange} />

      <br /><br />
      <button onClick={handleCalculate}>Calculate</button>
      <button onClick={() => navigate("/history")}>View History</button>
    </div>
  );
}

export default NewCalculationPage;
