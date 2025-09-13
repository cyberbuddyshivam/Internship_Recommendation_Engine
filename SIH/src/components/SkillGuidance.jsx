// src/components/SkillGuidance.jsx
import React from "react";
import { mockSkillPlan } from "../data/mockSkillData.js";
import "./SkillGuidance.css"; // We will create this file next

const SkillGuidance = ({ onBack }) => {
  return (
    <div className="guidance-container">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Your Personalized Skill Plan
        </h1>
        <button
          onClick={onBack}
          className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300 transition"
        >
          ← Back to Recommendations
        </button>
      </div>
      <p className="text-center text-lg text-gray-600 mb-8">
        Based on your profile, here are some key areas to focus on for future
        success.
      </p>
      <div className="skills-grid">
        {mockSkillPlan.map((guidance) => (
          <div key={guidance.skill} className="skill-card">
            <h3>{guidance.skill}</h3>
            <p className="skill-relevance">
              <strong>Why it's relevant:</strong> {guidance.relevance}
            </p>
            <p className="skill-description">{guidance.description}</p>
            <div className="resources-section">
              <h4>Learning Resources:</h4>
              <ul>
                {guidance.resources.map((resource) => (
                  <li key={resource.name}>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {resource.name} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillGuidance;
