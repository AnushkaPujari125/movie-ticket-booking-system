// import { useLocation, useNavigate } from "react-router-dom";
// import AppNavbar from "../components/AppNavbar";

// function Payment() {

//   const location = useLocation();
//   const navigate = useNavigate();

//   const { show, seats, theatre } = location.state || {};

//   if (!show) {
//     return (
//       <>
//         <AppNavbar />
//         <div style={styles.page}>
//           <h2>No booking data found</h2>
//           <button style={styles.btn} onClick={() => navigate("/home")}>
//             Go Home
//           </button>
//         </div>
//       </>
//     );
//   }

//   const total = seats.length * 250;

//   const payNow = () => {

//     alert("Payment Successful 🎉");

//     const booking = {
//       theatre: theatre.name,
//       seats: seats.map(s => s.seatNumber).join(", "),
//       time: new Date(show.showTime).toLocaleTimeString(),
//       date: new Date().toLocaleDateString()
//     };

//     const history = JSON.parse(localStorage.getItem("bookingHistory")) || [];
//     history.push(booking);

//     localStorage.setItem("bookingHistory", JSON.stringify(history));

//     navigate("/home");

//   };

//   return (
//     <>
//       <AppNavbar />

//       <div style={styles.page}>

//         <div style={styles.card}>

//           <h1 style={styles.title}>Complete Your Payment</h1>

//           <p><b>Theatre:</b> {theatre.name}</p>
//           <p><b>Seats:</b> {seats.map(s => s.seatNumber).join(", ")}</p>
//           <p><b>Show Time:</b> {new Date(show.showTime).toLocaleTimeString()}</p>

//           <h2>Total Amount: ₹{total}</h2>

//           <button style={styles.payBtn} onClick={payNow}>
//             Pay Now
//           </button>

//         </div>

//       </div>

//       <footer style={styles.footer}>
//         🎬 MovieBook • Fast & Secure Ticket Booking
//       </footer>
//     </>
//   );
// }

// const styles = {

//   page:{
//     minHeight:"80vh",
//     display:"flex",
//     justifyContent:"center",
//     alignItems:"center",
//     background:"linear-gradient(180deg,#020617,#020617,#0f172a)",
//     color:"white"
//   },

//   card:{
//     background:"#0f172a",
//     padding:"40px",
//     borderRadius:"12px",
//     width:"420px",
//     textAlign:"center",
//     boxShadow:"0 20px 40px rgba(0,0,0,0.5)"
//   },

//   title:{
//     marginBottom:"20px"
//   },

//   payBtn:{
//     marginTop:"20px",
//     width:"100%",
//     padding:"14px",
//     background:"#ef4444",
//     border:"none",
//     borderRadius:"8px",
//     color:"white",
//     fontSize:"16px",
//     cursor:"pointer"
//   },

//   btn:{
//     padding:"10px 20px",
//     background:"#ef4444",
//     border:"none",
//     borderRadius:"8px",
//     color:"white",
//     cursor:"pointer"
//   },

//   footer:{
//     background:"#020617",
//     textAlign:"center",
//     padding:"15px",
//     color:"#9ca3af"
//   }

// };

// export default Payment;

import { useLocation, useNavigate } from "react-router-dom";
import AppNavbar from "../components/AppNavbar";

function Payment() {

  const location = useLocation();
  const navigate = useNavigate();

  const { show, seats, theatre } = location.state || {};

  if (!show) {
    return (
      <>
        <AppNavbar />
        <div style={styles.page}>
          <h2>No booking data found</h2>
          <button style={styles.btn} onClick={() => navigate("/home")}>
            Go Home
          </button>
        </div>
      </>
    );
  }

  const total = seats.length * 250;

  const payNow = () => {

    alert("Payment Successful 🎉");

    const booking = {
      theatre: theatre.name,
      seats: seats.map(s => s.seatNumber).join(", "),
      time: new Date(show.showTime).toLocaleTimeString(),
      date: new Date().toLocaleDateString()
    };

    const history = JSON.parse(localStorage.getItem("bookingHistory")) || [];
    history.push(booking);

    localStorage.setItem("bookingHistory", JSON.stringify(history));

    navigate("/home");

  };

  return (
    <>
      <AppNavbar />

      <div style={styles.page}>

        <div style={styles.card}>

          <h1 style={styles.title}>Complete Your Payment</h1>

          <p><b>Theatre:</b> {theatre.name}</p>
          <p><b>Seats:</b> {seats.map(s => s.seatNumber).join(", ")}</p>
          <p><b>Show Time:</b> {new Date(show.showTime).toLocaleTimeString()}</p>

          <h2>Total Amount: ₹{total}</h2>

          <button style={styles.payBtn} onClick={payNow}>
            Pay Now
          </button>

        </div>

      </div>

      <footer style={styles.footer}>
        🎬 MovieBook • Fast & Secure Ticket Booking
      </footer>
    </>
  );
}

const styles = {

  page:{
    minHeight:"80vh",
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    background:"linear-gradient(180deg,#020617,#020617,#0f172a)",
    color:"white"
  },

  card:{
    background:"#0f172a",
    padding:"40px",
    borderRadius:"12px",
    width:"420px",
    textAlign:"center",
    boxShadow:"0 20px 40px rgba(0,0,0,0.5)"
  },

  title:{
    marginBottom:"20px"
  },

  payBtn:{
    marginTop:"20px",
    width:"100%",
    padding:"14px",
    background:"#ef4444",
    border:"none",
    borderRadius:"8px",
    color:"white",
    fontSize:"16px",
    cursor:"pointer"
  },

  btn:{
    padding:"10px 20px",
    background:"#ef4444",
    border:"none",
    borderRadius:"8px",
    color:"white",
    cursor:"pointer"
  },

  footer:{
    background:"#020617",
    textAlign:"center",
    padding:"15px",
    color:"#9ca3af"
  }

};

export default Payment;