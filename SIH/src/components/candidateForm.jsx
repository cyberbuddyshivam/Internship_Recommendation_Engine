import React, { useState, useEffect } from "react";
import Select from "react-select";
import SkillGuidance from "./SkillGuidance";
import Trans from "./Trans";
import { useTranslation } from "../contexts/TranslationContext";
import ProfessionalFields from "./ProfessionalFields";

// --- (No changes to useMediaQuery hook or InternshipCard component) ---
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

const InternshipCard = ({ internship, isSaved, onSaveToggle }) => {
  const title = internship.title || "Untitled Internship";
  const company = internship.company || "Unknown Company";
  const location = internship.location || "Not specified";
  const skillsArray = Array.isArray(internship.skills)
    ? internship.skills
    : (internship.skills || "").split(",").map((s) => s.trim()).filter(Boolean);

  return (
    <div className="border border-gray-200 rounded-xl p-5 shadow-md hover:shadow-lg transition-shadow duration-300 bg-white">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-blue-600">{title}</h3>
          <p className="text-md text-gray-700">{company}</p>
          <p className="text-sm text-gray-500 mt-1">{location}</p>
        </div>
        <button
          onClick={() => onSaveToggle(internship)}
          title="Save internship"
          className="p-2 rounded-full hover:bg-gray-200"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`h-6 w-6 transition-colors duration-300 ${
              isSaved ? "text-blue-500 fill-current" : "text-gray-400"
            }`}
            fill="none"
            viewBox="0 0 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </button>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {skillsArray.map((skill) => (
          <span key={skill} className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-1 rounded-full">
            {skill}
          </span>
        ))}
      </div>
      <div className="mt-5 flex flex-col sm:flex-row gap-3">
        <button className="w-full text-center px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
          <Trans>View Details</Trans>
        </button>
        <button
          onClick={() => onSaveToggle(internship)}
          className={`w-full text-center px-4 py-2 rounded-lg font-semibold transition ${
            isSaved ? "bg-gray-200 text-gray-800 hover:bg-gray-300" : "bg-gray-100 text-gray-800 hover:bg-gray-200"
          }`}
        >
          {isSaved ? <Trans>Unsave Internship</Trans> : <Trans>Save Internship</Trans>}
        </button>
      </div>
    </div>
  );
};

