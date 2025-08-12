'use client'
import Image from "next/image";
import { CustomLeftArrow, CustomRightArrow} from './leftIcon.jsx'
import 'react-multi-carousel/lib/styles.css';
import Carousel from 'react-multi-carousel';
export default function SmallCarousel({imageData}){

    
    
    return(
        
        <Carousel 
        
        rewind={true}
        keyBoardControl={true}
        arrows={true}
        customLeftArrow={<CustomLeftArrow/>}
        customRightArrow={<CustomRightArrow/>}
        customTransition="500ms ease-in"
        containerClass="container"
        draggable
        swipeable
        ssr={true}
        focusOnSelect={false}
        additionalTransfrom={0}
        renderArrowsWhenDisabled={false}
        responsive={{
        desktop: {
        breakpoint: {
            max: 3000,
            min: 1024
        },
        items: 6,
        },
        mobile: {
        breakpoint: {
            max: 464,
            min: 0
        },
        items: 2,
        },
        tablet: {
        breakpoint: {
            max: 1024,
            min: 464
        },
        items: 3,
        }
    }}
        className="ml-7 mt-3 pb-6">
            {
                imageData?.map(movie=>(
                    <Image tabIndex='0' key={movie.id} src={`https://image.tmdb.org/t/p/original${movie.img}`} priority height={400} width={200} alt={'img'} className="mx-3 rounded-2xl transition duration-300 hover:scale-105 cursor-pointer mt-2"/>
                ))
            }
            
        </Carousel>
    )
}