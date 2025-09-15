// src/components/Trans.jsx
import React, { useEffect, useState } from 'react';
import { useTranslation } from '../contexts/TranslationContext';

const Trans = ({ children, format = 'text' }) => {
  const { lang, t } = useTranslation();
  const original = typeof children === 'string' ? children : String(children);
  const [translated, setTranslated] = useState(original);

  useEffect(() => {
    let mounted = true;
    t(original, format).then(res => { if (mounted) setTranslated(res); });
    return () => { mounted = false; };
  }, [original, lang]);

  if (format === 'html') return <span dangerouslySetInnerHTML={{ __html: translated }} />;
  return <>{translated}</>;
};

export default Trans;
