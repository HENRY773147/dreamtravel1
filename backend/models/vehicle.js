const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  vehicle_id: String,
  vehicle_name: String,
  vehicle_no: String,
  vehicle_owner: String,
  Passengers: Number,
  vehicle_image: String,
  vehicle_price: Number
});

module.exports = mongoose.model('Vehicle', vehicleSchema);
