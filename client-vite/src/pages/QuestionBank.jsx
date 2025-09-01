import React from "react";
import { Link } from "react-router-dom";
import "../style.css";

const roles = [
  "Data Analyst",
  "Software Engineer",
  "ML Engineer",
  "Web Developer",
  "Cybersecurity Analyst",
  "Cloud Engineer",
  "UI/UX Designer",
  "DevOps Engineer",
  "HR Manager",
];

function QuestionBank() {
  return (
    <div className="question-bank-container">
      <h1 className="page-title">Question Bank</h1>

      <div className="roles-grid">
        {roles.map((role) => (
          <Link 
            to={`/question-bank/${role}`} 
            key={role} 
            className="role-card"
          >
            {role}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default QuestionBank;
