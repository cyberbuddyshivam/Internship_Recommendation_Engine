import React from "react";
import  Trans  from "./Trans";

const SavedInternships = ({ internships }) => {
  return (
    <div className="max-w-4xl mx-auto my-10 p-5">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        <Trans>Saved Internships</Trans>
      </h2>
      {internships.length > 0 ? (
        <ul className="space-y-4">
          {internships.map((internship) => (
            <li
              key={internship.id}
              className="p-4 bg-gray-100 rounded-lg shadow-sm flex justify-between items-center"
            >
              <div>
                <h3 className="font-semibold text-gray-800">{internship.title}</h3>
                <p className="text-gray-600 text-sm">{internship.company}</p>
                <p className="text-gray-500 text-sm">{internship.location}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">
          <Trans>No saved internships yet.</Trans>
        </p>
      )}
    </div>
  );
};

export default SavedInternships;
