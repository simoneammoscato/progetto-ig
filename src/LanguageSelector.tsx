import { useTranslations } from "./hooks/useTranslations";
import { useLanguage } from "./language/LanguageContext";
import type { Language } from "./language/types";

export function LanguageSelector() {
  const {ui, language, setLanguage} = useLanguage();
  const translationResult = useTranslations(language);
  return (
    <label>
      {ui.langSelector}
      <select name="language-selector" value={language} onChange={(e) => setLanguage(e.target.value as Language)}>
        <option value="en">Eng</option>
        <option value="it">Ita</option>
      </select>
      {translationResult.status === 'loading' && <p>{ui.loadingTranslations}</p>}
      {translationResult.status === 'error' && (
        <>
          <p role="alert">{ui.translationError}</p> 
          <button onClick={translationResult.retry}>{ui.retry}</button>
        </>
      )}
    </label>
  )
}