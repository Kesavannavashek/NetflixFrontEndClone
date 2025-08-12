
export async function getPopularMovie(){
    let movieData=[]
    const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlYjQ1YWM2MjEwOWE1NDIyMWRkYmVmMDBlODc0ZDk0NSIsIm5iZiI6MTcyMTIwMDMwOC45NzExMjMsInN1YiI6IjY2OTRmNTYwOTNkZGUzMjY5MzUzNDcwNCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Nvw4O8RTOVJ_FK5ouRr3LR8s48SyXQDqC_3xPnVURNQ'
        }
      };
    await fetch('https://api.themoviedb.org/3/movie/popular?language=en-US&page=1', options)
    .then(response => response.json())
    .then(res=>{
        for(let i=0;i<15;i++){
          movieData.push({id:res.results[i].id,title:res.results[i].title,desc:res.results[i].overview,img:res.results[i].backdrop_path})

        }
    })
    .catch(err => console.error(err));
    return movieData
}