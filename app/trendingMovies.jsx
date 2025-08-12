'use client'
import { useEffect, useState } from "react"
import SmallCarousel from './smallCarousel.jsx'
import { getTrendingMovies } from "./API/getTrendingMovies.mjs";

export default function TrendingMovies(){

    

    const[data,setData]=useState([])

    useEffect(()=>{
        getData();
    },[])

    async function getData(){
        await getTrendingMovies().then(res=>{
            console.log(res)
           return setData(res)
    })
    }


    return(
        data && <SmallCarousel imageData={data}/>
    )
}
        
       