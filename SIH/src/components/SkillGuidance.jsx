import React from "react";
import  Trans  from "./Trans";
import "./SkillGuidance.css"; 

const SkillGuidance = ({ skillPlanData, onBack }) => {
  const isValidData = Array.isArray(skillPlanData) && skillPlanData.length > 0;

  return (
    <div className="guidance-container max-w-4xl mx-auto my-10 p-5">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          <Trans>Your Personalized Skill Plan</Trans>
        </h1>
        <button
          onClick={onBack}
          className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300 transition"
        >
          ← <Trans>Back to Recommendations</Trans>
        </button>
      </div>
      <p className="text-center text-lg text-gray-600 mb-8">
        <Trans>
          Based on your profile, here are some key areas to focus on for future success.
        </Trans>
      </p>
      <div className="skills-grid grid grid-cols-1 md:grid-cols-2 gap-6">
        {isValidData ? (
          skillPlanData.map((guidance) => (
            <div key={guidance.skill} className="skill-card border rounded-lg p-5 shadow-sm">
              <h3 className="text-xl font-bold mb-2">{guidance.skill}</h3>
              <p className="skill-relevance text-gray-700 mb-3">
                <strong><Trans>Why it's relevant:</Trans></strong> {guidance.relevance}
              </p>
              {guidance.resources && guidance.resources.length > 0 && (
                <div className="resources-section mt-4">
                  <h4 className="font-semibold">
                    <Trans>Learning Resources:</Trans>
                  </h4>
                  <ul className="list-disc list-inside">
                    {guidance.resources.map((resource) => (
                      <li key={resource.name}>
                        <a
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          {resource.name} ↗
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            <Trans>No skill suggestions to display.</Trans>
          </p>
        )}
      </div>
    </div>
  );
};

export default SkillGuidance;
