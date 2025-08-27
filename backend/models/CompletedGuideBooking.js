// models/CompletedGuideBooking.js

const mongoose = require('mongoose');

const completedSchema = new mongoose.Schema({
  guideId: { type: mongoose.Schema.Types.ObjectId, ref: 'Guide' },
  guideName: String,
  customerName: String,
  email: String,
  destination: String,
  date: String,
  paymentMethod: String,
  phone: String,
  completedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('CompletedGuideBooking', completedSchema);
