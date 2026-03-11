// import { useEffect, useState } from "react";
// import API from "../api/axios";

// function Theatres({ closePopup }) {

//   const [theatres,setTheatres] = useState([]);

//   useEffect(()=>{

//     loadTheatres();

//   },[]);


//   const loadTheatres = async ()=>{

//     try{

//       const res = await API.get("/theatres");
//       setTheatres(res.data);

//     }catch(err){

//       console.log("Theatre API error");

//     }

//   };


//   return(

//     <div style={styles.overlay}>

//       <div style={styles.popup}>

//         <h2>Select Theatre</h2>

//         <div style={styles.list}>

//           {theatres.map(theatre => (

//             <div key={theatre.id} style={styles.theatreCard}>

//               <h3>{theatre.name}</h3>
//               <p>{theatre.location}</p>

//               <button style={styles.button}>
//                 Select
//               </button>

//             </div>

//           ))}

//         </div>

//         <button style={styles.closeBtn} onClick={closePopup}>
//           Close
//         </button>

//       </div>

//     </div>

//   );

// }


// const styles={

// overlay:{
// position:"fixed",
// top:0,
// left:0,
// width:"100%",
// height:"100%",
// background:"rgba(0,0,0,0.7)",
// display:"flex",
// justifyContent:"center",
// alignItems:"center",
// zIndex:1000
// },

// popup:{
// background:"#020617",
// padding:"30px",
// borderRadius:"10px",
// width:"600px",
// maxHeight:"80vh",
// overflowY:"auto"
// },

// list:{
// marginTop:"20px",
// display:"flex",
// flexDirection:"column",
// gap:"15px"
// },

// theatreCard:{
// background:"#0f172a",
// padding:"15px",
// borderRadius:"8px"
// },

// button:{
// marginTop:"10px",
// padding:"8px 16px",
// background:"#ef4444",
// border:"none",
// borderRadius:"6px",
// color:"white",
// cursor:"pointer"
// },

// closeBtn:{
// marginTop:"20px",
// background:"gray",
// border:"none",
// padding:"10px 20px",
// color:"white",
// borderRadius:"6px",
// cursor:"pointer"
// }

// };

// export default Theatres;