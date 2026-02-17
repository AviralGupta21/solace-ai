import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/SOS.css";
import Logo from "../components/Logo";

function SOS() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [phone, setPhone] = useState("");

  const saveContact = () => {
    if (!name || !relation || !phone) {
      alert("Please fill all fields");
      return;
    }

    const contact = { name, relation, phone };
    localStorage.setItem("sosContact", JSON.stringify(contact));

    alert("Trusted contact saved 💙");
    navigate("/chat");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <Logo />
        <h1 className="title">Add someone you trust</h1>
        <p className="subtitle">
          Solace can notify a trusted contact if risk is detected.
        </p>

        <input
          placeholder="Full name"
          className="input"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Relationship"
          className="input"
          value={relation}
          onChange={(e) => setRelation(e.target.value)}
        />

        <input
          placeholder="Phone number"
          className="input"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button className="login-btn" onClick={saveContact}>
          Add contact
        </button>

        <p className="create" onClick={() => navigate("/chat")}>
          Skip for now
        </p>
      </div>
    </div>
  );
}

export default SOS;
