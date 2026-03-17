import React from 'react';
import { useNavigate } from 'react-router-dom';

function HomePage() {
    const navigate = useNavigate();

    return (
        <div>
            <h1>Home Page</h1>
            <p>Welcome to the soil Bearing Estimator.</p>
            <p>Choose what you want to do</p>

            <button onClick={() => navigate('/calculate')}>New Calculation</button>
            <button onClick={() => navigate('/history')}>View History</button>
        </div>
    );
}

export default HomePage;