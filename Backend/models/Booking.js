const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],
    },

    persons: {
      type: Number,
      required: [true, "Number of persons is required"],
      min: [1, "At least 1 person required"],
    },

    bookingType: {
      type: String,
      enum: ["table", "party"],
      required: true,
    },

    decoration: {
      type: Boolean,
      default: false,
    },

    bookingDate: {
      type: Date,
      required: [true, "Booking date is required"],
    },

    bookingTime: {
      type: String,
      required: [true, "Booking time is required"],
    },

    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Cancelled", "Completed"],
      default: "Pending",
    },
  },
  {
    timestamps: true, // automatically adds createdAt & updatedAt
  }
);

module.exports = mongoose.model("Booking", bookingSchema);