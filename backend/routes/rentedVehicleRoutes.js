/*const express = require("express");
const router = express.Router();
const RentedVehicle = require("../models/RentedVehicle");

// POST /api/rented-vehicles
router.post("/", async (req, res) => {
  try {
    const { user, cart, total } = req.body;
    if (!user || !cart || !cart.length) {
      return res.status(400).json({ message: "Incomplete order" });
    }

    const newRental = new RentedVehicle({
      user,
      cart,
      total
    });

    await newRental.save();
    res.status(201).json({ message: "Rental order saved successfully" });
  } catch (err) {
    console.error("Rental save error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;*/
