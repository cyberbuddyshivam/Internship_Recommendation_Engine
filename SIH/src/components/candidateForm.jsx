import React, { useState, useEffect } from "react";
import Select from "react-select";
import { useNavigate } from "react-router-dom";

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
const skillsSet = new Set([".NET", "AJAX", "ASP.NET", "Account Management", "Accounting", "Adobe Illustrator", "Adobe Photoshop", "Aerospace Engineering", "Algorithms", "Amazon Web Services (AWS)", "Android", "Angular", "Animation", "AutoCAD", "Blockchain", "Bootstrap", "Business Development", "C++ Programming", "CSS", "Chemical Engineering", "Civil Engineering", "Cloud Computing", "Content Marketing", "Cybersecurity", "Data Science", "Data Structures", "DevOps", "Digital Marketing", "Django", "Docker", "Electrical Engineering", "Express.js", "Figma", "Financial Modeling", "Firebase", "Flask", "Flutter", "GitHub", "Go", "Google Analytics", "Graphic Design", "HTML", "Human Resources", "Java", "JavaScript", "Kotlin", "Kubernetes", "Machine Learning", "MongoDB", "MySQL", "Node.js", "PHP", "Python", "React", "React Native", "SQL", "Social Media Marketing", "Software Testing", "SolidWorks", "Spring MVC", "UI/UX Design", "Vue Js", "WordPress"]);
const sectorsSet = new Set(["aerospace", "architecture", "biotechnology", "business development", "content & media", "data & ai", "education", "engineering (core)", "environmental science", "finance", "graphic & ui/ux design", "healthcare", "human resources", "it & software", "legal", "marketing", "operations", "sales"]);
const locationsSet = new Set(["Ahmedabad", "Bangalore", "Chandigarh", "Chennai", "Delhi", "Gurgaon", "Hyderabad", "Indore", "Jaipur", "Kolkata", "Lucknow", "Mohali", "Mumbai", "Nagpur", "Noida", "Pan India", "Pune", "Remote", "Work From Home"]);
const educationSet = new Set(["B.Tech","B.Com","BBA","BCA","M.Tech","B.Sc.","M.Sc.","MBA","PhD","B.E","M.Com","B.Arch","M.Arch","BA","MA","LLB","B.Des","LLM","MCA","M.Des"])
const workPreferenceSet = new Set(["Willing to relocate", "Remote", "Work from home"]);


const formatOptions = (set) => Array.from(set).filter(item => item).sort().map(item => ({ value: item, label: item }));

const skillsOptions = formatOptions(skillsSet);
const sectorOptions = formatOptions(sectorsSet);
const locationOptions = formatOptions(locationsSet);
const educationOptions = formatOptions(educationSet);
const workPreferenceOptions = formatOptions(workPreferenceSet);


// --- Reusable Field Components ---
const PersonalFields = ({ formData, handleChange, handleSelectChange }) => (
    <>
        <div>
            <label className="block font-medium mb-1">Full Name</label>
            <input type="text" name="name" placeholder="Enter your full name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
            <label className="block font-medium mb-1">Email</label>
            <input type="email" name="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
            <label className="block font-medium mb-1">Phone Number</label>
            <input type="tel" name="phone" placeholder="10-digit mobile number" value={formData.phone} onChange={handleChange} maxLength="10" pattern="\d{10}" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
            <label className="block font-medium mb-1">Highest Education</label>
            <Select
                options={educationOptions}
                value={educationOptions.find(option => option.value === formData.education)}
                onChange={(selected) => handleSelectChange('education', selected)}
                placeholder="Select highest education..."
                isClearable
            />
        </div>
    </>
);
const ProfessionalFields = ({ formData, handleSelectChange }) => (
    <>
        <div>
            <label className="block font-medium mb-1">Skills</label>
            <Select isMulti options={skillsOptions} value={skillsOptions.filter(option => formData.skills.includes(option.value))} onChange={(selected) => handleSelectChange('skills', selected)} placeholder="Select your skills..." />
        </div>
        <div>
            <label className="block font-medium mb-1">Preferred Sector</label>
            <Select options={sectorOptions} value={sectorOptions.find(option => option.value === formData.sector)} onChange={(selected) => handleSelectChange('sector', selected)} placeholder="Choose a sector..." isClearable />
        </div>
        <div>
            <label className="block font-medium mb-1">Preferred Location</label>
            <Select options={locationOptions} value={locationOptions.find(option => option.value === formData.location)} onChange={(selected) => handleSelectChange('location', selected)} placeholder="Select a location..." isClearable />
        </div>
        <div>
            <label className="block font-medium mb-1">Work Preference</label>
            <Select options={workPreferenceOptions} value={workPreferenceOptions.find(option => option.value === formData.workPreference)} onChange={(selected) => handleSelectChange('workPreference', selected)} placeholder="Choose your preference..." isClearable />
        </div>
    </>
);

