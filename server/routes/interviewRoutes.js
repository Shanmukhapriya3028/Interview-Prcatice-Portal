const path = require("path");
const express = require("express");
const multer = require("multer");
const {
  uploadResume,
  generateQuestions,
  savePractice,
  getUserSessions,
  deleteSession,
  getAnalytics,
} = require("../controllers/interviewController");

const router = express.Router();

/* ------------------ Resume Upload (memory for pdf-parse) ------------------ */
const memoryStorage = multer.memoryStorage();
const uploadMemory = multer({ storage: memoryStorage });

// Upload resume and extract skills
router.post("/upload-resume", uploadMemory.single("resume"), uploadResume);

// ------------------ Question Generation ------------------
// Generate static questions based on extracted skills
router.post("/generate-questions", generateQuestions);

/* ------------------ Recording Upload (disk for audio/video) ------------------ */
const diskStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    const dir = "uploads/";
    if (!require("fs").existsSync(dir)) require("fs").mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const uploadDisk = multer({ storage: diskStorage });
router.post("/save-practice", uploadDisk.single("recording"), savePractice);

/* ------------------ Sessions ------------------ */
router.get("/sessions/:userId", getUserSessions);
router.delete("/sessions/:sessionId", deleteSession);

/* ------------------ Analytics ------------------ */
router.get("/analytics/:userId", getAnalytics);

/* ------------------ Dashboard ------------------ */
// Alias for analytics (optional)
router.get("/dashboard/:userId", getAnalytics);

module.exports = router;
