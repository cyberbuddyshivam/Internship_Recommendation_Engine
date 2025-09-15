// src/contexts/TranslationContext.js
import React, { createContext, useContext, useRef, useState, useEffect } from 'react';

const TranslationContext = createContext();
const API_BASE ='http://localhost:3000';

export const TranslationProvider = ({ children }) => {
  const [lang, setLang] = useState(() => localStorage.getItem('app_lang') || 'en');
  const cacheRef = useRef(new Map());
  const pendingRef = useRef(new Map());
  const timerRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('app_lang', lang);
  }, [lang]);

  function requestTranslation(text, format = 'text') {
    if (!text) return Promise.resolve(text);
    if (lang === 'en') return Promise.resolve(text);

    const key = `${lang}|${format}|${text}`;
    if (cacheRef.current.has(key)) return Promise.resolve(cacheRef.current.get(key));
    if (pendingRef.current.has(key)) return pendingRef.current.get(key).promise;

    let resolveFn, rejectFn;
    const promise = new Promise((res, rej) => { resolveFn = res; rejectFn = rej; });
    pendingRef.current.set(key, { text, format, resolve: resolveFn, reject: rejectFn, promise });
    scheduleFlush();
    return promise;
  }

  function scheduleFlush() {
    if (timerRef.current) return;
    timerRef.current = setTimeout(flush, 60); // batch window
  }

  async function flush() {
    timerRef.current = null;
    const entries = Array.from(pendingRef.current.entries());
    if (!entries.length) return;

    const texts = entries.map(([k, obj]) => obj.text);
    const format = entries[0][1].format || 'text';

    try {
      const res = await fetch(`${API_BASE}/api/translate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texts, source: 'en', target: lang, format }),
      });
      const body = await res.json();
      const translations = body.translations || [];

      translations.forEach((translated, i) => {
        const [key, obj] = entries[i];
        cacheRef.current.set(key, translated);
        obj.resolve(translated);
        pendingRef.current.delete(key);
      });
    } catch (err) {
      entries.forEach(([_, obj]) => obj.reject(err));
    }
  }

  function translateBatch(texts, format = 'text') {
    return Promise.all(texts.map(t => requestTranslation(t, format)));
  }

  return (
    <TranslationContext.Provider value={{ lang, setLang, t: requestTranslation, translateBatch }}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = () => useContext(TranslationContext);
