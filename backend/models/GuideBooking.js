const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
 guideId: { type: mongoose.Schema.Types.ObjectId, ref: 'Guide' },
  guideName: String,
  customerName: String,
  email: String,
  destination: String,
  date: String,
  paymentMethod: String,
  phone: String,
  status: {
    type: String,
    enum: ["Pending", "Completed", "Cancelled"],
    default: "Pending"
  },



  /*guideId: req.body.guideId,
  guideName: req.body.guideName,
  customerName: req.body.customerName,
  email: req.body.email,
  destination: req.body.destination,
  date: req.body.date,
  paymentMethod: req.body.paymentMethod,
  phone: req.body.phone,*/
  viewed: { type: Boolean, default: false },
  result: {
    type: String,
    default: "new"   
  },
});



module.exports = mongoose.model("GuideBooking", bookingSchema);
