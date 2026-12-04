import './App.css'
import type { Artwork } from './data/artworks-types'
import rawdata from './data/artworks.json'
import Gallery from './Gallery'
import { useLanguage } from './language/LanguageContext'
import type { Language } from './language/types'


const artworks: Artwork[] = rawdata

function App () {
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
        <Gallery artworks={artworks}/>
      </main>
    </>
  )
}

export default App