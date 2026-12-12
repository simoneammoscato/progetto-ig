import { useRef} from "react";
import Card from "../Card";
import type { Artwork, SortKeys} from "../data/artworks-types";
import SearchBox from "../SearchBox";
import searchFilter from "../searchFilter";
import TypeSelector from "../TypeSelector";
import SortSelector from "../SortSelector";
import gallerySorter from "../gallerySorter";
import { useLanguage } from "../language/LanguageContext";
import { ScrollToTop } from "../ScrollToTop";
import { NavLink, useSearchParams } from "react-router";


type GalleryProps = {
  artworks: Artwork[],
}



export default function Gallery({artworks}: GalleryProps) {
  const {ui, localizeArtwork} = useLanguage();

  const galleryRef = useRef<HTMLElement>(null);
  const [params, setParams] = useSearchParams();

  const artworkTypes = [... new Set(artworks.flatMap((a) => a.type))];
  const orders: SortKeys[] = ['Relevance', 'Title: A-Z', 'Title: Z-A', 'Date: Old-New', 'Date: New-Old'];

  const query = params.get('search') ?? '';
  const type = artworkTypes.find((filter) => filter === params.get('type')) ?? 'All types';
  const sortOrder = orders.find((filter) => filter === params.get('order')) ?? 'Relevance';

  const setParam = (name: string, value: string, initial: string) => {
    setParams(
      (current) => {
      const next = new URLSearchParams(current);

      if (value === initial) {
        next.delete(name);
      } else {
        next.set(name, value)
      }

      return next
    }, {replace: true})
  };

  const reset = () => {
    setParams({}, {replace: true});
  }
    
  const shown = searchFilter(artworks, query, type);
  const sorted = gallerySorter(shown, sortOrder);

  const nationalities = [...new Set(artworks.map((a) => a.creator?.nationality) )]
  console.log(nationalities)
  return (
    <section ref={galleryRef}>
      <div className="toolbar">
        <SearchBox search={query} onChange={(value) => setParam('search', value, '')}/>
        <TypeSelector types={artworkTypes} selected={type} onChange={(value) => setParam('type', value, 'All types')} />
        <SortSelector orders={orders} selected={sortOrder} onChange={(value) => setParam('order', value, 'Relevance')} />
        <button onClick={reset}>{ui.reset}</button>
        {shown.length > 0 
          ? <p>{ui.shown}: {shown.length}/{artworks.length}</p>
          : <p>{ui.noShown}</p>
        }
      </div>

      <ScrollToTop targetRef={galleryRef}/>

      <div className='gallery'>
        {
          sorted.map(a =>{ 
            const trad = localizeArtwork(a)
            return (
              <NavLink key={a.id} to={`/artworks/${a.id}`} style={{textDecoration: "none", color: "inherit"}}>
                <Card
                title={trad.title}
                image_url = {a.image.url}
                otherInfo={trad.creator ? trad.creator.name : trad.culture[0]}
                />
              </NavLink>)
          })
        } 
      </div>
    </section>
)
}