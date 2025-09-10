import React from "react";
import Navbar from "../components/navbar";
import CandidateForm from "../components/candidateForm";
import SkillGuidance from "./SkillPage";

const MainPage = () => {
  return (
    <>
      <Navbar/>
      <br/><br/>
      <CandidateForm/>
      <SkillGuidance/>
    </>
  );
};

export default MainPage;
