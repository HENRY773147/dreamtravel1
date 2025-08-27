// ✅ guideBookingRoutes.js
const express = require("express");
const router = express.Router();
const GuideBooking = require("../models/GuideBooking");
const CompletedGuideBooking = require("../models/CompletedGuideBooking");
const nodemailer = require("nodemailer");

// ✅ Email setup
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "traveld69@gmail.com",
    pass: "sqcvstqihqijqlpp", // App Password
  },
  tls: {
    rejectUnauthorized: false,
  },
});

// ✅ Get all active bookings (Pending + Cancelled)
router.get("/active", async (req, res) => {
  try {
    const bookings = await GuideBooking.find().populate("guideId", "name photoBase64");

    const formatted = bookings.map(b => ({
      _id: b._id,
      guideId: b.guideId?._id || null,
      guideName: b.guideId?.name || "N/A",
      guidePhotoBase64: b.guideId?.photoBase64 || "",
      customerName: b.customerName,
      email: b.email,
      destination: b.destination,
      date: b.date,
      phone: b.phone,
      status: b.status,
    }));

    res.json(formatted);
  } catch (error) {
    console.error("❌ Error fetching bookings:", error);
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
});

// ✅ Update booking status (Complete or Cancel)
router.put("/:id", async (req, res) => {
  const { status } = req.body;

  if (!["Pending", "Completed", "Cancelled"].includes(status)) {
    return res.status(400).json({ message: "Invalid status" });
  }

  try {
    const booking = await GuideBooking.findById(req.params.id).populate("guideId", "name photoBase64");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (status === "Completed") {
      const completed = new CompletedGuideBooking({
        guideId: booking.guideId._id,
        guideName: booking.guideId.name,
        guidePhotoBase64: booking.guideId.photoBase64,
        customerName: booking.customerName,
        email: booking.email,
        destination: booking.destination,
        date: booking.date,
        paymentMethod: booking.paymentMethod,
        phone: booking.phone,
        status: "Completed",
        completedAt: new Date(),
      });

      await completed.save();
      await booking.deleteOne();

      const mailOptions = {
        from: '"Dream Travel" <traveld69@gmail.com>',
        to: completed.email,
        subject: "🎉 Thank You for Booking with Dream Travel!",
        html: `
          <div style="font-family: Arial, sans-serif; padding: 10px;">
            <h2 style="color: #2a9d8f;">Thank You, ${completed.customerName}!</h2>
            <p>Your booking with guide <strong>${completed.guideName}</strong> has been completed.</p>
            <p>Destination: ${completed.destination}</p>
            <p>Date: ${new Date(completed.date).toLocaleDateString()}</p>
            <hr/>
            <p style="font-size: 16px; color: #264653;">
              🧡 We appreciate your trust in <strong>Dream Travel</strong>.  
              Feel free to book with us again!
            </p>
            <p style="font-size: 14px; color: #888;">— Dream Travel Team</p>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
      console.log("✅ Email sent to", completed.email);

      return res.json({ message: "Booking marked as completed" });
    }

    booking.status = "Cancelled";
    await booking.save();

    return res.json({ message: "Booking cancelled", booking });
  } catch (err) {
    console.error("❌ Error updating booking:", err);
    res.status(500).json({ message: "Failed to update booking", error: err.message });
  }
});

// ✅ Get all completed bookings (for CompletedBookings.js)
router.get("/completed/all", async (req, res) => {
  try {
    const completed = await CompletedGuideBooking.find().populate("guideId", "name photoBase64");
    res.json(completed);
  } catch (err) {
    console.error("❌ Error fetching completed bookings:", err);
    res.status(500).json({ message: "Failed to fetch completed bookings" });
  }
});

// ✅ Delete a completed booking
router.delete("/:id", async (req, res) => {
  try {
    await CompletedGuideBooking.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting completed booking:", err);
    res.status(500).json({ message: "Failed to delete" });
  }
});

module.exports = router;
