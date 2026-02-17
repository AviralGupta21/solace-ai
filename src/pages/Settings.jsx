import { useState, useEffect } from "react";
import "../styles/Settings.css";
import Logo from "../components/Logo";

function Settings() {
  const [contact, setContact] = useState({
    name: "",
    relation: "",
    phone: ""
  });

  // Load saved contact on page open
  useEffect(() => {
    const saved = localStorage.getItem("sosContact");
    if (saved) setContact(JSON.parse(saved));
  }, []);

  const saveSettings = () => {
    localStorage.setItem("sosContact", JSON.stringify(contact));
    alert("Settings saved!");
  };

  return (
    <div className="settings-page">
      <div className="settings-card">
        <Logo />
        <h1>Settings</h1>

        <div className="settings-group">
          <label>Trusted Contact Name</label>
          <input
            value={contact.name}
            onChange={(e) => setContact({ ...contact, name: e.target.value })}
          />
        </div>

        <div className="settings-group">
          <label>Relationship</label>
          <input
            value={contact.relation}
            onChange={(e) => setContact({ ...contact, relation: e.target.value })}
          />
        </div>

        <div className="settings-group">
          <label>Phone</label>
          <input
            value={contact.phone}
            onChange={(e) => setContact({ ...contact, phone: e.target.value })}
          />
        </div>

        <button className="save-btn" onClick={saveSettings}>
          Save Settings
        </button>
      </div>
    </div>
  );
}

export default Settings;
