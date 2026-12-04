import { useLanguage } from "./language/LanguageContext";
import type { Language } from "./language/types";

export function LanguageSelector() {
  const {ui, language, setLanguage} = useLanguage();
  const {result, retry} = useLanguage();
  return (
    <label>
      {ui.langSelector}
      <select name="language-selector" value={language} onChange={(e) => setLanguage(e.target.value as Language)}>
        <option value="en">Eng</option>
        <option value="it">Ita</option>
      </select>
      {result.status === 'loading' && <p>{ui.loadingTranslations}</p>}
      {result.status === 'error' && (
        <>
          <p role="alert">{ui.translationError}</p> 
          <button onClick={retry}>{ui.retry}</button>
        </>
      )}
    </label>
  )
}