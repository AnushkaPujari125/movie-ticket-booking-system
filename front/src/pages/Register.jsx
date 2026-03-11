import { useState } from "react";
import API from "../api/axios";

function Register({ closeRegister, openLogin }) {

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const registerUser = async () => {

    try {

      await API.post("/auth/register", {
        ...user,
        role: "USER"
      });

      alert("Registration successful");

      closeRegister();
      openLogin();

    } catch {

      alert("Registration failed");

    }

  };

  return (

    <div style={styles.overlay}>

      <div style={styles.popup}>

        <h2>Register</h2>

        <input
          style={styles.input}
          name="name"
          placeholder="Name"
          onChange={handleChange}
        />

        <input
          style={styles.input}
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          style={styles.input}
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button style={styles.button} onClick={registerUser}>
          Register
        </button>

        <p style={styles.link} onClick={() => {
          closeRegister();
          openLogin();
        }}>
          Already have account? Login
        </p>

        <p style={styles.close} onClick={closeRegister}>
          Close
        </p>

      </div>

    </div>

  );

}

const styles = {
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
    width: "350px",
    padding: "30px",
    background: "#020617",
    borderRadius: "10px",
    textAlign: "center",
    color: "white"
  },

  input: {
    width: "100%",
    padding: "12px",
    marginTop: "15px",
    borderRadius: "6px",
    border: "none"
  },

  button: {
    marginTop: "20px",
    width: "100%",
    padding: "12px",
    background: "#ef4444",
    border: "none",
    borderRadius: "6px",
    color: "white"
  },

  link: {
    marginTop: "10px",
    cursor: "pointer"
  },

  close: {
    marginTop: "10px",
    cursor: "pointer",
    color: "#ef4444"
  }
};

export default Register;