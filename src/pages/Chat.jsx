import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
import "../styles/Chat.css";

function Chat() {
  const navigate = useNavigate();

  // ⏱️ Helper to get time
  const getTime = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  // 💬 Chat messages with timestamp
  const [messages, setMessages] = useState([
    {
      text: "Hi, I'm here with you. How are you feeling today?",
      sender: "ai",
      time: getTime()
    }
  ]);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // 🧠 Wellbeing sliders
  const [mood, setMood] = useState(70);
  const [anxiety, setAnxiety] = useState(30);

  // 🚨 Risk state
  const [risk, setRisk] = useState("Safe");
  const [showSOS, setShowSOS] = useState(false);

  // 🆘 Stored SOS contact
  const [sosContact, setSosContact] = useState(null);

  const bottomRef = useRef(null);

  // Load SOS contact
  useEffect(() => {
    const saved = localStorage.getItem("sosContact");
    if (saved) setSosContact(JSON.parse(saved));
  }, []);

  // Risk detection
  useEffect(() => {
    if (mood < 30 && anxiety > 70) {
      setRisk("Emergency");
      setShowSOS(true);
    } else if (mood < 50 || anxiety > 50) {
      setRisk("Elevated");
      setShowSOS(false);
    } else {
      setRisk("Safe");
      setShowSOS(false);
    }
  }, [mood, anxiety]);

  // Auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // 💬 Send message with typing delay
  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = {
      text: input,
      sender: "user",
      time: getTime()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const aiReply = {
        text: "Thank you for sharing that. I'm here with you.",
        sender: "ai",
        time: getTime()
      };

      setMessages(prev => [...prev, aiReply]);
      setIsTyping(false);
    }, 1200);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  const notifyContact = () => {
    if (!sosContact) {
      alert("No trusted contact saved yet.");
      navigate("/sos");
      return;
    }
    alert(`📞 Notifying ${sosContact.name} (${sosContact.phone})`);
    setShowSOS(false);
  };

  const callEmergency = () => {
    alert("📞 Calling Emergency Services...");
    setShowSOS(false);
  };

  return (
    <div className="chat-layout">

      {/* LEFT PANEL */}
      <div className="sidebar">
        <Logo />
        <p className="session">Current Session</p>
        <div className="history">
          <p>• Today</p>
          <p>• Yesterday</p>
          <p>• Last week</p>
        </div>
        <p className="settings-link" onClick={() => navigate("/settings")}>
          ⚙ Settings
        </p>
      </div>

      {/* CENTER */}
      <div className="chat-area">

        <div className={`risk-bar ${
          risk === "Safe" ? "green" : risk === "Elevated" ? "orange" : "red"
        }`}>
          Risk Zone: {risk}
        </div>

        <div className="messages">
          {messages.map((msg, index) => (
            <div key={index} className="msg-wrapper">
              <div className={msg.sender === "ai" ? "ai-msg" : "user-msg"}>
                {msg.text}
              </div>
              <span className="msg-time">{msg.time}</span>
            </div>
          ))}

          {isTyping && (
            <div className="typing-indicator">
              Solace is typing<span>.</span><span>.</span><span>.</span>
            </div>
          )}

          <div ref={bottomRef}></div>
        </div>

        <div className="input-area">
          <input
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="safety-panel">
        <h3>Wellbeing Check</h3>
        <p>Mood</p>
        <input type="range" min="0" max="100"
          value={mood}
          onChange={(e) => setMood(Number(e.target.value))}
        />
        <p>Anxiety</p>
        <input type="range" min="0" max="100"
          value={anxiety}
          onChange={(e) => setAnxiety(Number(e.target.value))}
        />
        <p className="status">
          {risk === "Safe" && "Session Stable"}
          {risk === "Elevated" && "Elevated Risk Detected"}
          {risk === "Emergency" && "Emergency Risk Detected"}
        </p>
      </div>

      {/* 🚨 SOS POPUP */}
      {showSOS && (
        <div className="sos-overlay">
          <div className="sos-popup">
            <h2>We’re here to help 💙</h2>
            <p>It looks like you may be going through a difficult moment.</p>
            <button className="sos-btn red" onClick={callEmergency}>Call Emergency Services</button>
            <button className="sos-btn orange" onClick={notifyContact}>Notify SOS Contact</button>
            <button className="sos-btn gray" onClick={() => setShowSOS(false)}>Continue Session</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Chat;
