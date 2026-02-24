import { useLocation, useNavigation } from "react-router-dom";

function ResultsPage() {
    const location = useLocation();
    const navigation = useNavigation();

    const resultData = location.state;

    if (!resultData) {
        return (
            <div>
                <h2>No Results Available</h2>
                <button onClick={() => navigation(-1)}>Go Back</button>
                {/* <button onClick={() => navigation('/')}>Go to Home</button> */}
            </div>
        );
    }

    return (
        <div>
            <h1>Calculation Results</h1>

            <h3>Ultimate Bearing Capacity:</h3>
            <p>{resultData.ultimateBearingCapacity} kPa</p>

            <h3>Safe Bearing Capacity:</h3>
            <p>{resultData.safeBearingCapacity} kPa</p>

            <br />
            <button onClick={() => navigation('/')}>New Calculation</button>
        </div>
    
    );
}
export default ResultsPage;

