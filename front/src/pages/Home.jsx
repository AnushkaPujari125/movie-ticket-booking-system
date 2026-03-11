// // import { useEffect, useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import API from "../api/axios";
// // import AppNavbar from "../components/AppNavbar";

// // function Home() {

// //   const [movies, setMovies] = useState([]);
// //   const [showPopup, setShowPopup] = useState(false);
// //   const [search, setSearch] = useState("");

// //   const navigate = useNavigate();

// //   useEffect(() => {
// //     loadMovies();
// //   }, []);

// //   const loadMovies = async () => {

// //     try {

// //       const res = await API.get("/movies/all");

// //       setMovies(res.data);

// //     } catch (err) {

// //       console.log("Movies API Error:", err);

// //     }

// //   };

// //   const selectCity = (cityName) => {

// //     if (!cityName) return;

// //     localStorage.setItem("city", cityName);

// //     window.location.reload();

// //   };

// //   const detectLocation = () => {

// //     if (!navigator.geolocation) {
// //       alert("Location not supported");
// //       return;
// //     }

// //     navigator.geolocation.getCurrentPosition(async (position) => {

// //       const lat = position.coords.latitude;
// //       const lon = position.coords.longitude;

// //       const response = await fetch(
// //         `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
// //       );

// //       const data = await response.json();

// //       const city =
// //         data.address.city ||
// //         data.address.town ||
// //         data.address.state;

// //       selectCity(city);

// //     });

// //   };

// //   return (

// //     <>

// //       <AppNavbar openLocationPopup={() => setShowPopup(true)} />

// //       <div style={styles.page}>

// //         <h2 style={styles.heading}>
// //           Recommended Movies
// //         </h2>

// //         <div style={styles.grid}>

// //           {movies.map((movie) => {

// //             return (

// //               <div
// //                 key={movie.id}
// //                 style={styles.card}
// //                 onClick={() => navigate(`/movie/${movie.id}`)}
// //               >

// //                 <img
// //                   src={`https://picsum.photos/300/450?random=${movie.id}`}
// //                   style={styles.poster}
// //                   alt="movie"
// //                 />

// //                 <div style={styles.movieInfo}>

// //                   <h3 style={styles.title}>
// //                     {movie.title}
// //                   </h3>

// //                   <p style={styles.genre}>
// //                     {movie.genre}
// //                   </p>

// //                 </div>

// //               </div>

// //             );

// //           })}

// //         </div>

// //       </div>

// //       {showPopup && (

// //         <div style={styles.overlay}>

// //           <div style={styles.popup}>

// //             <div style={styles.searchBox}>

// //               <input
// //                 placeholder="Search your city"
// //                 value={search}
// //                 onChange={(e) => setSearch(e.target.value)}
// //                 style={styles.search}
// //               />

// //               <button
// //                 style={styles.searchBtn}
// //                 onClick={() => selectCity(search)}
// //               >
// //                 Search
// //               </button>

// //             </div>

// //             <button
// //               style={styles.detect}
// //               onClick={detectLocation}
// //             >
// //               Detect my location
// //             </button>

// //             <div style={styles.cities}>

// //               {["Mumbai", "Bangalore", "Delhi", "Hyderabad", "Chennai", "Pune"].map((city) => (

// //                 <div
// //                   key={city}
// //                   style={styles.cityItem}
// //                   onClick={() => selectCity(city)}
// //                 >
// //                   {city}
// //                 </div>

// //               ))}

// //             </div>

// //           </div>

// //         </div>

// //       )}

// //     </>

// //   );

// // }

// // const styles = {

// //   page: {
// //     padding: "60px",
// //     background: "linear-gradient(180deg,#020617,#020617,#0f172a)",
// //     minHeight: "100vh",
// //     color: "white",
// //     fontFamily: "Segoe UI"
// //   },

// //   heading: {
// //     marginBottom: "40px",
// //     fontSize: "30px",
// //     fontWeight: "600"
// //   },

// //   grid: {
// //     display: "grid",
// //     gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
// //     gap: "30px"
// //   },

// //   card: {
// //     cursor: "pointer",
// //     borderRadius: "14px",
// //     overflow: "hidden",
// //     background: "#0f172a",
// //     transition: "0.3s",
// //     boxShadow: "0 10px 25px rgba(0,0,0,0.5)"
// //   },

// //   poster: {
// //     width: "100%",
// //     height: "320px",
// //     objectFit: "cover"
// //   },

// //   movieInfo: {
// //     padding: "15px"
// //   },

// //   title: {
// //     fontSize: "18px",
// //     marginBottom: "5px"
// //   },

