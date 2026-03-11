import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Login from "./Login";
import Register from "./Register";

function Landing() {

  const navigate = useNavigate();

  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const handleLoginSuccess = () => {
    setShowLogin(false);
    navigate("/home");
  };

  return (

    <div style={styles.page}>

      {/* NAVBAR */}

      <div style={styles.navbar}>

        <div style={styles.logo}>
          🎬 MovieBook
        </div>

        <div>
          <button
            style={styles.navButton}
            onClick={() => setShowLogin(true)}
          >
            Login
          </button>

          <button
            style={styles.navButton}
            onClick={() => setShowRegister(true)}
          >
            Register
          </button>
        </div>

      </div>



      {/* HERO SECTION */}

      <div style={styles.hero}>

        <div style={styles.heroText}>

          <h1 style={styles.title}>
            🍿 Book Movie Tickets Instantly
          </h1>

          <p style={styles.subtitle}>
            Discover the latest movies, explore theatres near you
            and book seats in seconds.
          </p>

          <button
            style={styles.exploreBtn}
            onClick={() => setShowLogin(true)}
          >
            Explore Movies
          </button>

        </div>


        <div>

          <img
            src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
            alt="theatre"
            style={styles.heroImage}
          />

        </div>

      </div>



      {/* POPULAR MOVIES */}

      <h2 style={styles.popularTitle}>
        🎬 Popular Movies
      </h2>



      {/* MOVIE MARQUEE */}

      <div style={styles.marqueeContainer}>

        <marquee scrollamount="6">

          {[
            "https://image.tmdb.org/t/p/w500/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg",
            "https://image.tmdb.org/t/p/w500/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg",
            "https://image.tmdb.org/t/p/w500/8UlWHLMpgZm9bx6QYh0NFoq67TZ.jpg",
            "https://image.tmdb.org/t/p/w500/6DrHO1jr3qVrViUO6s6kFiAGM7.jpg",
            "https://image.tmdb.org/t/p/w500/5P8SmMzSNYikXpxil6BYzJ16611.jpg",
            "https://image.tmdb.org/t/p/w500/rjkmN1dniUHVYAtwuV3Tji7FsDO.jpg",
            "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg"
          ].map((img, i) => (

            <img
              key={i}
              src={img}
              alt="movie"
              style={styles.marqueeImage}
            />

          ))}

        </marquee>

      </div>



      {/* FEATURES */}

      <div style={styles.features}>

        <div style={styles.featureCard}>
          🎬
          <h3>Latest Movies</h3>
          <p>Browse trending movies playing near you</p>
        </div>

        <div style={styles.featureCard}>
          📍
          <h3>Nearby Theatres</h3>
          <p>Find theatres in your city instantly</p>
        </div>

        <div style={styles.featureCard}>
          💺
          <h3>Seat Selection</h3>
          <p>Choose your favourite seats easily</p>
        </div>

        <div style={styles.featureCard}>
          ⚡
          <h3>Fast Booking</h3>
          <p>Book tickets in seconds</p>
        </div>

      </div>



      {/* LOGIN POPUP */}

      {showLogin && (

        <Login
          closeLogin={() => setShowLogin(false)}
          openRegister={() => {
            setShowLogin(false);
            setShowRegister(true);
          }}
          loginSuccess={handleLoginSuccess}
        />

      )}



      {/* REGISTER POPUP */}

      {showRegister && (

        <Register
          closeRegister={() => setShowRegister(false)}
          openLogin={() => {
            setShowRegister(false);
            setShowLogin(true);
          }}
        />

      )}

    </div>

  );

}



const styles = {

  page:{
    minHeight:"100vh",
    background:"linear-gradient(120deg,#020617,#0f172a,#020617)",
    color:"white",
    fontFamily:"Segoe UI"
  },



  navbar:{
    display:"flex",
    justifyContent:"space-between",
    padding:"20px 60px",
    background:"#020617"
  },

  logo:{
    fontSize:"24px",
    fontWeight:"bold"
  },

  navButton:{
    marginLeft:"10px",
    padding:"10px 20px",
    background:"#ef4444",
    border:"none",
    borderRadius:"6px",
    color:"white",
    cursor:"pointer"
  },



  hero:{
    maxWidth:"1200px",
    margin:"auto",
    padding:"90px 60px",
    display:"grid",
    gridTemplateColumns:"1fr 1fr",
    alignItems:"center",
    gap:"60px"
  },

  heroText:{
    maxWidth:"500px"
  },

  title:{
    fontSize:"42px",
    marginBottom:"20px"
  },

  subtitle:{
    fontSize:"18px",
    opacity:"0.8"
  },

  exploreBtn:{
    marginTop:"30px",
    padding:"15px 35px",
    background:"#ef4444",
    border:"none",
    borderRadius:"8px",
    color:"white",
    fontSize:"16px",
    cursor:"pointer"
  },

  heroImage:{
    width:"100%",
    borderRadius:"18px",
    boxShadow:"0 20px 50px rgba(0,0,0,0.6)"
  },



  popularTitle:{
    marginTop:"50px",
    marginBottom:"20px",
    paddingLeft:"60px",
    fontSize:"28px"
  },



  marqueeContainer:{
    padding:"10px 60px"
  },

  marqueeImage:{
    width:"160px",
    height:"230px",
    objectFit:"cover",
    borderRadius:"10px",
    marginRight:"15px",
    boxShadow:"0 10px 25px rgba(0,0,0,0.6)"
  },



  features:{
    display:"grid",
    gridTemplateColumns:"repeat(4,1fr)",
    gap:"30px",
    padding:"80px 60px",
    textAlign:"center"
  },

  featureCard:{
    background:"#0f172a",
    padding:"30px",
    borderRadius:"12px",
    boxShadow:"0 10px 30px rgba(0,0,0,0.4)"
  }

};

export default Landing;