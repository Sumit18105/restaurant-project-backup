const mongoose = require("mongoose");

const restaurantProfileSchema = new mongoose.Schema(
  {
    restaurantName: {
      type: String,
      default: "Aurum",
    },

    heroSubtitle: {
      type: String,
      default: "Where every meal becomes a memory.",
    },

    aboutTitle: {
      type: String,
      default: "A Tradition of Excellence",
    },

    aboutDescription: {
      type: String,
      default:
        "Nestled in the heart of the city, we bring together the finest ingredients and masterful culinary techniques.",
    },

    phone: {
      type: String,
      default: "+1 (555) 123-4567",
    },

    email: {
      type: String,
      default: "hello@aurum.com",
    },

    address: {
      type: String,
      default: "42 Golden Lane, Downtown",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("RestaurantProfile", restaurantProfileSchema);