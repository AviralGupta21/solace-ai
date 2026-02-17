import { useNavigate } from "react-router-dom";
import Logo from "./Logo";
import "../styles/Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  // 🔐 REAL logout logic
  const handleLogout = () => {
    localStorage.clear();        // remove saved user + SOS contact
    navigate("/");               // go back to login
  };

  return (
    <div className="navbar">
      <div onClick={() => navigate("/chat")} style={{ cursor: "pointer" }}>
        <Logo />
      </div>

      <div className="nav-links">
        <p onClick={() => navigate("/about")}>About</p>
        <p onClick={() => navigate("/settings")}>Settings</p>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;