// //   genre: {
// //     fontSize: "14px",
// //     color: "#9ca3af"
// //   },

// //   overlay: {
// //     position: "fixed",
// //     top: 0,
// //     left: 0,
// //     width: "100%",
// //     height: "100vh",
// //     background: "rgba(0,0,0,0.75)",
// //     backdropFilter: "blur(6px)",
// //     display: "flex",
// //     justifyContent: "center",
// //     alignItems: "center"
// //   },

// //   popup: {
// //     width: "420px",
// //     padding: "30px",
// //     background: "white",
// //     borderRadius: "12px"
// //   },

// //   searchBox: {
// //     display: "flex",
// //     gap: "10px",
// //     marginBottom: "15px"
// //   },

// //   search: {
// //     flex: 1,
// //     padding: "10px"
// //   },

// //   searchBtn: {
// //     background: "#ef4444",
// //     border: "none",
// //     color: "white",
// //     padding: "10px 20px",
// //     borderRadius: "6px",
// //     cursor: "pointer"
// //   },

// //   detect: {
// //     background: "#ef4444",
// //     border: "none",
// //     padding: "10px",
// //     color: "white",
// //     marginBottom: "20px",
// //     cursor: "pointer",
// //     borderRadius: "6px"
// //   },

// //   cities: {
// //     display: "grid",
// //     gridTemplateColumns: "repeat(3,1fr)",
// //     gap: "10px"
// //   },

// //   cityItem: {
// //     padding: "12px",
// //     border: "1px solid #ddd",
// //     textAlign: "center",
// //     cursor: "pointer",
// //     borderRadius: "6px",
// //     background: "#f1f5f9",
// //     color: "#111827",
// //     fontWeight: "500"
// //   }

// // };

// // export default Home;


// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "../api/axios";
// import AppNavbar from "../components/AppNavbar";

// function Home() {

//   const [movies, setMovies] = useState([]);
//   const [history, setHistory] = useState([]);
//   const [showHistory, setShowHistory] = useState(false);

//   const navigate = useNavigate();

//   useEffect(() => {

//     loadMovies();

//     const data = JSON.parse(localStorage.getItem("bookingHistory")) || [];
//     setHistory(data);

//   }, []);

//   const loadMovies = async () => {

//     try {

//       const res = await API.get("/movies/all");
//       setMovies(res.data);

//     } catch (err) {

//       console.log("Movies API Error:", err);

//     }

//   };

//   return (

//     <>

//       <AppNavbar />

//       <div style={styles.page}>

//         <button
//           style={styles.historyBtn}
//           onClick={() => setShowHistory(!showHistory)}
//         >
//           Booking History
//         </button>

//         {showHistory && (

//           <div style={styles.historyBox}>

//             <h2>Your Bookings</h2>

//             {history.length === 0 && <p>No bookings yet</p>}

//             {history.map((b, i) => (

//               <div key={i} style={styles.historyCard}>

//                 <p><b>Theatre:</b> {b.theatre}</p>
//                 <p><b>Seats:</b> {b.seats}</p>
//                 <p><b>Time:</b> {b.time}</p>
//                 <p><b>Date:</b> {b.date}</p>

//               </div>

//             ))}

//           </div>

//         )}

//         <h2 style={styles.heading}>
//           Recommended Movies
//         </h2>

//         <div style={styles.grid}>

//           {movies.map((movie) => (

//             <div
//               key={movie.id}
//               style={styles.card}
//               onClick={() => navigate(`/movie/${movie.id}`)}
//             >

//               <img
//                 src={`https://picsum.photos/300/450?random=${movie.id}`}
//                 style={styles.poster}
//                 alt="movie"
//               />

//               <div style={styles.movieInfo}>

//                 <h3>{movie.title}</h3>
//                 <p>{movie.genre}</p>

//               </div>

//             </div>

//           ))}

//         </div>

//       </div>

//     </>

//   );

// }

// const styles = {

//   page:{
//     padding:"60px",
//     background:"linear-gradient(180deg,#020617,#020617,#0f172a)",
//     minHeight:"100vh",
//     color:"white"
//   },

//   historyBtn:{
//     marginBottom:"20px",
//     padding:"10px 20px",
//     background:"#ef4444",
//     border:"none",
//     borderRadius:"6px",
//     color:"white",
//     cursor:"pointer"
//   },

//   historyBox:{
//     marginBottom:"40px"
//   },

//   historyCard:{
//     background:"#0f172a",
//     padding:"15px",
//     marginBottom:"10px",
//     borderRadius:"8px"
//   },

