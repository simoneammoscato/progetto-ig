import './App.css'
import type { Artwork } from './data/artworks-types'
import rawdata from './data/artworks.json'
import Gallery from './Gallery'


const artworks: Artwork[] = rawdata

function App () {
    return (
        <>
            <header>Art Gallery</header>

            <main>
                <Gallery artworks={artworks}/>
            </main>
        </>
    )
}

export default App