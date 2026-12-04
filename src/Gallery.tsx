import { createRef, useRef, useState } from "react";
import Card from "./Card";
import type { Artwork, SortKeys} from "./data/artworks-types";
import SearchBox from "./SearchBox";
import searchFilter from "./searchFilter";
import TypeSelector from "./TypeSelector";
import SortSelector from "./SortSelector";
import gallerySorter from "./gallerySorter";
import { useLanguage } from "./language/LanguageContext";
import { ScrollToTop } from "./ScrollToTop";


type GalleryProps = {
  artworks: Artwork[],
}



export default function Gallery({artworks}: GalleryProps) {
  const [search, setSearch] = useState<string>('');
  const [type, setType] = useState<string>('All types');
  const [selectedOrder, setOrder] = useState<SortKeys>('Relevance')
  const {localizeArtwork} = useLanguage();

  const galleryRef = useRef<HTMLElement>(null);
  const orders: SortKeys[] = ['Relevance', 'Title: A-Z', 'Title: Z-A', 'Date: Old-New', 'Date: New-Old'];
  const artworkTypes = [... new Set(artworks.flatMap((a) => a.type))];
    
  const shown = searchFilter(artworks, search, type);
  const sorted = gallerySorter(shown, selectedOrder)
  return (
    <section ref={galleryRef}>
      <div className="toolbar">
        <SearchBox search={search} onChange={setSearch}/>
        <TypeSelector types={artworkTypes} selected={type} onChange={setType} />
        <SortSelector orders={orders} onChange={setOrder} />
      </div>

      <ScrollToTop targetRef={galleryRef}/>

      <div className='gallery'>
        {
          sorted.map(a =>{ 
            const trad = localizeArtwork(a)
            return (<Card
              key={a.id}
              title={trad.title}
              image_url = {a.image.url}
              otherInfo={trad.creator ? trad.creator.name : trad.culture[0]}
            />)
          })
        } 
      </div>
    </section>
)
}