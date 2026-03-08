import React , {useEffect, useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { getCalculationDetails } from '../services/historyService';

function CalculationDetail({ calculationId }) {
    const navigate = useNavigate();
    const [calculation, setCalculation] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const data = await getCalculationDetails(calculationId);
                setCalculation(data);
            } catch (error) {
                alert("Failed to load calculation details.");
            } finally {
                setLoading(false);
            }
        };
        fetchDetails();
    }, [calculationId]);

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h1>Calculation Details</h1>
            {calculation && (
                <div>
                    <p><strong>Location:</strong> {calculation.location}</p>
                    <p><strong>Method:</strong> {calculation.method}</p>
                    <p><strong>Created At:</strong> {new Date(calculation.created_at).toLocaleString()}</p>
                </div>
            )}
        </div>
    );
}

export default CalculationDetail;