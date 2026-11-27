import translations from '../data/it.json' 
import type { ArtworkTranslation, Language } from './types'

export const artworkTranslations: Record<Language, Record<string, ArtworkTranslation>> = {
  en: {},
  it: translations.artworks
}