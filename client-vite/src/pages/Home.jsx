import React from "react";
import { useNavigate } from "react-router-dom";
import "../style.css"; // 👈 import the new CSS

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="homepage">
      <div className="hero">
        <h1>PrepMate</h1>
        <h2>The Interview Practice Portal</h2>
        <p>
          Your trusted companion to prepare, practice, and perform with confidence.
          Build resumes, sharpen your skills, track progress, and explore opportunities — all in one place.
        </p>
        <button onClick={() => navigate("/signup")}>Get Started</button>
      </div>

      <div className="features">
        <div className="card">
          <span>📄</span>
          <h3>Resume Builder</h3>
          <p>Create polished resumes and manage multiple versions with ease.</p>
        </div>
        <div className="card">
          <span>🎤</span>
          <h3>Practice Hub</h3>
          <p>Boost your confidence with practice questions and mock sessions.</p>
        </div>
        <div className="card">
          <span>📊</span>
          <h3>Progress Tracker</h3>
          <p>Visualize your journey and focus on areas that matter most.</p>
        </div>
        <div className="card">
          <span>💼</span>
          <h3>Career Space</h3>
          <p>Engage with peers in forums and discover curated job postings.</p>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
