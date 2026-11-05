import type { Artwork } from "./data/artworks-types"

export default function searchFilter(artworks: Artwork[], search: string, selectedType: string) {
    const filteredTitle = artworks.filter((a)=>a.title.toLowerCase().includes(search.toLowerCase()));
    const filteredCreator = artworks.filter((a)=>a.creator?.name.toLowerCase().includes(search.toLowerCase()));
    const bySearchBar = [... new Set(filteredTitle.concat(filteredCreator))]

    const shown = bySearchBar.filter((a) => selectedType==='All types' || a.type===selectedType)
    return shown;
}