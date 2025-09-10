// src/components/SkillGuidance.jsx
import React from "react";
import { mockSkillPlan } from "../assets/MockSkills.js";

const SkillGuidance = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-8 font-sans">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Your Personalized Skill Plan
        </h1>
      </div>

      {/* Subtitle */}
      <p className="text-center text-lg text-gray-600 mb-8">
        Based on your profile, here are some key areas to focus on for future
        success.
      </p>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {mockSkillPlan.map((guidance) => (
          <div
            key={guidance.skill}
            className="bg-white border border-gray-200 rounded-xl p-6 shadow-md hover:shadow-lg transition duration-300"
          >
            {/* Skill Title */}
            <h3 className="text-2xl font-semibold text-blue-900 mb-2">
              {guidance.skill}
            </h3>

            {/* Relevance */}
            <p className="italic text-gray-500 mb-4">
              <strong className="font-semibold">Why it's relevant:</strong>{" "}
              {guidance.relevance}
            </p>

            {/* Description */}
            <p className="text-gray-700 leading-relaxed mb-6">
              {guidance.description}
            </p>

            {/* Resources */}
            <div className="mt-4 border-t border-gray-200 pt-5">
              <h4 className="text-lg font-semibold text-gray-700 mb-4">
                Learning Resources:
              </h4>
              <ul className="space-y-3">
                {guidance.resources.map((resource) => (
                  <li key={resource.name}>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block px-4 py-3 bg-gray-50 rounded-lg text-blue-600 font-semibold hover:bg-indigo-50 transition"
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
