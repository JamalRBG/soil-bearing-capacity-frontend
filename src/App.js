import { BrowserRouter, Routes, Route } from "react-router-dom";
import NewCalculationPage from "./pages/NewCalculationPage";
import ResultsPage from "./pages/ResultsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<NewCalculationPage />} />
        <Route path="/results" element={<ResultsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;