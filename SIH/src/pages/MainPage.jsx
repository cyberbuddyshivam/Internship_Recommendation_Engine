import React, { useState } from "react";
import CandidateForm from "../components/candidateForm";
import SavedInternships from "../components/saved";

const MainPage = () => {
  const [savedInternships, setSavedInternships] = useState([]);

  // Save / unsave handler
  const handleSaveToggle = (internship) => {
    setSavedInternships((prev) =>
      prev.find((i) => i.id === internship.id)
        ? prev.filter((i) => i.id !== internship.id) // unsave
        : [...prev, internship] // save
    );
  };

  return (
    <main className="p-6 space-y-10">
      <CandidateForm
        savedInternships={savedInternships} // pass down saved internships
        onSaveToggle={handleSaveToggle}     // pass down handler
      />

      <SavedInternships internships={savedInternships} />
    </main>
  );
};

export default MainPage;
