/*require("dotenv").config();

const express       = require("express");
const mongoose      = require("mongoose");
const cors          = require("cors");
const cookieParser  = require("cookie-parser");
const session       = require("express-session");
const path          = require("path");
const nodemailer    = require("nodemailer");

const authRoutes        = require("./routes/auth");
const adminRoutes       = require("./routes/adminRoutes");
const vehicleRoutes     = require("./routes/vehicleRoutes");
const cartRoutes        = require("./routes/Cart");
const bookedVehicleRoutes = require("./routes/bookedVehicleRoutes");
const emailRoutes       = require('./routes/emailRoutes');
const contactRoutes     = require("./routes/contactRoutes");
const notificationRoutes = require("./routes/notifications");
const Guide = require("./models/Guide"); // 
const guideBookingRoutes = require("./routes/guideBookingRoutes"); // mn demme

const startCronJobs = require("./cronJobs");

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:3000";
const MONGO_URI  = process.env.MONGO_URI || "mongodb+srv://admin:WEZAPOpRwP5ZMoAp@cluster0.2zzf7op.mongodb.net/dream_travel";

// Middleware
app.use(cors({ origin: CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/admin/guide-bookings", guideBookingRoutes);//mn demme

app.use(
  session({
    secret: process.env.SESSION_SECRET || "supersecretkey",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false, maxAge: 1000 * 60 * 60 }, // 1 hour
  })
);

// Connect to MongoDB
mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("✅ MongoDB connected");
    startCronJobs(); // start cron jobs after DB connection

    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));

//  Existing API routes 
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/bookings", bookedVehicleRoutes);
app.use("/api/email", emailRoutes);
app.use("/api", contactRoutes);
app.use("/api/notifications", notificationRoutes);

// Child Tracking Integration 

// Mongoose Schema & Model for Child Tracking users
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  email: { type: String, required: true },
  safetyKey: { type: String, required: true, unique: true }
});
const ChildTrackingUser = mongoose.model('ChildTrackingUser', userSchema);

// Nodemailer transporter setup for sending emails
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'traveld69@gmail.com',
    pass: 'sqcvstqihqijqlpp',
  },
  tls: {
    rejectUnauthorized: false 
  }
});

// Child Tracking registration endpoint
app.post('/api/childtracking/register', async (req, res) => {
  try {
    const { name, phoneNumber, email } = req.body;
    // Generate unique 5-digit safety key
    const safetyKey = Math.floor(10000 + Math.random() * 90000).toString();
    
    const existingUser = await ChildTrackingUser.findOne({ safetyKey });
    if (existingUser) {
      return res.status(400).json({ message: 'Safety key collision, please try again.' });
    }

    const user = new ChildTrackingUser({ name, phoneNumber, email, safetyKey });
    await user.save();
    res.status(201).json({ message: 'Registration successful', safetyKey });
  } catch (error) {
    console.error("Child Tracking registration error:", error);
    res.status(500).json({ message: error.message });
  }
});

// Child Tracking inform/location update endpoint
app.post('/api/childtracking/inform', async (req, res) => {
  try {
    const { safetyKey, status, latitude, longitude } = req.body;
    if (!safetyKey || !status || !latitude || !longitude) {
      return res.status(400).json({ message: 'All fields (safetyKey, status, latitude, longitude) are required' });
    }

    const user = await ChildTrackingUser.findOne({ safetyKey });
    if (!user) {
      return res.status(404).json({ message: 'Invalid safety key' });
    }

    const mailOptions = {
      from: '"Dream Travel" <traveld69@gmail.com>',
      to: user.email,
      subject: 'Child Location Update',
      text: 
        `Safety Key: ${safetyKey}\n` +
        `Location: Latitude ${latitude}, Longitude ${longitude}\n` +
        `Status: ${status}\n` +
        `Time: ${new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })}`
    };

    await transporter.sendMail(mailOptions);
    res.json({ message: 'Location and status sent to email' });
  } catch (error) {
    console.error("Child Tracking inform error:", error);
    res.status(500).json({ message: error.message });
  }
});

app.get("/guides", async (req, res) => {
  try {
    const guides = await Guide.find();
    res.json(guides);
  } catch (err) {
    console.error("❌ Error fetching guides:", err);
    res.status(500).json({ message: "Failed to fetch guides" });
  }
});

app.get("/guides/:id", async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid guide ID format" });
  }

  try {
    const guide = await Guide.findById(id);
    if (!guide) return res.status(404).json({ message: "Guide not found" });
    res.json(guide);
  } catch (err) {
    console.error("❌ Error fetching guide by ID:", err);
    res.status(500).json({ message: "Failed to fetch guide" });
  }
});
app.get("/api/admin/guides", async (req, res) => {
  try {
    const guides = await Guide.find();
    res.json(guides);
  } catch (err) {
    console.error("❌ Error fetching admin guide list:", err);
    res.status(500).json({ message: "Failed to fetch guides" });
  }
});*/

