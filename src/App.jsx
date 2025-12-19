import { Routes, Route } from "react-router-dom";
import { useSettings } from "./context/SettingsContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";

const AppContent = () => {
  const { theme } = useSettings();

  return (
    <div className={`app-container ${theme}`}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
};

export default AppContent;
