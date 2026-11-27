import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { ui } from "./ui";
import type { Artwork } from "../data/artworks-types";
import { termsTranslations } from "./termsTranslations";
import { artworkTranslations } from "./artworksTranslations";
import type { Language } from "./types";

const LanguageContext = createContext<{
  language: Language, 
  setLanguage: (l: Language) => void, 
  ui: typeof ui.en, 
  term: (v: string) => string,
  localizeArtwork: (a: Artwork) => Artwork}
>(null!);

export function LanguageProvider({children}: {children: ReactNode}) {
  const [language, setLanguage] = useState<Language>(localStorage.getItem('language') as Language ?? 'en');

  const term = (value: string) => termsTranslations[language][value] ?? value;

  useEffect(() => localStorage.setItem('language', language), [language]);

  const localizeArtwork = (a: Artwork): Artwork => {
    const tr = artworkTranslations[language][a.id];
    if (!tr) return a;

    const {creator, inscriptions, ...flat} = tr;

    return {
      ...a,
      ...flat,
      creator: creator && a.creator ? {...a.creator, ...creator} : a.creator,
      inscriptions: inscriptions && a.inscriptions ? a.inscriptions.map((ins, i)=>({...ins, ...inscriptions[i]})) : a.inscriptions
    };
  };
    

  return (
  <LanguageContext.Provider value={{language, setLanguage, ui: ui[language], term, localizeArtwork}}>
    {children}
  </LanguageContext.Provider>);
}

export const useLanguage = () => useContext(LanguageContext);