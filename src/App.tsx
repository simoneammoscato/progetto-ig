import './App.css'
import Gallery from './Gallery'
import { useArtworks } from './hooks/useArtworks'
import { useLanguage } from './language/LanguageContext'
import type { Language } from './language/types'


function App () {
  const result = useArtworks();
  const {ui, language, setLanguage} = useLanguage()
  return (
    <>
      <header>
        <h1>
          {ui.title}
        </h1>
        <label>
          {ui.langSelector}
          <select name="language-selector" value={language} onChange={(e) => setLanguage(e.target.value as Language)}>
            <option value='en'>Eng</option>
            <option value="it">Ita</option>
          </select>
        </label>
      </header>

      <main>
        {result.status === 'loading' && <p>Sto caricando i dati dei pianeti…</p>}
        {result.status === 'error' && (
          <p role='alert'>
            I dati dei pianeti non sono arrivati: {result.message}. Ricarica la pagina per riprovare.
          </p>
        )}
        {result.status === 'ready' && <Gallery artworks={result.artworks}/> }
      </main>
    </>
  )
}

export default App