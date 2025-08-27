const mongoose = require('mongoose');

const vehicleStockSchema = new mongoose.Schema({
  vehicle_id: { type: String, required: true },
  vehicle_name: String,
  vehicle_number: String,
});

module.exports = mongoose.model('VehicleStock', vehicleStockSchema);
