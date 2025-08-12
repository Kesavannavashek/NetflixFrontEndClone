import Link from "next/link"

export default function NavBar(){

    return(
        <div className=" w-3/6 flex justify-around fixed left-40 top-5 text-xl">
            <Link href="/movies">Movies</Link>
            <Link href="/tvshows">Tv Shows</Link>
            <Link href="/mylist">My List</Link>
        </div>
    )
}