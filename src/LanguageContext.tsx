import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { terms, ui, type Language } from "./uiLanguage";

const LanguageContext = createContext<{
  language: Language, 
  setLanguage: (l: Language) => void, 
  ui: typeof ui.en, 
  term: (v: string) => string}
>(null!);

export function LanguageProvider({children}: {children: ReactNode}) {
  const [language, setLanguage] = useState<Language>(localStorage.getItem('language') as Language ?? 'en');

  const term = (value: string) => terms[language][value] ?? value;

  useEffect(() => localStorage.setItem('language', language), [language]);

  return (
  <LanguageContext value={{language, setLanguage, ui: ui[language], term}}>
    {children}
  </LanguageContext>);
}

export const useLanguage = () => useContext(LanguageContext);