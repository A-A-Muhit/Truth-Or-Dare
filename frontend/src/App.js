import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import LandingPage from "./pages/LandingPage";
import ModeSelection from "./pages/ModeSelection";
import FourBoysGame from "./pages/FourBoysGame";
import TwoByTwoGame from "./pages/TwoByTwoGame";
import AdminPanel from "./pages/AdminPanel";
import { initializeGameData } from "./utils/gameData";
import "./App.css";

function App() {
  useEffect(() => {
    // Initialize game data on first load
    initializeGameData();
  }, []);

  return (
    <div className="App min-h-screen bg-background">
      {/* Fog overlay effect */}
      <div className="fog-overlay" />
      
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/mode-selection" element={<ModeSelection />} />
          <Route path="/4boys" element={<FourBoysGame />} />
          <Route path="/2b2g" element={<TwoByTwoGame />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </BrowserRouter>
      
      <Toaster position="top-center" theme="dark" />
    </div>
  );
}

export default App;
