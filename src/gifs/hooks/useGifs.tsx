import { useRef, useState } from 'react'
import type { Gif } from '../interfaces/gif.interface';
import { getGifsByQuery } from '../actions/get-gifs-by-query.action';

//const gifsCache: Record<string, Gif[]> = {};

export const useGifs = () => {
    const [previousSearches, setPreviousSearches] = useState<string[]>([]);
    const [gifs, setGifs] = useState<Gif[]>([]);
    
    const gifsCache = useRef<Record<string, Gif[]>>({});

    
        const handleTermClicked = async(term: string) => {            
            if(gifsCache.current[term])
            {
                setGifs(gifsCache.current[term]);
                return;
            }

            const gifs = await getGifsByQuery(term);
            setGifs(gifs);
        }
    
        const handleSearch = async(query: string) => {
          query = query.toLowerCase().trim();
          
          if(previousSearches.includes(query)) return;
          setPreviousSearches([query, ...previousSearches.slice(0,7)]);
          
          const gifsResponse = await getGifsByQuery(query);
          setGifs(gifsResponse);
          gifsCache.current[query]= gifsResponse;
        }


  return{
    //variables
    previousSearches,
    gifs,
    //Methods
    handleTermClicked,
    handleSearch

  }
}
