// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import API from "../api/axios";
// import AppNavbar from "../components/AppNavbar";
// import TheatrePopup from "../components/TheatrePopup";
// import BookingPopup from "../components/BookingPopup";

// function MovieDetails() {

//   const { id } = useParams();

//   const [movie, setMovie] = useState(null);

//   const [showTheatrePopup, setShowTheatrePopup] = useState(false);

//   const [selectedTheatre, setSelectedTheatre] = useState(null);

//   const [showBookingPopup, setShowBookingPopup] = useState(false);

//   useEffect(() => {
//     loadMovie();
//   }, [id]);

//   const loadMovie = async () => {

//     try {

//       const res = await API.get(`/movies/${id}`);

//       setMovie(res.data);

//     } catch (err) {

//       console.log("Movie load error:", err);

//     }

//   };

//   const handleTheatreSelect = (theatre) => {

//     setSelectedTheatre(theatre);

//     setShowTheatrePopup(false);

//     setShowBookingPopup(true);

//   };

//   if (!movie) {

//     return (
//       <>
//         <AppNavbar />
//         <div style={styles.loading}>
//           Loading movie...
//         </div>
//       </>
//     );

//   }

//   return (

//     <>
//       <AppNavbar />

//       <div style={styles.page}>

//         <div style={styles.container}>

//           <div style={styles.hero}>

//             <img
//               src={`https://picsum.photos/300/450?random=${movie.id}`}
//               style={styles.poster}
//               alt="poster"
//             />

//             <div style={styles.info}>

//               <h1 style={styles.title}>{movie.title}</h1>

//               <p style={styles.meta}>
//                 ⭐ 9.2 • {movie.duration} mins • {movie.genre} • {movie.language}
//               </p>

//               <button
//                 style={styles.bookBtn}
//                 onClick={() => setShowTheatrePopup(true)}
//               >
//                 Book Tickets
//               </button>

//               <div style={styles.about}>
//                 <h3>About the movie</h3>
//                 <p>
//                   This is a demo movie description. In real projects this
//                   will come from the backend database.
//                 </p>
//               </div>

//             </div>

//           </div>

//         </div>

//       </div>

//       {/* Theatre Popup */}

//       {showTheatrePopup && (

//         <TheatrePopup
//           movieId={movie.id}
//           closePopup={() => setShowTheatrePopup(false)}
//           selectTheatre={handleTheatreSelect}
//         />

//       )}

//       {/* Booking Popup */}

//       {showBookingPopup && selectedTheatre && (

//         <BookingPopup
//           theatre={selectedTheatre}
//           movieId={movie.id}
//           onClose={() => setShowBookingPopup(false)}
//         />

//       )}

//     </>

//   );

// }

// const styles = {

// page:{
// background:"#020617",
// color:"white",
// minHeight:"100vh"
// },

// container:{
// maxWidth:"1100px",
// margin:"auto",
// padding:"60px 20px"
// },

// hero:{
// display:"flex",
// gap:"50px"
// },

// poster:{
// width:"260px",
// borderRadius:"12px"
// },

// info:{
// maxWidth:"600px"
// },

// title:{
// fontSize:"42px"
// },

// meta:{
// color:"#9ca3af",
// margin:"10px 0"
// },

// bookBtn:{
// background:"#ef4444",
// border:"none",
// padding:"12px 30px",
// borderRadius:"8px",
// color:"white",
// cursor:"pointer",
// marginTop:"20px"
// },

// about:{
// marginTop:"20px",
// color:"#9ca3af",
// lineHeight:"1.6"
// },

// loading:{
// height:"100vh",
// display:"flex",
// justifyContent:"center",
// alignItems:"center",
// background:"#020617",
// color:"white"
// }

// };

// export default MovieDetails;






























































// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import API from "../api/axios";
// import AppNavbar from "../components/AppNavbar";
// import TheatrePopup from "../components/TheatrePopup";
// import BookingPopup from "../components/BookingPopup";

// function MovieDetails() {

//   const { id } = useParams();

//   const [movie,setMovie] = useState(null);
//   const [recommended,setRecommended] = useState([]);

//   const [showTheatrePopup,setShowTheatrePopup] = useState(false);
//   const [selectedTheatre,setSelectedTheatre] = useState(null);

//   const [showBookingPopup,setShowBookingPopup] = useState(false);

//   useEffect(()=>{

//     loadMovie();
//     loadRecommended();

//   },[id]);

//   const loadMovie = async ()=>{

//     const res = await API.get(`/movies/${id}`);
//     setMovie(res.data);

//   };

//   const loadRecommended = async ()=>{

//     const res = await API.get("/movies/all");
//     setRecommended(res.data);

//   };

//   const handleTheatreSelect = (theatre)=>{

//     setSelectedTheatre(theatre);
//     setShowTheatrePopup(false);
//     setShowBookingPopup(true);

//   };

//   if(!movie){

//     return(
//       <>
//       <AppNavbar/>
//       <div style={{color:"white",padding:"60px"}}>
//         Loading movie...
//       </div>
//       </>
//     )

//   }

//   return (

//     <>

//       <AppNavbar/>

//       <div style={styles.page}>

//         <div style={styles.hero}>

//           <img
//             src={`https://picsum.photos/300/450?random=${movie.id}`}
//             style={styles.poster}
//           />

//           <div>

//             <h1>{movie.title}</h1>

//             <p>
//               ⭐ 9.2 • {movie.duration} mins • {movie.genre} • {movie.language}
//             </p>

//             <button
//               style={styles.bookBtn}
//               onClick={()=>setShowTheatrePopup(true)}
//             >

//               Book Tickets

//             </button>

//           </div>

//         </div>

//         {/* RECOMMENDED MOVIES */}

//         <h2 style={{marginTop:"60px"}}>