//   heading:{
//     marginBottom:"40px"
//   },

//   grid:{
//     display:"grid",
//     gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",
//     gap:"30px"
//   },

//   card:{
//     cursor:"pointer",
//     borderRadius:"14px",
//     overflow:"hidden",
//     background:"#0f172a"
//   },

//   poster:{
//     width:"100%",
//     height:"320px",
//     objectFit:"cover"
//   },

//   movieInfo:{
//     padding:"15px"
//   }

// };

// export default Home;


























// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "../api/axios";
// import AppNavbar from "../components/AppNavbar";

// function Home() {

//   const [movies, setMovies] = useState([]);
//   const [history, setHistory] = useState([]);
//   const [showHistory, setShowHistory] = useState(false);

//   const navigate = useNavigate();

//   useEffect(() => {

//     loadMovies();

//     const data = JSON.parse(localStorage.getItem("bookingHistory")) || [];
//     setHistory(data);

//   }, []);

//   const loadMovies = async () => {

//     try {

//       const res = await API.get("/movies/all");
//       setMovies(res.data);

//     } catch (err) {

//       console.log("Movies API Error:", err);

//     }

//   };

//   // 🔹 Poster loader (works offline)
//   const getPoster = (title) => {

//     try {
//       return new URL(`../assets/movies/${title.toLowerCase()}.jpg`, import.meta.url).href;
//     } catch {
//       return new URL(`../assets/movies/default.jpg`, import.meta.url).href;
//     }

//   };

//   return (

//     <>

//       <AppNavbar />

//       <div style={styles.page}>

//         <button
//           style={styles.historyBtn}
//           onClick={() => setShowHistory(!showHistory)}
//         >
//           Booking History
//         </button>

//         {showHistory && (

//           <div style={styles.historyBox}>

//             <h2>Your Bookings</h2>

//             {history.length === 0 && <p>No bookings yet</p>}

//             {history.map((b, i) => (

//               <div key={i} style={styles.historyCard}>

//                 <p><b>Theatre:</b> {b.theatre}</p>
//                 <p><b>Seats:</b> {b.seats}</p>
//                 <p><b>Time:</b> {b.time}</p>
//                 <p><b>Date:</b> {b.date}</p>

//               </div>

//             ))}

//           </div>

//         )}

//         <h2 style={styles.heading}>
//           Recommended Movies
//         </h2>

//         <div style={styles.grid}>

//           {movies.map((movie) => (

//             <div
//               key={movie.id}
//               style={styles.card}
//               onClick={() => navigate(`/movie/${movie.id}`)}
//             >

//               <img
//                 src={getPoster(movie.title)}
//                 style={styles.poster}
//                 alt={movie.title}
//               />

//               <div style={styles.movieInfo}>

//                 <h3>{movie.title}</h3>
//                 <p>{movie.genre}</p>

//               </div>

//             </div>

//           ))}

//         </div>

//       </div>

//     </>

//   );

// }

// const styles = {

//   page:{
//     padding:"60px",
//     background:"linear-gradient(180deg,#020617,#020617,#0f172a)",
//     minHeight:"100vh",
//     color:"white"
//   },

//   historyBtn:{
//     marginBottom:"20px",
//     padding:"10px 20px",
//     background:"#ef4444",
//     border:"none",
//     borderRadius:"6px",
//     color:"white",
//     cursor:"pointer"
//   },

//   historyBox:{
//     marginBottom:"40px"
//   },

//   historyCard:{
//     background:"#0f172a",
//     padding:"15px",
//     marginBottom:"10px",
//     borderRadius:"8px"
//   },

//   heading:{
//     marginBottom:"40px"
//   },

//   grid:{
//     display:"grid",
//     gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",
//     gap:"30px"
//   },

//   card:{
//     cursor:"pointer",
//     borderRadius:"14px",
//     overflow:"hidden",
//     background:"#0f172a",
//     transition:"0.3s",
//     boxShadow:"0 10px 25px rgba(0,0,0,0.5)"
//   },

//   poster:{
//     width:"100%",
//     height:"320px",
//     objectFit:"cover"
//   },

//   movieInfo:{
//     padding:"15px"
//   }

// };

// export default Home;
































// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "../api/axios";
// import AppNavbar from "../components/AppNavbar";

// function Home() {

//   const [movies, setMovies] = useState([]);
//   const [showLocationPopup,setShowLocationPopup] = useState(false);

//   const navigate = useNavigate();

//   useEffect(() => {

//     loadMovies();

//     const city = localStorage.getItem("city");

//     if(!city){
//       setShowLocationPopup(true);
//     }

//   }, []);

