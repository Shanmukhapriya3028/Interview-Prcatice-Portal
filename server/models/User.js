const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  _id: String, // allow string IDs like "user123"
  name: String,
  sessionsCompleted: { type: Number, default: 0 },
  skills: { type: [String], default: [] },
  questionsAttempted: { type: Number, default: 0 },
  streak: { type: Number, default: 0 },
  badges: { type: [String], default: [] },
  xp: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.models.User || mongoose.model("User", userSchema);
