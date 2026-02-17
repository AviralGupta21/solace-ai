import "../styles/Privacy.css";
import { useNavigate } from "react-router-dom";

function Privacy() {
  const navigate = useNavigate();

  return (
    <div className="privacy-page">
      <div className="privacy-card">
        <h1>Your conversations are truly private</h1>

        <p className="privacy-desc">
          Solace is designed as a privacy-first mental health support system.
          Unlike traditional chat applications, your sessions run locally or on
          private infrastructure and are never stored on public cloud servers.
        </p>

        <ul>
          <li>Chats remain on your device at all times</li>
          <li>No public cloud storage or third-party access</li>
          <li>No ads, tracking, or data selling</li>
          <li>You fully control emergency contact notifications</li>
          <li>All sessions are encrypted and safety monitored in real-time</li>
        </ul>

        <p className="privacy-note2">
          You remain in control of your data, your safety settings,
          and your emergency escalation preferences.
        </p>

        <button onClick={() => navigate("/about")}>
          Continue →
        </button>
      </div>
    </div>
  );
}

export default Privacy;
