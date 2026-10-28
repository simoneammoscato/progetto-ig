export type Artwork =  {
    id: number,
    title: string,
    date_display: string,
    date_start: number,
    date_end: number,
    artist_display: string,
    description: string,
    dimensions: string,
    medium_display: string,
    edition?: string | null,
    alt_titles?: string[] | null,
    image_id?: string | null,
    technique_titles: string[],
    material_titles: string[],
    style_titles: string[],
    artist_titles: string[]
}

export type Response = {
    data: Artwork[],
    iiif_url: string,
}