
const mongoose = require("mongoose");

const practiceSessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  jobTitle: String,
  transcript: String,
  metrics: {
    confidence: Number,
    wpm: Number,
    fillerCount: Number,
    eyeContactScore: Number,
    postureScore: Number
  },
  feedback: String,
  videoUrl: String
}, { timestamps: true });

module.exports = mongoose.model("PracticeSession", practiceSessionSchema);
