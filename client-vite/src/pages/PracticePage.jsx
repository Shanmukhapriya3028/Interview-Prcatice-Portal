import React, { useState, useRef } from "react";
import "../style.css";
import MCQPage from "./MCQPage";

const sampleQuestions = {
  "Data Analyst": [
    { question: "Which SQL command extracts data?", options: ["DELETE", "SELECT", "INSERT"], correct: "SELECT" },
    { question: "Which chart is best for trends over time?", options: ["Bar Chart", "Line Chart", "Pie Chart"], correct: "Line Chart" },
    { question: "Which Python library is used for data manipulation?", options: ["Pandas", "Matplotlib", "Seaborn"], correct: "Pandas" },
    { question: "Which aggregation function gives average value?", options: ["SUM()", "AVG()", "COUNT()"], correct: "AVG()" },
    { question: "Which SQL clause filters data?", options: ["WHERE", "GROUP BY", "ORDER BY"], correct: "WHERE" },
    { question: "Which join returns all rows from left table?", options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN"], correct: "LEFT JOIN" },
    { question: "Which plot shows distribution of a dataset?", options: ["Histogram", "Scatter Plot", "Pie Chart"], correct: "Histogram" },
    { question: "Which function counts rows in SQL?", options: ["COUNT()", "SUM()", "AVG()"], correct: "COUNT()" },
    { question: "Which tool is commonly used for dashboards?", options: ["Tableau", "VS Code", "Jupyter Notebook"], correct: "Tableau" },
    { question: "Which method removes missing values in Pandas?", options: ["dropna()", "fillna()", "isnull()"], correct: "dropna()" }
  ],
  "Software Engineer": [
    { question: "Which language is used for Android app development?", options: ["Java", "Python", "HTML"], correct: "Java" },
    { question: "Which data structure uses FIFO?", options: ["Stack", "Queue", "Tree"], correct: "Queue" },
    { question: "Which principle is part of OOPS?", options: ["Encapsulation", "Iteration", "Recursion"], correct: "Encapsulation" },
    { question: "Which design pattern ensures single instance?", options: ["Singleton", "Factory", "Observer"], correct: "Singleton" },
    { question: "Which method is used to handle exceptions in Java?", options: ["try-catch", "if-else", "switch"], correct: "try-catch" },
    { question: "Which is a version control system?", options: ["Git", "Docker", "Jenkins"], correct: "Git" },
    { question: "Which keyword is used to inherit a class in Java?", options: ["extends", "implements", "inherits"], correct: "extends" },
    { question: "Which sorting algorithm has best average-case complexity?", options: ["Bubble Sort", "Merge Sort", "Selection Sort"], correct: "Merge Sort" },
    { question: "Which is not a programming paradigm?", options: ["Procedural", "Object-Oriented", "HTML"], correct: "HTML" },
    { question: "Which operator is used for logical AND in Java?", options: ["&", "&&", "||"], correct: "&&" }
  ],
  "ML Engineer": [
    { question: "Which algorithm is used for dimensionality reduction?", options: ["KNN", "PCA", "Naive Bayes"], correct: "PCA" },
    { question: "Which library is most used for deep learning?", options: ["NumPy", "TensorFlow", "Pandas"], correct: "TensorFlow" },
    { question: "What is overfitting in ML?", options: ["Model performs well on test data", "Model performs well on training data but poorly on test data", "Model underfits the data"], correct: "Model performs well on training data but poorly on test data" },
    { question: "Which activation function is commonly used in hidden layers?", options: ["Sigmoid", "ReLU", "Softmax"], correct: "ReLU" },
    { question: "Which algorithm is used for classification?", options: ["Linear Regression", "Logistic Regression", "PCA"], correct: "Logistic Regression" },
    { question: "Which method helps prevent overfitting?", options: ["Regularization", "Data augmentation", "Both"], correct: "Both" },
    { question: "Which technique is used for ensemble learning?", options: ["Bagging", "Boosting", "Both"], correct: "Both" },
    { question: "Which loss function is used in regression?", options: ["Cross-Entropy", "MSE", "Hinge Loss"], correct: "MSE" },
    { question: "Which technique reduces learning rate over epochs?", options: ["Early Stopping", "Learning Rate Scheduler", "Dropout"], correct: "Learning Rate Scheduler" },
    { question: "Which type of ML is used for clustering?", options: ["Supervised", "Unsupervised", "Reinforcement"], correct: "Unsupervised" }
  ],
  "Web Developer": [
    { question: "Which language is used for styling web pages?", options: ["HTML", "CSS", "Java"], correct: "CSS" },
    { question: "Which JS framework is commonly used for frontend?", options: ["React", "Django", "Flask"], correct: "React" },
    { question: "Which tag defines a hyperlink in HTML?", options: ["<a>", "<div>", "<p>"], correct: "<a>" },
    { question: "Which method sends a GET request in JS?", options: ["fetch()", "send()", "post()"], correct: "fetch()" },
    { question: "Which database is NoSQL?", options: ["MongoDB", "MySQL", "PostgreSQL"], correct: "MongoDB" },
    { question: "Which HTML element defines a form?", options: ["<form>", "<input>", "<button>"], correct: "<form>" },
    { question: "Which JS library manipulates the DOM easily?", options: ["jQuery", "NumPy", "Pandas"], correct: "jQuery" },
    { question: "Which protocol is used to transfer web pages?", options: ["HTTP", "FTP", "SMTP"], correct: "HTTP" },
    { question: "Which is used to store session data in web apps?", options: ["Cookies", "HTML", "CSS"], correct: "Cookies" },
    { question: "Which attribute specifies image source in HTML?", options: ["src", "href", "alt"], correct: "src" }
  ],
  "Cybersecurity Analyst": [
    { question: "Which type of attack involves tricking users into giving info?", options: ["Phishing", "Brute Force", "DDoS"], correct: "Phishing" },
    { question: "Which protocol secures web traffic?", options: ["HTTP", "HTTPS", "FTP"], correct: "HTTPS" },
    { question: "Which method prevents brute force attacks?", options: ["Rate limiting", "SQL Injection", "XSS"], correct: "Rate limiting" },
    { question: "Which malware encrypts user files?", options: ["Virus", "Ransomware", "Spyware"], correct: "Ransomware" },
    { question: "Which practice is used for secure passwords?", options: ["Salting", "Plain text storage", "Reusing passwords"], correct: "Salting" },
    { question: "Which firewall inspects all traffic at layer 7?", options: ["Packet-filtering", "Stateful", "Application-layer"], correct: "Application-layer" },
    { question: "Which attack floods servers with traffic?", options: ["DDoS", "Phishing", "MITM"], correct: "DDoS" },
    { question: "Which protocol is used for secure remote login?", options: ["SSH", "Telnet", "FTP"], correct: "SSH" },
    { question: "Which technique detects network intrusions?", options: ["IDS", "VPN", "Firewall"], correct: "IDS" },
    { question: "Which encryption is symmetric?", options: ["RSA", "AES", "ECC"], correct: "AES" }
  ],
  "Cloud Engineer": [
    { question: "Which cloud model provides infrastructure only?", options: ["IaaS", "PaaS", "SaaS"], correct: "IaaS" },
    { question: "Which cloud provider offers EC2?", options: ["AWS", "Azure", "GCP"], correct: "AWS" },
    { question: "Which service is serverless computing?", options: ["Lambda", "EC2", "S3"], correct: "Lambda" },
    { question: "Which storage type is object-based?", options: ["S3", "EBS", "EFS"], correct: "S3" },
    { question: "Which model shares resources among users?", options: ["Public Cloud", "Private Cloud", "On-Premise"], correct: "Public Cloud" },
    { question: "Which cloud type is hybrid?", options: ["Mix of public and private", "Only public", "Only private"], correct: "Mix of public and private" },
    { question: "Which tool automates cloud deployment?", options: ["Terraform", "Git", "Docker"], correct: "Terraform" },
    { question: "Which protocol secures cloud storage?", options: ["HTTPS", "HTTP", "FTP"], correct: "HTTPS" },
    { question: "Which service monitors cloud resources?", options: ["CloudWatch", "CloudTrail", "S3"], correct: "CloudWatch" },
    { question: "Which service handles DNS in AWS?", options: ["Route 53", "CloudFront", "ELB"], correct: "Route 53" }
  ],
  "UI/UX Designer": [
    { question: "Which principle improves readability?", options: ["Contrast", "Padding", "Margin"], correct: "Contrast" },
    { question: "Which tool is used for prototyping?", options: ["Figma", "VS Code", "Photoshop"], correct: "Figma" },
    { question: "Which design principle reduces cognitive load?", options: ["Consistency", "Alignment", "Hierarchy"], correct: "Consistency" },
    { question: "Which color model is used for screens?", options: ["RGB", "CMYK", "Pantone"], correct: "RGB" },
    { question: "Which layout arranges elements linearly?", options: ["Grid", "Flexbox", "Stack"], correct: "Flexbox" },
    { question: "Which UX element guides user interaction?", options: ["CTA", "Footer", "Header"], correct: "CTA" },
    { question: "Which method evaluates usability?", options: ["User Testing", "Linting", "Unit Testing"], correct: "User Testing" },
    { question: "Which typography property improves readability?", options: ["Line height", "Margin", "Padding"], correct: "Line height" },
    { question: "Which prototyping tool is web-based?", options: ["Figma", "Sketch", "Illustrator"], correct: "Figma" },
    { question: "Which design aspect creates visual balance?", options: ["Alignment", "Color", "Font"], correct: "Alignment" }
  ],
  "DevOps Engineer": [
    { question: "Which tool is used for CI/CD?", options: ["Jenkins", "GitHub", "Docker"], correct: "Jenkins" },
    { question: "Which container platform is widely used?", options: ["Docker", "VMware", "AWS"], correct: "Docker" },
    { question: "Which configuration management tool is popular?", options: ["Ansible", "Photoshop", "Figma"], correct: "Ansible" },
    { question: "Which command deploys containerized apps?", options: ["kubectl apply", "git push", "docker commit"], correct: "kubectl apply" },
    { question: "Which practice reduces deployment risk?", options: ["Blue-Green Deployment", "Manual Deployment", "Waterfall"], correct: "Blue-Green Deployment" },
    { question: "Which monitoring tool is widely used?", options: ["Prometheus", "Tableau", "Slack"], correct: "Prometheus" },
    { question: "Which system automates builds?", options: ["CI/CD pipeline", "Photoshop", "Figma"], correct: "CI/CD pipeline" },
    { question: "Which orchestrates container clusters?", options: ["Kubernetes", "Docker Compose", "Git"], correct: "Kubernetes" },
    { question: "Which logs container activity?", options: ["ELK Stack", "Git", "Terraform"], correct: "ELK Stack" },
    { question: "Which approach reduces downtime during updates?", options: ["Canary Deployment", "Manual Update", "Rollback"], correct: "Canary Deployment" }
  ],
  "HR Manager": [
    { question: "Which process handles hiring?", options: ["Recruitment", "Training", "Payroll"], correct: "Recruitment" },
    { question: "Which system manages employee info?", options: ["HRIS", "CRM", "ERP"], correct: "HRIS" },
    { question: "Which law regulates workplace safety?", options: ["OSHA", "FDA", "FTC"], correct: "OSHA" },
    { question: "Which method evaluates employee performance?", options: ["Appraisal", "Interview", "Recruitment"], correct: "Appraisal" },
    { question: "Which process improves workforce skills?", options: ["Training", "Termination", "Hiring"], correct: "Training" },
    { question: "Which is a type of compensation?", options: ["Salary", "Pension", "Both"], correct: "Both" },
    { question: "Which HR function manages conflict?", options: ["Employee Relations", "Recruitment", "Training"], correct: "Employee Relations" },
    { question: "Which interview type assesses skills?", options: ["Technical Interview", "Exit Interview", "HR Interview"], correct: "Technical Interview" },
    { question: "Which tool tracks attendance?", options: ["Biometric System", "Figma", "Photoshop"], correct: "Biometric System" },
    { question: "Which law prevents workplace discrimination?", options: ["Equal Employment Opportunity", "OSHA", "GDPR"], correct: "Equal Employment Opportunity" }
  ]
};

function PracticePage() {
  const [jobTitle, setJobTitle] = useState("");
  const [questions, setQuestions] = useState([]);
  const [showMCQs, setShowMCQs] = useState(false);

  // Video recording states
  const [recording, setRecording] = useState(false);
  const [videoURL, setVideoURL] = useState(null);
  const mediaRecorderRef = useRef(null);
  const videoRef = useRef(null);
  const chunksRef = useRef([]); 

  const handleGenerate = () => {
    if (sampleQuestions[jobTitle]) {
      setQuestions(sampleQuestions[jobTitle]);
      setShowMCQs(true);
    } else {
      alert("Enter a role");
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      videoRef.current.srcObject = stream;

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "video/webm" });
        const url = URL.createObjectURL(blob);
        setVideoURL(url);

        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());

        // Switch video element to recorded video
        videoRef.current.srcObject = null;
        videoRef.current.src = url;
        videoRef.current.controls = true;
        videoRef.current.muted = false;
      };

      mediaRecorder.start();
      setRecording(true);
    } catch (err) {
      console.error("Error accessing camera/microphone:", err);
      alert("Cannot access camera/microphone.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }
    setRecording(false);
  };

  if (showMCQs) {
    return <MCQPage questions={questions} goBack={() => setShowMCQs(false)} />;
  }

  return (
    <div className="practice-page grid grid-cols-2 gap-6">
      {/* Video/Audio Section */}
      <div className="video-section">
        <h3>🎥 Video/Audio Practice & Feedback</h3>
        <video
          ref={videoRef}
          autoPlay
          muted={recording} 
          style={{ width: "100%", height: "300px", border: "1px solid #ccc" }}
        />
        <div style={{ marginTop: "10px" }}>
          {!recording ? (
            <button className="btn" onClick={startRecording}>Start Recording</button>
          ) : (
            <button className="btn" onClick={stopRecording}>Stop Recording</button>
          )}
        </div>

        {videoURL && (
          <div style={{ marginTop: "10px" }}>
            <a href={videoURL} download="recording.webm">Download Video</a>
          </div>
        )}
      </div>

      {/* MCQ Section */}
      <div className="mcq-section">
        <h3>📚 MCQ Practice</h3>
        <input
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
          placeholder="Enter Job Title"
        />
        <button onClick={handleGenerate}>Get MCQs</button>
      </div>
    </div>
  );
}

export default PracticePage;
