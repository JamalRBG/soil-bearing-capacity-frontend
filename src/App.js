import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import NewCalculationPage from "./pages/NewCalculationPage";
import ResultsPage from "./pages/ResultsPage";
import HistoryPage from "./pages/HistoryPage";
import CalculationDetail from "./pages/CalculationDetail";
import LandingPage from "./pages/LandingPage";
import HomePage from "./pages/HomePage";
import Navbar from "./components/Navbar";

function AppContent() {

  const location = useLocation();

  const hideNavbarRoutes = ["/", "/login", "/register", "/home", "/calculate", "/history","/results"];
  
  const shouldHideNavbar = hideNavbarRoutes.includes(location.pathname) || location.pathname.startsWith("/history/");

  const shouldShowNavbar = !shouldHideNavbar;
  return (
    <>
      {shouldShowNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/calculate" element={<NewCalculationPage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/history/:id" element={<CalculationDetail />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;