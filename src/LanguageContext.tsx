import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { terms, type Language } from "./uiLanguage";

const LanguageContext = createContext<{language: Language, setLanguage: (l: Language) => void, terms: typeof terms.en}>(null!);

export function LanguageProvider({children}: {children: ReactNode}) {
  const [language, setLanguage] = useState<Language>(localStorage.getItem('language') as Language ?? 'en');

  useEffect(() => localStorage.setItem('language', language), [language]);

  return (
  <LanguageContext value={{language, setLanguage, terms: terms[language]}}>
    {children}
  </LanguageContext>);
}

export const useLanguage = () => useContext(LanguageContext);