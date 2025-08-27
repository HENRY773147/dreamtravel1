const mongoose = require("mongoose");

const rentedVehicleSchema = new mongoose.Schema({
  user_name: String,
  user_email: String,
  user_phone: String,

  vehicle_id: String,
  vehicle_name: String,
  vehicle_no: String, 

  rental_type: String,    // "hour" or "day"
  duration: Number,       // number of hours/days
  price: Number,          // rental price

  bookedFrom: Date,       //  user selected start date/time
  returnAt: Date,         //  user selected return date/time

  returned: {
    type: Boolean,
    default: false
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

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("RentedVehicle", rentedVehicleSchema);

