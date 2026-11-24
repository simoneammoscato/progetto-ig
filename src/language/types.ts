import type { Artwork } from "../data/artworks-types"

export type ArtworkText = Pick<Artwork, 'title'>

export type Translation = {
  terms: Record<string, string>,
  artworks: Record<string, ArtworkText>
}

export type Language = 'en' | 'it';