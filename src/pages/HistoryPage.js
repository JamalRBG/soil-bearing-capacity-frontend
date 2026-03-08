import React, {useEffect, useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { getCalculationHistory } from '../services/historyService';

function HistoryPage() {
    const navigate = useNavigate();

    const [calculations, setCalculations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const data = await getCalculationHistory();
                console.log("Fetched history:", data);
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
        return <div>Loading...</div>;
    }

 
    

    return (
        <div>
            <h1>History Page</h1>
            {calculations.length === 0 ? (
                <p>No calculations found.</p>
            ) : (
                <ul>
                    {calculations.map((calc) => (
                        <li key={calc.id}>
                            <button onClick={() => handleClick(calc.id)}>
                                View Details
                            </button>
                            <strong>{calc.location}</strong> - {calc.method}
                        </li>
                    ))}
                </ul>
            )}

        </div>
    );
}

export default HistoryPage;