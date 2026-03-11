// import { useEffect, useState } from "react";
// import API from "../api/axios";
// import AppNavbar from "../components/AppNavbar";

// function AdminDashboard() {

// const [tab,setTab]=useState("movies");

// const [movies,setMovies]=useState([]);
// const [theatres,setTheatres]=useState([]);
// const [bookings,setBookings]=useState([]);

// const [editingMovie,setEditingMovie]=useState(null);
// const [editingTheatre,setEditingTheatre]=useState(null);

// const [movieForm,setMovieForm]=useState({
// title:"",
// genre:"",
// language:"",
// duration:""
// });

// const [theatreForm,setTheatreForm]=useState({
// name:"",
// location:""
// });

// useEffect(()=>{

// loadMovies();
// loadTheatres();
// loadBookings();

// },[]);

// const loadMovies=async()=>{

// const res=await API.get("/movies/all");
// setMovies(res.data);

// };

// const loadTheatres=async()=>{

// const res=await API.get("/theatres");
// setTheatres(res.data);

// };

// const loadBookings=async()=>{

// const res=await API.get("/bookings");
// setBookings(res.data);

// };

// const handleMovieChange=(e)=>{

// setMovieForm({...movieForm,[e.target.name]:e.target.value});

// };

// const handleTheatreChange=(e)=>{

// setTheatreForm({...theatreForm,[e.target.name]:e.target.value});

// };

// const saveMovie=async()=>{

// if(editingMovie){

// await API.put(`/movies/${editingMovie}`,movieForm);

// }else{

// await API.post("/movies/add",movieForm);

// }

// setMovieForm({title:"",genre:"",language:"",duration:""});
// setEditingMovie(null);

// loadMovies();

// };

// const editMovie=(movie)=>{

// setEditingMovie(movie.id);
// setMovieForm(movie);

// };

// const deleteMovie=async(id)=>{

// await API.delete(`/movies/${id}`);
// loadMovies();

// };

// const saveTheatre=async()=>{

// if(editingTheatre){

// await API.put(`/theatres/${editingTheatre}`,theatreForm);

// }else{

// await API.post("/theatres",theatreForm);

// }

// setTheatreForm({name:"",location:""});
// setEditingTheatre(null);

// loadTheatres();

// };

// const editTheatre=(t)=>{

// setEditingTheatre(t.id);
// setTheatreForm(t);

// };

// const deleteTheatre=async(id)=>{

// await API.delete(`/theatres/${id}`);
// loadTheatres();

// };

// return(

// <>

// <AppNavbar/>

// <div className="admin">

// <h1>Admin Dashboard</h1>

// <div className="tabs">

// <button onClick={()=>setTab("movies")}>Movies</button>
// <button onClick={()=>setTab("theatres")}>Theatres</button>
// <button onClick={()=>setTab("bookings")}>Bookings</button>

// </div>

// {/* MOVIES */}

// {tab==="movies" && (

// <>

// <div className="form">

// <h2>{editingMovie?"Update Movie":"Add Movie"}</h2>

// <input name="title" placeholder="Title"
// value={movieForm.title}
// onChange={handleMovieChange}/>

// <input name="genre" placeholder="Genre"
// value={movieForm.genre}
// onChange={handleMovieChange}/>

// <input name="language" placeholder="Language"
// value={movieForm.language}
// onChange={handleMovieChange}/>

// <input name="duration" placeholder="Duration"
// value={movieForm.duration}
// onChange={handleMovieChange}/>

// <button onClick={saveMovie}>
// {editingMovie?"Update":"Add"}
// </button>

// </div>

// <h2>Movies List</h2>

// {movies.map(movie=>(

// <div className="card" key={movie.id}>

// <div>

// <h3>{movie.title}</h3>

// <p>{movie.genre} • {movie.language} • {movie.duration} min</p>

// </div>

// <div className="actions">

// <button className="edit"
// onClick={()=>editMovie(movie)}>
// Edit
// </button>

// <button className="delete"
// onClick={()=>deleteMovie(movie.id)}>
// Delete
// </button>

// </div>

// </div>

// ))}

// </>

// )}

// {/* THEATRES */}

// {tab==="theatres" && (

// <>

// <div className="form">

// <h2>{editingTheatre?"Update Theatre":"Add Theatre"}</h2>

// <input name="name" placeholder="Theatre Name"
// value={theatreForm.name}
// onChange={handleTheatreChange}/>

// <input name="location" placeholder="Location"
// value={theatreForm.location}
// onChange={handleTheatreChange}/>

// <button onClick={saveTheatre}>
// {editingTheatre?"Update":"Add"}
// </button>

// </div>

// <h2>Theatres List</h2>

