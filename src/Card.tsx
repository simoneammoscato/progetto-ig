type CardProps = {
    title: string,
    artist_display: string,
    image_id?: string | null,
    base_url: string
}

export default function Card({title,artist_display,image_id, base_url}: CardProps) {
    const total_url= `${base_url}/${image_id}/full/112,/0/default.jpg`
    return (
        <article className="card">
            <figure>
                {
                    image_id ?
                <img src={total_url} alt={"Image of " + title} referrerPolicy="no-referrer"/> :
                <div className="placeholder">No image</div>
                }
                <figcaption>{title}</figcaption>
            </figure>
            <p className="meta">{artist_display}</p>
        </article>
    );
}

