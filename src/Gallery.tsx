import { useState } from "react";
import Card from "./Card";
import type { Artwork} from "./data/artworks-types";
import SearchBox from "./SearchBox";
import searchFilter from "./searchFilter";
import TypeSelector from "./TypeSelector";

type GalleryProps = {
    artworks: Artwork[],
}

export default function Gallery({artworks}: GalleryProps) {
    const [search, setSearch] = useState<string>('');
    const [selectedType, setType] = useState<string>('All types')

    const types = ['All types', ... new Set(artworks.flatMap((a) => a.type))];
    
    const shown = searchFilter(artworks, search, selectedType);
    return (
        <section>
            <div className="toolbar">
                <SearchBox search={search} onChange={setSearch}/>
                <TypeSelector types={types} selected={selectedType} onChange={setType} />
            </div>

            <div className='gallery'>
                {
                    shown.map(a => <Card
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