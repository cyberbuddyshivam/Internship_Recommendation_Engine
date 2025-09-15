import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';

// Import all your components
import Navbar from "./components/navbar";
import MainPage from './pages/MainPage';

import InternshipRecommendations from './components/InternshipRecommendation';
import SavedInternships from './components/saved';
import SkillGuidance from "./components/SkillGuidance";
import SpeechHoverHandler from "./components/SpeechHoverHandler";

/**
 * This component acts as the "brain" of your app.
 * It lives inside the Router to use navigation and manages all shared state.
 */
function AppContent() {
    const navigate = useNavigate();

    // --- Central State Management ---
    const [recommendations, setRecommendations] = useState([]);
    const [savedInternships, setSavedInternships] = useState([]);

    // --- Handler Functions ---
    const handleFormSubmit = (formData) => {
        console.log("Form data received, generating recommendations...", formData);
        // In a real app, you would fetch from an API. We'll use dummy data.
        const dummyData = [
            { id: 1, title: 'React Developer Intern', company: 'Innovate Tech', location: 'Bangalore', skills: ['React', 'JavaScript', 'HTML', 'CSS'] },
            { id: 2, title: 'Data Science Intern', company: 'Data Insights Co.', location: 'Work From Home', skills: ['Python', 'Pandas', 'SQL', 'Machine Learning'] },
            { id: 3, title: 'UI/UX Design Intern', company: 'Creative Solutions', location: 'Pune', skills: ['Figma', 'Adobe XD', 'User Research'] },
            { id: 4, title: 'Backend Engineer Intern', company: 'Server Systems', location: 'Hyderabad', skills: ['Node.js', 'Express.js', 'MongoDB', 'REST API'] },
        ];
        setRecommendations(dummyData);
        navigate('/recommendations');
    };

    const handleSaveInternship = (internshipToSave) => {
        if (!savedInternships.some(item => item.id === internshipToSave.id)) {
            setSavedInternships([...savedInternships, internshipToSave]);
        } else {
            setSavedInternships(savedInternships.filter(item => item.id !== internshipToSave.id));
        }
    };

    const handleRemoveInternship = (internshipId) => {
        setSavedInternships(savedInternships.filter(item => item.id !== internshipId));
    };

    return (
        <>
            <Navbar />
            <SpeechHoverHandler />
            {/* This div provides padding for the fixed navbar and a consistent background */}
            <div className="pt-16 bg-gray-50 dark:bg-gray-900 min-h-screen">
                <Routes>
                    <Route 
                        path="/" 
                        element={<MainPage onFormSubmit={handleFormSubmit} />} 
                    />
                    <Route 
                        path="/recommendations" 
                        element={
                            <InternshipRecommendations 
                                recommendations={recommendations}
                                onEditProfile={() => navigate('/')}
                                onSaveInternship={handleSaveInternship}
                                savedList={savedInternships}
                            />
                        }
                    />
                    <Route 
                        path="/saved" 
                        element={
                            <SavedInternships 
                                savedList={savedInternships} 
                                onRemoveInternship={handleRemoveInternship}
                            />
                        }
                    />
                    <Route 
                        path="/skill-guidance" 
                        element={<SkillGuidance />}
                    />
                </Routes>
            </div>
        </>
    );
}


function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;