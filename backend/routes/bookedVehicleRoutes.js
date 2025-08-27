const express = require("express");
const router  = express.Router();

const RentedVehicle = require("../models/RentedVehicle");
const VehicleStock  = require("../models/vehicleStock");   

/* POST  /api/bookings   – create new booking(s) */
router.post("/", async (req, res) => {
  try {
    const { user, bookings, total } = req.body;

    // sanity check
    if (!user || !bookings?.length) return res.status(400).send("Bad request");

    // one RentedVehicle doc PER cart item
    for (const b of bookings) {
      await RentedVehicle.create({
        user_name:  user.name,
        user_email: user.email,
        user_phone: user.phone,
        ...b,                 
      });

      // remove ONE vehicle from stock
      await VehicleStock.deleteOne({ vehicle_id: b.vehicle_id });
    }

    res.status(201).json({ message: "Booked successfully", total });
  } catch (err) {
    console.error("Create booking error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* GET  /api/bookings    – list all bookings */
router.get("/", async (req, res) => {
  try {
    const rentals = await RentedVehicle.find().lean();

    const rows = rentals.map(r => ({
      _id          : r._id,
      user_name    : r.user_name,
      user_email   : r.user_email,
      bookedFrom   : r.bookedFrom,
      returnAt     : r.returnAt,
      vehicle_id   : r.vehicle_id,
      vehicle_no   : r.vehicle_no || "-",
      vehicle_name : r.vehicle_name,
      status       : r.returned ? "returned" : "rented"
    }));

    res.json(rows);
  } catch (err) {
    console.error("Fetch bookings error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* PUT /api/bookings/:id/return – manual return */
router.put("/:id/return", async (req, res) => {
  try {
    const doc = await RentedVehicle.findById(req.params.id);
    if (!doc) return res.status(404).send("Not found");

    if (!doc.returned) {
      await VehicleStock.create({
        vehicle_id:     doc.vehicle_id,
        vehicle_name:   doc.vehicle_name,
        vehicle_number: doc.vehicle_number
      });
      doc.returned = true;
      await doc.save();
    }
    res.json({ message: "Marked as returned" });
  } catch (err) {
    console.error("Return error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;

