const express = require("express");
const Offer = require("../models/Offer");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

/* ===============================
   1️⃣ Public - Get Active Offers
================================= */
router.get("/", async (req, res) => {
  try {
    const offers = await Offer.find({
      isActive: true,
      validTill: { $gte: new Date() }, // 🔥 prevent expired offers
    }).sort({ createdAt: -1 });

    res.json(offers);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

/* ===============================
   2️⃣ Admin - Add Offer
================================= */
router.post("/", auth, async (req, res) => {
  try {
    const { title, description, validTill } = req.body;

    if (!title || !description || !validTill) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const offer = await Offer.create({
      title,
      description,
      validTill,
    });

    res.status(201).json({
      message: "Offer created successfully",
      offer,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

/* ===============================
   3️⃣ Admin - Delete Offer
================================= */
router.delete("/:id", auth, async (req, res) => {
  try {
    const offer = await Offer.findById(req.params.id);

    if (!offer) {
      return res.status(404).json({
        message: "Offer not found",
      });
    }

    await offer.deleteOne();

    res.json({
      message: "Offer deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

module.exports = router;