// {theatres.map(t=>(

// <div className="card" key={t.id}>

// <div>

// <h3>{t.name}</h3>

// <p>{t.location}</p>

// </div>

// <div className="actions">

// <button className="edit"
// onClick={()=>editTheatre(t)}>
// Edit
// </button>

// <button className="delete"
// onClick={()=>deleteTheatre(t.id)}>
// Delete
// </button>

// </div>

// </div>

// ))}

// </>

// )}

// {/* BOOKINGS */}

// {tab==="bookings" && (

// <>

// <h2>All Bookings</h2>

// {bookings.map(b=>(

// <div className="card" key={b.id}>

// <div>

// <p><b>User:</b> {b.user?.name}</p>

// <p><b>Theatre:</b> {b.show?.theatre?.name}</p>

// <p><b>Seats:</b> {b.seats?.map(s=>s.seatNumber).join(", ")}</p>

// <p><b>Total:</b> ₹{b.totalAmount}</p>

// </div>

// </div>

// ))}

// </>

// )}

// </div>

// <style>{`

// .admin{
// padding:60px;
// background:#020617;
// color:white;
// min-height:100vh;
// font-family:Segoe UI;
// }

// .tabs{
// display:flex;
// gap:15px;
// margin:20px 0;
// }

// .tabs button{
// background:#ef4444;
// border:none;
// padding:10px 20px;
// border-radius:6px;
// color:white;
// cursor:pointer;
// }

// .form{
// background:#0f172a;
// padding:20px;
// border-radius:10px;
// margin-bottom:30px;
// display:flex;
// gap:10px;
// flex-wrap:wrap;
// }

// .form input{
// padding:10px;
// border-radius:6px;
// border:none;
// }

// .form button{
// background:#22c55e;
// border:none;
// padding:10px 20px;
// border-radius:6px;
// color:white;
// cursor:pointer;
// }

// .card{
// background:#0f172a;
// padding:20px;
// border-radius:10px;
// margin-bottom:15px;
// display:flex;
// justify-content:space-between;
// align-items:center;
// }

// .actions{
// display:flex;
// gap:10px;
// }

// .edit{
// background:#3b82f6;
// border:none;
// padding:8px 16px;
// border-radius:6px;
// color:white;
// cursor:pointer;
// }

// .delete{
// background:#ef4444;
// border:none;
// padding:8px 16px;
// border-radius:6px;
// color:white;
// cursor:pointer;
// }

// `}</style>

// </>

// );

// }

// export default AdminDashboard;








import { useEffect, useState } from "react";
import API from "../api/axios";
import AppNavbar from "../components/AppNavbar";

