import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../style.css";

const mockJobs = [
  {
    id: 1,
    title: "Software Engineer",
    company: "TechCorp",
    location: "Bangalore, India",
    description:
      "Develop scalable web applications and APIs. Collaborate with cross-functional teams and ensure code quality.",
  },
  {
    id: 2,
    title: "Data Analyst",
    company: "DataSolutions",
    location: "Hyderabad, India",
    description:
      "Analyze data to extract insights, create dashboards, and support decision-making processes.",
  },
  {
    id: 3,
    title: "ML Engineer",
    company: "AI Innovations",
    location: "Pune, India",
    description:
      "Build machine learning models and pipelines, and optimize them for production environments.",
  },
  {
    id: 4,
    title: "Web Developer",
    company: "WebWorks",
    location: "Chennai, India",
    description:
      "Design and develop responsive web applications using modern frontend and backend technologies.",
  },
];

function Jobs() {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [jobs, setJobs] = useState(mockJobs);

  const handleSearch = () => {
    const filtered = mockJobs.filter(
      (job) =>
        job.title.toLowerCase().includes(keyword.toLowerCase()) &&
        job.location.toLowerCase().includes(location.toLowerCase())
    );
    setJobs(filtered);
  };

  return (
    <div className="jobs-container">
      <h1 className="page-title">Jobs</h1>

      {/* Search Filters */}
      <div className="jobs-filters">
        <input
          type="text"
          placeholder="Keyword"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="input"
        />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="input"
        />
        <button className="btn btn-primary" onClick={handleSearch}>
          Search
        </button>
      </div>

      {/* Job Listings */}
      <div className="jobs-grid">
        {jobs.length === 0 ? (
          <p>No jobs found.</p>
        ) : (
          jobs.map((job) => (
            <div key={job.id} className="job-card">
              <h3>{job.title}</h3>
              <p>🏢 {job.company}</p>
              <p>📍 {job.location}</p>
              <Link
                to={`/app/jobs/${job.id}`} // ✅ Fixed path
                className="btn btn-secondary"
              >
                View / Apply
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Jobs;
