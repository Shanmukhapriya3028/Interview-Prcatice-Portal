import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import "../style.css";

const Analytics = () => {
  // Example data (sessions per day)
  const sessionData = [
    { day: "Mon", sessions: 2, questions: 10 },
    { day: "Tue", sessions: 1, questions: 8 },
    { day: "Wed", sessions: 3, questions: 22 },
    { day: "Thu", sessions: 2, questions: 15 },
    { day: "Fri", sessions: 4, questions: 29 },
  ];

  return (
    <div className="analytics-container">
      <h1 className="page-title">Your Progress 📊</h1>
      <p className="forum-description">Track how you're improving week by week.</p>

      <div className="analytics-card">
        <h2>Sessions & Questions (This Week)</h2>
        <LineChart width={500} height={300} data={sessionData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="sessions" stroke="#8884d8" />
          <Line type="monotone" dataKey="questions" stroke="#82ca9d" />
        </LineChart>
      </div>

      <div className="analytics-card">
        <h2>Badge Progress</h2>
        <p>You're close to unlocking <b>Consistency Champ ⭐</b> — Keep a 7-day streak!</p>
      </div>
    </div>
  );
};

export default Analytics;
