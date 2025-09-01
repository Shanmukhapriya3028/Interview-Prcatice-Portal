import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../style.css";

export default function Signup() {
  const { user, login } = useAuth(); // still using login if signup not implemented
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // 🔹 If already logged in, redirect to Dashboard
  useEffect(() => {
    if (user) {
      navigate("/app/resume"); // or /app/dashboard
    }
  }, [user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("User signed up:", { email, password });

    // 🔹 Redirect to login page after signup
    navigate("/login");
  };

  return (
    <div className="auth-container">
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="btn btn-primary">
          Sign Up
        </button>
      </form>

      {/* 🔹 Link to Login */}
      <p className="switch-auth">
        Have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}
