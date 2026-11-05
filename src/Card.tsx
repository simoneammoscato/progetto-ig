type CardProps = {
    title: string,
    image_url: string | null,
    otherInfo: string | null
}

export default function Card({title,image_url,otherInfo}: CardProps) {
    return (
        <article className="card">
            <figure>
                {
                    image_url ?
                <img src={image_url} alt={"Image of " + title} /> :
                <div className="placeholder">No image</div>
                }
                <figcaption>{title}</figcaption>
                <p>{otherInfo}</p>
            </figure>
        </article>
    );
}

