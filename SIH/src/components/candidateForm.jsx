// import React, { useState, useEffect } from "react";
// import Select from "react-select";

// // --- Custom Hook for Media Query ---
// const useMediaQuery = (query) => {
//   const [matches, setMatches] = useState(false);

//   useEffect(() => {
//     const media = window.matchMedia(query);
//     if (media.matches !== matches) {
//       setMatches(media.matches);
//     }
//     const listener = () => setMatches(media.matches);
//     window.addEventListener("resize", listener);
//     return () => window.removeEventListener("resize", listener);
//   }, [matches, query]);

//   return matches;
// };


// // --- Dropdown Options (Updated & Formatted for react-select) ---
// const skillsSet = new Set([".NET", "5 days a week", "AJAX", "ASP.NET", "Account Management", "Accounting", "Actuarial Science", "Adobe Illustrator", "Adobe Photoshop", "Adobe XD", "Aerospace Engineering", "Affiliate Marketing", "Algorithms", "Amazon Web Server (AWS)", "Amazon Web Services (AWS)", "Android", "Angular", "Angular 2.0", "Angular 7.0", "AngularJS", "Animation", "Apache", "ArcGIS", "Architectural Design", "Arduino", "Artifical Intelligence", "AutoCAD", "Autodesk Inventor", "Avionics", "B2B Sales", "Bioinformatics", "Blockchain", "Blogging", "Bootstrap", "Brand Management", "Business Development", "C Programming", "C#", "C#.NET", "C++", "C++ Programming", "CMS", "CSS", "Certificate", "Chemical Engineering", "Circuit Design", "Civil Engineering", "Client Relationship Management", "Climate Change Research", "Clinical Research", "Cloud Computing", "CodeIgniter", "Compensation and Benefits", "Computational Fluid Dynamics", "Computer Networking", "Content Marketing", "Copywriting", "Corporate Finance", "Corporate Law", "Creative Writing", "Cryptocurrency Analysis", "Curriculum Development", "Cyber Law", "Cybersecurity", "Dart", "Data Science", "Data Structures", "Database Management System (DBMS)", "DevOps", "Digital Marketing", "Django", "Docker", "Docker Products", "Drug Discovery", "E-learning", "Editing", "Education Technology", "Electrical Engineering", "Email Marketing", "Embedded Systems", "Employee Relations", "English Proficiency (Spoken)", "English Proficiency (Written)", "Environmental Consulting", "Express.js", "Figma", "Financial Analysis", "Financial Modeling", "Firebase", "Flask", "Flexible work hours", "Flutter", "Genetic Engineering", "Git Bash", "GitHub", "Go", "Golang", "Google AdWords", "Google Analytics", "Google Cloud Computing", "Graphic Design", "HR Analytics", "HR Management", "HTML", "Healthcare IT", "Heroku", "Hibernate (Java)", "Hindi Proficiency (Spoken)", "Hindi Proficiency (Written)", "Hospital Administration", "Illustration", "InVision", "Informal dress code", "Instructional Design", "Intellectual Property", "Interior Design", "Internet of Things (IoT)", "Inventory Management", "Investment Banking", "JSON", "Java", "JavaFX", "JavaScript", "Job offer", "Journalism", "Kotlin", "Kubernetes", "LARAVEL", "Lead Generation", "Legal Research", "Legal-Tech", "Letter of recommendation", "Linux", "Logistics", "Logo Design", "MATLAB", "MS SQL Server", "MS-Excel", "MS-Office", "MS-PowerPoint", "MS-Word", "Machine Learning", "Manual Testing", "Market Research", "Mechanical Engineering", "Medical Research", "Mergers & Acquisitions", "Microbiology", "Microsoft Azure", "Model View Controller(MVC)", "MongoDB", "MySQL", "Neural Networks", "NoSQL", "Node.js", "Objective C", "Operations Analytics", "Oracle", "Organizational Development", "PCB Design", "PHP", "PPC Advertising", "Paralegal", "Partnership Management", "Pharmaceutical Sales", "Photoshop", "Podcasting", "Product Marketing", "Project Management", "Propulsion Systems", "Public Health", "Python", "Quality Assurance", "REST API", "Raspberry Pi", "React", "React Native", "ReactJS", "Recruitment", "Redux", "Renewable Energy", "Research and Analytics", "Retail Sales", "Revit", "Robotics", "Ruby", "Ruby on Rails", "SCSS", "SEO", "SQL", "SQLite", "STEM Education", "SaaS Sales", "Sales Operations", "Sass", "Satellite Design", "Search Engine Marketing (SEM)", "Servlets", "Shell Scripting", "Six Sigma", "Sketch", "Social Media Marketing", "Software Testing", "SolidWorks", "Spring MVC", "Strategy", "Supply Chain Management", "Sustainability", "Sustainable Design", "Swift", "Swing (Java)", "Talent Acquisition", "Teaching Assistant", "Technical Writing", "Telemedicine", "TypeScript", "UI & UX Design", "UI/UX Design", "Unix", "Urban Planning", "User Interface (UI) Development", "Video Editing", "Vue Js", "Waste Management", "Wealth Management", "WordPress", "XML", "Xcode", "iOS", "jQuery"]);
// const sectorsSet = new Set(["aerospace", "architecture", "biotechnology", "business development", "content & media", "data & ai", "education", "engineering (core)", "environmental science", "finance", "graphic & ui/ux design", "healthcare", "human resources", "it & software", "legal", "marketing", "operations", "sales"]);
// const locationsSet = new Set(["Ahmedabad", "Ahmedabad, Gandhinagar", "Ambala, Amritsar, Chandigarh, Jalandhar, Karnal, Ludhiana, Shimla, Una, Kharar, Mohali, Zirakpur, Ambala Cantt", "Ambala, Amritsar, Chandigarh, Jalandhar, Karnal, Ludhiana, Una, Mohali, ZirLudhiana, Zirakpur, Mohali", "Bangalore", "Bhopal", "Bhubaneswar", "Bhubaneswar, Cuttack, Puri, Balasore, Khurdha, Odisha, Keonjhar", "Chandigarh", "Chennai", "Coimbatore", "Delhi", "Delhi, Pune, Mumbai, West Medinipur, Goa Velha, Srikakulam, Bangalore", "Goregaon Kh", "Greater Noida", "Gurgaon", "Guwahati", "Gwalior", "Hyderabad", "Indore", "Indore, Ujjain, Dewa", "Jaipur", "Jalandhar", "Jamshedpur", "Kochi", "Kolkata", "Lucknow", "Ludhiana", "Mohali", "Mumbai", "Nagpur", "Nainital", "Noida", "Noida, Delhi, Ghaziabad", "Pan India", "Patna", "Pune", "Pune, Wakad", "Raipur", "Ranchi", "Remote", "Surat", "Thiruvananthapuram", "Visakhapatnam", "Work From Home"]);

