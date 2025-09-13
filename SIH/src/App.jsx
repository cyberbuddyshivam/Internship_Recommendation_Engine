import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import CandidateForm from "./components/candidateForm"
import Navbar from "./components/navbar"
import SavedInternships from "./components/saved"
import SkillGuidance from "./components/SkillGuidance"
import InternshipRecommendations from './components/InternshipRecommendation';
import MainPage from './pages/MainPage';
import SpeechHoverHandler from "./components/SpeechHoverHandler";
// import './App.css'

function App() {
  return (
    <>
      <SpeechHoverHandler />
      {/* <Navbar/>
      <br/><br/><br/>
      <CandidateForm/> */}
      {/* <SavedInternships/>
      <SkillGuidance /> */}
      <Router>
          <Routes>
              <Route path="/" element={<MainPage/>} />
              <Route path="/skill" element={<SkillGuidance/>}/>
              <Route path="/rec" element={<InternshipRecommendations/>}/>
          </Routes>
      </Router>
      
    </>
  );
}

export default App;
