import React from 'react';
import { Trans, useTranslation } from 'react-i18next';

// --- Reusable Internship Card Component ---
const InternshipCard = ({ internship, isSaved, onSaveToggle }) => {
    const { t } = useTranslation();

    return (
        <div className="border border-gray-200 rounded-xl p-5 shadow-md hover:shadow-lg transition-shadow duration-300 bg-white">
            <div className="flex justify-between items-start">
                <div>
                    {/* Dynamic translation (title, company, location come from API) */}
                    <h3 className="text-xl font-bold text-blue-600">
                        {t(internship.title)}
                    </h3>
                    <p className="text-md text-gray-700">{t(internship.company)}</p>
                    <p className="text-sm text-gray-500 mt-1">{t(internship.location)}</p>
                </div>
                <button 
                    onClick={() => onSaveToggle(internship)} 
                    title={t("Save internship")} 
                    className="p-2 rounded-full hover:bg-gray-200"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" 
                        className={`h-6 w-6 transition-colors duration-300 ${isSaved ? 'text-blue-500 fill-current' : 'text-gray-400'}`} 
                        fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                </button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
                {internship.skills.map(skill => (
                    <span 
                        key={skill} 
                        className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-1 rounded-full"
                    >
                        {t(skill)}
                    </span>
                ))}
            </div>
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
                {/* Static translations (UI buttons) */}
                <button className="w-full text-center px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
                    <Trans>Apply</Trans>
                </button>
                <button className="w-full text-center px-4 py-2 bg-gray-100 text-gray-800 rounded-lg font-semibold hover:bg-gray-200 transition">
                    <Trans>View Similar</Trans>
                </button>
            </div>
        </div>
    );
};

// --- Recommendations Wrapper ---
const InternshipRecommendations = ({ recommendations, savedInternships, onSaveToggle, onEditProfile }) => {
    const { t } = useTranslation();

    return (
        <div className="max-w-4xl mx-auto my-10 p-5">
            <div className="flex justify-between items-center mb-6">
                {/* Static translation */}
                <h2 className="text-3xl font-bold text-gray-800">
                    <Trans>Top Recommendations</Trans>
                </h2>
                <button 
                    onClick={onEditProfile} 
                    className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300 transition"
                >
                    ← <Trans>Edit Profile</Trans>
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
                {recommendations.length > 0 ? (
                    recommendations.map(internship => (
                        <InternshipCard 
                            key={internship.id} 
                            internship={internship} 
                            isSaved={savedInternships.some(i => i.id === internship.id)} 
                            onSaveToggle={onSaveToggle}
                        />
                    ))
                ) : (
                    <p className="text-center text-gray-600 col-span-full">
                        <Trans>No recommendations found based on your profile.</Trans>
                    </p>
                )}
            </div>
        </div>
    );
};

export default InternshipRecommendations;
