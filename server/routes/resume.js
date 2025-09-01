const express = require("express");
const multer = require("multer");
const path = require("path");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({ storage });

router.post("/upload-resume", upload.single("resume"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  console.log("📂 Uploaded file:", req.file);
  console.log("🎯 Target Job Title:", req.body.jobTitle);

  res.json({
    message: "Resume uploaded successfully!",
    filename: req.file.filename,
    jobTitle: req.body.jobTitle,
  });
});

module.exports = router;
