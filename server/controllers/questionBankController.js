
const QuestionBank = require("../models/QuestionBank");
exports.list = async (req, res) => {
  const { company, role } = req.query;
  const q = {};
  if (company) q.company = company;
  if (role) q.role = role;
  const banks = await QuestionBank.find(q).sort({ updatedAt: -1 });
  res.json({ banks });
};
exports.upsert = async (req, res) => {
  const { company, role, questions } = req.body;
  const doc = await QuestionBank.findOneAndUpdate({ company, role }, { $set: { questions } }, { new: true, upsert: true });
  res.json({ bank: doc });
};
