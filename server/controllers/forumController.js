
const ForumPost = require("../models/ForumPost");
exports.list = async (req, res) => {
  const { company, role } = req.query;
  const q = {};
  if (company) q.company = company;
  if (role) q.role = role;
  const posts = await ForumPost.find(q).sort({ createdAt: -1 });
  res.json({ posts });
};
exports.create = async (req, res) => {
  const post = await ForumPost.create(req.body);
  res.json({ post });
};
exports.comment = async (req, res) => {
  const { id } = req.params;
  const { userId, content } = req.body;
  const post = await ForumPost.findById(id);
  if (!post) return res.status(404).json({ error: "Not found" });
  post.comments.push({ userId, content });
  await post.save();
  res.json({ post });
};
