
const nodemailer = require("nodemailer");

exports.sendInvoiceEmail = async (req, res) => {
  const { email, name, vehicle, bookedFrom, returnAt, total, invoiceId } = req.body;

  try {
   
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


    const mailOptions = {
      from: '"Dream Travel" <traveld69@gmail.com>',
      to: email,
      subject: `Your Vehicle Rental Invoice - ${invoiceId}`,
    html: `
  <div style="font-family: Arial, sans-serif; padding: 10px;">
    <h2 style="color: #2a9d8f;">Dream Travel - Rental Invoice</h2>

    <p><strong>Invoice ID:</strong> ${invoiceId}</p>

    <h4>Customer Details</h4>
    <p>Name: ${name}</p>
    <p>Email: ${email}</p>

    <h4>Vehicle Details</h4>
    <p>${vehicle.vehicle_name} - No: ${vehicle.vehicle_no}</p>

    <h4>Booking Duration</h4>
    <p>From: ${new Date(bookedFrom).toLocaleString()}</p>
    <p>To: ${new Date(returnAt).toLocaleString()}</p>

    <h3>Total: $${total.toFixed(2)}</h3>

    <hr style="margin: 20px 0;" />

    <p style="font-size: 16px; color: #264653;">
      🧡 <strong>Thank you for engaging with Dream Travel!</strong><br/>
      We hope you enjoy your journey. If you have any questions, feel free to contact us anytime.
    </p>

    <p style="font-size: 14px; color: #999;">— Dream Travel Team</p>
  </div>

 `,
    };

    await transporter.sendMail(mailOptions);
    res.json({ message: "Invoice email sent successfully!" });
  } catch (error) {
    console.error("Email send error:", error);
    res.status(500).json({ error: "Failed to send invoice email" });
  }
};
