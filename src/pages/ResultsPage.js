import { useLocation, useNavigate } from "react-router-dom";

function ResultsPage() {
    const location = useLocation();
    const navigate = useNavigate();

    const resultData = location.state;

    if (!resultData) {
        return (
            <div>
                <h2>No Results Available</h2>
                <button onClick={() => navigate(-1)}>Go Back</button>
                {/* <button onClick={() => navigation('/')}>Go to Home</button> */}
            </div>
        );
    }

    return (
        <div>
            <h1>Calculation Results</h1>

            <h3>Ultimate Bearing Capacity:</h3>
            <p>{resultData.ultimate_bearing_capacity} kPa</p>

            <h3>Safe Bearing Capacity:</h3>
            <p>{resultData.safe_bearing_capacity} kPa</p>

            <h3>Build Decision:</h3>
            <p>{resultData.build_decision} kPa</p>


            <br />
            <button onClick={() => navigate('/')}>New Calculation</button>
        </div>
    
    );
}
export default ResultsPage;

