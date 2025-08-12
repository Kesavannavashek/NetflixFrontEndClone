


export async function getMovieData(id,category){

      const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzNTYyNTNmODNjYmYyMmVhYmQ1ZTVjZWM2NTFkYjU2ZSIsIm5iZiI6MTcyMTQxMjg4Ny4yOTI3NTgsInN1YiI6IjY2OTYxMmFmMDcyYjYzZTRjOTczYWZkMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.IRXa3uVba6IrJyUmaARUfZSHSSLIKXN3Ne2HTlh5N5Q'
        }
      };
 
      let response =await fetch(`https://api.themoviedb.org/3/discover/${category}?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc&with_genres=${id}`, options)

      if(response.ok){

        const movieList=response.json()
        console.log('response',movieList);
        return movieList
      }

       

}