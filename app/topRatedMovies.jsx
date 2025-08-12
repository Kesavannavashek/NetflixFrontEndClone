'use client'
import { useEffect, useState } from "react"
import SmallCarousel from './smallCarousel.jsx'
import { getTopRatedMovies } from "./API/getTopRated.js"

export default function TopRated(){


    const[data,setData]=useState([])

    useEffect(()=>{
        getData();
    },[])

    async function getData(){
        await getTopRatedMovies().then(res=>{
           return setData(res)
    })
    }


    return(
        data && <SmallCarousel imageData={data}/>
    )
}
        
       