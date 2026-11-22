import type { Artwork } from "./data/artworks-types";
import type { SortKeys } from "./data/artworks-types";

export default function gallerySorter(shown: Artwork[], sortOrder: SortKeys) {
    switch (sortOrder) {
        case 'Relevance': return shown;
        case 'Title: A-Z': return shown.sort((a,b) => a.title.localeCompare(b.title));
        case 'Title: Z-A': return shown.sort((a,b) => b.title.localeCompare(a.title));
        case 'Date: Old-New': return shown.sort((a,b) => a.creation_date_earliest - b.creation_date_earliest);
        case 'Date: New-Old': return shown.sort((a,b) => b.creation_date_earliest - a.creation_date_earliest);
    }
}