import TrendingMovies from "./trendingMovies";
import CarouselDefault from "./carousel";
import TopRated from "./topRatedMovies";
import TopRatedTVSeries from "./TopRatedTVSeries";

export default function Home() {


  return (
<div>
  
  <div className='z-10'>
    <CarouselDefault/>
  </div>
 
  <div>
    <h2 className="bg-black mt-3 mx-3 text-3xl font-sans ">Trending Movies</h2>
    <TrendingMovies/>
  </div>
  <div>
    <h2 className="bg-black  mx-3 text-3xl font-sans ">TopRated Movies</h2>
    <TopRated/>
  </div>
  <div>
    <h2 className="bg-black  mx-3 text-3xl font-sans ">TopRated Series</h2>
    <TopRatedTVSeries/>
  </div>
  
</div>
  );
}
