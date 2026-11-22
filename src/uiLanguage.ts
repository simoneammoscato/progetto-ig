import itTerms from './data/it.json'

export const ui = {
  en: {
    title: 'Art Gallery',
    langSelector: 'Language',
    searchLabel: 'Search by title or creator',
    typeLabel: 'Type',
    sortLabel: 'Sort by',
    allTypes: 'All types'
  },
  it: {
    title: 'Galleria d’Arte',
    langSelector: 'Lingua',
    searchLabel: 'Cerca per titolo o artista',
    typeLabel: 'Tipo',
    sortLabel: 'Ordina per',
    allTypes: 'Tutti i tipi'
  }
};

export type Language = keyof typeof ui;

export const terms: Record<Language, Record<string, string>> = {
  en: {},
  it: itTerms.terms
}