//           Recommended Movies

//         </h2>

//         <div style={styles.grid}>

//           {recommended.map(m => (

//             <div
//               key={m.id}
//               style={styles.card}
//               onClick={()=>window.location=`/movie/${m.id}`}
//             >

//               <img
//                 src={`https://picsum.photos/200/300?random=${m.id}`}
//               />

//               <p>{m.title}</p>

//             </div>

//           ))}

//         </div>

//       </div>

//       {showTheatrePopup && (

//         <TheatrePopup
//           movieId={movie.id}
//           closePopup={()=>setShowTheatrePopup(false)}
//           selectTheatre={handleTheatreSelect}
//         />

//       )}

//       {showBookingPopup && selectedTheatre && (

//         <BookingPopup
//           theatre={selectedTheatre}
//           movieId={movie.id}
//           onClose={()=>setShowBookingPopup(false)}
//         />

//       )}

//     </>

//   );

// }

// const styles={

// page:{
// padding:"60px",
// background:"#020617",
// color:"white",
// minHeight:"100vh"
// },

// hero:{
// display:"flex",
// gap:"50px"
// },

// poster:{
// width:"260px",
// borderRadius:"12px"
// },

// bookBtn:{
// background:"#ef4444",
// border:"none",
// padding:"12px 30px",
// borderRadius:"8px",
// color:"white",
// cursor:"pointer",
// marginTop:"20px"
// },

// grid:{
// display:"grid",
// gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",
// gap:"20px",
// marginTop:"20px"
// },

// card:{
// cursor:"pointer",
// background:"#0f172a",
// padding:"10px",
// borderRadius:"8px",
// textAlign:"center"
// }

// };

// export default MovieDetails;


















import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import AppNavbar from "../components/AppNavbar";
import TheatrePopup from "../components/TheatrePopup";
import BookingPopup from "../components/BookingPopup";

function MovieDetails() {

  const { id } = useParams();

  const [movie,setMovie] = useState(null);

  const [showTheatrePopup,setShowTheatrePopup] = useState(false);
  const [selectedTheatre,setSelectedTheatre] = useState(null);

  const [showBookingPopup,setShowBookingPopup] = useState(false);

  useEffect(()=>{

    loadMovie();

  },[id]);

  const loadMovie = async ()=>{

    const res = await API.get(`/movies/${id}`);
    setMovie(res.data);

  };

  const handleTheatreSelect = (theatre)=>{

    setSelectedTheatre(theatre);
    setShowTheatrePopup(false);
    setShowBookingPopup(true);

  };

  // Poster loader
  const getPoster = (title) => {

    try {

      return new URL(
        `../assets/movies/${title.toLowerCase()}.jpg`,
        import.meta.url
      ).href;

    } catch {

      return new URL(
        `../assets/movies/default.jpg`,
        import.meta.url
      ).href;

    }

  };

  if(!movie){

    return(
      <>
      <AppNavbar/>
      <div style={{color:"white",padding:"60px"}}>
        Loading movie...
      </div>
      </>
    )

  }

  return (

    <>

      <AppNavbar/>

      <div style={styles.page}>

        {/* HERO SECTION */}

        <div style={styles.hero}>

          <img
            src={getPoster(movie.title)}
            style={styles.poster}
          />

          <div>

            <h1>{movie.title}</h1>

            <p style={styles.meta}>
              ⭐ 9.2 • {movie.duration} mins • {movie.genre} • {movie.language}
            </p>

            <button
              style={styles.bookBtn}
              onClick={()=>setShowTheatrePopup(true)}
            >

              Book Tickets

            </button>

            {/* MOVIE DESCRIPTION */}

            <div style={styles.description}>

              <h3>About the Movie</h3>

              <p>
                {movie.title} is an exciting {movie.genre} film in {movie.language}.
                This movie delivers an amazing cinematic experience with
                powerful storytelling, action packed scenes and emotional moments.
                Sit back, relax and enjoy this blockbuster on the big screen.
              </p>

            </div>

          </div>

        </div>

        {/* FOOTER MOVIE STRIP */}

        <h2 style={styles.footerTitle}>More Movies</h2>

        <div style={styles.footerMovies}>

          {["kgf","pushpa","salaar","rrr","leo"].map((name,index)=>(

            <img
              key={index}
              src={getPoster(name)}
              style={styles.footerPoster}
            />

          ))}

        </div>

      </div>

      {showTheatrePopup && (

        <TheatrePopup
          movieId={movie.id}
          closePopup={()=>setShowTheatrePopup(false)}
          selectTheatre={handleTheatreSelect}
        />

      )}

      {showBookingPopup && selectedTheatre && (

        <BookingPopup
          theatre={selectedTheatre}
          movieId={movie.id}
          onClose={()=>setShowBookingPopup(false)}
        />

      )}

    </>

  );

}

const styles={

page:{
padding:"60px",
background:"#020617",
color:"white",
minHeight:"100vh"
},

hero:{
display:"flex",
gap:"50px",
alignItems:"flex-start"
},

poster:{
width:"260px",
borderRadius:"12px"
},

meta:{
marginTop:"10px",
color:"#9ca3af"
},

bookBtn:{
background:"#ef4444",
border:"none",
padding:"12px 30px",
borderRadius:"8px",
color:"white",
cursor:"pointer",
marginTop:"20px"
},

description:{
marginTop:"30px",
maxWidth:"600px",
color:"#cbd5f5",
lineHeight:"1.6"
},

footerTitle:{
marginTop:"80px",
marginBottom:"20px"
},

footerMovies:{
display:"flex",
gap:"20px",
overflowX:"auto"
},

footerPoster:{
width:"140px",
borderRadius:"10px",
cursor:"pointer"
}

};

export default MovieDetails;