import { useState } from "react";
import API from "../api/axios";

function Login({ closeLogin, openRegister }) {

  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const loginUser = async () => {

    if (!loginData.email || !loginData.password) {
      setMessage("⚠️ Please fill all fields");
      return;
    }

    try {

      const response = await API.post("/auth/login", loginData);

      const token = response.data;

      localStorage.setItem("token", token);

      setMessage("✅ Login successful");

      // Redirect after login
      setTimeout(() => {
        window.location.href = "/home";
      }, 1000);

    } catch {

      setMessage("❌ Account not found. Please register first.");

    }
  };

  return (
    <div style={styles.overlay}>

      <div style={styles.card}>

        <h2 style={styles.title}>Login</h2>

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

        <button style={styles.button} onClick={loginUser}>
          Login
        </button>

        {message && (
          <p style={styles.message}>{message}</p>
        )}

        <p style={styles.registerText}>
          Don't have an account?
          <span
            style={styles.registerLink}
            onClick={() => {
              closeLogin();
              openRegister();
            }}
          >
            Register
          </span>
        </p>

        <p style={styles.close} onClick={closeLogin}>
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
    height: "100vh",
    background: "rgba(0,0,0,0.75)",
    backdropFilter: "blur(6px)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999
  },

  card: {
    width: "380px",
    padding: "40px",
    background: "#020617",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 15px 40px rgba(0,0,0,0.5)",
    color: "white"
  },

  title: {
    marginBottom: "30px"
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "6px",
    border: "none"
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#ef4444",
    border: "none",
    borderRadius: "6px",
    color: "white",
    fontSize: "16px",
    cursor: "pointer"
  },

  message: {
    marginTop: "15px",
    fontSize: "14px"
  },

  registerText: {
    marginTop: "20px",
    fontSize: "14px"
  },

  registerLink: {
    color: "#ef4444",
    marginLeft: "6px",
    cursor: "pointer"
  },

  close: {
    marginTop: "15px",
    cursor: "pointer",
    color: "#ef4444"
  }

};

export default Login;