// --- Main CandidateForm Component ---
const CandidateForm = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const { lang, translateBatch } = useTranslation();
  const [view, setView] = useState("form");
  const [savedInternships, setSavedInternships] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    education: "",
    skills: [],
    sector: "",
    location: "",
    workPreference: "",
  });

  // ✅ 1. STATE FOR RAW UNTRANSLATED DATA (MASTER COPY)
  const [originalRecommendations, setOriginalRecommendations] = useState([]);
  const [originalSkillPlan, setOriginalSkillPlan] = useState([]);

  // ✅ 2. STATE FOR DISPLAY DATA (TRANSLATED OR ENGLISH)
  const [recommendations, setRecommendations] = useState([]);
  const [skillPlan, setSkillPlan] = useState([]);

  // ✅ 3. USEEFFECT TO RE-TRANSLATE RECOMMENDATIONS WHEN LANGUAGE CHANGES
  useEffect(() => {
    if (!originalRecommendations.length) return;

    if (lang === 'en' || !translateBatch) {
      setRecommendations(originalRecommendations);
      return;
    }

    const translateRecs = async () => {
      const textsToTranslate = originalRecommendations
        .flatMap((intern) => [intern.title, intern.company, intern.location, ...intern.skills])
        .filter(Boolean);
      const uniqueTexts = Array.from(new Set(textsToTranslate));
      
      try {
        const translatedArr = await translateBatch(uniqueTexts, "text");
        const translationMap = {};
        uniqueTexts.forEach((orig, i) => {
          translationMap[orig] = translatedArr[i] || orig;
        });

        const translatedNormalized = originalRecommendations.map((intern) => ({
          ...intern,
          title: translationMap[intern.title] || intern.title,
          company: translationMap[intern.company] || intern.company,
          location: translationMap[intern.location] || intern.location,
          skills: (intern.skills || []).map((s) => translationMap[s] || s),
        }));
        setRecommendations(translatedNormalized);
      } catch (error) {
        console.error("Failed to re-translate recommendations:", error);
        setRecommendations(originalRecommendations); // Fallback to English
      }
    };

    translateRecs();
  }, [originalRecommendations, lang, translateBatch]);

  // ✅ 4. USEEFFECT TO RE-TRANSLATE SKILL PLAN WHEN LANGUAGE CHANGES
  useEffect(() => {
    if (!originalSkillPlan.length) return;

    if (lang === 'en' || !translateBatch) {
      setSkillPlan(originalSkillPlan);
      return;
    }

    const translatePlan = async () => {
        try {
            const textsToTranslate = originalSkillPlan.flatMap(item => [item.skill, item.relevance]);
            const uniqueTexts = Array.from(new Set(textsToTranslate.filter(Boolean)));

            const translatedTexts = await translateBatch(uniqueTexts, 'text');
            const translationMap = {};
            uniqueTexts.forEach((original, i) => {
              translationMap[original] = translatedTexts[i] || original;
            });

            const translatedSkillPlan = originalSkillPlan.map(item => ({
              ...item,
              skill: translationMap[item.skill] || item.skill,
              relevance: translationMap[item.relevance] || item.relevance,
            }));

            setSkillPlan(translatedSkillPlan);
        } catch (error) {
            console.error("Failed to re-translate skill plan:", error);
            setSkillPlan(originalSkillPlan); // Fallback to English
        }
    };

    translatePlan();
  }, [originalSkillPlan, lang, translateBatch]);


  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSelectChange = (name, selectedOption) => {
    const value = Array.isArray(selectedOption)
      ? selectedOption.map((opt) => opt.value)
      : selectedOption?.value || "";
    setFormData({ ...formData, [name]: value });
  };
  const handleSaveToggle = (internship) => {
    setSavedInternships((prev) =>
      prev.some((i) => i.id === internship.id)
        ? prev.filter((i) => i.id !== internship.id)
        : [...prev, internship]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await fetch("http://localhost:3000/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          skills: formData.skills,
          location: formData.location,
          education: formData.education,
          interest: formData.sector,
          relocation_preference: formData.workPreference,
        }),
      });
      if (!response.ok) throw new Error("API Error");
      const data = await response.json();

      const normalized = data.map((intern, index) => ({
        id: intern.id || intern._id || `${intern.title}-${index}`,
        title: intern.title || intern.internship || intern.name || "Untitled Internship",
        company: intern.company || intern.company_name || "Unknown Company",
        location: intern.location || "Not specified",
        skills: Array.isArray(intern.skills)
          ? intern.skills
          : (intern.skills || "").split(",").map((s) => s.trim()).filter(Boolean),
      }));

      // ✅ 5. STORE THE RAW ENGLISH DATA FROM THE API
      setOriginalRecommendations(normalized);
      setView("recommendations");

    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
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

      // ✅ 6. STORE THE RAW ENGLISH DATA FROM THE API
      setOriginalSkillPlan(data);
      setView("skillPlan");

    } catch (err) {
      console.error("Error in handleShowSkillPlan:", err);
      setOriginalSkillPlan([]);
      setView("skillPlan");
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToForm = () => setView("form");
  const handleBackToRecommendations = () => setView("recommendations");
  const progress = ((step - 1) / 1) * 100;

  // --- (The rest of the component's JSX rendering is unchanged) ---
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500 mb-4"></div>
          <div className="text-2xl font-semibold text-gray-700">
            <Trans>Finding the best options for you...</Trans>
          </div>
        </div>
      </div>
    );
  }

  if (view === "skillPlan") {
    // Pass the DISPLAY state to the component
    return <SkillGuidance skillPlanData={skillPlan} onBack={handleBackToRecommendations} />;
  }

  if (view === "recommendations") {
    return (
      <div className="max-w-4xl mx-auto my-10 p-5">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">
            <Trans>Top Recommendations</Trans>
          </h2>
          <button
            onClick={handleBackToForm}
            className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300 transition"
          >
            ← <Trans>Edit Profile</Trans>
          </button>
        </div>
        {/* Render using the DISPLAY state */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
          {recommendations.length > 0 ? (
            recommendations.map((internship) => (
              <InternshipCard
                key={internship.id}
                internship={internship}
                isSaved={savedInternships.some((i) => i.id === internship.id)}
                onSaveToggle={handleSaveToggle}
              />
            ))
          ) : (
            <p className="text-center text-gray-600 col-span-full py-10">
              <Trans>We couldn't find any direct matches for your profile right now.</Trans>
            </p>
          )}
        </div>
        {savedInternships.length > 0 && (
          <div className="mt-12 border-t pt-6">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              <Trans>Saved Internships</Trans>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedInternships.map((internship) => (
                <InternshipCard
                  key={`saved-${internship.id}`}
                  internship={internship}
                  isSaved={true}
                  onSaveToggle={handleSaveToggle}
                />
              ))}
            </div>
          </div>
        )}
        <div className="text-center mt-12 border-t pt-8">
          <p className="text-lg text-gray-700 mb-4">
            <Trans>Want to improve your profile or see what skills are in demand?</Trans>
          </p>
          <button
            onClick={handleShowSkillPlan}
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-transform transform hover:scale-105"
          >
            <Trans>Generate My Skill Plan</Trans>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto my-10 bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
        <Trans>Candidate Details</Trans>
      </h2>
      <p className="text-center text-gray-500 mb-6">
        {isMobile ? <Trans>{`Step ${step} of 2`}</Trans> : <Trans>Please fill out all fields</Trans>}
      </p>
      {isMobile && (
        <div className="relative w-full h-2 bg-gray-200 rounded-full mb-8">
          <div
            className="absolute top-0 left-0 h-2 bg-blue-600 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      )}
      <form
        onSubmit={handleSubmit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
          }
        }}
        className="space-y-6"
      >
        {isMobile ? (
          <>
            {step === 1 && <PersonalFields formData={formData} handleChange={handleChange} />}
            {step === 2 && <ProfessionalFields formData={formData} handleSelectChange={handleSelectChange} />}
          </>
        ) : (
          <>
            <h3 className="text-xl font-semibold text-gray-700 border-b pb-2">
              <Trans>Personal Information</Trans>
            </h3>
            <PersonalFields formData={formData} handleChange={handleChange} />
            <h3 className="text-xl font-semibold text-gray-700 border-b pb-2 pt-4">
              <Trans>Professional Details</Trans>
            </h3>
            <ProfessionalFields formData={formData} handleSelectChange={handleSelectChange} />
          </>
        )}
        <div className="flex pt-4">
          {isMobile && step > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                setStep((s) => s - 1);
              }}
              className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg font-semibold hover:bg-gray-300 transition"
            >
              <Trans>Back</Trans>
            </button>
          )}
          {isMobile && step < 2 ? (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                setStep((s) => s + 1);
              }}
              className="ml-auto bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              <Trans>Next</Trans>
            </button>
          ) : (
            <button
              type="submit"
              className="ml-auto w-full md:w-auto bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              <Trans>Find My Internships</Trans>
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

const PersonalFields = ({ formData, handleChange }) => {
  return (
    <div className="space-y-4">
      <label className="block">
        <span className="text-gray-700 font-medium">
          <Trans>Full Name</Trans>
        </span>
        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="Enter your full name"
          className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
          required
        />
      </label>
      <label className="block">
        <span className="text-gray-700 font-medium">
          <Trans>Email</Trans>
        </span>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
          required
        />
      </label>
      <label className="block">
        <span className="text-gray-700 font-medium">
          <Trans>Phone</Trans>
        </span>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Enter your phone number"
          className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
        />
      </label>
    </div>
  );
};

export default CandidateForm;