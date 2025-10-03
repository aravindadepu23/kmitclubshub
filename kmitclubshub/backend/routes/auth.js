const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

// Login endpoint for all roles
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    // Validate input
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // Find user by email
    const user = await User.findOne({ email });
    console.log("Login attempt for email:", email);
    console.log("User found:", user);
    if (!user) {
      console.log("User not found for email:", email); // Debug
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Compare plain text password
    if (password !== user.password) {
      console.log("Password mismatch for email:", email);
      console.log("Entered password:", password);
      console.log("Stored password:", user.password);
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    // Log successful login
    console.log("Login successful for user:", email, "role:", user.role); // Debug

    // Respond with token, role, and studentName for frontend compatibility
    res.json({
      token,
      role: user.role,
      studentName: user.username, // Use username as studentName
    });
  } catch (err) {
    console.error("Login error:", err); // Debug
    res.status(500).json({ message: "Server error" });
  }
});

// Middleware to protect routes
const authMiddleware = (allowedRoles) => {
  return (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      console.log("No token provided"); // Debug
      return res.status(401).json({ message: "No token provided" });
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      if (!allowedRoles.includes(decoded.role)) {
        console.log("Unauthorized role:", decoded.role); // Debug
        return res.status(403).json({ message: "Unauthorized role" });
      }
      req.user = decoded; // Attach userId and role to request
      next();
    } catch (err) {
      console.error("Token verification error:", err); // Debug
      res.status(401).json({ message: "Invalid token" });
    }
  };
};

// Existing protected routes (for compatibility with frontend)
router.get("/profile", authMiddleware(["student", "clubhead", "admin"]), async (req, res) => {
  const user = await User.findById(req.user.userId).select("-password");
  res.json(user);
});

router.get("/clubs/manage", authMiddleware(["clubhead"]), async (req, res) => {
  // Placeholder: Fetch clubs managed by clubhead
  res.json({ clubs: [] });
});

router.get("/users", authMiddleware(["admin"]), async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
});

module.exports = router;