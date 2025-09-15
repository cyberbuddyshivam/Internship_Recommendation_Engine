import Trans  from "./Trans"; 
import Select from "react-select";
import { useTranslatedOptions } from "../data/useOptions";

const ProfessionalFields = ({ formData, handleSelectChange }) => {
  const {
    skillsOptions,
    sectorsOptions,
    locationsOptions,
    educationOptions,
    workPreferenceOptions,
  } = useTranslatedOptions();

  return (
    <div className="space-y-4">
      {/* Education Dropdown */}
      <label className="block">
        <span className="text-gray-700 font-medium">
          <Trans>Highest Education</Trans>
        </span>
        <Select
          options={educationOptions}
          value={educationOptions.find((opt) => opt.value === formData.education) || null}
          onChange={(selected) => handleSelectChange("education", selected)}
          placeholder="Select education"
        />
      </label>

      {/* Work Preference Dropdown */}
      <label className="block">
        <span className="text-gray-700 font-medium">
          <Trans>Work Preference</Trans>
        </span>
        <Select
          options={workPreferenceOptions}
          value={workPreferenceOptions.find((opt) => opt.value === formData.workPreference) || null}
          onChange={(selected) => handleSelectChange("workPreference", selected)}
          placeholder="Select preference"
        />
      </label>

      {/* Sector Dropdown */}
      <label className="block">
        <span className="text-gray-700 font-medium">
          <Trans>Sector of Interest</Trans>
        </span>
        <Select
          options={sectorsOptions}
          value={sectorsOptions.find((opt) => opt.value === formData.sector) || null}
          onChange={(selected) => handleSelectChange("sector", selected)}
          placeholder="Select sector"
        />
      </label>

      {/* Location Dropdown */}
      <label className="block">
        <span className="text-gray-700 font-medium">
          <Trans>Preferred Location</Trans>
        </span>
        <Select
          options={locationsOptions}
          value={locationsOptions.find((opt) => opt.value === formData.location) || null}
          onChange={(selected) => handleSelectChange("location", selected)}
          placeholder="Select location"
        />
      </label>

      {/* Skills Multi-select */}
      <label className="block">
        <span className="text-gray-700 font-medium">
          <Trans>Skills</Trans>
        </span>
        <Select
          options={skillsOptions}
          isMulti
          value={skillsOptions.filter((opt) => formData.skills.includes(opt.value))}
          onChange={(selected) => handleSelectChange("skills", selected)}
          placeholder="Select skills"
        />
      </label>
    </div>
  );
};
export default ProfessionalFields