import type { Artwork } from "./data/artworks-types"
import { useLanguage } from "./language/LanguageContext";

export default function searchFilter(artworks: Artwork[], search: string, selectedType: string) {
    const {localizeArtwork} = useLanguage()
    return artworks
        .filter((a) => {
            const locA = localizeArtwork(a)
            return (
            locA.title.toLowerCase().includes(search.toLowerCase())
            || locA.creator?.name.toLowerCase().includes(search.toLowerCase())
            )})
        .filter((a) => selectedType==='All types' || a.type===selectedType);
}