// const formatOptions = (set) => Array.from(set).filter(item => item).sort().map(item => ({ value: item, label: item }));

// const skillsOptions = formatOptions(skillsSet);
// const sectorOptions = formatOptions(sectorsSet);
// const locationOptions = formatOptions(locationsSet);

// // --- Reusable Field Components ---
// const PersonalFields = ({ formData, handleChange }) => (
//   <>
//     <div>
//       <label className="block font-medium mb-1">Full Name</label>
//       <input type="text" name="name" placeholder="Enter your full name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
//     </div>
//     <div>
//       <label className="block font-medium mb-1">Email</label>
//       <input type="email" name="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
//     </div>
//     <div>
//       <label className="block font-medium mb-1">Aadhaar Number</label>
//       <input type="text" name="aadhaar" placeholder="12-digit number" value={formData.aadhaar} onChange={handleChange} maxLength="12" pattern="\d{12}" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
//     </div>
//     <div>
//       <label className="block font-medium mb-1">Highest Education</label>
//       <input type="text" name="education" placeholder="e.g. B.Tech in CS, MBA in Finance" value={formData.education} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
//     </div>
//   </>
// );

// const ProfessionalFields = ({ formData, handleSelectChange }) => (
//   <>
//     <div>
//       <label className="block font-medium mb-1">Skills</label>
//       <Select isMulti options={skillsOptions} value={skillsOptions.filter(option => formData.skills.includes(option.value))} onChange={(selected) => handleSelectChange('skills', selected)} placeholder="Select your skills..." />
//     </div>
//     <div>
//       <label className="block font-medium mb-1">Preferred Sector</label>
//       <Select options={sectorOptions} value={sectorOptions.find(option => option.value === formData.sector)} onChange={(selected) => handleSelectChange('sector', selected)} placeholder="Choose a sector..." isClearable />
//     </div>
//     <div>
//       <label className="block font-medium mb-1">Preferred Location</label>
//       <Select options={locationOptions} value={locationOptions.find(option => option.value === formData.location)} onChange={(selected) => handleSelectChange('location', selected)} placeholder="Select a location..." isClearable />
//     </div>
//   </>
// );

