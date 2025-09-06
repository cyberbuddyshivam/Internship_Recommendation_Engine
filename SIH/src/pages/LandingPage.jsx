// src/pages/LandingPage.jsx

import React from "react";
import "./LandingPage.css";
import pmModiImage from "../assets/pm_modi.png"; // Make sure this path is correct
// import indianFlagBg from '../assets/indian_flag_bg.png'; // Not directly imported here, handled in CSS

const LandingPage = ({ onStartClick }) => {
  return (
    <div className="landing-container">
      <div className="hero-section">
        <div className="hero-content">
          <h1>
            Confused about which internship <br /> is right for you?
          </h1>
          <h2>
            We make it simple for you with personalized AI recommendations.
          </h2>
          <button className="hero-button" onClick={onStartClick}>
            Find the Right Fit →
          </button>
        </div>
        <div className="hero-image-container">
          <img
            src={pmModiImage}
            alt="Prime Minister Narendra Modi"
            className="pm-modi-img"
          />
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
