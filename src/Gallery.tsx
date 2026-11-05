import { useState } from "react";
import Card from "./Card";
import type { Artwork} from "./data/artworks-types";
import SearchBox from "./SearchBox";
import searchFilter from "./searchFilter";
import TypeSelector from "./TypeSelector";
import SortSelector from "./SortSelector";
import gallerySorter from "./gallerySorter";

type GalleryProps = {
    artworks: Artwork[],
}

export type SortKeys = 'Relevance' | 'Title: A-Z' | 'Title: Z-A' | 'Date: Old-New' | 'Date: New-Old'

export default function Gallery({artworks}: GalleryProps) {
    const [search, setSearch] = useState<string>('');
    const [selectedType, setType] = useState<string>('All types');
    const [selectedOrder, setOrder] = useState<SortKeys>('Relevance')
    const orders: SortKeys[] = ['Relevance', 'Title: A-Z', 'Title: Z-A', 'Date: Old-New', 'Date: New-Old']


    const types = ['All types', ... new Set(artworks.flatMap((a) => a.type))];
    
    const shown = searchFilter(artworks, search, selectedType);
    const sorted = gallerySorter(shown, selectedOrder)
    return (
        <section>
            <div className="toolbar">
                <SearchBox search={search} onChange={setSearch}/>
                <TypeSelector types={types} selected={selectedType} onChange={setType} />
                <SortSelector orders={orders} onChange={setOrder} />
            </div>

            <div className='gallery'>
                {
                    sorted.map(a => <Card
                        key={a.id}
                        title={a.title}
                        image_url = {a.image.url}
                        otherInfo={a.creator ? a.creator.name : a.culture[0]}
                    />)
                }
            </div>
        </section>
    )
}