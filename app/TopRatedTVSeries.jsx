'use client'
import SmallCarousel from "./smallCarousel"
import { useState ,useEffect } from "react"
import { getTopRatedSeries } from "./API/getTopRatedSeries"
export default function TopRatedTVSeries(){

    const[data,setData]=useState([])

    useEffect(()=>{
        getData();
    },[])

    async function getData(){
        await getTopRatedSeries().then(res=>{
           return setData(res)
    })
    }


    return(
        data && <SmallCarousel imageData={data}/>
    )
}