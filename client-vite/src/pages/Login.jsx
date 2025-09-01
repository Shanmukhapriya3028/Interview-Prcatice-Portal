import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../style.css";

export default function Login() {
  const { user, login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // 🔹 Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate("/app/resume"); // or /app/dashboard
    }
  }, [user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("User logged in:", { email });

    // 🔹 Call login function from AuthContext
    login({ email });

    // 🔹 Navigate after login
    navigate("/app/resume");
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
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
          Login
        </button>
      </form>

      {/* 🔹 Link to Signup */}
      <p className="switch-auth">
        Don’t have an account? <Link to="/signup">Register</Link>
      </p>
    </div>
  );
}