//   const loadMovies = async () => {

//     try {

//       const res = await API.get("/movies/all");
//       setMovies(res.data);

//     } catch (err) {

//       console.log(err);

//     }

//   };

//   const selectCity = (city) => {

//     localStorage.setItem("city", city);
//     setShowLocationPopup(false);
//     window.location.reload();

//   };

//   return (

//     <>

//       <AppNavbar openLocationPopup={()=>setShowLocationPopup(true)}/>

//       <div style={styles.page}>

//         <h2 style={styles.heading}>
//           Recommended Movies
//         </h2>

//         <div style={styles.grid}>

//           {movies.map(movie => (

//             <div
//               key={movie.id}
//               style={styles.card}
//               onClick={()=>navigate(`/movie/${movie.id}`)}
//             >

//               <img
//                 src={`https://picsum.photos/300/450?random=${movie.id}`}
//                 style={styles.poster}
//                 alt="movie"
//               />

//               <div style={styles.movieInfo}>

//                 <h3>{movie.title}</h3>
//                 <p>{movie.genre}</p>

//               </div>

//             </div>

//           ))}

//         </div>

//       </div>

//       {/* LOCATION POPUP */}

//       {showLocationPopup && (

//         <div style={styles.overlay}>

//           <div style={styles.popup}>

//             <h3>Select your city</h3>

//             {["Bangalore","Hyderabad","Mumbai","Delhi","Chennai"].map(city => (

//               <div
//                 key={city}
//                 style={styles.cityItem}
//                 onClick={()=>selectCity(city)}
//               >

//                 {city}

//               </div>

//             ))}

//             <button
//               style={styles.detectBtn}
//               onClick={()=>navigate("/location")}
//             >

//               Detect My Location

//             </button>

//           </div>

//         </div>

//       )}

//     </>

//   );

// }

// const styles = {

// page:{
// padding:"60px",
// background:"linear-gradient(180deg,#020617,#020617,#0f172a)",
// minHeight:"100vh",
// color:"white"
// },

// heading:{
// marginBottom:"40px"
// },

// grid:{
// display:"grid",
// gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",
// gap:"30px"
// },

// card:{
// cursor:"pointer",
// borderRadius:"14px",
// overflow:"hidden",
// background:"#0f172a"
// },

// poster:{
// width:"100%",
// height:"320px",
// objectFit:"cover"
// },

// movieInfo:{
// padding:"15px"
// },

// overlay:{
// position:"fixed",
// top:0,
// left:0,
// width:"100%",
// height:"100%",
// background:"rgba(0,0,0,0.7)",
// display:"flex",
// justifyContent:"center",
// alignItems:"center"
// },

// popup:{
// background:"white",
// padding:"30px",
// borderRadius:"10px",
// color:"black",
// width:"350px"
// },

// cityItem:{
// padding:"10px",
// borderBottom:"1px solid #ddd",
// cursor:"pointer"
// },

// detectBtn:{
// marginTop:"15px",
// background:"#ef4444",
// color:"white",
// border:"none",
// padding:"10px",
// width:"100%"
// }

// };

// export default Home;




















// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "../api/axios";
// import AppNavbar from "../components/AppNavbar";

// function Home() {

//   const [movies, setMovies] = useState([]);
//   const [showLocationPopup, setShowLocationPopup] = useState(false);

//   const navigate = useNavigate();

//   useEffect(() => {

//     loadMovies();

//     const city = localStorage.getItem("city");

//     if (!city) {
//       setShowLocationPopup(true);
//     }

//   }, []);

//   const loadMovies = async () => {

//     try {

//       const res = await API.get("/movies/all");
//       setMovies(res.data);

//     } catch (err) {

//       console.log(err);

//     }

//   };

//   const selectCity = (city) => {

//     localStorage.setItem("city", city);
//     setShowLocationPopup(false);

//   };

//   const detectLocation = () => {

//     if (!navigator.geolocation) {

//       alert("Geolocation not supported");
//       return;

//     }

//     navigator.geolocation.getCurrentPosition(

//       async (position) => {

//         const lat = position.coords.latitude;
//         const lon = position.coords.longitude;

//         try {

//           const res = await fetch(
//             `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
//           );

//           const data = await res.json();

//           const city =
//             data.address.city ||
//             data.address.town ||
//             data.address.state ||
//             "Unknown";

//           localStorage.setItem("city", city);

//           setShowLocationPopup(false);

//         } catch (err) {

//           console.log(err);
//           alert("Location detection failed");

//         }

//       },

//       () => {

//         alert("Location permission denied");

//       }

//     );

//   };

