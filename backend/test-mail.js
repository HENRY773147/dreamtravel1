const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "traveld69@gmail.com",
    pass: "sqcvstqihqijqlpp", 
  },
  tls: {
    rejectUnauthorized: false
  }
});

transporter.sendMail({
  from: "traveld69@gmail.com",
  to: "traveld69@gmail.com",
  subject: "Test Email from Website",
  text: "This is a test email sent using Nodemailer.",
}, (error, info) => {
  if (error) {
    console.error("❌ Email send failed:", error);
  } else {
    console.log("✅ Email sent:", info.response);
  }
});
