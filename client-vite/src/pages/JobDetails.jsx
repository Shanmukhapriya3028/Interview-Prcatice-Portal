import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../style.css";

const mockJobs = [
  {
    id: 1,
    title: "Software Engineer",
    company: "TechCorp",
    location: "Bangalore, India",
    description:
      "Develop scalable web applications and APIs. Collaborate with cross-functional teams and ensure code quality."
  },
  {
    id: 2,
    title: "Data Analyst",
    company: "DataSolutions",
    location: "Hyderabad, India",
    description:
      "Analyze data to extract insights, create dashboards, and support decision-making processes."
  },
  {
    id: 3,
    title: "ML Engineer",
    company: "AI Innovations",
    location: "Pune, India",
    description:
      "Build machine learning models and pipelines, and optimize them for production environments."
  },
  {
    id: 4,
    title: "Web Developer",
    company: "WebWorks",
    location: "Chennai, India",
    description:
      "Design and develop responsive web applications using modern frontend and backend technologies."
  },
];

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const job = mockJobs.find((j) => j.id === parseInt(id));
  const [submitted, setSubmitted] = useState(false);

  if (!job) return <p>Job not found</p>;

  const handleSubmit = (e) => {
    e.preventDefault(); // 🚫 Stop page reload
    setSubmitted(true);
  };

  return (
    <div className="job-details">
      <button className="btn btn-secondary" onClick={() => navigate(-1)}>
        ← Back to Jobs
      </button>

      <h1>{job.title}</h1>
      <p>🏢 {job.company}</p>
      <p>📍 {job.location}</p>
      <p>{job.description}</p>

      <h2>Apply for this Job</h2>

      {submitted ? (
        <p className="text-green-600 font-semibold">
          ✅ Application submitted successfully!
        </p>
      ) : (
        <form className="job-application-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input type="text" placeholder="Your Name" required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="Your Email" required />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input type="tel" placeholder="Your Phone Number" required />
          </div>
          <div className="form-group">
            <label>Resume</label>
            <input type="file" />
          </div>
          <button type="submit" className="btn btn-primary">
            Submit Application
          </button>
        </form>
      )}
    </div>
  );
}

export default JobDetails;
