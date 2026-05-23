const express = require("express");
const Booking = require("../models/Booking");
const sendEmail = require("../utils/sendEmail");

const router = express.Router();

// Create Booking
router.post("/", async (req, res) => {
  try {
    const {
      name,
      phone,
      email,
      persons,
      bookingType,
      decoration,
      bookingDate,
      bookingTime,
    } = req.body;

    // Basic manual validation
    if (!name || !phone || !email || !persons || !bookingDate || !bookingTime) {
      return res.status(400).json({
        message: "All required fields must be filled",
      });
    }

    // Create booking
    const booking = await Booking.create({
      name,
      phone,
      email,
      persons,
      bookingType,
      decoration,
      bookingDate,
      bookingTime,
    });

    // Send email (don't break if it fails)
    try {
      await sendEmail(booking);
    } catch (emailError) {
      console.error("Email sending failed:", emailError.message);
    }

    res.status(201).json({
      message: "Booking created successfully",
      booking,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: error.message,
      });
    }

    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

module.exports = router;