import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from "react";
import { getCurrentUser } from "../services/authService";

function HomePage() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const data = await getCurrentUser();
                setUser(data);
            } catch (error) {
                console.error("Failed to fetch user");
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    if (loading) {
        return <div> <p>Loading...</p> </div>;
    }
    

    return (
        <div>
            <h1>Home Page</h1>

            { user && <p>Welcome, {user.username}!</p> }
            <p>Welcome to the soil Bearing Estimator.</p>
            <p>Choose what you want to do</p>

            <button onClick={() => navigate('/calculate')}>New Calculation</button>
            <button onClick={() => navigate('/history')}>View History</button>
        </div>
    );
}

export default HomePage;