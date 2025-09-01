import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../style.css";

function Navbar() {
  const { user } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-brand">Interview Practice Portal</div>
      <div className="navbar-links">
        <Link to="/app/dashboard">Dashboard</Link>
        <Link to="/app/resume">Resume</Link>
        <Link to="/app/practice">Practice</Link>
        <Link to="/app/analytics">Analytics</Link>
        <Link to="/app/forum">Forum</Link>
        <Link to="/app/question-bank">Q-Bank</Link>
        <Link to="/app/jobs">Jobs</Link>

        {!user ? (
          <Link to="/login" className="btn btn-primary">Login / Signup</Link>
        ) : (
          <span className="profile-icon">👤</span>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
