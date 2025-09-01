
const User = require("../models/User");

exports.addXp = async (req, res) => {
  const { userId, amount } = req.body;
  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ error: "User not found" });
  user.xp += Number(amount || 0);
  if (user.xp >= 1000 && !user.badges.includes("Confident Speaker")) user.badges.push("Confident Speaker");
  await user.save();
  res.json({ user });
};

exports.leaderboard = async (req, res) => {
  const top = await User.find().sort({ xp: -1 }).limit(20);
  res.json({ leaderboard: top });
};
