// src/App.jsx

import React, { useState } from "react"; // Import useState
import LandingPage from "./pages/LandingPage";
// import OnboardingPage from './pages/OnboardingPage'; // Will be created next
import "./App.css"; // General app styles, currently empty

function App() {
  const [currentPage, setCurrentPage] = useState("landing"); // State to manage current view

  const handleStartClick = () => {
    setCurrentPage("onboarding"); // When button is clicked, change page
  };

  return (
    <div className="App">
      {currentPage === "landing" && (
        <LandingPage onStartClick={handleStartClick} />
      )}
      {/* {currentPage === 'onboarding' && <OnboardingPage />} */}
      {/* Other pages will go here based on currentPage state */}
    </div>
  );
}

export default App;
