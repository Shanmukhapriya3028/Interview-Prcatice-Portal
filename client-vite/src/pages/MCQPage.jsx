import React, { useState } from "react";
import "../style.css";

function MCQPage({ questions, goBack }) {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleOptionChange = (qIndex, option) => {
    setSelectedAnswers({ ...selectedAnswers, [qIndex]: option });
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <div className="mcq-page">
      <h2 className="title">MCQ Practice</h2>

      {questions.map((q, index) => (
        <div key={index} className="question-card">
          <p className="question">{q.question}</p>
          <div className="options">
            {q.options.map((option, i) => (
              <label key={i} className="option">
                <input
                  type="radio"
                  name={`q${index}`}
                  value={option}
                  checked={selectedAnswers[index] === option}
                  onChange={() => handleOptionChange(index, option)}
                />
                {option}
              </label>
            ))}
          </div>

          {submitted && (
            <p className={`feedback ${selectedAnswers[index] === q.correct ? "correct" : "incorrect"}`}>
              {selectedAnswers[index] === q.correct ? "✅ Correct!" : `❌ Correct answer: ${q.correct}`}
            </p>
          )}
        </div>
      ))}

      <div className="actions">
        {!submitted ? (
          <button onClick={handleSubmit}>Submit</button>
        ) : (
          <button onClick={goBack}>Go Back</button>
        )}
      </div>
    </div>
  );
}

export default MCQPage;
