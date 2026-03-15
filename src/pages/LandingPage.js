import React from 'react';
import { useNavigate } from 'react-router-dom';

function LandingPage() {
    const navigate = useNavigate();


    return (
        <div>
            <h1>Soil Bearing Capacity Estimator</h1>

            <p>
                A web-based engineering tool that helps civil engineers calculate
                soil bearing capacity using standard geotechnical methods.
            </p>

            <p>
                You can perform calculations, view previous calculations,
                and download reprts as PDF.
            </p>

            <button onClick={() => navigate('/register')}>Get Started</button>

            <button onClick={() => navigate('/login')}>Login</button>
        </div>

    );
}

export default LandingPage;