function AdminDashboard() {

const [tab,setTab] = useState("movies");

const [movies,setMovies] = useState([]);
const [theatres,setTheatres] = useState([]);
const [bookings,setBookings] = useState([]);

const [editingMovie,setEditingMovie] = useState(null);
const [editingTheatre,setEditingTheatre] = useState(null);

const [movieForm,setMovieForm] = useState({
title:"",
genre:"",
language:"",
duration:""
});

const [theatreForm,setTheatreForm] = useState({
name:"",
location:""
});

useEffect(()=>{

loadMovies();
loadTheatres();
loadBookings();

},[]);

const loadMovies = async () => {

const res = await API.get("/movies/all");
setMovies(res.data);

};

const loadTheatres = async () => {

const res = await API.get("/theatres");
setTheatres(res.data);

};

const loadBookings = async () => {

const res = await API.get("/bookings");
setBookings(res.data);

};

const handleMovieChange = (e) => {

setMovieForm({...movieForm,[e.target.name]:e.target.value});

};

const handleTheatreChange = (e) => {

setTheatreForm({...theatreForm,[e.target.name]:e.target.value});

};

const saveMovie = async () => {

try{

if(editingMovie){

await API.put(`/movies/${editingMovie}`,{
title:movieForm.title,
genre:movieForm.genre,
language:movieForm.language,
duration:movieForm.duration
});

}else{

await API.post("/movies/add",movieForm);

}

setMovieForm({title:"",genre:"",language:"",duration:""});
setEditingMovie(null);

loadMovies();

}catch(err){

console.log(err);

}

};

const editMovie = (movie) => {

setEditingMovie(movie.id);

setMovieForm({
title:movie.title,
genre:movie.genre,
language:movie.language,
duration:movie.duration
});

};

const deleteMovie = async(id) => {

await API.delete(`/movies/${id}`);
loadMovies();

};

const saveTheatre = async () => {

try{

if(editingTheatre){

await API.put(`/theatres/${editingTheatre}`,{
name:theatreForm.name,
location:theatreForm.location
});

}else{

await API.post("/theatres",theatreForm);

}

setTheatreForm({name:"",location:""});
setEditingTheatre(null);

loadTheatres();

}catch(err){

console.log(err);

}

};

const editTheatre = (t) => {

setEditingTheatre(t.id);

setTheatreForm({
name:t.name,
location:t.location
});

};

const deleteTheatre = async(id) => {

await API.delete(`/theatres/${id}`);
loadTheatres();

};

return(

<>

<AppNavbar/>

<div className="admin">

<h1>Admin Dashboard</h1>

<div className="tabs">

<button onClick={()=>setTab("movies")}>Movies</button>
<button onClick={()=>setTab("theatres")}>Theatres</button>
<button onClick={()=>setTab("bookings")}>Bookings</button>

</div>

{/* MOVIES */}

{tab==="movies" && (

<>

<div className="form">

<h2>{editingMovie ? "Update Movie" : "Add Movie"}</h2>

<input name="title" placeholder="Title"
value={movieForm.title}
onChange={handleMovieChange}/>

<input name="genre" placeholder="Genre"
value={movieForm.genre}
onChange={handleMovieChange}/>

<input name="language" placeholder="Language"
value={movieForm.language}
onChange={handleMovieChange}/>

<input name="duration" placeholder="Duration"
value={movieForm.duration}
onChange={handleMovieChange}/>

<button onClick={saveMovie}>
{editingMovie ? "Update Movie" : "Add Movie"}
</button>

</div>

<h2>Movies List</h2>

{movies.map(movie => (

<div className="card" key={movie.id}>

<div>

<h3>{movie.title}</h3>
<p>{movie.genre} • {movie.language} • {movie.duration} min</p>

</div>

<div className="actions">

<button className="edit"
onClick={()=>editMovie(movie)}>
Edit
</button>

<button className="delete"
onClick={()=>deleteMovie(movie.id)}>
Delete
</button>

</div>

</div>

))}

</>

)}

{/* THEATRES */}

{tab==="theatres" && (

<>

<div className="form">

<h2>{editingTheatre ? "Update Theatre" : "Add Theatre"}</h2>

<input name="name" placeholder="Theatre Name"
value={theatreForm.name}
onChange={handleTheatreChange}/>

<input name="location" placeholder="Location"
value={theatreForm.location}
onChange={handleTheatreChange}/>

<button onClick={saveTheatre}>
{editingTheatre ? "Update Theatre" : "Add Theatre"}
</button>

</div>

<h2>Theatres List</h2>

{theatres.map(t => (

<div className="card" key={t.id}>

<div>

<h3>{t.name}</h3>
<p>{t.location}</p>

</div>

<div className="actions">

<button className="edit"
onClick={()=>editTheatre(t)}>
Edit
</button>

<button className="delete"
onClick={()=>deleteTheatre(t.id)}>
Delete
</button>

</div>

</div>

))}

</>

)}

{/* BOOKINGS */}

{tab==="bookings" && (

<>

<h2>All Bookings</h2>

{bookings.map(b => (

<div className="card" key={b.id}>

<div>

<p><b>User:</b> {b.user?.name}</p>
<p><b>Theatre:</b> {b.show?.theatre?.name}</p>
<p><b>Seats:</b> {b.seats?.map(s=>s.seatNumber).join(", ")}</p>
<p><b>Total:</b> ₹{b.totalAmount}</p>

</div>

</div>

))}

</>

)}

</div>

<style>{`

.admin{
padding:60px;
background:#020617;
color:white;
min-height:100vh;
font-family:Segoe UI;
}

.tabs{
display:flex;
gap:15px;
margin:20px 0;
}

.tabs button{
background:#ef4444;
border:none;
padding:10px 20px;
border-radius:6px;
color:white;
cursor:pointer;
}

.form{
background:#0f172a;
padding:20px;
border-radius:10px;
margin-bottom:30px;
display:flex;
gap:10px;
flex-wrap:wrap;
}

.form input{
padding:10px;
border-radius:6px;
border:none;
}

.form button{
background:#22c55e;
border:none;
padding:10px 20px;
border-radius:6px;
color:white;
cursor:pointer;
}

.card{
background:#0f172a;
padding:20px;
border-radius:10px;
margin-bottom:15px;
display:flex;
justify-content:space-between;
align-items:center;
}

.actions{
display:flex;
gap:10px;
}

.edit{
background:#3b82f6;
border:none;
padding:8px 16px;
border-radius:6px;
color:white;
cursor:pointer;
}

.delete{
background:#ef4444;
border:none;
padding:8px 16px;
border-radius:6px;
color:white;
cursor:pointer;
}

`}</style>

</>

);

}

export default AdminDashboard;