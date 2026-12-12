import { Route, Routes } from 'react-router'
import './App.css'
import { useArtworks } from './hooks/useArtworks'
import { useLanguage } from './language/LanguageContext'
import { NotFoundPage } from './pages/NotFoundPage'
import { HomePage } from './pages/HomePage'
import { ArtworkPage } from './pages/ArtworkPage'


function App () {
  const artworkResult = useArtworks();
  const {ui} = useLanguage();
  return (
    <>
      {artworkResult.status === 'loading' && <p>{ui.loadingArtworks}</p>}
      {artworkResult.status === 'error' && (
        <p role='alert'>
          {ui.artworksError}: {artworkResult.message}. {ui.refresh}
        </p>
      )}
      {artworkResult.status === 'ready' && (
        <Routes>
          <Route path='/' element={<HomePage artworks={artworkResult.artworks} /> } />
          <Route path='/artworks/:artworkId' element={<ArtworkPage artworks={artworkResult.artworks} />} />
          <Route path='*' element={<NotFoundPage />} />
        </Routes>
      ) }
    </>
  )
}

export default App