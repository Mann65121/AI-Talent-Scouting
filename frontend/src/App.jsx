import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Results from "./pages/Results";
import CandidateDetail from "./pages/CandidateDetail";
import Architecture from "./pages/Architecture";

export const API_BASE = import.meta.env.VITE_API_URL || "";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/results" element={<Results />} />
          <Route path="/candidate/:id" element={<CandidateDetail />} />
          <Route path="/architecture" element={<Architecture />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}