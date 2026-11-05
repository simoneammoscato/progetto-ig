import { useState } from "react";
import Card from "./Card";
import type { Artwork} from "./data/artworks-types";
import SearchBox from "./SearchBox";
import searchFilter from "./searchFilter";

type GalleryProps = {
    artworks: Artwork[],
}

export default function Gallery({artworks}: GalleryProps) {
    const [search, setSearch] = useState<string>('');
    const shown = searchFilter(artworks, search);
    return (
        <section>
            <div className="toolbar">
                <SearchBox search={search} onChange={setSearch}/>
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