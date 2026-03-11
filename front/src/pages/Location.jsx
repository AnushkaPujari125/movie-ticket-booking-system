// import { useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// function Location() {

//   const navigate = useNavigate();

//   useEffect(() => {

//     if (navigator.geolocation) {

//       navigator.geolocation.getCurrentPosition(

//         (position) => {

//           const latitude = position.coords.latitude;
//           const longitude = position.coords.longitude;

//           localStorage.setItem("lat", latitude);
//           localStorage.setItem("lng", longitude);

//           // After getting location go to theatres
//           navigate("/theatres");

//         },

//         () => {
//           alert("Location access required to find nearby theatres");
//         }

//       );

//     }

//   }, []);

//   return (

//     <div style={styles.page}>

//       <h2>Detecting your location 📍</h2>

//       <p>Please allow location access...</p>

//     </div>

//   );

// }

// const styles = {

//   page: {
//     height: "100vh",
//     display: "flex",
//     flexDirection: "column",
//     justifyContent: "center",
//     alignItems: "center",
//     background: "#020617",
//     color: "white"
//   }

// };

// export default Location;

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Location() {

  const navigate = useNavigate();

  useEffect(() => {

    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(

      async (position) => {

        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        try {

          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
          );

          const data = await response.json();

          const city =
            data.address.city ||
            data.address.town ||
            data.address.state ||
            "Unknown";

          localStorage.setItem("city", city);

          // go back to home so movies filter
          navigate("/home");

        } catch (error) {

          console.log(error);
          navigate("/home");

        }

      },

      () => {
        alert("Location permission denied");
        navigate("/home");
      }

    );

  }, []);

  return (

    <div style={styles.page}>

      <h2>Detecting your location 📍</h2>

      <p>Please allow location access...</p>

    </div>

  );

}

const styles = {

  page: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "#020617",
    color: "white"
  }

};

export default Location;