import translations from '../data/it.json' 
import type { ArtworkText, Language } from './types'

export const artworkTranslations: Record<Language, Record<string, ArtworkText>> = {
  en: {},
  it: translations.artworks
}