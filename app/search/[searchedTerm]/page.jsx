'use client'

import { useEffect ,useState} from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Search({params}){

const[movieData,setMovieData]=useState([])

const router=useRouter();

    const manipulateData=(arr)=>{
        const changedArray=arr?.filter((item)=>item.poster_path != null)
        setMovieData(changedArray)

    }

    const getMovie=()=>{
        const options = {
            method: 'GET',
            headers: {
              accept: 'application/json',
              Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlYjQ1YWM2MjEwOWE1NDIyMWRkYmVmMDBlODc0ZDk0NSIsIm5iZiI6MTcyMjA2MDkwNy4yNDY3MDIsInN1YiI6IjY2OTRmNTYwOTNkZGUzMjY5MzUzNDcwNCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ._7xpH1G6iRt-MlO6t6P06XslatJsBtxAHcIBLE93IiI'
            }
          };
          
          fetch(`https://api.themoviedb.org/3/search/movie?query=${params.searchedTerm}&include_adult=true&language=en-US&page=1`, options)
            .then(response => response.json())
            .then(response =>{ 
                // console.log(response.results)
                return manipulateData(response.results)
            })
            .catch(err => console.error(err));
    }

    useEffect(()=>{
        getMovie();
    },[])


    const handleClick=(id)=>{
        router.push(`/search/details/${id}`)
    }
    
    
        return (
        <>
            <div className="w-full bg-black relative top-0 h-16 "></div>

            {
                movieData.length===0 ? <div className="h-[300px] w-full flex justify-center items-center relative"> <h1 className="text-2xl ">Nothing matches with our record </h1></div> :
            <>
            <h1 className="text-3xl mx-5 my-4 relative">Search Results For {params.searchedTerm.replaceAll('%',' ')}</h1>
              
            <div className="static  relative mt-3 grid grid-cols-5 gap-x-8 gap-y-4 ml-2 mb-20">
        
            {movieData?.map((movie)=>{
                console.log("movie",movie);
                return(<div onClick={()=>handleClick(movie.id)} className="transition duration-300 hover:scale-105 cursor-pointer">
                    <Image
                    tabIndex="0"
                    onError={(e) => console.log("error")}
                    priority
                    
                    src={`https://image.tmdb.org/t/p/original${movie.poster_path}`}
                    onLoad={() => console.log("loading completed")}
                    height={400}
                    width={200}
                    alt={movie.original_title}
                    className="mx-3 rounded-2xl  my-2"/>
                    <h1 className="text-center">{movie.title}</h1>
                    </div>
        )
        })}
            </div></>}
        </> );
    
}