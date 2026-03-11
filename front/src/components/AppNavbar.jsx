import { useNavigate } from "react-router-dom";
import "./Navbar.css";

function AppNavbar({ openLocationPopup }) {

  const navigate = useNavigate();
  const city = localStorage.getItem("city") || "Select City";

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (

    <div className="navbar">

      <div
        className="logo"
        onClick={() => navigate("/home")}
      >
        🎬 MovieBook
      </div>

      <div className="nav-buttons">

        <div
          className="city"
          onClick={openLocationPopup}
        >
          📍 {city} ▼
        </div>

        <button onClick={logout}>
          Logout
        </button>

      </div>

    </div>

  );
}

export default AppNavbar;














// import { useNavigate } from "react-router-dom";
// import "./Navbar.css";

// function AppNavbar({ openLocationPopup }) {

//   const navigate = useNavigate();
//   const city = localStorage.getItem("city") || "Select City";

//   const logout = () => {
//     localStorage.removeItem("token");
//     navigate("/");
//   };

//   return (

//     <div className="navbar">

//       <div
//         className="logo"
//         onClick={() => navigate("/home")}
//       >
//         🎬 MovieBook
//       </div>

//       <div className="nav-buttons">

//         <div
//           className="city"
//           onClick={openLocationPopup}
//         >
//           📍 {city} ▼
//         </div>

//         <button onClick={logout}>
//           Logout
//         </button>

//       </div>

//     </div>

//   );
// }

// export default AppNavbar;






// import { useNavigate } from "react-router-dom";
// import "./Navbar.css";

// function AppNavbar({ openLocationPopup }) {

//   const navigate = useNavigate();
//   const city = localStorage.getItem("city") || "Select City";

//   const logout = () => {
//     localStorage.removeItem("token");
//     navigate("/");
//   };

//   return (

//     <div className="navbar">

//       <div className="logo" onClick={() => navigate("/home")}>
//         🎬 MovieBook
//       </div>

//       <div className="nav-buttons">

//         <button onClick={() => navigate("/home?history=true")}>
//           History
//         </button>

//         <div className="city" onClick={openLocationPopup}>
//           📍 {city}
//         </div>

//         <button onClick={logout}>
//           Logout
//         </button>

//       </div>

//     </div>

//   );

// }

// export default AppNavbar;