import { useEffect, useState } from "react";
import API from "../api/axios";

function TheatrePopup({ movieId, closePopup, selectTheatre }) {

  const [theatres, setTheatres] = useState([]);
  const [loading, setLoading] = useState(true);

  const city = localStorage.getItem("city");

  useEffect(() => {

    const fetchTheatres = async () => {

      try {

        const response = await API.get(`/theatres/location/${city}`);
        setTheatres(response.data);

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }

    };

    fetchTheatres();

  }, [city]);



  return (

    <div style={styles.overlay}>

      <div style={styles.popup}>

        {/* HEADER */}

        <div style={styles.header}>

          <h2>Select Theatre</h2>

          <button
            style={styles.closeBtn}
            onClick={closePopup}
          >
            ✕
          </button>

        </div>



        {/* LOADING */}

        {loading && (

          <p style={styles.loading}>
            Loading theatres...
          </p>

        )}



        {/* NO THEATRES */}

        {!loading && theatres.length === 0 && (

          <div style={styles.empty}>

            <h3>
              No theatres available in {city} 🎭
            </h3>

            <p>
              We are working on adding theatres in your city soon.
            </p>

          </div>

        )}



        {/* THEATRE LIST */}

        {!loading && theatres.length > 0 && (

          <div style={styles.list}>

            {theatres.map((t) => (

              <div key={t.id} style={styles.card}>

                <div>

                  <h3>{t.name}</h3>
                  <p>{t.location}</p>

                </div>

                <button
                  style={styles.selectBtn}
                  onClick={() => {
                    selectTheatre(t);
                    closePopup();
                  }}
                >
                  Select
                </button>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

  );

}



const styles = {

overlay:{
position:"fixed",
top:0,
left:0,
width:"100%",
height:"100%",
background:"rgba(0,0,0,0.7)",
display:"flex",
justifyContent:"center",
alignItems:"center",
zIndex:1000
},

popup:{
background:"#020617",
width:"600px",
padding:"25px",
borderRadius:"12px",
color:"white",
maxHeight:"80vh",
overflowY:"auto"
},

header:{
display:"flex",
justifyContent:"space-between",
alignItems:"center",
marginBottom:"20px"
},

closeBtn:{
background:"none",
border:"none",
color:"white",
fontSize:"20px",
cursor:"pointer"
},

loading:{
textAlign:"center"
},

empty:{
textAlign:"center"
},

list:{
display:"flex",
flexDirection:"column",
gap:"15px"
},

card:{
display:"flex",
justifyContent:"space-between",
alignItems:"center",
background:"#0f172a",
padding:"15px",
borderRadius:"10px"
},

selectBtn:{
background:"#ef4444",
border:"none",
padding:"8px 16px",
borderRadius:"6px",
color:"white",
cursor:"pointer"
}

};

export default TheatrePopup;