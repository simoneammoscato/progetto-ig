import './App.css'
import { type Response } from './data/artworks-types'
import rawdata from './data/artworks.json'
import Gallery from './Gallery'


const response: Response = rawdata
const artworks = response.data
const base_url = response.iiif_url

function App () {
    return (
        <>
        <header>Art Gallery</header>

        <main>
            <Gallery artworks={artworks} base_url={base_url}/>
        </main>
        </>
    )
}

export default App