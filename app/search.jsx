'use client'
import SearchIcon from '@mui/icons-material/Search';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputAdornment from '@mui/material/InputAdornment';
import { useRouter } from 'next/navigation';
import { useState } from "react";

export default function Search() {

    const router=useRouter();
    

    const [isToggle, setIsToggle] = useState(false);

    const handleClick = () => {
        setIsToggle(true);
    }

    const handleSubmit=(e)=>{
        e.preventDefault();
        const searchedTerm=e.target.movieInput.value;
        console.log(searchedTerm);
        router.push(`/search/${searchedTerm}`)
        e.target.movieInput.value=''
    }

    return (
        <div className="relative ">
            {isToggle ? 
                <div className='w-full animation-scale'>
                    <form onSubmit={handleSubmit} className='flex items-center animation-scale'>
                        <OutlinedInput 
                            className='fixed animation-scale right-10 top-5 h-5 text-white text-lg  w-23 border rounded-full p-4'
                            type='text'
                            name='movieInput'
                            endAdornment={
                                <InputAdornment position='end'>
                                    <button type="submit"><SearchIcon className='text-white'/></button>
                                </InputAdornment>
                            }
                        />
                    </form>
                </div> :
                <button onClick={handleClick}>
                    <SearchIcon className="text-3xl fixed right-10 top-5 text-white"/>
                </button> 
            }
        </div>
    );
}
