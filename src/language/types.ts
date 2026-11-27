
export type ArtworkTranslation = {
  title: string,
  culture: string[],
  description: string,
  did_you_know: string,
  find_spot: string | null,
  technique: string | null,
  creator: {name: string} | null,
  inscriptions: {inscription: string | null, inscription_translation: string | null}[]
}

export type Translation = {
  terms: Record<string, string>,
  artworks: Record<string, ArtworkTranslation>
}

export type Language = 'en' | 'it';