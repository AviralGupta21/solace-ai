import "../styles/Login.css";
import { useNavigate } from "react-router-dom";
import Logo from "../components/Logo";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // fake login for now
    localStorage.setItem("user", "logged");
    navigate("/privacy");
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <Logo />

        <h1 className="title">Welcome to Solace</h1>
        <p className="subtitle">Your private space to talk freely</p>

        <input type="email" placeholder="name@example.com" className="input" />
        <input type="password" placeholder="Password" className="input" />

        <button className="login-btn" onClick={handleLogin}>
          Log in
        </button>

        {/* ⭐ FIXED NAVIGATION */}
        <p className="create" onClick={() => navigate("/signup")}>
          Create account
        </p>

        <p className="privacy-note">
          Your conversations stay on your device. We don’t store them.
        </p>

      </div>
    </div>
  );
}

export default Login;