//   return (

//     <>

//       <AppNavbar openLocationPopup={() => setShowLocationPopup(true)} />

//       <div style={styles.page}>

//         <h2 style={styles.heading}>
//           Recommended Movies
//         </h2>

//         <div style={styles.grid}>

//           {movies.map((movie) => (

//             <div
//               key={movie.id}
//               style={styles.card}
//               onClick={() => navigate(`/movie/${movie.id}`)}
//             >

//               <img
//                 src={`https://picsum.photos/300/450?random=${movie.id}`}
//                 style={styles.poster}
//                 alt="movie"
//               />

//               <div style={styles.movieInfo}>

//                 <h3>{movie.title}</h3>
//                 <p>{movie.genre}</p>

//               </div>

//             </div>

//           ))}

//         </div>

//       </div>

//       {/* LOCATION POPUP */}

//       {showLocationPopup && (

//         <div style={styles.overlay}>

//           <div style={styles.popup}>

//             <h3>Select your city</h3>

//             <div style={styles.cityList}>

//               {["Bangalore", "Hyderabad", "Mumbai", "Delhi", "Chennai"].map((city) => (

//                 <div
//                   key={city}
//                   style={styles.cityItem}
//                   onClick={() => selectCity(city)}
//                 >
//                   {city}
//                 </div>

//               ))}

//             </div>

//             <button
//               style={styles.detectBtn}
//               onClick={detectLocation}
//             >

//               Detect My Location

//             </button>

//           </div>

//         </div>

//       )}

//     </>

//   );

// }

// const styles = {

//   page: {
//     padding: "60px",
//     background: "linear-gradient(180deg,#020617,#020617,#0f172a)",
//     minHeight: "100vh",
//     color: "white"
//   },

//   heading: {
//     marginBottom: "40px"
//   },

//   grid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
//     gap: "30px"
//   },

//   card: {
//     cursor: "pointer",
//     borderRadius: "14px",
//     overflow: "hidden",
//     background: "#0f172a"
//   },

//   poster: {
//     width: "100%",
//     height: "320px",
//     objectFit: "cover"
//   },

//   movieInfo: {
//     padding: "15px"
//   },

//   overlay: {
//     position: "fixed",
//     top: 0,
//     left: 0,
//     width: "100%",
//     height: "100%",
//     background: "rgba(0,0,0,0.7)",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center"
//   },

//   popup: {
//     background: "white",
//     padding: "30px",
//     borderRadius: "10px",
//     color: "black",
//     width: "350px"
//   },

//   cityList: {
//     marginTop: "15px"
//   },

//   cityItem: {
//     padding: "10px",
//     borderBottom: "1px solid #ddd",
//     cursor: "pointer"
//   },

//   detectBtn: {
//     marginTop: "15px",
//     background: "#ef4444",
//     color: "white",
//     border: "none",
//     padding: "10px",
//     width: "100%"
//   }

// };

// export default Home;



































































// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "../api/axios";
// import AppNavbar from "../components/AppNavbar";

// function Home() {

//   const [movies, setMovies] = useState([]);
//   const [showLocationPopup, setShowLocationPopup] = useState(false);

//   const navigate = useNavigate();

//   useEffect(() => {

//     loadMovies();

//     const city = localStorage.getItem("city");

//     if (!city) {
//       setShowLocationPopup(true);
//     }

//   }, []);

//   const loadMovies = async () => {

//     try {

//       const res = await API.get("/movies/all");
//       setMovies(res.data);

//     } catch (err) {

//       console.log(err);

//     }

//   };

//   const selectCity = (city) => {

//     localStorage.setItem("city", city);
//     setShowLocationPopup(false);

//   };

//   const detectLocation = () => {

//     if (!navigator.geolocation) {

//       alert("Geolocation not supported");
//       return;

//     }

//     navigator.geolocation.getCurrentPosition(

//       async (position) => {

//         const lat = position.coords.latitude;
//         const lon = position.coords.longitude;

//         try {

//           const res = await fetch(
//             `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
//           );

//           const data = await res.json();

//           const city =
//             data.address.city ||
//             data.address.town ||
//             data.address.state ||
//             "Unknown";

//           localStorage.setItem("city", city);

//           setShowLocationPopup(false);

//         } catch (err) {

//           console.log(err);
//           alert("Location detection failed");

//         }

//       },

//       () => {

//         alert("Location permission denied");

//       }

//     );

//   };

//   // ✅ POSTER LOADER (NEW CODE)
//   const getPoster = (title) => {

//     try {

//       return new URL(
//         `../assets/movies/${title.toLowerCase()}.jpg`,
//         import.meta.url
//       ).href;

