
// workingcode
import { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function BookingPopup({ theatre, movieId, onClose }) {

  const navigate = useNavigate();

  const [step, setStep] = useState("time");
  const [shows, setShows] = useState([]);
  const [selectedShow, setSelectedShow] = useState(null);

  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);

  useEffect(() => {
    loadShows();
  }, [movieId]);

  const loadShows = async () => {

    try {

      const res = await API.get("/shows/all");

      const filteredShows = res.data.filter(
        (s) => s.movie?.id === movieId
      );

      setShows(filteredShows);

    } catch (err) {

      console.log("Show load error:", err);

    }

  };

  const selectShow = (show) => {

    setSelectedShow(show);
    setStep("seat");

    const generatedSeats = [];
    const rows = ["A", "B", "C", "D", "E", "F"];

    rows.forEach((row) => {

      for (let i = 1; i <= 8; i++) {

        generatedSeats.push({
          id: row + i,
          seatNumber: row + i
        });

      }

    });

    setSeats(generatedSeats);

  };

  const toggleSeat = (seat) => {

    const exists = selectedSeats.find(
      (s) => s.id === seat.id
    );

    if (exists) {

      setSelectedSeats(
        selectedSeats.filter(
          (s) => s.id !== seat.id
        )
      );

    } else {

      setSelectedSeats([...selectedSeats, seat]);

    }

  };

  const confirmBooking = () => {

    if (selectedSeats.length === 0) {

      alert("Please select seats");
      return;

    }

    navigate("/payment", {
      state: {
        show: selectedShow,
        seats: selectedSeats,
        theatre: theatre
      }
    });

  };

  if (!theatre) return null;

  return (

    <div style={styles.overlay}>

      <div style={styles.popup}>

        <div style={styles.header}>

          <h2>{theatre.name}</h2>

          <button onClick={onClose}>✕</button>

        </div>

        {step === "time" && (

          <>
            <h3>Select Show Time</h3>

            <div style={styles.times}>

              {shows.map((show) => (

                <button
                  key={show.id}
                  style={styles.timeBtn}
                  onClick={() => selectShow(show)}
                >

                  {new Date(show.showTime || show.show_time).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit"
                  })}

                </button>

              ))}

            </div>
          </>

        )}

        {step === "seat" && (

          <>
            <h3>Select Seats</h3>

            <div style={styles.screen}>
              SCREEN
            </div>

            <div style={styles.grid}>

              {seats.map((seat) => {

                let color = "#1e293b";

                if (
                  selectedSeats.find(
                    (s) => s.id === seat.id
                  )
                ) color = "#22c55e";

                return (

                  <div
                    key={seat.id}
                    style={{
                      ...styles.seat,
                      background: color
                    }}
                    onClick={() => toggleSeat(seat)}
                  >
                    {seat.seatNumber}
                  </div>

                );

              })}

            </div>

            <button
              style={styles.payBtn}
              onClick={confirmBooking}
            >
              Confirm Booking
            </button>

          </>

        )}

      </div>

    </div>

  );

}

const styles = {

  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.8)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000
  },

  popup: {
    background: "#020617",
    padding: "30px",
    borderRadius: "12px",
    width: "650px",
    color: "white"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  times: {
    display: "flex",
    gap: "15px",
    marginTop: "20px",
    flexWrap: "wrap"
  },

  timeBtn: {
    background: "#ef4444",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer"
  },

  screen: {
    background: "#64748b",
    padding: "10px",
    borderRadius: "8px",
    margin: "20px 0",
    textAlign: "center"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(8,1fr)",
    gap: "10px"
  },

  seat: {
    padding: "10px",
    borderRadius: "6px",
    cursor: "pointer",
    textAlign: "center"
  },

  payBtn: {
    marginTop: "20px",
    width: "100%",
    padding: "12px",
    background: "#ef4444",
    border: "none",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer"
  }

};

export default BookingPopup;