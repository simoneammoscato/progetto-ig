import { useEffect, useState } from "react";
import type { Artwork } from "../data/artworks-types";

export type ArtworksResult = 
  | {status: 'loading'}
  | {status: 'error'; message: string}
  | {status: 'ready'; artworks: Artwork[]}

export function useArtworks(): ArtworksResult {
  const [result, setResult] = useState<ArtworksResult>({status: 'loading'});

  useEffect(() => {
    let ignore = false;
    const load = async () => {
      try {
        const response = await fetch('/artworks.json');
        
        if (!response.ok) throw new Error(`Il server ha risposto con ${response.status}`);

        const artworks = (await response.json()) as Artwork[];

        if (!ignore) {
          setResult({status: 'ready', artworks});
        }
      } catch (error) {
        if (!ignore) {
          const message = error instanceof Error ? error.message : String(error);
          setResult({status: 'error', message});
        }
      }
    };

    load();
    return () => {ignore = true};
  }, []);

  return result
}