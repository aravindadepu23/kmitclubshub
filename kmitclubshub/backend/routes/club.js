const express = require("express");
const Club = require("../models/club");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

// Fetch all clubs
router.get("/", authMiddleware(["student", "clubhead", "admin"]), async (req, res) => {
  try {
    const clubs = await Club.find();
    console.log("Fetched clubs:", clubs); 
    if (!clubs.length) {
      return res.status(404).json({ message: "No clubs found in the database" });
    }
    res.json(clubs);
  } catch (err) {
    console.error("Error fetching clubs:", err);
    res.status(500).json({ message: "Server error while fetching clubs" });
  }
});


// Join a club
router.post("/join", authMiddleware(["student"]), async (req, res) => {
  const { clubName } = req.body;
  if (!clubName) {
    return res.status(400).json({ message: "Club name is required" });
  }
  try {
    const club = await Club.findOne({ name: clubName });
    if (!club) {
      return res.status(404).json({ message: `Club '${clubName}' not found` });
    }
    club.members += 1;
    await club.save();
    res.json({ success: true, message: `Successfully joined ${clubName}` });
  } catch (err) {
    console.error("Error joining club:", err);
    res.status(500).json({ message: "Server error while joining club" });
  }
});

module.exports = router;