//     } catch {

//       return new URL(
//         `../assets/movies/default.jpg`,
//         import.meta.url
//       ).href;

//     }

//   };

//   return (

//     <>

//       <AppNavbar openLocationPopup={() => setShowLocationPopup(true)} />

//       <div style={styles.page}>

//         <h2 style={styles.heading}>
//           Recommended Movies
//         </h2>

//         <div style={styles.grid}>

//           {movies.map((movie) => (

//             <div
//               key={movie.id}
//               style={styles.card}
//               onClick={() => navigate(`/movie/${movie.id}`)}
//             >

//               {/* ✅ CHANGED ONLY THIS LINE */}

//               <img
//                 src={getPoster(movie.title)}
//                 style={styles.poster}
//                 alt={movie.title}
//               />

//               <div style={styles.movieInfo}>

//                 <h3>{movie.title}</h3>
//                 <p>{movie.genre}</p>

//               </div>

//             </div>

//           ))}

//         </div>

//       </div>

//       {/* LOCATION POPUP */}

//       {showLocationPopup && (

//         <div style={styles.overlay}>

//           <div style={styles.popup}>

//             <h3>Select your city</h3>

//             <div style={styles.cityList}>

//               {["Bangalore", "Hyderabad", "Mumbai", "Delhi", "Chennai"].map((city) => (

//                 <div
//                   key={city}
//                   style={styles.cityItem}
//                   onClick={() => selectCity(city)}
//                 >
//                   {city}
//                 </div>

//               ))}

//             </div>

//             <button
//               style={styles.detectBtn}
//               onClick={detectLocation}
//             >

//               Detect My Location

//             </button>

//           </div>

//         </div>

//       )}

//     </>

//   );

// }

// const styles = {

//   page: {
//     padding: "60px",
//     background: "linear-gradient(180deg,#020617,#020617,#0f172a)",
//     minHeight: "100vh",
//     color: "white"
//   },

//   heading: {
//     marginBottom: "40px"
//   },

//   grid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
//     gap: "30px"
//   },

//   card: {
//     cursor: "pointer",
//     borderRadius: "14px",
//     overflow: "hidden",
//     background: "#0f172a"
//   },

//   poster: {
//     width: "100%",
//     height: "320px",
//     objectFit: "cover"
//   },

//   movieInfo: {
//     padding: "15px"
//   },

//   overlay: {
//     position: "fixed",
//     top: 0,
//     left: 0,
//     width: "100%",
//     height: "100%",
//     background: "rgba(0,0,0,0.7)",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center"
//   },

//   popup: {
//     background: "white",
//     padding: "30px",
//     borderRadius: "10px",
//     color: "black",
//     width: "350px"
//   },

//   cityList: {
//     marginTop: "15px"
//   },

//   cityItem: {
//     padding: "10px",
//     borderBottom: "1px solid #ddd",
//     cursor: "pointer"
//   },

//   detectBtn: {
//     marginTop: "15px",
//     background: "#ef4444",
//     color: "white",
//     border: "none",
//     padding: "10px",
//     width: "100%"
//   }

// };

// export default Home;

















// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "../api/axios";
// import AppNavbar from "../components/AppNavbar";

// function Home() {

//   const [movies, setMovies] = useState([]);
//   const [showLocationPopup, setShowLocationPopup] = useState(false);

//   const [history,setHistory] = useState([]);
//   const [showHistory,setShowHistory] = useState(false);

//   const navigate = useNavigate();

//   useEffect(() => {

//     loadMovies();

//     const city = localStorage.getItem("city");

//     if (!city) {
//       setShowLocationPopup(true);
//     }

//     const data = JSON.parse(localStorage.getItem("bookingHistory")) || [];
//     setHistory(data);

//   }, []);

//   const loadMovies = async () => {

//     try {

//       const res = await API.get("/movies/all");
//       setMovies(res.data);

//     } catch (err) {

//       console.log(err);

//     }

//   };

//   const selectCity = (city) => {

//     localStorage.setItem("city", city);
//     setShowLocationPopup(false);

//   };

//   const detectLocation = () => {

//     if (!navigator.geolocation) {

//       alert("Geolocation not supported");
//       return;

//     }

//     navigator.geolocation.getCurrentPosition(

//       async (position) => {

//         const lat = position.coords.latitude;
//         const lon = position.coords.longitude;

//         try {

//           const res = await fetch(
//             `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
//           );

//           const data = await res.json();

//           const city =
//             data.address.city ||
//             data.address.town ||
//             data.address.state ||
//             "Unknown";

