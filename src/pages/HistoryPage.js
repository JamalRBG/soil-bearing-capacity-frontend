import React, {useEffect, useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { getCalculationHistory,getCalculationDetails  } from '../services/historyService';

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
        getCalculationDetails(id).then((data) => {
            console.log("Fetched details:", data);
        });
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

                             {calc.location} - {calc.method} - {new Date(calc.created_at).toLocaleString()}
                            <button onClick={() => handleClick(calc.id)}>
                                View Details
                            </button>
                           
                        </li>
                    ))}
                </ul>
            )}

        </div>
    );
}

export default HistoryPage;