const express = require("express");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

// Sample notifications data
const sampleNotifications = [
  {
    id: 1,
    title: "Club Application Approved",
    message: "Your application to join the Coding Club has been approved!",
    date: "2025-08-19",
    read: false,
  },
  {
    id: 2,
    title: "Event Reminder",
    message: "Don't forget the Hackathon this Friday at 5pm.",
    date: "2025-08-18",
    read: false,
  },
  {
    id: 3,
    title: "New Club Event",
    message: "Art Club is hosting a painting workshop next week.",
    date: "2025-08-17",
    read: true,
  },
];

// GET /api/notifications - Get all notifications for authenticated user
router.get("/", authMiddleware(["student", "clubhead", "admin"]), (req, res) => {
  try {
    const unreadCount = sampleNotifications.filter(notif => !notif.read).length;
    res.json({ 
      notifications: sampleNotifications, 
      count: sampleNotifications.length,
      unreadCount: unreadCount,
      message: unreadCount > 0 ? "You have new notifications." : "No new notifications."
    });
  } catch (err) {
    console.error("Error fetching notifications:", err);
    res.status(500).json({ message: "Server error while fetching notifications" });
  }
});

// PUT /api/notifications/:id/read - Mark notification as read
router.put("/:id/read", authMiddleware(["student", "clubhead", "admin"]), (req, res) => {
  try {
    const notificationId = parseInt(req.params.id);
    const notification = sampleNotifications.find(notif => notif.id === notificationId);
    
    if (!notification) {
      return res.status(404).json({ message: "Notification not found" });
    }
    
    notification.read = true;
    res.json({ message: "Notification marked as read", notification });
  } catch (err) {
    console.error("Error marking notification as read:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
