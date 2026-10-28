import Card from "./Card";
import type { Artwork} from "./data/artworks-types";

type GalleryProps = {
    artworks: Artwork[],
    base_url: string
}

export default function Gallery({artworks, base_url}: GalleryProps) {
    return (
        <div className='gallery'>
            {
                artworks.map(a => <Card
                    key={a.id}
                    title={a.title}
                    artist_display={a.artist_display}
                    image_id={a.image_id}
                    base_url={base_url}
                />)
            }

        </div>
    )
}