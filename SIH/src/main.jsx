import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { SpeechProvider } from "./components/SpeechContext";
import { TranslationProvider } from './contexts/TranslationContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TranslationProvider>
    <SpeechProvider>
      <App />
    </SpeechProvider>
    </TranslationProvider>
  </StrictMode>,
)
