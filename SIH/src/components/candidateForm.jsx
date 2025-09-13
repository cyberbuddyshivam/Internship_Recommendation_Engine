import React, { useState, useEffect } from "react";
import Select from "react-select";
import SkillGuidance from "./SkillGuidance"; // Import the new component

// --- Custom Hook for Media Query ---
const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) setMatches(media.matches);
    const listener = () => setMatches(media.matches);
    window.addEventListener("resize", listener);
    return () => window.removeEventListener("resize", listener);
  }, [matches, query]);
  return matches;
};

// --- Dropdown Options ---
const skillsSet = new Set([
  ".NET", "AJAX", "ASP.NET", "Account Management", "Accounting",
  "Adobe Illustrator", "Adobe Photoshop", "Aerospace Engineering", "Algorithms",
  "Amazon Web Services (AWS)", "Android", "Angular", "Animation", "AutoCAD",
  "Blockchain", "Bootstrap", "Business Development", "C++ Programming", "CSS",
  "Chemical Engineering", "Civil Engineering", "Cloud Computing", "Content Marketing",
  "Cybersecurity", "Data Science", "Data Structures", "DevOps", "Digital Marketing",
  "Django", "Docker", "Electrical Engineering", "Express.js", "Figma",
  "Financial Modeling", "Firebase", "Flask", "Flutter", "GitHub", "Go",
  "Google Analytics", "Graphic Design", "HTML", "Human Resources", "Java",
  "JavaScript", "Kotlin", "Kubernetes", "Machine Learning", "MongoDB", "MySQL",
  "Node.js", "PHP", "Python", "React", "React Native", "SQL",
  "Social Media Marketing", "Software Testing", "SolidWorks", "Spring MVC",
  "UI/UX Design", "Vue Js", "WordPress",
]);
const sectorsSet = new Set([
  "aerospace", "architecture", "biotechnology", "business development",
  "content & media", "data & ai", "education", "engineering (core)",
  "environmental science", "finance", "graphic & ui/ux design", "healthcare",
  "human resources", "it & software", "legal", "marketing", "operations", "sales",
]);
const locationsSet = new Set([
  "Ahmedabad", "Bangalore", "Chandigarh", "Chennai", "Delhi", "Gurgaon",
  "Hyderabad", "Indore", "Jaipur", "Kolkata", "Lucknow", "Mohali", "Mumbai",
  "Nagpur", "Noida", "Pan India", "Pune", "Remote", "Work From Home",
]);

const formatOptions = (set) =>
  Array.from(set)
    .filter((item) => item)
    .sort()
    .map((item) => ({ value: item, label: item }));

const skillsOptions = formatOptions(skillsSet);
const sectorOptions = formatOptions(sectorsSet);
const locationOptions = formatOptions(locationsSet);

// --- Reusable Field Components ---
const PersonalFields = ({ formData, handleChange }) => (
  <>
    <div>
      <label className="block font-medium mb-1">Full Name</label>
      <input
        type="text"
        name="name"
        placeholder="Enter your full name"
        value={formData.name}
        onChange={handleChange}
        required
        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
      />
    </div>
    <div>
      <label className="block font-medium mb-1">Email</label>
      <input
        type="email"
        name="email"
        placeholder="you@example.com"
        value={formData.email}
        onChange={handleChange}
        required
        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
      />
    </div>
    <div>
      <label className="block font-medium mb-1">Aadhaar Number</label>
      <input
        type="text"
        name="aadhaar"
        placeholder="12-digit number"
        value={formData.aadhaar}
        onChange={handleChange}
        maxLength="12"
        pattern="\d{12}"
        required
        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
      />
    </div>
    <div>
      <label className="block font-medium mb-1">Highest Education</label>
      <input
        type="text"
        name="education"
        placeholder="e.g. B.Tech in CS, MBA in Finance"
        value={formData.education}
        onChange={handleChange}
        required
        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
      />
    </div>
  </>
);

const ProfessionalFields = ({ formData, handleSelectChange }) => (
  <>
    <div>
      <label className="block font-medium mb-1">Skills</label>
      <Select
        isMulti
        options={skillsOptions}
        value={skillsOptions.filter((option) =>
          formData.skills.includes(option.value)
        )}
        onChange={(selected) => handleSelectChange("skills", selected)}
        placeholder="Select your skills..."
      />
    </div>
    <div>
      <label className="block font-medium mb-1">Preferred Sector</label>
      <Select
        options={sectorOptions}
        value={sectorOptions.find((option) => option.value === formData.sector)}
        onChange={(selected) => handleSelectChange("sector", selected)}
        placeholder="Choose a sector..."
        isClearable
      />
    </div>
    <div>
      <label className="block font-medium mb-1">Preferred Location</label>
      <Select
        options={locationOptions}
        value={locationOptions.find(
          (option) => option.value === formData.location
        )}
        onChange={(selected) => handleSelectChange("location", selected)}
        placeholder="Select a location..."
        isClearable
      />
    </div>
  </>
);

