import MyList1 from "./mylist1"
export default function MyList(){

    return(
        <>
        <div className="w-full bg-black fixed top-0 h-16 z-20"></div>
        <div className="relative top-16 ">
            <h2 className="text-3xl m-3">Yours Watchlist</h2>
            <div>
                <MyList1/>
            </div>
        </div>
        </>
    )
}