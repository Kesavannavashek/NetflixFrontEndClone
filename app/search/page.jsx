import GetMovie from "../movies/getHorrorMovies"
export default function Search(){

    return(
        <>
        <div className="w-full bg-black fixed top-0 h-16 z-20"> </div>
        <div className="relative top-16 ">
        <GetMovie id={28} category={'movie'}/>
        <GetMovie id={14} category={'movie'}/>
        <GetMovie id={27} category={'movie'}/>
        <GetMovie id={878} category={'movie'}/>
        </div>
        </>
    )
}