//           localStorage.setItem("city", city);

//           setShowLocationPopup(false);

//         } catch (err) {

//           console.log(err);
//           alert("Location detection failed");

//         }

//       },

//       () => {

//         alert("Location permission denied");

//       }

//     );

//   };

//   return (

//     <>

//       <AppNavbar openLocationPopup={() => setShowLocationPopup(true)} />

//       <div style={styles.page}>

//         {/* BOOKING HISTORY BUTTON */}

//         <button
//           style={styles.historyBtn}
//           onClick={()=>setShowHistory(!showHistory)}
//         >
//           Booking History
//         </button>

//         {/* HISTORY SECTION */}

//         {showHistory && (

//           <div style={styles.historyBox}>

//             <h3>Your Bookings</h3>

//             {history.length === 0 && <p>No bookings yet</p>}

//             {history.map((b,i)=>(
//               <div key={i} style={styles.historyCard}>

//                 <p><b>Theatre:</b> {b.theatre}</p>
//                 <p><b>Seats:</b> {b.seats}</p>
//                 <p><b>Time:</b> {b.time}</p>
//                 <p><b>Date:</b> {b.date}</p>

//               </div>
//             ))}

//           </div>

//         )}

//         <h2 style={styles.heading}>
//           Recommended Movies
//         </h2>

//         <div style={styles.grid}>

//           {movies.map((movie) => (

//             <div
//               key={movie.id}
//               style={styles.card}
//               onClick={() => navigate(`/movie/${movie.id}`)}
//             >

//               <img
//                 src={`https://picsum.photos/300/450?random=${movie.id}`}
//                 style={styles.poster}
//                 alt="movie"
//               />

//               <div style={styles.movieInfo}>

//                 <h3>{movie.title}</h3>
//                 <p>{movie.genre}</p>

//               </div>

//             </div>

//           ))}

//         </div>

//       </div>

//       {/* LOCATION POPUP */}

//       {showLocationPopup && (

//         <div style={styles.overlay}>

//           <div style={styles.popup}>

//             <h3>Select your city</h3>

//             <div style={styles.cityList}>

//               {["Bangalore", "Hyderabad", "Mumbai", "Delhi", "Chennai"].map((city) => (

//                 <div
//                   key={city}
//                   style={styles.cityItem}
//                   onClick={() => selectCity(city)}
//                 >
//                   {city}
//                 </div>

//               ))}

//             </div>

//             <button
//               style={styles.detectBtn}
//               onClick={detectLocation}
//             >

//               Detect My Location

//             </button>

//           </div>

//         </div>

//       )}

//     </>

//   );

// }

// const styles = {

//   page: {
//     padding: "60px",
//     background: "linear-gradient(180deg,#020617,#020617,#0f172a)",
//     minHeight: "100vh",
//     color: "white"
//   },

//   heading: {
//     marginBottom: "40px"
//   },

//   grid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
//     gap: "30px"
//   },

//   card: {
//     cursor: "pointer",
//     borderRadius: "14px",
//     overflow: "hidden",
//     background: "#0f172a"
//   },

//   poster: {
//     width: "100%",
//     height: "320px",
//     objectFit: "cover"
//   },

//   movieInfo: {
//     padding: "15px"
//   },

//   overlay: {
//     position: "fixed",
//     top: 0,
//     left: 0,
//     width: "100%",
//     height: "100%",
//     background: "rgba(0,0,0,0.7)",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center"
//   },

//   popup: {
//     background: "white",
//     padding: "30px",
//     borderRadius: "10px",
//     color: "black",
//     width: "350px"
//   },

//   cityList: {
//     marginTop: "15px"
//   },

//   cityItem: {
//     padding: "10px",
//     borderBottom: "1px solid #ddd",
//     cursor: "pointer"
//   },

//   detectBtn: {
//     marginTop: "15px",
//     background: "#ef4444",
//     color: "white",
//     border: "none",
//     padding: "10px",
//     width: "100%"
//   },

//   historyBtn:{
//     marginBottom:"20px",
//     padding:"10px 20px",
//     background:"#ef4444",
//     border:"none",
//     borderRadius:"6px",
//     color:"white",
//     cursor:"pointer"
//   },

//   historyBox:{
//     marginBottom:"40px"
//   },

//   historyCard:{
//     background:"#0f172a",
//     padding:"15px",
//     marginBottom:"10px",
//     borderRadius:"8px"
//   }

// };

// export default Home;


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import AppNavbar from "../components/AppNavbar";

