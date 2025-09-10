import React, { useState, useEffect } from "react";
import Select from "react-select";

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
const skillsSet = new Set([".NET", "5 days a week", "AJAX", "ASP.NET", "Account Management", "Accounting", "Actuarial Science", "Adobe Illustrator", "Adobe Photoshop", "Adobe XD", "Aerospace Engineering", "Affiliate Marketing", "Algorithms", "Amazon Web Server (AWS)", "Amazon Web Services (AWS)", "Android", "Angular", "Angular 2.0", "Angular 7.0", "AngularJS", "Animation", "Apache", "ArcGIS", "Architectural Design", "Arduino", "Artifical Intelligence", "AutoCAD", "Autodesk Inventor", "Avionics", "B2B Sales", "Bioinformatics", "Blockchain", "Blogging", "Bootstrap", "Brand Management", "Business Development", "C Programming", "C#", "C#.NET", "C++", "C++ Programming", "CMS", "CSS", "Certificate", "Chemical Engineering", "Circuit Design", "Civil Engineering", "Client Relationship Management", "Climate Change Research", "Clinical Research", "Cloud Computing", "CodeIgniter", "Compensation and Benefits", "Computational Fluid Dynamics", "Computer Networking", "Content Marketing", "Copywriting", "Corporate Finance", "Corporate Law", "Creative Writing", "Cryptocurrency Analysis", "Curriculum Development", "Cyber Law", "Cybersecurity", "Dart", "Data Science", "Data Structures", "Database Management System (DBMS)", "DevOps", "Digital Marketing", "Django", "Docker", "Docker Products", "Drug Discovery", "E-learning", "Editing", "Education Technology", "Electrical Engineering", "Email Marketing", "Embedded Systems", "Employee Relations", "English Proficiency (Spoken)", "English Proficiency (Written)", "Environmental Consulting", "Express.js", "Figma", "Financial Analysis", "Financial Modeling", "Firebase", "Flask", "Flexible work hours", "Flutter", "Genetic Engineering", "Git Bash", "GitHub", "Go", "Golang", "Google AdWords", "Google Analytics", "Google Cloud Computing", "Graphic Design", "HR Analytics", "HR Management", "HTML", "Healthcare IT", "Heroku", "Hibernate (Java)", "Hindi Proficiency (Spoken)", "Hindi Proficiency (Written)", "Hospital Administration", "Illustration", "InVision", "Informal dress code", "Instructional Design", "Intellectual Property", "Interior Design", "Internet of Things (IoT)", "Inventory Management", "Investment Banking", "JSON", "Java", "JavaFX", "JavaScript", "Job offer", "Journalism", "Kotlin", "Kubernetes", "LARAVEL", "Lead Generation", "Legal Research", "Legal-Tech", "Letter of recommendation", "Linux", "Logistics", "Logo Design", "MATLAB", "MS SQL Server", "MS-Excel", "MS-Office", "MS-PowerPoint", "MS-Word", "Machine Learning", "Manual Testing", "Market Research", "Mechanical Engineering", "Medical Research", "Mergers & Acquisitions", "Microbiology", "Microsoft Azure", "Model View Controller(MVC)", "MongoDB", "MySQL", "Neural Networks", "NoSQL", "Node.js", "Objective C", "Operations Analytics", "Oracle", "Organizational Development", "PCB Design", "PHP", "PPC Advertising", "Paralegal", "Partnership Management", "Pharmaceutical Sales", "Photoshop", "Podcasting", "Product Marketing", "Project Management", "Propulsion Systems", "Public Health", "Python", "Quality Assurance", "REST API", "Raspberry Pi", "React", "React Native", "ReactJS", "Recruitment", "Redux", "Renewable Energy", "Research and Analytics", "Retail Sales", "Revit", "Robotics", "Ruby", "Ruby on Rails", "SCSS", "SEO", "SQL", "SQLite", "STEM Education", "SaaS Sales", "Sales Operations", "Sass", "Satellite Design", "Search Engine Marketing (SEM)", "Servlets", "Shell Scripting", "Six Sigma", "Sketch", "Social Media Marketing", "Software Testing", "SolidWorks", "Spring MVC", "Strategy", "Supply Chain Management", "Sustainability", "Sustainable Design", "Swift", "Swing (Java)", "Talent Acquisition", "Teaching Assistant", "Technical Writing", "Telemedicine", "TypeScript", "UI & UX Design", "UI/UX Design", "Unix", "Urban Planning", "User Interface (UI) Development", "Video Editing", "Vue Js", "Waste Management", "Wealth Management", "WordPress", "XML", "Xcode", "iOS", "jQuery"]);
const sectorsSet = new Set(["aerospace", "architecture", "biotechnology", "business development", "content & media", "data & ai", "education", "engineering (core)", "environmental science", "finance", "graphic & ui/ux design", "healthcare", "human resources", "it & software", "legal", "marketing", "operations", "sales"]);
const locationsSet = new Set(["Ahmedabad", "Ahmedabad, Gandhinagar", "Ambala, Amritsar, Chandigarh, Jalandhar, Karnal, Ludhiana, Shimla, Una, Kharar, Mohali, Zirakpur, Ambala Cantt", "Ambala, Amritsar, Chandigarh, Jalandhar, Karnal, Ludhiana, Una, Mohali, ZirLudhiana, Zirakpur, Mohali", "Bangalore", "Bhopal", "Bhubaneswar", "Bhubaneswar, Cuttack, Puri, Balasore, Khurdha, Odisha, Keonjhar", "Chandigarh", "Chennai", "Coimbatore", "Delhi", "Delhi, Pune, Mumbai, West Medinipur, Goa Velha, Srikakulam, Bangalore", "Goregaon Kh", "Greater Noida", "Gurgaon", "Guwahati", "Gwalior", "Hyderabad", "Indore", "Indore, Ujjain, Dewa", "Jaipur", "Jalandhar", "Jamshedpur", "Kochi", "Kolkata", "Lucknow", "Ludhiana", "Mohali", "Mumbai", "Nagpur", "Nainital", "Noida", "Noida, Delhi, Ghaziabad", "Pan India", "Patna", "Pune", "Pune, Wakad", "Raipur", "Ranchi", "Remote", "Surat", "Thiruvananthapuram", "Visakhapatnam", "Work From Home"]);
const educationSet = new Set(["Ph.D.", "M.Tech", "B.Tech", "MBA", "M.Sc", "B.Sc", "Diploma", "High School (12th)", "10th Grade"]);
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
                        <button type="submit" className="ml-auto w-full md:w-auto bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition">Find My Internships</button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default CandidateForm;