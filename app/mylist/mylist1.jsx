'use client'
import DeleteIcon from '@mui/icons-material/Delete';
import Image from "next/image"
import { useEffect, useState } from "react" 
export default function MyList1(){

    const[movieData,setMovieData]=useState([])
    const[isFirst,setIsFirst]=useState(true)

    useEffect(()=>{
        getData()
        
    },[])
   
     const getData=()=>{
        console.log(isFirst);
        

            console.log('In Get Data');
            const idData=JSON.parse(localStorage.getItem('myList'))
            console.log('Data',idData);
             getMovieDetail(idData)
   
    }

    


    const getMovieDetail=(data)=>{
        
        const options = {
            method: 'GET',
            headers: {
              accept: 'application/json',
              Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzNTYyNTNmODNjYmYyMmVhYmQ1ZTVjZWM2NTFkYjU2ZSIsIm5iZiI6MTcyMTQxMjg4Ny4yOTI3NTgsInN1YiI6IjY2OTYxMmFmMDcyYjYzZTRjOTczYWZkMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.IRXa3uVba6IrJyUmaARUfZSHSSLIKXN3Ne2HTlh5N5Q'
            }
          };
          
          console.log('Data',data);
          data?.map(async(movie)=>{
            
             let response=await fetch(`https://api.themoviedb.org/3/movie/${movie}?language=en-US`, options)

             if(response.ok){

                response.json().then(res=>{
                    // console.log('Res',res.id,res.poster_path);
                 setMovieData(prev=>(
                    [...prev,{id:res.id,imgPath:res.poster_path}]
                    
                ))
               
                })
                
            
                
                
             }
          })
          
          setIsFirst(false);
         
    }


    


    const handleClick=(id)=>{
        const filterdArray=data.filter(movie=>(movie.id!==id))
        
        localStorage.setItem('myList',JSON.stringify(filterdArray))
        return setMovieData(filterdArray)
    }

    return(<>

{
    movieData.length!==0 ?   <div className="grid grid-cols-5 mb-20 ml-5">
           {
            movieData?.map((movie)=>{
                
                console.log('in Return',movie);

                return(

                    <div className="relative mx-3 transition duration-300 hover:scale-105 cursor-pointer mb-5">
                    <Image tabIndex='0' onError={(e)=>console.log('error')} priority key={movie.id} src={`https://image.tmdb.org/t/p/original${movie.imgPath}`} onLoad={()=>console.log('loading completed')} height={400} width={200} alt={'img'} className="  rounded-2xl "/>
                    <button onClick={()=>handleClick(movie.id)} className="absolute lg:top-4 lg:right-14 bg-white rounded-full  sm:right-2 sm:top-3 hover:scale-110 hover:rotate-45  "><DeleteIcon className="text-black"/></button>
                    </div>
                )
            })
           }
             </div>

             :

             <div className="h-64 flex justify-center items-center"><h1 className="my-5 text-3xl font-mono text">None in your watchlist</h1></div>
    
    
    }
    </>
    )
}