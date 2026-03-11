import { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function Movies() {

  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {

    const fetchMovies = async () => {

      try {

        const response = await API.get("/movies/all");
        setMovies(response.data);

      } catch (error) {

        console.log(error);

      }

    };

    fetchMovies();

  }, []);


  const openMovie = (movieId) => {

    console.log("Movie clicked:", movieId);

    navigate(`/movie/${movieId}`);

  };


  return (

    <div style={styles.page}>

      <h2 style={styles.heading}>Recommended Movies 🎬</h2>

      <div style={styles.grid}>

        {movies.map((movie, index) => (

          <div
            key={movie.id}
            style={styles.card}
            onClick={() => openMovie(movie.id)}
          >

            <img
              src={moviePosters[index % moviePosters.length]}
              alt="movie"
              style={styles.image}
            />

            <div style={styles.info}>

              <h3>{movie.title}</h3>
              <p>{movie.genre}</p>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}


const moviePosters = [

"https://image.tmdb.org/t/p/w500/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg",
"https://image.tmdb.org/t/p/w500/8UlWHLMpgZm9bx6QYh0NFoq67TZ.jpg",
"https://image.tmdb.org/t/p/w500/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg",
"https://image.tmdb.org/t/p/w500/rjkmN1dniUHVYAtwuV3Tji7FsDO.jpg",
"https://image.tmdb.org/t/p/w500/6DrHO1jr3qVrViUO6s6kFiAGM7.jpg"

];


const styles = {

page:{
padding:"40px",
background:"#020617",
minHeight:"100vh",
color:"white"
},

heading:{
marginBottom:"30px"
},

grid:{
display:"grid",
gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",
gap:"30px"
},

card:{
background:"#0f172a",
borderRadius:"12px",
cursor:"pointer",
overflow:"hidden",
boxShadow:"0 10px 25px rgba(0,0,0,0.4)"
},

image:{
width:"100%",
height:"300px",
objectFit:"cover"
},

info:{
padding:"15px"
}

};

export default Movies;