function Home() {

  const [movies, setMovies] = useState([]);
  const [showLocationPopup, setShowLocationPopup] = useState(false);

  const [history,setHistory] = useState([]);
  const [showHistory,setShowHistory] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {

    loadMovies();

    const city = localStorage.getItem("city");

    if (!city) {
      setShowLocationPopup(true);
    }

    const data = JSON.parse(localStorage.getItem("bookingHistory")) || [];
    setHistory(data);

  }, []);

  const loadMovies = async () => {

    try {

      const res = await API.get("/movies/all");
      setMovies(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  const selectCity = (city) => {

    localStorage.setItem("city", city);
    setShowLocationPopup(false);

  };

  const detectLocation = () => {

    if (!navigator.geolocation) {

      alert("Geolocation not supported");
      return;

    }

    navigator.geolocation.getCurrentPosition(

      async (position) => {

        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        try {

          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
          );

          const data = await res.json();

          const city =
            data.address.city ||
            data.address.town ||
            data.address.state ||
            "Unknown";

          localStorage.setItem("city", city);

          setShowLocationPopup(false);

        } catch (err) {

          console.log(err);
          alert("Location detection failed");

        }

      },

      () => {

        alert("Location permission denied");

      }

    );

  };

  // 🎬 poster loader (same as before)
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

  return (

    <>

      <AppNavbar openLocationPopup={() => setShowLocationPopup(true)} />

      <div style={styles.page}>

        {/* BOOKING HISTORY BUTTON */}

        <button
          style={styles.historyBtn}
          onClick={()=>setShowHistory(!showHistory)}
        >
          Booking History
        </button>

        {/* HISTORY SECTION */}

        {showHistory && (

          <div style={styles.historyBox}>

            <h3>Your Bookings</h3>

            {history.length === 0 && <p>No bookings yet</p>}

            {history.map((b,i)=>(
              <div key={i} style={styles.historyCard}>

                <p><b>Theatre:</b> {b.theatre}</p>
                <p><b>Seats:</b> {b.seats}</p>
                <p><b>Time:</b> {b.time}</p>
                <p><b>Date:</b> {b.date}</p>

              </div>
            ))}

          </div>

        )}

        <h2 style={styles.heading}>
          Recommended Movies
        </h2>

        <div style={styles.grid}>

          {movies.map((movie) => (

            <div
              key={movie.id}
              style={styles.card}
              onClick={() => navigate(`/movie/${movie.id}`)}
            >

              <img
                src={getPoster(movie.title)}
                style={styles.poster}
                alt={movie.title}
              />

              <div style={styles.movieInfo}>

                <h3>{movie.title}</h3>
                <p>{movie.genre}</p>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* LOCATION POPUP */}

      {showLocationPopup && (

        <div style={styles.overlay}>

          <div style={styles.popup}>

            <h3>Select your city</h3>

            <div style={styles.cityList}>

              {["Bangalore", "Hyderabad", "Mumbai", "Delhi", "Chennai"].map((city) => (

                <div
                  key={city}
                  style={styles.cityItem}
                  onClick={() => selectCity(city)}
                >
                  {city}
                </div>

              ))}

            </div>

            <button
              style={styles.detectBtn}
              onClick={detectLocation}
            >

              Detect My Location

            </button>

          </div>

        </div>

      )}

    </>

  );

}

const styles = {

  page: {
    padding: "60px",
    background: "linear-gradient(180deg,#020617,#020617,#0f172a)",
    minHeight: "100vh",
    color: "white"
  },

  heading: {
    marginBottom: "40px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
    gap: "30px"
  },

  card: {
    cursor: "pointer",
    borderRadius: "14px",
    overflow: "hidden",
    background: "#0f172a"
  },

  poster: {
    width: "100%",
    height: "320px",
    objectFit: "cover"
  },

  movieInfo: {
    padding: "15px"
  },

  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.7)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  popup: {
    background: "white",
    padding: "30px",
    borderRadius: "10px",
    color: "black",
    width: "350px"
  },

  cityList: {
    marginTop: "15px"
  },

  cityItem: {
    padding: "10px",
    borderBottom: "1px solid #ddd",
    cursor: "pointer"
  },

  detectBtn: {
    marginTop: "15px",
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "10px",
    width: "100%"
  },

  historyBtn:{
    marginBottom:"20px",
    padding:"10px 20px",
    background:"#ef4444",
    border:"none",
    borderRadius:"6px",
    color:"white",
    cursor:"pointer"
  },

  historyBox:{
    marginBottom:"40px"
  },

  historyCard:{
    background:"#0f172a",
    padding:"15px",
    marginBottom:"10px",
    borderRadius:"8px"
  }

};

export default Home;