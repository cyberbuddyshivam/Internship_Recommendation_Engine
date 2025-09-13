import { useEffect } from "react";
import { useSpeech } from "./SpeechContext";

const getLangFromPage = () => {
  // You can improve this logic based on your language selector
  const select = document.querySelector("select");
  if (!select) return "en";
  const val = select.value;
  if (val === "हिन्दी") return "hi-IN";
  if (val === "मराठी") return "mr-IN";
  return "en-US";
};

const speakText = (text, lang) => {
  if (!text) return;
  window.speechSynthesis.cancel();
  const utter = new window.SpeechSynthesisUtterance(text);

  // Use default accent/language
  utter.lang = lang; // or "en-US" if you want to force English
  utter.rate = 0.7;  // slower for smoothness
  utter.pitch = 1.1; // slightly higher for clarity
  utter.volume = 1;

  window.speechSynthesis.speak(utter);
};

export default function SpeechHoverHandler() {
  const { enabled } = useSpeech();

  useEffect(() => {
    if (!enabled) return;

    const handleMouseOver = (e) => {
      if (!enabled) return;
      let el = e.target;
      while (el && el !== document.body) {
        // Skip if the element is a div
        if (el.tagName === "DIV") {
          return;
        }
        if (el.getAttribute("aria-label")) {
          speakText(el.getAttribute("aria-label"), getLangFromPage());
          return;
        }
        if (el.innerText && el.innerText.trim().length > 0) {
          speakText(el.innerText.trim(), getLangFromPage());
          return;
        }
        el = el.parentElement;
      }
    };

    document.body.addEventListener("mouseover", handleMouseOver);

    return () => {
      document.body.removeEventListener("mouseover", handleMouseOver);
      window.speechSynthesis.cancel();
    };
  }, [enabled]);

  return null;
}