import Card from "./Card";
import type { Artwork} from "./data/artworks-types";

type GalleryProps = {
    artworks: Artwork[],
}

export default function Gallery({artworks}: GalleryProps) {
    return (
        <div className='gallery'>
            {
                artworks.map(a => <Card
                    key={a.id}
                    title={a.title}
                    image_url = {a.image.url}
                />)
            }

        </div>
    )
}