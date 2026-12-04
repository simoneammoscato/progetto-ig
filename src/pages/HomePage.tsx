import type { Artwork } from "../data/artworks-types"
import { useLanguage } from "../language/LanguageContext";
import { LanguageSelector } from "../LanguageSelector";
import Gallery from "./Gallery";

type HomePageProps = {
  artworks: Artwork[];
}

export function HomePage({artworks}: HomePageProps) {
  const {ui} = useLanguage();
  return (
    <>
    <title>{ui.title}</title>
    <header>
      <h1>
        {ui.title}
      </h1>
      <LanguageSelector />
    </header>
    <main>
      <Gallery artworks={artworks} />
    </main>
    </>
  )
}