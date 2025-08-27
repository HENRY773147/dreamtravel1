const Vehicle = require('../models/vehicle');
const VehicleStock = require('../models/vehicleStock');

const getAvailableVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find();
    const stockData = await VehicleStock.find();

    const stockMap = {};
    for (const stock of stockData) {
      const id = stock.vehicle_id;
      stockMap[id] = (stockMap[id] || 0) + 1;
    }

    const result = vehicles.map(vehicle => {
      const v = vehicle.toObject();
      v.stock = stockMap[v.vehicle_id] || 0;
      return v;
    });

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAvailableVehicles };

