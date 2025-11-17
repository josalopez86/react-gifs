import { CustomHeader } from './shared/components/CustomHeader'
import { SearchBar } from './shared/components/SearchBar'
import { PreviousSerches } from './gifs/components/PreviousSearches'
import { GifList } from './gifs/components/GifList'
import { useGifs } from './gifs/hooks/useGifs'

export const GifsApp = () => {

  const{previousSearches, gifs, handleSearch, handleTermClicked} = useGifs();
   

  return (
    <>
        {/* header */}
        <CustomHeader title='Gifs browser' description="Look for your favorite gif and share it"/>

        {/* search */}
        <SearchBar inputPlaceholder='Search Gif' buttonText='Search' onSearch={handleSearch}/>

        {/* previous search */}
        <PreviousSerches searches={previousSearches} onlabelClick={handleTermClicked}/>

        {/* Gifs */}
        <GifList gifs={gifs}/>

    </>
  )
}
