import type { Artwork } from "./data/artworks-types"

export default function searchFilter(artworks: Artwork[], search: string, selectedType: string) {
    return artworks
        .filter((a) => {
            return (
            a.title.toLowerCase().includes(search.toLowerCase())
            || a.creator?.name.toLowerCase().includes(search.toLowerCase())
            )})
        .filter((a) => selectedType==='All types' || a.type===selectedType);
}