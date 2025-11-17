import { useState, type KeyboardEvent } from 'react'

interface Props{
    inputPlaceholder?: string;
    buttonText: string;
    onSearch:(query: string) => void;
}

export const SearchBar = ({inputPlaceholder = "Search", buttonText, onSearch}: Props) => {
    const [search, setSearch]= useState("");
    // useEffect(()=> {
    //     const timeOutId = setTimeout(() => {
    //         onSearch(search);
    //     }, 7000);

    //     return()=>{
    //         clearTimeout(timeOutId);
    //     };
    // });

    const handleClick = ()=>{        
        if(search==="") return;
        onSearch(search);
        setSearch("");
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
                    if (event.key === 'Enter') {
                        handleClick();
                    }
                };
    
  return (<div className="search-container">
            <input type='text' placeholder={inputPlaceholder} id='txtInput' 
            value={search}
            onChange={(event)=>setSearch(event.target.value)}
            onKeyDown={(event)=>handleKeyDown(event)}
            />
            <button onClick={handleClick}>{buttonText}</button>
        </div>);
}

