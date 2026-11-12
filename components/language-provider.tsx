'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type Language = 'pt' | 'en';

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (value: Language) => void;
}>({ language: 'pt', setLanguage: () => {} });

const STORAGE_KEY = 'pedro-portfolio-language';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, updateLanguage] = useState<Language>('pt');

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === 'pt' || stored === 'en') updateLanguage(stored);
    } catch { /* Private browsing can disable local storage. */ }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-PT' : 'en';
    try { window.localStorage.setItem(STORAGE_KEY, language); } catch { /* Optional preference. */ }
  }, [language]);

  const value = useMemo(() => ({ language, setLanguage: updateLanguage }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
