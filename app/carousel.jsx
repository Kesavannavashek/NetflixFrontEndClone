'use client';
import Carousel from 'react-multi-carousel';
import Image from "next/image";
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import AddIcon from '@mui/icons-material/Add';
import { getPopularMovie } from './API/getData';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-multi-carousel/lib/styles.css';
import { useEffect, useState } from 'react';

export default function CarouselDefault() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getPopularMovie();
        setMovies(data);
      } catch (error) {
        console.error('Error fetching movies:', error);
      }
    }
    fetchData();
  }, []);

  const handleClick = (id) => {
    let myList = JSON.parse(localStorage.getItem('myList')) || [];
    
    if (myList.includes(id)) {
      alert('Movie already in the list');
    } else {
      myList.push(id);
      localStorage.setItem('myList', JSON.stringify(myList));
      notify();
    }
  };

  const notify = () => {
    toast.success('Successfully added to My List', {
      position: 'bottom-center',
    });
  };

  return (
    <>
      <ToastContainer />
      <Carousel
        arrows={false}
        additionalTransfrom={0}
        autoPlay
        autoPlaySpeed={3000}
        centerMode={false}
        className=""
        containerClass="container-with-dots"
        dotListClass=""
        draggable
        focusOnSelect
        infinite
        itemClass=""
        keyBoardControl
        renderArrowsWhenDisabled={false}
        renderDotsOutside={false}
        responsive={{
          desktop: {
            breakpoint: { max: 3000, min: 1024 },
            items: 1,
          },
          mobile: {
            breakpoint: { max: 464, min: 0 },
            items: 1,
          },
          tablet: {
            breakpoint: { max: 1024, min: 464 },
            items: 1,
          },
        }}
        rewind={false}
        rewindWithAnimation={false}
        showDots={false}
        sliderClass=""
        slidesToSlide={1}
      >
        {movies?.map((movie) => (
          <div key={movie.id} tabIndex="0" className="relative top-0 h-[650px]">
            <div className="h-full">
              <Image
                src={`https://image.tmdb.org/t/p/original${movie.img}`}
                width={0}
                height={0}
                priority
                sizes="100vw"
                className="w-full h-full brightness-50"
                alt={movie.title}
              />
            </div>
            <div className="absolute z-10 bottom-20 flex ml-10 flex-col">
              <h1 className="my-[20px] font-sans text-5xl font-bold">{movie.title}</h1>
              <p className="w-[50%] text-lg text-justify">{movie.desc}</p>
              <div className="mt-[20px] w-[50%] flex justify-center items-center">
                <button className="mr-20 transition hover:scale-105 bg-red-500 px-4 py-1 rounded-lg">
                  <PlayArrowIcon /> Play
                </button>
                <button onClick={() => handleClick(movie.id)} className="mx-10 transition hover:scale-105 px-4 py-1 bg-black rounded-lg">
                  <AddIcon /> My List
                </button>
              </div>
            </div>
            <div className="h-3 absolute bottom-0 w-full z-50 bg-black shadow-[-1px_-1px_15px_10px_rgba(0,0,0,1)]"></div>
          </div>
        ))}
      </Carousel>
    </>
  );
}
