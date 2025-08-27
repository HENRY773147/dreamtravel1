
const express  = require("express");
const bcrypt   = require("bcryptjs");
const jwt      = require("jsonwebtoken");
const User     = require("../models/User");

const router = express.Router();

/* Signup  */
router.post("/signup", async (req, res) => {
  const { fullName, email, password } = req.body;
  try {
    if (await User.findOne({ email }))
      return res.status(400).json({ message: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const isAdmin = email === "admin@gmail.com";
    const user = await User.create({ fullName, email, password: hashed, isAdmin });

    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

/*  Login  */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(400).json({ message: "Invalid email or password" });

    const token = jwt.sign(
      { userId: user._id, fullName: user.fullName, isAdmin: user.isAdmin },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res
      .cookie("token", token, {
        httpOnly: true,
        sameSite: "Lax",
        maxAge: 24 * 60 * 60 * 1000,
      })
      .json({ user: { fullName: user.fullName, isAdmin: user.isAdmin } });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

/*  Current user (auto‑login on refresh)  */
router.get("/me", (req, res) => {
  const token = req.cookies.token;
  if (!token) return res.json(null);
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    res.json({ fullName: decoded.fullName, isAdmin: decoded.isAdmin });
  } catch {
    res.json(null);
  }
});

/*  Logout  */
router.post("/logout", (req, res) => {
  res.clearCookie("token").json({ message: "Logged out" });
});

module.exports = router;

