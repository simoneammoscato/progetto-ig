import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { ui } from "./ui";
import type { Artwork } from "../data/artworks-types";
import type { Language } from "./types";
import { useTranslations, type TranslationsResult} from "../hooks/useTranslations";

const LanguageContext = createContext<{
  language: Language, 
  setLanguage: (l: Language) => void, 
  ui: typeof ui.en, 
  term: (v: string) => string,
  localizeArtwork: (a: Artwork) => Artwork,
  translationResult: TranslationsResult}
>(null!);

export function LanguageProvider({children}: {children: ReactNode}) {
  const [language, setLanguage] = useState<Language>(localStorage.getItem('language') as Language ?? 'en');
  
  const result = useTranslations(language);

  const term = (v: string) => result.status === 'ready' ? result.data?.terms[v] ?? v : v;

  useEffect(() => localStorage.setItem('language', language), [language]);

  const localizeArtwork = (a: Artwork): Artwork => {
    if (result.status !== 'ready' || !result.data?.artworks[a.id]) return a;
    
    const tr = result.data.artworks[a.id];
    const {creator, inscriptions, ...flat} = tr;

    return {
      ...a,
      ...flat,
      creator: creator && a.creator ? {...a.creator, ...creator} : a.creator,
      inscriptions: inscriptions && a.inscriptions ? a.inscriptions.map((ins, i)=>({...ins, ...inscriptions[i]})) : a.inscriptions
    };
  };
    

  return (
  <LanguageContext.Provider value={{language, setLanguage, ui: ui[language], term, localizeArtwork, translationResult: result}}>
    {children}
  </LanguageContext.Provider>);
}

export const useLanguage = () => useContext(LanguageContext);