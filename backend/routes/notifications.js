const express = require('express');
const router = express.Router();
const RentedVehicle = require('../models/RentedVehicle');
const GuideBooking = require('../models/GuideBooking');
const Booking = require('../models/Booking');

// SUMMARY 
router.get('/summary', async (_req, res) => {
  try {
    const vehicles = await RentedVehicle.countDocuments({ viewed: false });
    const guiders = await GuideBooking.countDocuments({ viewed: false });
    const hotels = await Booking.countDocuments({ viewed: false });

    res.json({ hotels, guiders, vehicles, total: vehicles + guiders + hotels });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// MARK VIEWED 
router.put('/mark-viewed/:cat', async (req, res) => {
  const cat = req.params.cat;

  if (cat === 'vehicles') {
    await RentedVehicle.updateMany({ viewed: false }, { viewed: true });
  } else if (cat === 'guiders') {
    await GuideBooking.updateMany({ viewed: false }, { viewed: true });
  } else if (cat === 'hotels') {
    await Booking.updateMany({ viewed: false }, { viewed: true });
  } else {
    return res.status(400).json({ msg: 'Bad category' });
  }

  res.json({ ok: true });
});

// LIST VEHICLES
router.get('/vehicles', async (_req, res) => {
  try {
    const rentals = await RentedVehicle.find()
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(rentals);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// LIST GUIDERS
router.get('/guiders', async (_req, res) => {
  try {
    const bookings = await GuideBooking.find()
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// LIST HOTELS - Updated to match structure
router.get('/hotels', async (_req, res) => {
  try {
    const bookings = await Booking.find()
      .sort({ createdAt: -1 })
      .limit(50)
      .populate({
        path: 'user',
        select: 'fullName email'
      })
      .populate({
        path: 'room',
        select: 'type bed_count price hotel',
        populate: {
          path: 'hotel',
          select: 'hotel_name hotel_address'
        }
      });

    // Transform data to match frontend expectations
    const formattedBookings = bookings.map(booking => {
      const checkIn = new Date(booking.check_in);
      const checkOut = new Date(booking.check_out);
      
      return {
        _id: booking._id,
        user_name: booking.user?.fullName || 'Unknown',
        user_email: booking.user?.email || 'Unknown',
        hotel_name: booking.room?.hotel?.hotel_name || 'Unknown',
        hotel_address: booking.room?.hotel?.hotel_address || 'Unknown',
        room_type: booking.room?.type || 'Unknown',
        room_price: booking.room?.price || 'Unknown',
        check_in: booking.check_in,
        check_out: booking.check_out,
        price: booking.price,
        days_count: booking.days_count,
        viewed: booking.viewed || false,
        // Add formatted dates for frontend display
        bookDate: checkIn.toLocaleDateString('en-GB'),
        bookTime: checkIn.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
        retDate: checkOut.toLocaleDateString('en-GB'),
        retTime: checkOut.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
        // Original data for reference
        originalData: {
          user: booking.user,
          room: booking.room,
          hotel: booking.room?.hotel
        }
      };
    });

    res.json(formattedBookings);
  } catch (error) {
    console.error('Get Bookings error:', error);
    res.status(500).json({ 
      message: 'Error retrieving bookings',
      error: error.message 
    });
  }
});

module.exports = router;