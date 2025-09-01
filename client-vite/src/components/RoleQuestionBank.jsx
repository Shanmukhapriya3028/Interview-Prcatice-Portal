// src/components/RoleQuestionBank.jsx

import React, { useState } from "react";
import "../style.css"; 

const questionBank = {
  "Data Analyst": [
    { q: "What is data cleaning?", a: "The process of fixing or removing incorrect, corrupted, or irrelevant data." },
    { q: "Explain SQL Joins.", a: "SQL Joins combine rows from multiple tables based on related columns." },
    { q: "What is a dashboard?", a: "A visual display of key metrics and trends for decision-making." },
    { q: "What is data normalization?", a: "The process of structuring data to reduce redundancy." },
    { q: "Difference between OLAP and OLTP?", a: "OLAP is for analytics; OLTP is for transactions." },
    { q: "What is correlation?", a: "A measure showing how strongly two variables are related." },
    { q: "Define regression.", a: "A predictive modeling technique to estimate relationships among variables." },
    { q: "What is a data warehouse?", a: "A central repository of integrated data for reporting/analysis." },
    { q: "Explain A/B Testing.", a: "A method to compare two versions of a variable to determine which performs better." },
    { q: "What is a pivot table?", a: "A tool to summarize, analyze, and explore data interactively." },
  ],
  "Software Engineer": [
    { q: "What is OOP?", a: "Object-Oriented Programming organizes code into objects containing data and methods." },
    { q: "Explain SOLID principles.", a: "Set of five design principles for maintainable software." },
    { q: "What is version control?", a: "System to manage code changes, e.g., Git." },
    { q: "Difference between stack and queue?", a: "Stack: LIFO, Queue: FIFO." },
    { q: "What is REST API?", a: "An API that uses HTTP methods for communication." },
    { q: "Explain Agile methodology.", a: "Iterative software development with flexibility and collaboration." },
    { q: "What is multithreading?", a: "Running multiple threads concurrently for efficiency." },
    { q: "What is dependency injection?", a: "Design pattern where objects receive dependencies externally." },
    { q: "What is a deadlock?", a: "A state where two processes wait indefinitely for resources." },
    { q: "What is garbage collection?", a: "Automatic memory management in languages like Java." },
  ],
  "ML Engineer": [
    { q: "What is supervised learning?", a: "Learning with labeled data." },
    { q: "Explain overfitting.", a: "Model fits training data too well, fails to generalize." },
    { q: "What is gradient descent?", a: "An optimization algorithm to minimize loss." },
    { q: "Difference between classification and regression?", a: "Classification predicts categories, regression predicts values." },
    { q: "What is cross-validation?", a: "A method to evaluate model performance on unseen data." },
    { q: "What is regularization?", a: "Techniques to prevent overfitting." },
    { q: "Explain confusion matrix.", a: "Table showing performance of classification models." },
    { q: "What is reinforcement learning?", a: "Learning via rewards/punishments in an environment." },
    { q: "What is PCA?", a: "Dimensionality reduction technique using principal components." },
    { q: "Explain bias-variance tradeoff.", a: "Balancing model accuracy and generalization." },
  ],
  "Data Scientist": [
    { q: "What is feature engineering?", a: "Creating new features from existing data to improve model performance." },
    { q: "Explain hypothesis testing.", a: "A method to determine statistical significance of results." },
    { q: "What is a p-value?", a: "The probability of observing results at least as extreme as the actual data." },
    { q: "What is logistic regression?", a: "A classification algorithm predicting probabilities of categorical outcomes." },
    { q: "Difference between bagging and boosting?", a: "Bagging reduces variance; boosting reduces bias." },
    { q: "What is a random forest?", a: "An ensemble of decision trees used for classification/regression." },
    { q: "Explain clustering.", a: "Unsupervised grouping of data points with similar characteristics." },
    { q: "What is NLP?", a: "Natural Language Processing – techniques to analyze human language." },
    { q: "What is a time series?", a: "Data points collected sequentially over time." },
    { q: "Explain feature selection.", a: "Choosing the most important features for a model." },
  ],
  "DevOps Engineer": [
    { q: "What is CI/CD?", a: "Continuous Integration and Continuous Deployment pipelines." },
    { q: "What is Docker?", a: "A containerization tool to package applications with dependencies." },
    { q: "What is Kubernetes?", a: "A container orchestration platform." },
    { q: "Explain Infrastructure as Code.", a: "Managing infrastructure with code files, e.g., Terraform." },
    { q: "What is a load balancer?", a: "Distributes incoming traffic across multiple servers." },
    { q: "Explain monitoring vs logging.", a: "Monitoring tracks system health; logging records system events." },
    { q: "What is Jenkins?", a: "An automation server for CI/CD pipelines." },
    { q: "What is blue-green deployment?", a: "Deploying new versions alongside existing ones for safe switching." },
    { q: "What is a microservice?", a: "An architecture breaking applications into small services." },
    { q: "Explain fault tolerance.", a: "Ability of a system to continue operating despite failures." },
  ],
  "Cybersecurity Analyst": [
    { q: "What is encryption?", a: "Encoding data to prevent unauthorized access." },
    { q: "Explain hashing.", a: "One-way transformation of data for integrity checking." },
    { q: "What is a firewall?", a: "A security system controlling incoming and outgoing traffic." },
    { q: "What is phishing?", a: "Fraudulent attempts to obtain sensitive information." },
    { q: "Explain IDS and IPS.", a: "Intrusion Detection vs. Intrusion Prevention Systems." },
    { q: "What is two-factor authentication?", a: "A security method requiring two forms of identity verification." },
    { q: "What is SSL/TLS?", a: "Protocols for secure communication over the internet." },
    { q: "What is a zero-day exploit?", a: "An attack exploiting unknown vulnerabilities." },
    { q: "What is ransomware?", a: "Malware that locks/encrypts data until ransom is paid." },
    { q: "Explain penetration testing.", a: "Simulated attacks to find system vulnerabilities." },
  ],
  "Cloud Engineer": [
    { q: "What is cloud computing?", a: "On-demand delivery of computing resources over the internet." },
    { q: "Explain IaaS, PaaS, SaaS.", a: "Infrastructure, Platform, and Software as a Service." },
    { q: "What is serverless computing?", a: "Running apps without managing servers." },
    { q: "What is cloud scalability?", a: "Ability to increase resources based on demand." },
    { q: "Explain multi-cloud.", a: "Using multiple cloud providers." },
    { q: "What is load balancing in cloud?", a: "Distributing traffic across cloud servers." },
    { q: "What is cloud migration?", a: "Moving workloads to cloud platforms." },
    { q: "Explain edge computing.", a: "Processing data closer to the data source." },
    { q: "What is cloud security?", a: "Protecting cloud systems and data." },
    { q: "What is CDN?", a: "Content Delivery Network – speeds up content delivery." },
  ],
  "UI/UX Designer": [
    { q: "What is user-centered design?", a: "Design approach focusing on user needs." },
    { q: "What is wireframing?", a: "Blueprint of design layout and structure." },
    { q: "Difference between UX and UI?", a: "UX is about experience; UI is about visual design." },
    { q: "What are design principles?", a: "Guidelines like balance, contrast, hierarchy." },
    { q: "What is usability testing?", a: "Testing product with users for ease of use." },
    { q: "Explain accessibility in design.", a: "Designing for people with disabilities." },
    { q: "What is responsive design?", a: "Adapting layouts for different screen sizes." },
    { q: "What is a design system?", a: "Collection of reusable UI components and standards." },
    { q: "What is prototyping?", a: "Creating interactive mockups for testing ideas." },
    { q: "Explain color psychology in design.", a: "Using colors to influence user emotions." },
  ],
  "Business Analyst": [
    { q: "What is requirement gathering?", a: "Collecting needs of stakeholders for solutions." },
    { q: "What is SWOT analysis?", a: "Framework analyzing Strengths, Weaknesses, Opportunities, Threats." },
    { q: "What is a use case?", a: "Scenario describing system interaction with a user." },
    { q: "Explain stakeholder analysis.", a: "Identifying and prioritizing stakeholders." },
    { q: "What is GAP analysis?", a: "Identifying gaps between current and desired states." },
    { q: "What is a business model canvas?", a: "Tool for describing a company’s value proposition and operations." },
    { q: "What is BRD?", a: "Business Requirement Document." },
    { q: "Difference between functional and non-functional requirements?", a: "Functional: What system does; Non-functional: How it performs." },
    { q: "What is agile business analysis?", a: "Applying agile principles in business analysis." },
    { q: "What is KPI?", a: "Key Performance Indicator – measures business success." },
  ],
  "Project Manager": [
    { q: "What is project management?", a: "The discipline of planning, executing, and closing projects." },
    { q: "What is a Gantt chart?", a: "A visual project timeline tool." },
    { q: "Explain Agile vs Waterfall.", a: "Agile is iterative, Waterfall is sequential." },
    { q: "What is risk management?", a: "Identifying and mitigating risks." },
    { q: "What is a sprint?", a: "A short, time-boxed development cycle in Agile." },
    { q: "Explain project lifecycle.", a: "Initiation, planning, execution, closure." },
    { q: "What is scope creep?", a: "Uncontrolled expansion of project scope." },
    { q: "What is a milestone?", a: "Key point in a project timeline." },
    { q: "What is stakeholder management?", a: "Engaging people affected by the project." },
    { q: "What is critical path?", a: "Longest sequence of tasks that determine project duration." },
  ],
};

function RoleQuestionBank() {
  const [selectedRole, setSelectedRole] = useState(null);
  const [visibleAnswers, setVisibleAnswers] = useState({});

  const toggleAnswer = (index) => {
    setVisibleAnswers((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div className="container">
      <h1 className="page-title">Interview Question Bank</h1>

      {!selectedRole ? (
        <div className="roles-grid">
          {Object.keys(questionBank).map((role) => (
            <div
              key={role}
              className="role-card"
              onClick={() => setSelectedRole(role)}
            >
              {role}
            </div>
          ))}
        </div>
      ) : (
        <div className="role-questions">
          <button
            className="btn btn-secondary back-btn"
            onClick={() => setSelectedRole(null)}
          >
            ← Back to Roles
          </button>

          <h2 className="role-title">{selectedRole}</h2>

          <div className="questions-list">
            {questionBank[selectedRole].map((item, idx) => (
              <div key={idx} className="question-card">
                <p className="question"><strong>Q{idx + 1}:</strong> {item.q}</p>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => toggleAnswer(idx)}
                >
                  {visibleAnswers[idx] ? "Hide Answer" : "Show Answer"}
                </button>
                {visibleAnswers[idx] && (
                  <div className="answer">
                    ✅ {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default RoleQuestionBank;
