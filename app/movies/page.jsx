import GetMovie from "./getHorrorMovies"
export default function Movies(){




return(
    <>
    <div className="w-full bg-black fixed top-0 h-16 z-20"> </div>
    <div className="relative top-16 "><h2 className=" text-3xl font-mono  font-bold ml-3 my-2 sticky top-16 bg-black z-10">Action</h2>
    <GetMovie id={28} category={'movie'}/>
    <h2 className=" text-3xl font-mono  font-bold ml-3 my-2 sticky top-16  bg-black z-10">Fantacy</h2>
    <GetMovie id={14} category={'movie'}/>
    <h2 className=" text-3xl font-mono  font-bold ml-3 my-2 sticky top-16  bg-black z-10">Horror</h2>
    <GetMovie id={27} category={'movie'}/>
    <h2 className=" text-3xl font-mono  font-bold ml-3 my-2 sticky top-16  bg-black z-10">Science Fiction</h2>
    <GetMovie id={878} category={'movie'}/>
    </div>
    </>
)
}