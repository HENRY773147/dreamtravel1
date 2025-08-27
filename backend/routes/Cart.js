const express = require("express");
const router = express.Router();
const VehicleStock = require("../models/vehicleStock");

// Add to cart (session-based)
router.post("/", (req, res) => {
  //const { vehicle_id, rental_type, duration, price } = req.body;
  const { vehicle_id, vehicle_no, rental_type, duration, price } = req.body;

  if (!req.session.cart) {
    req.session.cart = [];
  }

  //const newItem = { vehicle_id, rental_type, duration, price };
  const newItem = { vehicle_id, vehicle_no, rental_type, duration, price };
  req.session.cart.push(newItem);

  res.status(200).json({ message: "Added to cart", cart: req.session.cart });
});

//  Get cart items
router.get("/", (req, res) => {
  res.json(req.session.cart || []);
});

// Place order and update stock
router.post("/place-order", async (req, res) => {
  const cart = req.session.cart || [];

  try {
    for (const item of cart) {
      // Delete ONE stock record matching the vehicle_id
      const deleted = await VehicleStock.findOneAndDelete({ vehicle_id: item.vehicle_id });

      if (!deleted) {
        console.warn(`⚠️ No stock available for vehicle_id: ${item.vehicle_id}`);
        continue; // Still proceed with others
      }
    }

    req.session.cart = []; // Clear cart after successful order
    res.status(200).json({ message: "Order placed and stock updated" });

  } catch (err) {
    console.error("❌ Error placing order:", err);
    res.status(500).json({ error: "Failed to place order" });
  }
});

module.exports = router;
