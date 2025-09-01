const PracticeSession = require("../models/PracticeSession");
const fs = require("fs");
const path = require("path");
const pdfParse = require("pdf-parse");

// -------------------- Static Questions --------------------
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
  "Python": ["Explain the difference between Python lists and tuples.", "How do you handle exceptions in Python?"],
  "Java": ["Explain OOP concepts in Java.", "What is the difference between JDK and JRE?"],
  "C++": ["What is the difference between C++ and C?", "Explain the concept of pointers."],
  "JavaScript": ["Explain closures in JavaScript.", "What is event bubbling?"],
  "Node.js": ["What is the event loop in Node.js?", "Explain middleware in Express.js."],
  "React": ["What are React hooks?", "Explain the virtual DOM."],
  "MongoDB": ["What is a document in MongoDB?", "Explain indexing in MongoDB."],
  "SQL": ["What is a JOIN in SQL?", "Explain primary and foreign keys."],
  "TensorFlow": ["What is a Tensor?", "Explain a basic neural network."],
  "Machine Learning": ["What is overfitting and how to prevent it?", "Explain supervised vs unsupervised learning."],
  "Deep Learning": ["What is a convolutional neural network?", "Explain backpropagation."],
  "Data Science": ["Explain the difference between descriptive and inferential statistics.", "What are common steps in a data analysis project?"],
  "Docker": ["What is a Docker container?", "Explain Docker images vs containers."],
  "Kubernetes": ["What is a pod in Kubernetes?", "Explain the concept of services in Kubernetes."],
  "AWS": ["What is an EC2 instance?", "Explain S3 storage."],
  "HTML": ["What are semantic HTML elements?", "Explain the difference between div and span."],
  "CSS": ["What is the difference between relative, absolute, and fixed positioning?", "Explain flexbox in CSS."]
};

// -------------------- Upload Resume --------------------
exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No resume file uploaded" });

    const pdfBuffer = req.file.buffer;
    const data = await pdfParse(pdfBuffer);
    const resumeText = data.text;

    const skillKeywords = Object.keys(skillQuestionsMap);
    const skills = skillKeywords.filter(skill =>
      new RegExp(skill.replace(/\+/g, "\\+"), "i").test(resumeText)
    );

    res.json({
      success: true,
      resumeText,
      skills
    });
  } catch (err) {
    console.error("❌ Resume Processing Error:", err);
    res.status(500).json({ error: "Failed to process resume" });
  }
};

// -------------------- Generate Questions --------------------
exports.generateQuestions = async (req, res) => {
  try {
    const { skills } = req.body; // Skills sent from frontend

    let questions = [];

    if (skills && skills.length > 0) {
      skills.forEach(skill => {
        if (skillQuestionsMap[skill]) questions.push(...skillQuestionsMap[skill]);
      });
    }

    // Add general questions
    questions.push(...generalQuestions);

    // Remove duplicates and limit to 20 questions
    questions = [...new Set(questions)].slice(0, 20);

    res.json({ success: true, questions });
  } catch (err) {
    console.error("❌ Question Generation Error:", err);
    res.status(500).json({ error: "Failed to generate questions" });
  }
};

// -------------------- Save Practice Session --------------------
exports.savePractice = async (req, res) => {
  try {
    const { userId, jobTitle, transcript } = req.body;

    let recordingUrl = null;
    if (req.file) {
      const uploadsDir = path.join(__dirname, "../uploads");
      if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

      const filePath = path.join(
        uploadsDir,
        req.file.originalname || `recording_${Date.now()}.webm`
      );
      fs.writeFileSync(filePath, req.file.buffer);
      recordingUrl = filePath;
    }

    // Static fallback metrics (no AI)
    const metrics = {
      confidence: 0.7,
      wpm: 110,
      fillerCount: 3,
      eyeContactScore: 0.6,
      postureScore: 0.6
    };

    const session = await PracticeSession.create({
      userId,
      jobTitle,
      transcript,
      recordingUrl,
      metrics,
      feedback: "Good job! Keep practicing your answers and work on pacing."
    });

    res.json({
      message: "Saved successfully!",
      feedback: session.feedback,
      metrics: session.metrics,
      transcript: session.transcript,
      recordingUrl: session.recordingUrl
    });
  } catch (e) {
    console.error("❌ Save Practice Error:", e);
    res.status(500).json({ error: e.message });
  }
};

// -------------------- Get All Sessions --------------------
exports.getUserSessions = async (req, res) => {
  try {
    const { userId } = req.params;
    const sessions = await PracticeSession.find({ userId }).sort({ createdAt: -1 });
    res.json({ sessions });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// -------------------- Delete a Session --------------------
exports.deleteSession = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const session = await PracticeSession.findByIdAndDelete(sessionId);
    if (!session) return res.status(404).json({ error: "Session not found" });

    if (session.recordingUrl && fs.existsSync(session.recordingUrl)) fs.unlinkSync(session.recordingUrl);

    res.json({ message: "Session deleted successfully" });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// -------------------- Analytics --------------------
exports.getAnalytics = async (req, res) => {
  try {
    const { userId } = req.params;
    const sessions = await PracticeSession.find({ userId }).sort({ createdAt: 1 });

    if (!sessions.length) {
      return res.json({
        totalSessions: 0,
        avgConfidence: 0,
        avgWpm: 0,
        avgFillerCount: 0,
        scoresOverTime: [],
        skillsBreakdown: {}
      });
    }

    const avgConfidence = sessions.reduce((a, s) => a + (s.metrics?.confidence || 0), 0) / sessions.length;
    const avgWpm = sessions.reduce((a, s) => a + (s.metrics?.wpm || 0), 0) / sessions.length;
    const avgFillerCount = sessions.reduce((a, s) => a + (s.metrics?.fillerCount || 0), 0) / sessions.length;

    const scoresOverTime = sessions.map((s, i) => ({
      session: i + 1,
      confidence: s.metrics?.confidence || 0,
      wpm: s.metrics?.wpm || 0,
      fillerCount: s.metrics?.fillerCount || 0
    }));

    res.json({
      totalSessions: sessions.length,
      avgConfidence,
      avgWpm,
      avgFillerCount,
      scoresOverTime,
      skillsBreakdown: sessions[sessions.length - 1]?.metrics || {}
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
