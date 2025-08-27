const express = require('express');
const router = express.Router();

const User = require('../models/User');
const Hotel = require('../models/Hotel');
const Place = require('../models/Place');
const Guider = require('../models/Guide');
const Vehicle = require('../models/vehicle');
const adminController = require('../controllers/adminController');
//const RentedVehicle = require('../models/RentedVehicle');
//const HotelBooking = require('../models/HotelBooking');
//const GuiderBooking = require('../models/GuiderBooking');

// Dashboard counts
router.get('/counts', async (req, res) => {
  /*try {
    const [users, hotels, places, guiders, vehicles] = await Promise.all([
      User.countDocuments(),
      Hotel.countDocuments(),
      Place.countDocuments(),
      Guider.countDocuments(),
      Vehicle.countDocuments()
    ]);

    res.json({ users, hotels, places, guiders, vehicles });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }*/

     /*try {
    const vehicleCount = await Vehicle.countDocuments();*/

    try {
    const [hotelCount, guiderCount, vehicleCount, userCount] = await Promise.all([
      Hotel.countDocuments(),
      Guider.countDocuments(),
      Vehicle.countDocuments(),
      User.countDocuments()
    ]);

    // Return others as 0 for now
    res.json({
      users: userCount,
      hotels: hotelCount,
      places: 0,
      guiders: guiderCount,
      vehicles: vehicleCount
    });
  } catch (error) {
    console.error('Count error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Notifications
router.get('/new-orders', async (req, res) => {
  try {
    const [rented, hotel, guider] = await Promise.all([
      RentedVehicle.countDocuments({ status: 'new' }),
      HotelBooking.countDocuments({ status: 'new' }),
      GuiderBooking.countDocuments({ status: 'new' })
    ]);

    res.json({ totalNotifications: rented + hotel + guider });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/hotel/add', adminController.addHotel);
router.get('/hotel/get', adminController.getHotel);
router.put('/hotel/update/:hotelId', adminController.updateHotel);
router.delete('/hotel/delete/:hotelId', adminController.deleteHotel);

router.post('/room/add', adminController.addRoom);
router.get('/rooms/:hotelId/get', adminController.getRooms);
router.put('/room/update/:roomId', adminController.updateRoom);
router.delete('/room/delete/:roomId', adminController.deleteRoom);

router.get('/bookings/get', adminController.getBooking);
router.post('/room/book', adminController.roomBook);
router.post('/room/bookcancel/:bookingId', adminController.cancelBook);

module.exports = router;
