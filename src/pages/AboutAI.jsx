import "../styles/AboutAI.css";
import { useNavigate } from "react-router-dom";

function AboutAI() {
  const navigate = useNavigate();

  return (
    <div className="about-page">
      <div className="about-card">
        <h1>Meet your AI companion</h1>

        <p className="about-desc">
          Solace is an AI-assisted mental health support companion designed
          with guidance from therapists, psychologists, and mental health
          professionals.
        </p>

        <ul>
          <li>Listens without judgment</li>
          <li>Offers gentle, supportive conversation</li>
          <li>Provides coping tools and reflection prompts</li>
          <li>Continuously monitors safety and wellbeing signals</li>
          <li>Can trigger emergency support when needed</li>
        </ul>

        <p className="about-note">
          Solace is not a replacement for professional care, but a supportive
          companion available whenever you need someone to talk to.
        </p>

        <button onClick={() => navigate("/sos")}>
          Continue →
        </button>
      </div>
    </div>
  );
}

export default AboutAI;
