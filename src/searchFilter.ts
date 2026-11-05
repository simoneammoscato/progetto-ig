import type { Artwork } from "./data/artworks-types"


export default function searchFilter(artworks: Artwork[], search: string) {
    const shown = artworks.filter((a)=>a.title.toLowerCase().includes(search.toLowerCase()))
    return shown;
}