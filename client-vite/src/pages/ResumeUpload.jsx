import React, { useState } from "react";

function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [jobTitle, setJobTitle] = useState("");
  const [message, setMessage] = useState("");
  const [skills, setSkills] = useState([]);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("⚠️ Please select a resume file first.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);
    formData.append("jobTitle", jobTitle);

    try {
      const res = await fetch("http://localhost:5000/api/interview/upload-resume", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Resume uploaded successfully!");
        setSkills(data.skills || []);
      } else {
        setMessage(`❌ ${data.error || "Upload failed"}`);
      }
    } catch (err) {
      console.error("Error uploading file:", err);
      setMessage("❌ Upload failed. Try again.");
    }
  };

  return (
    <div className="card">
      <h2>Resume → Questions</h2>

      <label className="file-upload">
        <input type="file" onChange={handleFileChange} />
        <span>{file ? file.name : "No file chosen – Click or drag file here"}</span>
      </label>

      <input
        className="input"
        placeholder="Target Job Title"
        value={jobTitle}
        onChange={(e) => setJobTitle(e.target.value)}
      />

      <div>
        <button className="btn btn-primary" onClick={handleUpload}>
          Upload & Extract Skills
        </button>
      </div>

      {message && <p>{message}</p>}

      {skills.length > 0 && (
        <div className="skills-list">
          <h3>Extracted Skills:</h3>
          <ul>
            {skills.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default ResumeUpload;
