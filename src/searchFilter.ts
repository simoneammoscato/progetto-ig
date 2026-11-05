import type { Artwork } from "./data/artworks-types"

export default function searchFilter(artworks: Artwork[], search: string) {
    const filteredTitle = artworks.filter((a)=>a.title.toLowerCase().includes(search.toLowerCase()));
    const filteredCreator = artworks.filter((a)=>a.creator?.name.toLowerCase().includes(search.toLowerCase()));
    const shown = [... new Set(filteredTitle.concat(filteredCreator))]
    return shown;
}