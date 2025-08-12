import GetMovie from "../movies/getHorrorMovies"
export default function Movies(){


return(
    <>
    <div className="w-full bg-black fixed top-0 h-16 z-20"> </div>
    <div className="relative top-16 "><h2 className=" text-3xl font-mono  font-bold ml-3 my-2 sticky top-16 bg-black z-10">crime</h2>
    <GetMovie id={80} category={'tv'}/>
    <h2 className=" text-3xl font-mono  font-bold ml-3 my-2 sticky top-16  bg-black z-10">Documentry</h2>
    <GetMovie id={99} category={'tv'}/>
    <h2 className=" text-3xl font-mono  font-bold ml-3 my-2 sticky top-16  bg-black z-10">Mystrey</h2>
    <GetMovie id={9648} category={'tv'}/>
    <h2 className=" text-3xl font-mono  font-bold ml-3 my-2 sticky top-16  bg-black z-10">Action & Adventure</h2>
    <GetMovie id={10759} category={'tv'}/>
    </div>
    </>
)
}