/**
 * A responsive, multi-step form for collecting candidate details.
 * @param {object} props - The component props.
 * @param {function} props.onFormSubmit - Callback function executed with form data upon submission.
 * @returns {JSX.Element} The candidate form component.
 */
const CandidateForm = ({ onFormSubmit }) => {
    const navigate = useNavigate();
    const ViewRec = () =>
    {
        navigate('/rec')
    }
    const isMobile = useMediaQuery('(max-width: 768px)');
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        education: "",
        skills: [],
        sector: "",
        location: "",
        workPreference: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSelectChange = (name, selectedOption) => {
        const value = Array.isArray(selectedOption)
            ? selectedOption.map(option => option.value)
            : selectedOption ? selectedOption.value : "";
        setFormData({ ...formData, [name]: value });
    };

    const handleNextStep = () => {
        const { name, email, phone, education } = formData;
        if (!name || !email || !phone || !education) {
            alert("Please fill in all personal details to proceed.");
            return;
        }
        if (!/^\d{10}$/.test(phone)) {
            alert("Please enter a valid 10-digit phone number.");
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }
        setStep(s => s + 1);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Submitted:", formData);
        if (onFormSubmit) {
            onFormSubmit(formData);
        }
    };

    const progress = ((step - 1) / 1) * 100;

    return (
        <div className="max-w-xl mx-auto my-10 bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Candidate Details</h2>
            <p className="text-center text-gray-500 mb-6">
                {isMobile ? `Step ${step} of 2` : "Please fill out all fields"}
            </p>

            {isMobile && (
                <div className="relative w-full h-2 bg-gray-200 rounded-full mb-8">
                    <div className="absolute top-0 left-0 h-2 bg-blue-600 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                {isMobile ? (
                    <>
                        {step === 1 && <PersonalFields formData={formData} handleChange={handleChange} handleSelectChange={handleSelectChange} />}
                        {step === 2 && <ProfessionalFields formData={formData} handleSelectChange={handleSelectChange} />}
                    </>
                ) : (
                    <>
                        <h3 className="text-xl font-semibold text-gray-700 border-b pb-2">Personal Information</h3>
                        <PersonalFields formData={formData} handleChange={handleChange} handleSelectChange={handleSelectChange} />
                        <h3 className="text-xl font-semibold text-gray-700 border-b pb-2 pt-4">Professional Details</h3>
                        <ProfessionalFields formData={formData} handleSelectChange={handleSelectChange} />
                    </>
                )}
                
                <div className="flex pt-4">
                    {isMobile && step > 1 && (
                        <button type="button" onClick={() => setStep(s => s - 1)} className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg font-semibold hover:bg-gray-300 transition">Back</button>
                    )}
                    {isMobile && step < 2 ? (
                        <button type="button" onClick={handleNextStep} className="ml-auto bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">Next</button>
                    ) : (
                        <button type="submit" onClick={ViewRec} className="ml-auto w-full md:w-auto bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition">Find My Internships</button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default CandidateForm;