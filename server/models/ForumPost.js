
const mongoose = require("mongoose");
const commentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  content: String
}, { timestamps: true });
const forumPostSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  company: String,
  role: String,
  title: String,
  content: String,
  comments: [commentSchema]
}, { timestamps: true });
module.exports = mongoose.model("ForumPost", forumPostSchema);
