import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
import "../styles/Login.css";

function Signup() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleSignup = () => {
    if (!email || !password || !confirm) {
      alert("Please fill all fields");
      return;
    }

    if (password !== confirm) {
      alert("Passwords do not match");
      return;
    }

    // Save fake account locally
    localStorage.setItem(
      "user",
      JSON.stringify({ email })
    );

    navigate("/privacy");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <Logo />

        <h1 className="title">Create your Solace account</h1>
        <p className="subtitle">Start your private wellbeing journey</p>

        <input
          className="input"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          className="input"
          type="password"
          placeholder="Confirm Password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />

        <button className="login-btn" onClick={handleSignup}>
          Create Account
        </button>

        <p className="create" onClick={() => navigate("/")}>
          Already have an account? Log in
        </p>
      </div>
    </div>
  );
}

export default Signup;
