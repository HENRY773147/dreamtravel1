const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  room: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'hotel_room',
    required: true
  },
  check_in: Date,
  check_out: Date,
  price: {
    type: String,
    required: true
  },
  days_count: {
    type: String,
    required: true
  },
     //  New: for notifications
  viewed: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    default: "new"   
  },
});

module.exports = mongoose.model('booking', bookingSchema);