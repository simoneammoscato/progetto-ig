import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { ui } from "./ui";
import type { Artwork } from "../data/artworks-types";
import type { Language } from "./types";
import { useTranslations, type TranslationsResult} from "../hooks/useTranslations";

const LanguageContext = createContext<{
  language: Language, //Lingua dell'applicazione
  setLanguage: (l: Language) => void, //Setter della lingua
  ui: typeof ui.en, //Dizionario comprendente tutti i termini della UI nella lingua scelta
  term: (v: string) => string, //Traduce un termine nella lingua scelta
  localizeArtwork: (a: Artwork) => Artwork, //Traduce un'opera nella lingua scelta
  result: TranslationsResult, //Risultato del fetch sulle traduzioni
  retry: () => void //Permette di riprovare il fetch sulle traduzioni
}>(null!);

export function LanguageProvider({children}: {children: ReactNode}) {
  //La lingua viene recuperata da localStorage se è stata salvata, altrimenti l'applicazione parte in inglese
  const [language, setLanguage] = useState<Language>(localStorage.getItem('language') as Language ?? 'en');
  
  //Solo il Povider chiama l'hook useTranslations, in questo modo il Provider può condividere il suo stato
  const {result, retry} = useTranslations(language); 

  //La lingua è salvata in localStorage ogni volta che viene cambiata
  useEffect(() => localStorage.setItem('language', language), [language]);

  //Restituisce il termine corrispondente a seconda della lingua con un fallback sull'inglese in caso di errori sul fetch
  //o mancanza di aggiornamento delle traduzioni.
  const term = (v: string) => result.status === 'ready' ? result.data?.terms[v] ?? v : v;

  //Molto simile alla funzione precedente, restituisce, se possibile, un artwork con i campi traducibili localizzati altrimenti
  //ricade sull'inglese come prima.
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

  const value={
    language, 
    setLanguage, 
    ui: ui[language], 
    term, localizeArtwork, 
    result, 
    retry
  };
  
  return (
  <LanguageContext.Provider value={value}>
    {children}
  </LanguageContext.Provider>);
}

//Hook dedicato per usare il context.
export const useLanguage = () => useContext(LanguageContext);