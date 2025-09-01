import React from "react";
import "../style.css";

const Dashboard = ({ user }) => {
  const stats = [
    { title: "Practice Sessions", value: 12 },
    { title: "Questions Attempted", value: 84 },
    { title: "Current Streak 🔥", value: 5 },
    { title: "XP", value: 2100 },
  ];

  const skills = ["Python", "JavaScript", "Machine Learning", "React", "Node.js"];
  const badges = ["🏅 ML Novice", "🔥 Python Pro", "💡 JavaScript Guru", "🚀 Fast Learner"];

  return (
    <div className="dashboard main-container">
      {/* Header */}
      <header className="dashboard-header">
        <h1>Welcome, {user?.name || "Guest"} 👋</h1>
        <p>Your personalized interview journey starts here.</p>
      </header>

      {/* Stats Section */}
      <section className="dashboard-section">
        <h2 className="section-title">📊 Your Progress</h2>
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div className="stat-card" key={index}>
              <h3>{stat.title}</h3>
              <p>{stat.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section className="dashboard-section">
        <h2 className="section-title">💻 Skills</h2>
        <div className="tags-container spaced-items">
          {skills.map((skill, index) => (
            <span className="tag-skill" key={index}>{skill}</span>
          ))}
        </div>
      </section>

      {/* Badges Section */}
      <section className="dashboard-section">
        <h2 className="section-title">🏆 Badges</h2>
        <div className="tags-container spaced-items">
          {badges.map((badge, index) => (
            <span className="tag-badge" key={index}>{badge}</span>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
