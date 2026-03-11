

import { useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

  const navigate = useNavigate();

  return (

    <div className="navbar">

      <div className="logo">🎬 MovieBook</div>

      <div className="nav-buttons">

        <button onClick={() => navigate("/login")}>
          Login
        </button>

        <button onClick={() => navigate("/register")}>
          Register
        </button>

      </div>

    </div>

  );

}

export default Navbar;