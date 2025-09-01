import React, { useState } from "react";

function ResumeQuestions() {
  const [resumeFile, setResumeFile] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showAnswers, setShowAnswers] = useState({});

  // Handle file selection
  const handleFileChange = (e) => {
    setResumeFile(e.target.files[0]);
    setQuestions([]);
    setError("");
  };

  // Handle resume upload and question generation
  const handleUpload = async () => {
    if (!resumeFile) {
      setError("⚠️ Please select a resume first!");
      return;
    }

    setLoading(true);
    setError("");
    setQuestions([]);

    const formData = new FormData();
    formData.append("resume", resumeFile);

    try {
      const res = await fetch("http://localhost:5000/api/interview/upload-resume", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Resume upload failed.");
      const data = await res.json();

      if (!data.resumeText || data.resumeText.trim() === "") {
        throw new Error("No text extracted from resume. Please check the file.");
      }

      const qRes = await fetch("http://localhost:5000/api/interview/generate-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeText: data.resumeText,
          skills: data.skills || [],
        }),
      });

      if (!qRes.ok) throw new Error("Question generation failed.");
      const qData = await qRes.json();

      if (qData.questions) {
        const parsedQuestions = Array.isArray(qData.questions)
          ? qData.questions.map((q) =>
              typeof q === "string" ? { question: q, answer: "" } : q
            )
          : qData.questions
              .split("\n")
              .map((q) => ({ question: q.trim(), answer: "" }))
              .filter((q) => q.question !== "");

        if (parsedQuestions.length > 0) {
          setQuestions(parsedQuestions);
        } else {
          throw new Error("No valid questions generated from resume.");
        }
      } else {
        throw new Error("No questions generated from resume.");
      }
    } catch (err) {
      console.error("Error:", err);
      setError(err.message || "Something went wrong while generating questions.");
    } finally {
      setLoading(false);
    }
  };

  // Toggle show/hide answer
  const toggleAnswer = (idx) => {
    setShowAnswers((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "800px",
        margin: "30px auto",
        backgroundColor: "#f9f9f9",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#2c3e50" }}>
        📄 Resume → Interview Questions
      </h2>

      {/* File Upload Section */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: "15px" }}>
        <input
          type="file"
          accept=".pdf,.docx"
          onChange={handleFileChange}
          style={{
            padding: "8px",
            border: "1px solid #ccc",
            borderRadius: "6px",
            backgroundColor: "#fff",
          }}
        />
      </div>

      {/* Generate Button */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button
          onClick={handleUpload}
          disabled={loading}
          style={{
            padding: "10px 20px",
            border: "none",
            borderRadius: "8px",
            backgroundColor: loading ? "#95a5a6" : "#3498db",
            color: "white",
            fontSize: "16px",
            cursor: loading ? "not-allowed" : "pointer",
            transition: "0.3s",
          }}
        >
          {loading ? "⏳ Processing..." : "Generate Questions"}
        </button>
      </div>

      {error && (
        <p style={{ color: "red", textAlign: "center", marginBottom: "15px" }}>
          {error}
        </p>
      )}

      {/* Questions List */}
      {questions.length > 0 && (
        <div>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {questions.map((q, idx) => (
              <li
                key={idx}
                style={{
                  background: "#fff",
                  marginBottom: "15px",
                  padding: "15px",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
                }}
              >
                <strong style={{ color: "#34495e" }}>Q{idx + 1}:</strong>{" "}
                <span style={{ fontSize: "15px" }}>{q.question}</span>
                {q.answer && (
                  <>
                    <button
                      style={{
                        marginLeft: "15px",
                        padding: "6px 12px",
                        border: "none",
                        borderRadius: "6px",
                        backgroundColor: "#2ecc71",
                        color: "white",
                        cursor: "pointer",
                        fontSize: "14px",
                      }}
                      onClick={() => toggleAnswer(idx)}
                    >
                      {showAnswers[idx] ? "Hide Answer" : "Show Answer"}
                    </button>
                    {showAnswers[idx] && (
                      <p style={{ marginTop: "10px", color: "#555" }}>
                        <em>Answer:</em> {q.answer}
                      </p>
                    )}
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default ResumeQuestions;