// --- New Internship Card Component ---
const InternshipCard = ({ internship }) => {
  const [isSaved, setIsSaved] = useState(false);

  // Map backend fields -> what the card needs
  const title =
    internship.internship || internship.title || "Untitled Internship";
  const company =
    internship.company_name || internship.company || "Unknown Company";
  const location = internship.location || "Not specified";

  // Skills in backend are a comma string, so split into array
  const skillsArray = Array.isArray(internship.skills)
    ? internship.skills
    : (internship.skills || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

  return (
    <div className="border border-gray-200 rounded-xl p-5 shadow-md hover:shadow-lg transition-shadow duration-300 bg-white">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-blue-600">{title}</h3>
          <p className="text-md text-gray-700">{company}</p>
          <p className="text-sm text-gray-500 mt-1">{location}</p>
        </div>
        <button
          onClick={() => setIsSaved(!isSaved)}
          title="Save internship"
          className="p-2 rounded-full hover:bg-gray-200"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`h-6 w-6 transition-colors duration-300 ${
              isSaved ? "text-blue-500 fill-current" : "text-gray-400"
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
            />
          </svg>
        </button>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {skillsArray.map((skill) => (
          <span
            key={skill}
            className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-1 rounded-full"
          >
            {skill}
          </span>
        ))}
      </div>
      <div className="mt-5 flex flex-col sm:flex-row gap-3">
        <button className="w-full text-center px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
          View Details
        </button>
        <button className="w-full text-center px-4 py-2 bg-gray-100 text-gray-800 rounded-lg font-semibold hover:bg-gray-200 transition">
          View Similar
        </button>
      </div>
    </div>
  );
};

// --- Main Responsive Form Component ---
const CandidateForm = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [view, setView] = useState("form"); // Now has 3 states: 'form', 'recommendations', 'skillPlan'
  const [recommendations, setRecommendations] = useState([]);
  const [skillPlan, setSkillPlan] = useState([]); // State for skill plan data
  const [isLoading, setIsLoading] = useState(false); // Loading state for better UX
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    aadhaar: "",
    education: "",
    skills: [],
    sector: "",
    location: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name, selectedOption) => {
    const value = Array.isArray(selectedOption)
      ? selectedOption.map((option) => option.value)
      : selectedOption
      ? selectedOption.value
      : "";
    setFormData({ ...formData, [name]: value });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true); // Start loading

    try {
      const response = await fetch("http://localhost:3000/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          skills: formData.skills,
          location: formData.location,
          education: formData.education,
          interest: formData.sector,
          relocation_preference: "willing to relocate",
        }),
      });
      if (!response.ok) throw new Error("API Error");
      const data = await response.json();
      setRecommendations(data);
      setView("recommendations");
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false); // Stop loading
    }
  };

  const handleShowSkillPlan = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("http://localhost:3000/api/suggest-skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          skills: formData.skills,
          location: formData.location,
          interest: formData.sector,
        }),
      });
      if (!response.ok) throw new Error("API Error");
      const data = await response.json();
      setSkillPlan(data); // Store the skill suggestions
      setView("skillPlan"); // Switch to the new view
    } catch (error) {
      console.error("Error fetching skill plan:", error);
    } finally {
      setIsLoading(false);
    }
  };


  const handleBackToForm = () => setView("form");
  const handleBackToRecommendations = () => setView("recommendations");
  const progress = ((step - 1) / 1) * 100;

  // --- RENDER LOGIC ---

  // Loading indicator view
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        {/* Simple spinner */}
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500 mb-4"></div>
          <div className="text-2xl font-semibold text-gray-700">Finding the best options for you...</div>
        </div>
      </div>
    );
  }

  // Skill plan view
  if (view === "skillPlan") {
    return (
      <SkillGuidance
        skillPlanData={skillPlan}
        onBack={handleBackToRecommendations}
      />
    );
  }

  // Recommendations view
  if (view === "recommendations") {
    return (
      <div className="max-w-4xl mx-auto my-10 p-5">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">
            Top Recommendations
          </h2>
          <button
            onClick={handleBackToForm}
            className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300 transition"
          >
            ← Edit Profile
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
          {recommendations.length > 0 ? (
            recommendations.map((internship, index) => (
              <InternshipCard key={index} internship={internship} />
            ))
          ) : (
            <p className="text-center text-gray-600 col-span-full py-10">
              We couldn't find any direct matches for your profile right now.
            </p>
          )}
        </div>
        {/* Skill Plan Button */}
        <div className="text-center mt-12 border-t pt-8">
          <p className="text-lg text-gray-700 mb-4">
            Want to improve your profile or see what skills are in demand?
          </p>
          <button
            onClick={handleShowSkillPlan}
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-transform transform hover:scale-105"
          >
            Generate My Skill Plan
          </button>
        </div>
      </div>
    );
  }

  // Form view
  return (
    <div className="max-w-xl mx-auto my-10 bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
        Candidate Details
      </h2>
      <p className="text-center text-gray-500 mb-6">
        {isMobile ? `Step ${step} of 2` : "Please fill out all fields"}
      </p>

      {isMobile && (
        <div className="relative w-full h-2 bg-gray-200 rounded-full mb-8">
          <div
            className="absolute top-0 left-0 h-2 bg-blue-600 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {isMobile ? (
          <>
            {step === 1 && (
              <PersonalFields formData={formData} handleChange={handleChange} />
            )}
            {step === 2 && (
              <ProfessionalFields
                formData={formData}
                handleSelectChange={handleSelectChange}
              />
            )}
          </>
        ) : (
          <>
            <h3 className="text-xl font-semibold text-gray-700 border-b pb-2">
              Personal Information
            </h3>
            <PersonalFields formData={formData} handleChange={handleChange} />
            <h3 className="text-xl font-semibold text-gray-700 border-b pb-2 pt-4">
              Professional Details
            </h3>
            <ProfessionalFields
              formData={formData}
              handleSelectChange={handleSelectChange}
            />
          </>
        )}

        <div className="flex pt-4">
          {isMobile && step > 1 && (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg font-semibold hover:bg-gray-300 transition"
            >
              Back
            </button>
          )}
          {isMobile && step < 2 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              className="ml-auto bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Next
            </button>
          ) : (
            <button
              type="submit"
              className="ml-auto w-full md:w-auto bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Find My Internships
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default CandidateForm;