import React, { createContext, useContext, useState } from "react";

const SpeechContext = createContext();

export const useSpeech = () => useContext(SpeechContext);

export const SpeechProvider = ({ children }) => {
  const [enabled, setEnabled] = useState(false);

  // Optionally, store language here if you want global control
  const [lang, setLang] = useState("en");

  const toggleSpeech = () => setEnabled((prev) => !prev);

  return (
    <SpeechContext.Provider value={{ enabled, toggleSpeech, lang, setLang }}>
      {children}
    </SpeechContext.Provider>
  );
};