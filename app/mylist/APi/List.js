export async function getMyList(){
    const data=JSON.parse(localStorage.getItem('myList'))

    console.log(data);
    const movieData=[]
    const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzNTYyNTNmODNjYmYyMmVhYmQ1ZTVjZWM2NTFkYjU2ZSIsIm5iZiI6MTcyMTQxMjg4Ny4yOTI3NTgsInN1YiI6IjY2OTYxMmFmMDcyYjYzZTRjOTczYWZkMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.IRXa3uVba6IrJyUmaARUfZSHSSLIKXN3Ne2HTlh5N5Q'
        }
      };
      

      data?.map((movie)=>{
        console.log('inside loop');
         fetch(`https://api.themoviedb.org/3/movie/${movie}?language=en-US`, options)
        .then(response => response.json()).then(res=>{
           movieData.push({id:res.id,img:res.poster_path})
        }).catch(err => console.error(err));
      })
      console.log(movieData);
      
    return movieData
}