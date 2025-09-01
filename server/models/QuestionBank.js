
const mongoose = require("mongoose");

const questionBankSchema = new mongoose.Schema({
  company: String,
  role: String,
  questions: [String]
}, { timestamps: true });

module.exports = mongoose.model("QuestionBank", questionBankSchema);