require("dotenv").config();

const express       = require("express");
const mongoose      = require("mongoose");
const cors          = require("cors");
const cookieParser  = require("cookie-parser");
const session       = require("express-session");
const path          = require("path");
const nodemailer    = require("nodemailer");

const authRoutes        = require("./routes/auth");
const adminRoutes       = require("./routes/adminRoutes");
const vehicleRoutes     = require("./routes/vehicleRoutes");
const cartRoutes        = require("./routes/Cart");
const bookedVehicleRoutes = require("./routes/bookedVehicleRoutes");
const emailRoutes       = require('./routes/emailRoutes');
const contactRoutes     = require("./routes/contactRoutes");
const notificationRoutes = require("./routes/notifications");
const Guide              = require('./models/Guide'); // Assuming it’s in ./models/Guide.js
const GuideBooking = require('./models/GuideBooking');//mn demme
const guideBookingRoutes = require("./routes/guideBookingRoutes"); // mn demme
const hotelUserRoutes = require('./routes/userRoutes');
const guideRoutes = require('./routes/guideRoutes'); // ✅ ADD THIS

const startCronJobs = require("./cronJobs");

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:3000";
const MONGO_URI  = process.env.MONGO_URI || "mongodb+srv://admin:WEZAPOpRwP5ZMoAp@cluster0.2zzf7op.mongodb.net/dream_travel";
 
// Middleware
app.use(cors({ origin: CLIENT_URL, credentials: true }));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(cookieParser());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/admin/guide-bookings", guideBookingRoutes);//mn demme
app.use('/api/guides', guideRoutes); // ✅ ADD THIS

app.use('/uploads/hotels', express.static(path.join(__dirname, 'uploads/hotels'), {
  setHeaders: (res) => {
    res.set('Access-Control-Allow-Origin', '*');
    res.set('Access-Control-Allow-Methods', '*');
    res.set('Access-Control-Allow-Headers', '*');
    res.set('Access-Control-Expose-Headers', '*');
    res.set('Access-Control-Allow-Credentials', 'true');
    res.set('Cross-Origin-Resource-Policy', 'cross-origin');
    res.set('Access-Control-Allow-Private-Network', 'true');
  }
}));
app.use('/uploads/rooms', express.static(path.join(__dirname, 'uploads/rooms'), {
  setHeaders: (res) => {
    res.set('Access-Control-Allow-Origin', '*');
    res.set('Access-Control-Allow-Methods', '*');
    res.set('Access-Control-Allow-Headers', '*');
    res.set('Access-Control-Expose-Headers', '*');
    res.set('Access-Control-Allow-Credentials', 'true');
    res.set('Cross-Origin-Resource-Policy', 'cross-origin');
    res.set('Access-Control-Allow-Private-Network', 'true');
  }
}));

// Create the upload directories if they don't exist
const fs = require('fs');
const uploadDirs = ['uploads/hotels', 'uploads/rooms'];

uploadDirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});


app.use(
  session({
    secret: process.env.SESSION_SECRET || "supersecretkey",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false, maxAge: 1000 * 60 * 60 }, // 1 hour
  })
);

// Connect to MongoDB
mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("✅ MongoDB connected");
    startCronJobs(); // start cron jobs after DB connection

    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));

//  Existing API routes 
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/bookings", bookedVehicleRoutes);
app.use("/api/email", emailRoutes);
app.use("/api", contactRoutes);
app.use("/api/notifications", notificationRoutes);
app.use('/api/user', hotelUserRoutes);
app.use(express.json({ limit: process.env.BODY_LIMIT || '10mb' }));

// Child Tracking Integration 

// Mongoose Schema & Model for Child Tracking users
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  email: { type: String, required: true },
  safetyKey: { type: String, required: true, unique: true }
});
const ChildTrackingUser = mongoose.model('ChildTrackingUser', userSchema);

// Nodemailer transporter setup for sending emails
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'traveld69@gmail.com',
    pass: 'sqcvstqihqijqlpp',
  },
  tls: {
    rejectUnauthorized: false 
  }
});

// Child Tracking registration endpoint
app.post('/api/childtracking/register', async (req, res) => {
  try {
    const { name, phoneNumber, email } = req.body;
    // Generate unique 5-digit safety key
    const safetyKey = Math.floor(10000 + Math.random() * 90000).toString();
    
    const existingUser = await ChildTrackingUser.findOne({ safetyKey });
    if (existingUser) {
      return res.status(400).json({ message: 'Safety key collision, please try again.' });
    }

    const user = new ChildTrackingUser({ name, phoneNumber, email, safetyKey });
    await user.save();
    res.status(201).json({ message: 'Registration successful', safetyKey });
  } catch (error) {
    console.error("Child Tracking registration error:", error);
    res.status(500).json({ message: error.message });
  }
});

// Child Tracking inform/location update endpoint
app.post('/api/childtracking/inform', async (req, res) => {
  try {
    const { safetyKey, status, latitude, longitude } = req.body;
    if (!safetyKey || !status || !latitude || !longitude) {
      return res.status(400).json({ message: 'All fields (safetyKey, status, latitude, longitude) are required' });
    }

    const user = await ChildTrackingUser.findOne({ safetyKey });
    if (!user) {
      return res.status(404).json({ message: 'Invalid safety key' });
    }

    const mailOptions = {
      from: '"Dream Travel" <traveld69@gmail.com>',
      to: user.email,
      subject: 'Child Location Update',
      text: 
        `Safety Key: ${safetyKey}\n` +
        `Location: Latitude ${latitude}, Longitude ${longitude}\n` +
        `Status: ${status}\n` +
        `Time: ${new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })}`
    };

    await transporter.sendMail(mailOptions);
    res.json({ message: 'Location and status sent to email' });
  } catch (error) {
    console.error("Child Tracking inform error:", error);
    res.status(500).json({ message: error.message });
  }
});


app.post("/register", async (req, res) => {
  try {
    console.log("📩 Incoming guide body:", req.body);  // <--- See image string here
    const guide = new Guide(req.body);
    await guide.save();
    res.status(201).json(guide);
  } catch (err) {
    console.error("❌ Error adding guide:", err.message);
    res.status(500).json({ message: "Failed to add guide", error: err.message });
  }
});


