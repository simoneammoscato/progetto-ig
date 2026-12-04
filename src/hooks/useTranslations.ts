import { useEffect, useState } from "react";
import type { Language, Translation } from "../language/types";

type Status = "idle" | "loading" | "ready" | "error";

export function useTranslations(language: Language) {
  const [state, setState] = useState<{ data: Translation | null; status: Status }>({
    data: null,
    status: "idle",
  });

  useEffect(() => {
    if (language === "en") {
      setState({ data: null, status: "idle" });
      return;
    }

    const controller = new AbortController();
    setState({ data: null, status: "loading" });

    fetch(`/it.json`, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error(r.statusText);
        return r.json() as Promise<Translation>;
      })
      .then((data) => setState({ data, status: "ready" }))
      .catch((e) => {
        if (e.name !== "AbortError") setState({ data: null, status: "error" });
      });

    return () => controller.abort();
  }, [language]);

  return state;
}