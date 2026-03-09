import React , {useEffect, useState} from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getCalculationDetails, downloadCalculationPdf } from '../services/historyService';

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
        return <div>Loading...</div>;
    }

    const handleDownloadPdf = async () => {
        try {
            await downloadCalculationPdf(id);
        } catch (error) {
            alert("Failed to download PDF.");
        }
    };

    return (
        <div>
      <h1>Calculation Details</h1>

      <p><strong>Location:</strong> {calculation.location}</p>
      <p><strong>Method:</strong> {calculation.method}</p>
      <p><strong>Unit Weight (γ):</strong> {calculation.gamma}</p>
      <p><strong>Cohesion (c):</strong> {calculation.cohesion}</p>
      <p><strong>Friction Angle (φ):</strong> {calculation.phi}</p>

      <p><strong>Width:</strong> {calculation.width}</p>
      <p><strong>Depth:</strong> {calculation.depth}</p>

      <p><strong>Safety Factor:</strong> {calculation.safetyFactor}</p>

      <h3>Results</h3>
      <p><strong>Ultimate Bearing Capacity:</strong> {calculation.ultimate_bearing_capacity}</p>
      <p><strong>Safe Bearing Capacity:</strong> {calculation.safe_bearing_capacity}</p>
      
    
        <br />
      <button onClick={handleDownloadPdf}>
        Download PDF Report
      </button>
      
      <br />

      <button onClick={() => navigate("/history")}>
        Back to History </button>

    </div>
    );
}

export default CalculationDetail;