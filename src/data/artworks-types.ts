export type Artwork =  {
    id: number,
    title: string,
    accession_number: string,
    tombstone: string,
    title_in_original_language?: string | null,
    creation_date: string,
    creation_date_earliest: number,
    creation_date_latest: number,
    creators?: string[] | null,
    culture: string[],
    techique?: string | null,
    support_materials: Material[],
    measurments?: string | null,
    inscriptions?: Inscription[] | null,
    find_spot?: string | null,
    related_works: Related[],
    did_you_know: string,
    early_education_description?: string | null
    description: string,
    image: Image,
    alternate_images: Image[]

}


type Inscription = {
    inscription?: string |null,
    insctiption_translation?: string | null,
    inscription_remark?: string | null,
    sortorder?: number | null 
}

type Related = {
    id: number,
    description: string,
    relationship?: string | null
}

type Image = {
    url: string,
    width: string,
    height: string
}

type Material = {
    description: string,
    watermarks: string[]
}