import { createContext, useContext, useState } from 'react';
import translations from '../translations';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  const initialLang = ['he', 'en', 'it'].includes(urlLang) ? urlLang : 'he';
  const [lang, setLang] = useState(initialLang);
  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      <div dir={t.dir}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
