
const express = require("express");
const router = express.Router();
const nodemailer = require("nodemailer");

router.post("/contact", async (req, res) => {
  const { name, email, subject, message } = req.body;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "traveld69@gmail.com",
      pass: "sqcvstqihqijqlpp", 
    },
    tls: {
      rejectUnauthorized: false,
    },
  });

  const mailOptions = {
    from: `"${name}" <${email}>`,
    to: "traveld69@gmail.com",
    subject: `Contact Form from ${name} (${email}): ${subject}`,
    text: `
      You have a new message from your website:

      Name: ${name}
      Email: ${email}
      Subject: ${subject}
      Message:
      ${message}
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: "Message sent successfully!" });
  } catch (err) {
    console.error("Error sending contact form:", err);
    res.status(500).json({ message: "Failed to send message." });
  }
});

module.exports = router;
