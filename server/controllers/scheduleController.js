
const Booking = require("../models/Booking");
exports.create = async (req, res) => {
  const booking = await Booking.create(req.body);
  res.json({ booking });
};
exports.list = async (req, res) => {
  const { userId } = req.query;
  const q = {};
  if (userId) q.userId = userId;
  const items = await Booking.find(q).sort({ startsAt: 1 });
  res.json({ bookings: items });
};
