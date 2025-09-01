
const mongoose = require("mongoose");
const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  startsAt: Date,
  durationMin: Number,
  interviewerType: { type: String, enum: ["AI", "Peer"], default: "AI" },
  status: { type: String, enum: ["booked", "done", "cancelled"], default: "booked" }
}, { timestamps: true });
module.exports = mongoose.model("Booking", bookingSchema);
