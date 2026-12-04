import './App.css'
import Gallery from './Gallery'
import { useArtworks } from './hooks/useArtworks'
import { useLanguage } from './language/LanguageContext'
import { LanguageSelector } from './LanguageSelector'


function App () {
  const artworkResult = useArtworks();
  const {ui} = useLanguage();
  return (
    <>
      <header>
        <h1>
          {ui.title}
        </h1>
        <LanguageSelector />
      </header>

      <main>
        {artworkResult.status === 'loading' && <p>{ui.loadingArtworks}</p>}
        {artworkResult.status === 'error' && (
          <p role='alert'>
            {ui.artworksError}: {artworkResult.message}. {ui.refresh}
          </p>
        )}
        {artworkResult.status === 'ready' && <Gallery artworks={artworkResult.artworks}/> }
      </main>
    </>
  )
}

export default App