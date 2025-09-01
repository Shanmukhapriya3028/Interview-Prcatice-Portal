
const PracticeSession = require("../models/PracticeSession");

exports.userTrends = async (req, res) => {
  try {
    const { userId } = req.params;
    const sessions = await PracticeSession.find({ userId }).sort({ createdAt: 1 });
    const trend = sessions.map(s => ({
      date: s.createdAt,
      confidence: s.metrics?.confidence || 0,
      wpm: s.metrics?.wpm || 0,
      filler: s.metrics?.fillerCount || 0
    }));
    res.json({ trend });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
