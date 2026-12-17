import { useParams } from "react-router";
import type { Artwork } from "../data/artworks-types"
import { NotFoundPage } from "./NotFoundPage";
import { useLanguage } from "../language/LanguageContext";
import  DOMPurify from "dompurify";
import parse from "html-react-parser"
import "./ArtworkPage.css"


type ArtworkPageProps = {
  artworks: Artwork[];
};

export function ArtworkPage({artworks}: ArtworkPageProps) {
  const {ui, localizeArtwork, term} = useLanguage();
  const {artworkId} = useParams();
  const index = artworks.findIndex((a) => a.id === Number(artworkId));
  if (index === -1) return (
    <>
    {console.log(artworkId)}
    <NotFoundPage />
    </>
  )

  const artwork = localizeArtwork(artworks[index]);
  const cleanDescription = DOMPurify.sanitize(artwork.description, {USE_PROFILES: {html: true}});
  const cleanDYK = DOMPurify.sanitize(artwork.did_you_know, {USE_PROFILES: {html: true}});
  return (
    <main>
      <title>{`${ui.title} · ${artwork.title}`}</title>
      
      <h1>{artwork.title}</h1>
      {artwork.creator 
        ? <em>{artwork.creator?.name}{artwork.creator.nationality ? `, ${term(artwork.creator.nationality)}` : ''} ({artwork.creation_date})</em>
        : <em>{artwork.culture} ({artwork.creation_date})</em>}
      <article className="artwork-panel">
        <figure>
          {
            artwork.image ?
          <img src={artwork.image.url} alt={"Image of " + artwork.title} /> :
          <div className="placeholder">No image</div>
          }
        </figure>

        <aside>
          <section>
            <h2>{ui.description}</h2>
            <p>{parse(cleanDescription)}</p>
          </section>

          <section>
            <h2>{ui.didYouKnow}</h2>
            <p>{parse(cleanDYK)}</p>
          </section>

          {artwork.inscriptions && artwork.inscriptions.length > 0 ? 
          <section>
            <h2>{ui.inscriptions}</h2>
            <ul>
              {artwork.inscriptions?.map((i) => {
                const original = i.inscription;
                const translation = i.inscription_translation;
                console.log(i)
                return (
                  <li key={i.inscription}>{original} {translation ? <em>{translation}</em> : ''}</li>
                )
              })}
            </ul>
          </section>
          : <></>
          }
        </aside>
      </article>
    </main>
  )
}