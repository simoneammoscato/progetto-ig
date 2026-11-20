import './App.css'
import type { Artwork } from './data/artworks-types'
import rawdata from './data/artworks.json'
import Gallery from './Gallery'
import { useLanguage } from './LanguageContext'
import type { Language } from './uiLanguage'


const artworks: Artwork[] = rawdata

function App () {
  const {terms, language, setLanguage} = useLanguage()
  return (
    <>
      <header>
        <h1>
          {terms.title}
        </h1>
        <label>
          {terms.langSelector}
          <select name="language-selector" value={language} onChange={(e) => setLanguage(e.target.value as Language)}>
            <option value='en'>Eng</option>
            <option value="it">Ita</option>
          </select>
        </label>
      </header>

      <main>
        <Gallery artworks={artworks}/>
      </main>
    </>
  )
}

export default App