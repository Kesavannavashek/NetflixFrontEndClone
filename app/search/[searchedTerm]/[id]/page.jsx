'use client'

import { useEffect,useState,useRef } from "react"
import Image from "next/image"


export default function GetDetails({params}){
    
    const[movieData,setMovieData]=useState({})
  

    useEffect(()=>{
        getData();
    },[])

   
      
    
    const getData=()=>{
        const options = {
            method: 'GET',
            headers: {
              accept: 'application/json',
              Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzNTYyNTNmODNjYmYyMmVhYmQ1ZTVjZWM2NTFkYjU2ZSIsIm5iZiI6MTcyMTQxMjg4Ny4yOTI3NTgsInN1YiI6IjY2OTYxMmFmMDcyYjYzZTRjOTczYWZkMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.IRXa3uVba6IrJyUmaARUfZSHSSLIKXN3Ne2HTlh5N5Q'
            }
          };

           fetch(`https://api.themoviedb.org/3/movie/${params.id}?language=en-US`, options).then(res=>res.json()).then(res=>{
            console.log(res);
            return setMovieData(res)})
          
        

    }
    

    return(<>
        <div className="w-full bg-black relative top-0 h-16 "></div>
        <div>
            {
                
                movieData && <div className="relative w-full ">

                    <Image src={`https://image.tmdb.org/t/p/original${movieData.backdrop_path}`} priority alt={movieData.title} width={0} height={0} className="h-[500px] w-full brightness-50"/>
                    <Image src={`https://image.tmdb.org/t/p/original${movieData.poster_path}`} priority alt={movieData.title} width={250} height={500} className="absolute inset-y-16 left-10 rounded-2xl"  />

                    <div className="absolute top-16 left-1/4 ">
                    <h1 className="text-5xl font-bold font-mono">{movieData.title}</h1>
                    <div >
                        {
                            movieData.genres?.map((item)=><span className="mx-3">{item.name}</span> )
                        }
                        <span className="mx-3">Runtime: {movieData.runtime} Min</span>
                    </div>
                    <p className="mx-4 my-3 indent-8 w-[75%]">{movieData.overview}</p>

                    </div>

                    
                </div>
            }
        </div>
        </>
    )
}