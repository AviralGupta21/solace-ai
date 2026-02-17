import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Privacy from "./pages/Privacy";
import AboutAI from "./pages/AboutAI";
import SOS from "./pages/SOS";
import Chat from "./pages/Chat";
import Settings from "./pages/Settings";
import Signup from "./pages/Signup";

function App() {
  return (
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/about" element={<AboutAI />} />
      <Route path="/sos" element={<SOS />} />
      <Route path="/chat" element={<Chat />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>
    </>
  );
}

export default App;
