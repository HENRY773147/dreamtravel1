const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');

// Models
const Vehicle = require('../models/vehicle');
const VehicleStock = require('../models/vehicleStock');
const { getAvailableVehicles } = require('../controllers/vehicleController');

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });


// POST /api/vehicles/add
router.post('/add', upload.single('vehicle_image'), async (req, res) => {
  try {
    const { vehicle_id, vehicle_name, vehicle_no, vehicle_owner, Passengers, vehicle_price } = req.body;
    const vehicle_image = req.file ? req.file.filename : null;

    const newVehicle = new Vehicle({
      vehicle_id,
      vehicle_name,
      vehicle_no,
      vehicle_owner,
      Passengers,
      vehicle_image,
      vehicle_price
    });
    await newVehicle.save();

    const stockEntry = new VehicleStock({
      vehicle_id,
      vehicle_name,
      vehicle_no
    });
    await stockEntry.save();

    res.status(201).json({ message: 'Vehicle added and stock initialized' });
  } catch (err) {
    console.error('Error adding vehicle:', err);
    res.status(500).json({ error: 'Error adding vehicle' });
  }
});

router.get('/', async (req, res) => {
  try {
    const vehicles = await Vehicle.find().sort({ vehicle_id: 1 }); // vehicles table
    const stock = await VehicleStock.find(); // stock table

    const availableIds = new Set(stock.map(s => s.vehicle_id));

    const withAvailability = vehicles.map(v => {
      const vehicleObj = v.toObject(); // plain object
      vehicleObj.isAvailable = availableIds.has(vehicleObj.vehicle_id); // mark as available
      return vehicleObj;
    });

    res.json(withAvailability);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE /api/vehicles/:vehicles_id
router.delete('/:vehicle_id', async (req, res) => {
  try {
    const { vehicle_id } = req.params;
    const vehicle = await Vehicle.findOne({ vehicle_id });

    if (!vehicle) return res.status(404).json({ error: 'Vehicle not found' });

    await Vehicle.deleteOne({ vehicle_id });
    await VehicleStock.deleteMany({ vehicle_id });

    res.json({ message: 'Vehicle deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// PUT /api/vehicles/:vehicles_id
router.put('/:vehicle_id', upload.single('vehicle_image'), async (req, res) => {
  try {
    const { vehicle_id } = req.params;
    const { vehicle_name, vehicle_no, vehicle_owner, Passengers, vehicle_price } = req.body;

    let vehicle = await Vehicle.findOne({ vehicle_id });
    if (!vehicle) return res.status(404).json({ error: 'Vehicle not found' });

    const vehicle_image = req.file ? req.file.filename : vehicle.vehicle_image;


    await Vehicle.updateOne(
  { vehicle_id },
  {
    vehicle_name: vehicle_name || vehicle.vehicle_name,
    vehicle_no: vehicle_no || vehicle.vehicle_no,
    vehicle_owner: vehicle_owner || vehicle.vehicle_owner,
    Passengers: Passengers || vehicle.Passengers,
    vehicle_image: vehicle_image || vehicle.vehicle_image,
    vehicle_price: vehicle_price || vehicle.vehicle_price
  }
);


    res.json({ message: 'Vehicle updated successfully' });
  } catch (err) {
    console.error('Update failed:', err);
    res.status(500).json({ error: err.message });
  }
});


// GET /api/vehicles/available
router.get('/available', getAvailableVehicles);

module.exports = router;


