// server.js
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const mongoose = require("mongoose");
const multer = require("multer");
const pdfParse = require("pdf-parse");
require("dotenv").config();

const app = express();

// ==============================
// Middleware
// ==============================
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(morgan("dev"));

// ==============================
// MongoDB connection
// ==============================
const MONGO_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/ai_interview_portal";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ==============================
// Multer setup for resume uploads
// ==============================
const storage = multer.memoryStorage();
const upload = multer({ storage });

// ==============================
// MongoDB Schemas
// ==============================
const questionSchema = new mongoose.Schema({
  jobTitle: String,
  skills: [String],
  questions: [
    {
      question: String,
      answer: String,
    },
  ],
  createdAt: { type: Date, default: Date.now },
});
const Question = mongoose.model("Question", questionSchema);

// Allow string IDs for demo/testing
const userSchema = new mongoose.Schema({
  _id: String, // allow "user123"
  name: String,
  email: String,
  analytics: Object, // store dashboard-related data
});
const User = mongoose.model("User", userSchema);

// ==============================
// Static Questions Map
// ==============================
const generalQuestions = [
  "Tell me about yourself.",
  "What are your strengths and weaknesses?",
  "Why do you want to work for this company?",
  "Describe a challenging project you worked on.",
  "How do you handle tight deadlines?",
  "Explain a time you solved a problem creatively.",
  "What motivates you at work?",
  "How do you prioritize tasks?",
  "Where do you see yourself in 5 years?",
  "Why should we hire you?"
];

const skillQuestionsMap = {
  Python: ["Explain Python lists vs tuples.", "How do you handle exceptions in Python?"],
  Java: ["Explain OOP concepts in Java.", "What is the difference between JDK and JRE?"],
  "C++": ["What is the difference between C++ and C?", "Explain pointers."],
  JavaScript: ["Explain closures in JavaScript.", "What is event bubbling?"],
  "Node.js": ["What is the event loop in Node.js?", "Explain middleware in Express.js."],
  React: ["What are React hooks?", "Explain the virtual DOM."],
  MongoDB: ["What is a document in MongoDB?", "Explain indexing in MongoDB."],
  SQL: ["What is a JOIN in SQL?", "Explain primary and foreign keys."],
  TensorFlow: ["What is a Tensor?", "Explain a basic neural network."],
  "Machine Learning": ["What is overfitting?", "Explain supervised vs unsupervised learning."],
  "Deep Learning": ["What is a convolutional neural network?", "Explain backpropagation."],
  "Data Science": ["Difference between descriptive & inferential statistics?", "Steps in a data analysis project?"],
  Docker: ["What is a Docker container?", "Difference between Docker images and containers?"],
  Kubernetes: ["What is a pod in Kubernetes?", "Explain services in Kubernetes."],
  AWS: ["What is an EC2 instance?", "Explain S3 storage."],
  HTML: ["What are semantic HTML elements?", "Difference between div and span?"],
  CSS: ["Difference between relative, absolute, fixed positioning?", "Explain flexbox in CSS."]
};

// ==============================
// Routes
// ==============================

// Unified: Generate static interview questions
app.post("/api/interview/generate-questions", async (req, res) => {
  try {
    const { skills = [], jobTitle } = req.body;

    let questions = [];

    // Add skill-based questions
    skills.forEach((skill) => {
      if (skillQuestionsMap[skill]) questions.push(...skillQuestionsMap[skill]);
    });

    // Add general questions
    questions.push(...generalQuestions);

    // Remove duplicates and limit to 20 questions
    questions = [...new Set(questions)].slice(0, 20);

    // Save to MongoDB
    const newEntry = new Question({ jobTitle: jobTitle || "General", skills, questions: questions.map(q => ({ question: q, answer: "" })) });
    await newEntry.save();

    res.json({ questions: questions.map((q) => ({ question: q, answer: "" })) });
  } catch (err) {
    console.error("❌ Error generating questions:", err);
    res.status(500).json({ error: "Failed to generate questions" });
  }
});

// Dashboard route (string user IDs supported)
app.get("/api/dashboard/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const userData = await User.findById(userId);

    if (!userData) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(userData);
  } catch (err) {
    console.error("❌ Dashboard fetch error:", err);
    res.status(500).json({ error: "Failed to fetch dashboard" });
  }
});

// ==============================
// Mount route files
// ==============================
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/analytics", require("./routes/analyticsRoutes"));
app.use("/api/gamify", require("./routes/gamifyRoutes"));
app.use("/api/forum", require("./routes/forumRoutes"));
app.use("/api/question-bank", require("./routes/questionBankRoutes"));
app.use("/api/schedule", require("./routes/scheduleRoutes"));
app.use("/api/jobs", require("./routes/jobsRoutes"));
app.use("/api/interview", require("./routes/interviewRoutes"));

// ==============================
// Root route
// ==============================
app.get("/", (req, res) => {
  res.json({ ok: true, service: "AI Interview Portal API" });
});

// ==============================
// Start server
// ==============================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
