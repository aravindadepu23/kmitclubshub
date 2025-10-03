import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }
    // Fetch notifications from backend
    fetch("http://localhost:5000/api/notifications", {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => setNotifications(data.notifications || []))
      .catch((err) => console.error("Error fetching notifications:", err));
  }, [navigate]);

  return (
    <div style={{ padding: "30px" }}>
      <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "20px" }}>Notifications</h1>
      {notifications.length === 0 ? (
        <p>No notifications to show.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {notifications.map((notif, idx) => (
            <li key={idx} style={{ background: "#fff", marginBottom: "15px", padding: "18px", borderRadius: "8px", boxShadow: "0 2px 6px rgba(0,0,0,0.05)" }}>
              <strong>{notif.title || "Notification"}</strong>
              <div style={{ fontSize: "15px", color: "#555", marginTop: "6px" }}>{notif.message}</div>
              <div style={{ fontSize: "12px", color: "#999", marginTop: "4px" }}>{notif.date}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
