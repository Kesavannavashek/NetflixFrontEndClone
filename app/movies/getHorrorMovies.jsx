"use client";
import { useEffect, useState } from "react";
import { getMovieData } from "./API/getHorrorMovies";
import Image from "next/image";

export default function GetMovie({ id, category }) {
  const [data, setData] = useState([]);



  const getData=async()=>{
    let response=await getMovieData(id, category)
    // console.log('res2',response);

    if(response && response.length !==0){
        manipulateData(response);
    }

    else{
        setData([])
    }
    
  }


  const manipulateData=(response)=>{
    const imgPaths=[]
    for(let i=0;i<10;i++){
        imgPaths.push({id:response.results[i].id,imgPath:response.results[i].poster_path})
    }

    // console.log('img',imgPaths);
    setData(imgPaths);
    
  }
  
  /* async function getData() {
      let response=await getMovieData(id, category)
      console.log('res2',response);
      manipulateData(response);
      } */

    
       
      
      
      useEffect(() => {
          getData();
        }, []);

  console.log(data,"data",data?.length)

  return (
    <div className="grid grid-cols-5 gap-x-8 gap-y-4 ml-2 mb-20">
      {/* {data?.map((movie) => (
        <Image
          tabIndex="0"
          onError={(e) => console.log("error")}
          priority
          key={movie.id}
          src={`https://image.tmdb.org/t/p/original${movie.img}`}
          onLoad={() => console.log("loading completed")}
          height={400}
          width={200}
          alt={"img"}
          className="mx-3 rounded-2xl transition duration-300 hover:scale-105 cursor-pointer my-2"
        />
      ))} */}

{data?.map((movieList)=>{
    console.log("movielist",movieList);
return(
    <Image
    tabIndex="0"
    onError={(e) => console.log("error")}
    priority
    key={movieList.id}
    src={`https://image.tmdb.org/t/p/original${movieList.imgPath}`}
    onLoad={() => console.log("loading completed")}
    height={400}
    width={200}
    alt={"img"}
    className="mx-3 rounded-2xl transition duration-300 hover:scale-105 cursor-pointer my-2"
  />
)
})}
    </div>
  );
}
