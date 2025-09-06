import React, { useState } from "react";
import { Search, MapPin, XCircle, Briefcase, IndianRupee } from "lucide-react";

// Sample data for saved internships
const initialInternships = [
  {
    id: 1,
    title: "Product Management Intern",
    company: "Google",
    logo: "https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png",
    location: "Bangalore, India",
    stipend: "₹30,000 /month",
    applied: false,
  },
  {
    id: 2,
    title: "Associate Product Manager",
    company: "Microsoft",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    location: "Hyderabad, India",
    stipend: "₹45,000 /month",
    applied: false,
  },
  {
    id: 3,
    title: "Product Analyst Intern",
    company: "Amazon",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    location: "Pune, India",
    stipend: "₹25,000 /month",
    applied: true,
  },
  {
    id: 4,
    title: "PM Intern",
    company: "Flipkart",
    logo: "https://upload.wikimedia.org/wikipedia/commons/3/36/Flipkart_logo.png",
    location: "Bangalore, India",
    stipend: "₹28,000 /month",
    applied: false,
  },
];

const SavedInternships = () => {
  const [internships, setInternships] = useState(initialInternships);
  const [searchTerm, setSearchTerm] = useState("");

  const handleRemoveInternship = (id) => {
    setInternships(internships.filter((internship) => internship.id !== id));
  };

  const filteredInternships = internships.filter((internship) =>
    internship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    internship.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-800 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
          Saved Internships
        </h2>
        <p className="mt-2 text-lg text-gray-600 dark:text-gray-300">
          Your personalized list of saved internships.
        </p>

        {/* Search Bar */}
        <div className="mt-8 relative max-w-lg">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md leading-5 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
            placeholder="Search saved internships..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Internship Cards Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInternships.length > 0 ? (
            filteredInternships.map((internship) => (
              <div
                key={internship.id}
                className="bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-center space-x-4">
                    <img
                      src={internship.logo}
                      alt={`${internship.company} logo`}
                      className="h-12 w-12 object-contain rounded-full"
                    />
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        {internship.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        {internship.company}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center text-gray-500 dark:text-gray-400">
                      <MapPin className="h-5 w-5 mr-2" />
                      <span>{internship.location}</span>
                    </div>
                    <div className="flex items-center text-gray-500 dark:text-gray-400">
                      <IndianRupee className="h-5 w-5 mr-2" />
                      <span>{internship.stipend}</span>
                    </div>
                  </div>
                </div>
                <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center">
                  <button
                    onClick={() => console.log(`Applying for ${internship.title}`)}
                    className="flex items-center gap-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    <Briefcase className="w-4 h-4" />
                    Apply Now
                  </button>
                  <button
                    onClick={() => handleRemoveInternship(internship.id)}
                    className="p-2 text-gray-500 hover:text-red-600 transition"
                  >
                    <XCircle className="w-6 h-6" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-gray-500 dark:text-gray-400">
              <p>No internships found. Start saving some!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SavedInternships;