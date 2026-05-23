const nodemailer = require("nodemailer");

// Create transporter once
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendEmail = async (booking) => {
  try {
    const formattedDate = new Date(booking.bookingDate).toLocaleDateString();

    await transporter.sendMail({
      from: `"Restaurant Booking" <${process.env.EMAIL_USER}>`,
      to: booking.email,
      subject: "Restaurant Booking Confirmation",
      html: `
        <h2>Booking Confirmed ✅</h2>
        <p><strong>Name:</strong> ${booking.name}</p>
        <p><strong>Date:</strong> ${formattedDate}</p>
        <p><strong>Time:</strong> ${booking.bookingTime}</p>
        <p><strong>Status:</strong> ${booking.status}</p>
        <br/>
        <p>Thank you for choosing our restaurant 🍽</p>
      `,
    });

    console.log("📩 Email sent successfully");
  } catch (error) {
    console.error("❌ Email sending error:", error.message);
    throw error; // Let route handle it
  }
};

module.exports = sendEmail;