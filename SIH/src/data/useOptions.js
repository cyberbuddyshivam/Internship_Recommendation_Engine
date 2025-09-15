// src/options.js
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "../contexts/TranslationContext"; // your custom provider

// --- master english arrays (values are stable) ---
const SKILLS = [
  ".NET","AJAX","ASP.NET","Account Management","Accounting",
  "Adobe Illustrator","Adobe Photoshop","Aerospace Engineering","Algorithms",
  "Amazon Web Services (AWS)","Android","Angular","Animation","AutoCAD",
  "Blockchain","Bootstrap","Business Development","C++ Programming","CSS",
  "Chemical Engineering","Civil Engineering","Cloud Computing","Content Marketing",
  "Cybersecurity","Data Science","Data Structures","DevOps","Digital Marketing",
  "Django","Docker","Electrical Engineering","Express.js","Figma",
  "Financial Modeling","Firebase","Flask","Flutter","GitHub","Go",
  "Google Analytics","Graphic Design","HTML","Human Resources","Java",
  "JavaScript","Kotlin","Kubernetes","Machine Learning","MongoDB","MySQL",
  "Node.js","PHP","Python","React","React Native","SQL",
  "Social Media Marketing","Software Testing","SolidWorks","Spring MVC",
  "UI/UX Design","Vue Js","WordPress",
];

const SECTORS = [
  "aerospace","architecture","biotechnology","business development",
  "content & media","data & ai","education","engineering (core)",
  "environmental science","finance","graphic & ui/ux design","healthcare",
  "human resources","it & software","legal","marketing","operations","sales",
];

const LOCATIONS = [
  "Ahmedabad","Bangalore","Chandigarh","Chennai","Delhi","Gurgaon",
  "Hyderabad","Indore","Jaipur","Kolkata","Lucknow","Mohali","Mumbai",
  "Nagpur","Noida","Pan India","Pune","Remote","Work From Home",
];

const EDUCATION = [
  "High School","Diploma","B.Tech","B.Sc","B.Com","M.Tech","MBA","PhD",
];

const WORK_PREF = [
  "willing to relocate","remote","work from home",
];

// --- hook that returns translated options (labels change, values remain) ---
export function useTranslatedOptions() {
  const { lang, translateBatch } = useTranslation(); // from your TranslationProvider

  const mkInitial = (arr) => arr.map(v => ({ value: v, label: v }));

  const [skillsOptions, setSkillsOptions] = useState(() => mkInitial(SKILLS));
  const [sectorsOptions, setSectorsOptions] = useState(() => mkInitial(SECTORS));
  const [locationsOptions, setLocationsOptions] = useState(() => mkInitial(LOCATIONS));
  const [educationOptions, setEducationOptions] = useState(() => mkInitial(EDUCATION));
  const [workPreferenceOptions, setWorkPreferenceOptions] = useState(() => mkInitial(WORK_PREF));

  // helper to translate one group
  const translateGroup = async (arr, setFn) => {
    if (!translateBatch || !lang || lang === "en") {
      setFn(arr.map(v => ({ value: v, label: v })));
      return;
    }
    try {
      // translateBatch expects array of strings and returns array of translations in same order
      const translations = await translateBatch(arr, "text");
      setFn(arr.map((v, i) => ({ value: v, label: translations[i] || v })));
    } catch (err) {
      console.error("translateGroup failed:", err);
      setFn(arr.map(v => ({ value: v, label: v })));
    }
  };

  // when lang changes, translate each group
  useEffect(() => {
    // each group translated separately (keeps requests smaller and simpler)
    translateGroup(SKILLS, setSkillsOptions);
    translateGroup(SECTORS, setSectorsOptions);
    translateGroup(LOCATIONS, setLocationsOptions);
    translateGroup(EDUCATION, setEducationOptions);
    translateGroup(WORK_PREF, setWorkPreferenceOptions);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, translateBatch]); // re-run when language or translateBatch function changes

  return {
    skillsOptions,
    sectorsOptions,
    locationsOptions,
    educationOptions,
    workPreferenceOptions,
  };
}
