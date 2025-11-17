import { useState } from 'react'

export const useCounter = (initialValue: number = 5) => {
    const [counter, setCounter] = useState(initialValue);

    const handleAdd=()=>{
        setCounter(counter + 1);
    }

    const handleSubs=()=>{
        setCounter( prevState => prevState - 1);
    }

    const handleReset=()=>{
        setCounter(initialValue);
    }


  
    return {
        //values
        counter,

        //Methods / Actions
        handleAdd,
        handleSubs,
        handleReset
    };
}