// // --- Main Responsive Form Component ---
// const CandidateForm = () => {
//   const isMobile = useMediaQuery('(max-width: 768px)');
//   const [step, setStep] = useState(1);
//   const [formData, setFormData] = useState({
//     name: "", email: "", aadhaar: "", education: "",
//     skills: [], sector: "", location: "",
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSelectChange = (name, selectedOption) => {
//     const value = Array.isArray(selectedOption)
//       ? selectedOption.map(option => option.value)
//       : selectedOption ? selectedOption.value : "";
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Form Submitted:", formData);
//     alert("Form submitted successfully!");
//   };

//   const nextStep = () => setStep(prev => prev + 1);
//   const prevStep = () => setStep(prev => prev - 1);

//   const progress = ((step - 1) / 1) * 100; // 2 steps total

//   return (
//     <div className="max-w-xl mx-auto my-10 bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
//       <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Candidate Details</h2>
//       <p className="text-center text-gray-500 mb-6">
//         {isMobile ? `Step ${step} of 2` : "Please fill out all fields"}
//       </p>

//       {/* RENDER MOBILE VIEW (Multi-Step) */}
//       {isMobile && (
//         <div className="relative w-full h-2 bg-gray-200 rounded-full mb-8">
//           <div className="absolute top-0 left-0 h-2 bg-blue-600 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
//         </div>
//       )}

//       <form onSubmit={handleSubmit} className="space-y-6">
//         {isMobile ? (
//           <>
//             {step === 1 && <PersonalFields formData={formData} handleChange={handleChange} />}
//             {step === 2 && <ProfessionalFields formData={formData} handleSelectChange={handleSelectChange} />}
//           </>
//         ) : (
//           <>
//             {/* RENDER DESKTOP VIEW (Single Page) */}
//             <h3 className="text-xl font-semibold text-gray-700 border-b pb-2">Personal Information</h3>
//             <PersonalFields formData={formData} handleChange={handleChange} />
//             <h3 className="text-xl font-semibold text-gray-700 border-b pb-2 pt-4">Professional Details</h3>
//             <ProfessionalFields formData={formData} handleSelectChange={handleSelectChange} />
//           </>
//         )}

//         {/* --- Navigation / Submit Buttons --- */}
//         <div className="flex pt-4">
//           {isMobile && step > 1 && (
//             <button type="button" onClick={prevStep} className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg font-semibold hover:bg-gray-300 transition">Back</button>
//           )}

//           {isMobile && step < 2 ? (
//             <button type="button" onClick={nextStep} className="ml-auto bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">Next</button>
//           ) : (
//             <button type="submit" className="ml-auto w-full md:w-auto bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition">Submit Application</button>
//           )}
//         </div>
//       </form>
//     </div>
//   );
// };

// export default CandidateForm;
import React, { useState, useEffect } from "react";
import Select from "react-select";

// --- (The helper code and options data from the previous step remain the same) ---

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

const formatOptions = (set) => Array.from(set).filter(item => item).sort().map(item => ({ value: item, label: item }));

const skillsOptions = formatOptions(skillsSet);
const sectorOptions = formatOptions(sectorsSet);
const locationOptions = formatOptions(locationsSet);


// --- Reusable Field Components ---
const PersonalFields = ({ formData, handleChange }) => (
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
      <label className="block font-medium mb-1">Aadhaar Number</label>
      <input type="text" name="aadhaar" placeholder="12-digit number" value={formData.aadhaar} onChange={handleChange} maxLength="12" pattern="\d{12}" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
    </div>
    <div>
      <label className="block font-medium mb-1">Highest Education</label>
      <input type="text" name="education" placeholder="e.g. B.Tech in CS, MBA in Finance" value={formData.education} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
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
  </>
);

// --- New Internship Card Component ---
const InternshipCard = ({ internship }) => {
    const [isSaved, setIsSaved] = useState(false);
    return (
        <div className="border border-gray-200 rounded-xl p-5 shadow-md hover:shadow-lg transition-shadow duration-300 bg-white">
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-xl font-bold text-blue-600">{internship.title}</h3>
                    <p className="text-md text-gray-700">{internship.company}</p>
                    <p className="text-sm text-gray-500 mt-1">{internship.location}</p>
                </div>
                <button onClick={() => setIsSaved(!isSaved)} title="Save internship" className="p-2 rounded-full hover:bg-gray-200">
                    <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 transition-colors duration-300 ${isSaved ? 'text-blue-500 fill-current' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                </button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
                {internship.skills.map(skill => (
                    <span key={skill} className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-1 rounded-full">{skill}</span>
                ))}
            </div>
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <button className="w-full text-center px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">View Details</button>
                <button className="w-full text-center px-4 py-2 bg-gray-100 text-gray-800 rounded-lg font-semibold hover:bg-gray-200 transition">View Similar</button>
            </div>
        </div>
    );
};


// --- Main Responsive Form Component ---
const CandidateForm = () => {
    const isMobile = useMediaQuery('(max-width: 768px)');
    const [view, setView] = useState('form'); // 'form' or 'recommendations'
    const [recommendations, setRecommendations] = useState([]);
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: "", email: "", aadhaar: "", education: "",
        skills: [], sector: "", location: "",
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

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Submitted:", formData);

        // This is where you would fetch data from a CSV/API.
        // For now, we'll use dummy data.
        const dummyData = [
            { id: 1, title: 'React Developer Intern', company: 'Innovate Tech', location: 'Bangalore', skills: ['React', 'JavaScript', 'HTML', 'CSS'] },
            { id: 2, title: 'Data Science Intern', company: 'Data Insights Co.', location: 'Work From Home', skills: ['Python', 'Pandas', 'SQL', 'Machine Learning'] },
            { id: 3, title: 'UI/UX Design Intern', company: 'Creative Solutions', location: 'Pune', skills: ['Figma', 'Adobe XD', 'User Research'] },
            { id: 4, title: 'Backend Engineer Intern', company: 'Server Systems', location: 'Hyderabad', skills: ['Node.js', 'Express.js', 'MongoDB', 'REST API'] },
            { id: 5, title: 'Digital Marketing Intern', company: 'Growth Hub', location: 'Mumbai', skills: ['SEO', 'Social Media Marketing', 'Google Analytics'] },
        ];
        
        setRecommendations(dummyData);
        setView('recommendations'); // Switch to the recommendations view
    };

    const handleBackToForm = () => {
        setView('form');
        setStep(1); // Reset to the first step
    };

    const progress = ((step - 1) / 1) * 100;

    // --- RENDER RECOMMENDATIONS VIEW ---
    if (view === 'recommendations') {
        return (
            <div className="max-w-4xl mx-auto my-10 p-5">
                <div className="flex justify-between items-center mb-6">
                     <h2 className="text-3xl font-bold text-gray-800">Top 5 Recommendations</h2>
                     <button onClick={handleBackToForm} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300 transition">
                        ← Edit Profile
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
                    {recommendations.map(internship => (
                        <InternshipCard key={internship.id} internship={internship} />
                    ))}
                </div>
            </div>
        );
    }
    
    // --- RENDER FORM VIEW ---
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
                        {step === 1 && <PersonalFields formData={formData} handleChange={handleChange} />}
                        {step === 2 && <ProfessionalFields formData={formData} handleSelectChange={handleSelectChange} />}
                    </>
                ) : (
                    <>
                        <h3 className="text-xl font-semibold text-gray-700 border-b pb-2">Personal Information</h3>
                        <PersonalFields formData={formData} handleChange={handleChange} />
                        <h3 className="text-xl font-semibold text-gray-700 border-b pb-2 pt-4">Professional Details</h3>
                        <ProfessionalFields formData={formData} handleSelectChange={handleSelectChange} />
                    </>
                )}
                
                <div className="flex pt-4">
                    {isMobile && step > 1 && (
                        <button type="button" onClick={() => setStep(s => s - 1)} className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg font-semibold hover:bg-gray-300 transition">Back</button>
                    )}
                    {isMobile && step < 2 ? (
                        <button type="button" onClick={() => setStep(s => s + 1)} className="ml-auto bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">Next</button>
                    ) : (
                        <button type="submit" className="ml-auto w-full md:w-auto bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition">Find My Internships</button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default CandidateForm;