app.get("/guides", async (req, res) => {
  try {
    const guides = await Guide.find();
    res.json(guides);
  } catch (err) {
    console.error("❌ Error fetching guides:", err);
    res.status(500).json({ message: "Failed to fetch guides" });
  }
});
app.get("/guides/:id", async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid guide ID format" });
  }

  try {
    const guide = await Guide.findById(id);
    if (!guide) return res.status(404).json({ message: "Guide not found" });
    res.json(guide);
  } catch (err) {
    console.error("❌ Error fetching guide by ID:", err);
    res.status(500).json({ message: "Failed to fetch guide" });
  }
});
app.get("/api/admin/guides", async (req, res) => {
  try {
    const guides = await Guide.find();
    res.json(guides);
  } catch (err) {
    console.error("❌ Error fetching admin guide list:", err);
    res.status(500).json({ message: "Failed to fetch guides" });
  }
});
//mage ewa otp allanna epa
// --- OTP APIs (Updated for traveld69@gmail.com) ---

const otpStore = {}; // In-memory OTP store

const otpTransporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'traveld69@gmail.com',        // ✅ Your sender email
    pass: 'sqcvstqihqijqlpp',           // ✅ Your app password (secure)
  },
  tls: {
    rejectUnauthorized: false
  }
});

app.post("/send-otp", async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: "Email required" });

  const otp = Math.floor(100000 + Math.random() * 900000); // 6-digit OTP

  otpStore[email] = otp;
  setTimeout(() => delete otpStore[email], 5 * 60 * 1000); // expire after 5 mins

  const mailOptions = {
    from: '"Dream Travel" <traveld69@gmail.com>',
    to: email,
    subject: 'Your OTP - Dream Travel Booking',
    html: `<p>Your OTP is: <strong>${otp}</strong></p>`
  };

  try {
    await otpTransporter.sendMail(mailOptions);
    res.json({ message: "OTP sent successfully" });
  } catch (err) {
    console.error("❌ Failed to send OTP:", err);
    res.status(500).json({ message: "Failed to send OTP" });
  }
});

app.post("/verify-otp", (req, res) => {
  const { email, otp } = req.body;

  if (otpStore[email] && otpStore[email] == otp) {
    delete otpStore[email]; // success, clear OTP
    return res.json({ verified: true });
  } else {
    return res.status(400).json({ verified: false, message: "Invalid OTP" });
  }
});
//mm demme mekath
app.post('/book-guide', async (req, res) => {
  const {
    guideId,
    guideName,
    customerName,
    email,
    destination,
    date,
    paymentMethod,
    phone
  } = req.body;

  try {
    // ✅ Prevent double booking
    const existing = await GuideBooking.findOne({ guideId, status: "Pending" });
    if (existing) {
      return res.status(400).json({ message: "❌ This guide is already booked by another customer." });
    }

    const booking = new GuideBooking({
      guideId,
      guideName,
      customerName,
      email,
      destination,
      date,
      paymentMethod,
      phone,
      status: "Pending" // ✅ default status
    });

    await booking.save();

    // ✅ Send confirmation email
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'traveld69@gmail.com',
        pass: 'sqcvstqihqijqlpp',
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    const mailOptions = {
      from: '"Dream Travel" <traveld69@gmail.com>',
      to: email,
      subject: `Your Guide Booking Confirmation - Dream Travel`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 10px;">
          <h2 style="color: #2a9d8f;">Dream Travel - Guide Booking Confirmation</h2>
          <h4>Customer Details</h4>
          <p>Name: ${customerName}</p>
          <p>Email: ${email}</p>
          <p>Phone: ${phone}</p>

          <h4>Booking Info</h4>
          <p>Guide: ${guideName}</p>
          <p>Destination: ${destination}</p>
          <p>Date: ${new Date(date).toLocaleDateString()}</p>
          <p>Payment Method: ${paymentMethod}</p>

          <hr style="margin: 20px 0;" />
          <p style="font-size: 16px; color: #264653;">
            🧡 <strong>Thank you for booking with Dream Travel!</strong><br/>
            We will contact you shortly to finalize your trip.
          </p>
          <p style="font-size: 14px; color: #999;">— Dream Travel Team</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.json({ message: '✅ Booking saved & email sent!' });
  } catch (error) {
    console.error("❌ Guide booking error:", error);
    res.status(500).json({ message: "Booking failed", error: error.message });
  }
});





