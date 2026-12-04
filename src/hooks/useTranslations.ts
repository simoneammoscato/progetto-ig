import { useEffect, useState } from "react";
import type { Language, Translation } from "../language/types";

export type TranslationsResult =  
  | {status:"loading"} 
  | {status:"ready", data: Translation | null} 
  | {status:"error", message: string};

export function useTranslations(language: Language) {
  const [state, setState] = useState<TranslationsResult>({status: "loading"});
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (language === "en") {
      setState({ data: null, status: "ready" });
      return;
    }

    const controller = new AbortController();
    setState({ status: "loading" });

    fetch(`/${language}.json`, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error(r.statusText);
        return r.json() as Promise<Translation>;
      })
      .then((data) => setState({ data, status: "ready" }))
      .catch((e) => {
        if (e.name !== "AbortError") setState({ status: "error", message: e.message });
      });

    return () => controller.abort();
  }, [language, attempt]);

  //In caso di errori, permette di richiamare l'hook e riprovare senza ricaricare la pagina
  const retry = () => setAttempt((n) => n + 1); 

  return {result: state, retry};
}