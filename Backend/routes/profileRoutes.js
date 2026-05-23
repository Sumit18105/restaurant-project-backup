const express = require("express");
const RestaurantProfile = require("../models/RestaurantProfile");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

/* ===== PUBLIC GET PROFILE ===== */
router.get("/", async (req, res) => {
  try {
    let profile = await RestaurantProfile.findOne();

    if (!profile) {
      profile = await RestaurantProfile.create({});
    }

    res.json(profile);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

/* ===== ADMIN UPDATE PROFILE ===== */
router.put("/", auth, async (req, res) => {
  try {
    let profile = await RestaurantProfile.findOne();

    if (!profile) {
      profile = await RestaurantProfile.create(req.body);
    } else {
      Object.assign(profile, req.body);
      await profile.save();
    }

    res.json({
      message: "Profile updated successfully",
      profile,
    });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;