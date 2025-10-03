import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bell, Calendar, Users, User, Home } from "lucide-react";

export default function StudentDashboard({ studentName }) {
  const [notifications, setNotifications] = useState({ count: 3, message: "New club applications and event updates" });
  const navigate = useNavigate();

  console.log("StudentDashboard rendered");

  useEffect(() => {
    let isMounted = true;

    const fetchNotifications = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          console.log("No token found, redirecting to login");
          navigate("/");
          return;
        }
        const response = await fetch(`${process.env.REACT_APP_API_URL}/api/notifications`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
        console.log("Notifications API status:", response.status);
        const data = await response.json();
        if (response.ok && isMounted) {
          setNotifications({ count: data.count, message: data.message });
        } else {
          console.error("Failed to fetch notifications:", data.message || "No message");
        }
      } catch (err) {
        console.error("Error fetching notifications:", err);
      }
    };
    fetchNotifications();

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  const handleNotificationClick = () => {
    navigate("/Studentnotifications");
  };

  const handleCardClick = (type) => {
    switch (type) {
      case "clubs":
        navigate("/clubs");
        break;
      case "my-clubs":
        navigate("/my-clubs");
        break;
      case "events":
        navigate("/events");
        break;
      default:
        break;
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f8f9fa" }}>
      <main style={{ ...styles.main, flex: 1 }}>
        <div style={styles.header}>
          <h1 style={styles.heading}>Welcome back , {studentName}!</h1>
        </div>

        <div
          style={styles.notificationBox}
          onClick={handleNotificationClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && handleNotificationClick()}
          aria-label="Notification details"
        >
          <div>
            <p style={{ fontSize: "18px", margin: 0 }}>
              <strong>{notifications.count} unread</strong>
            </p>
            <p style={{ fontSize: "20px", margin: "5px 0" }}>
              <strong>Notifications</strong>
              <br />
              <span style={{ fontSize: "14px", color: "#555" }}>
                {notifications.message}
              </span>
            </p>
          </div>
          <div style={styles.notificationIcon}>
            <Bell
              size={26}
              color="black"
              style={{ cursor: "pointer", background: "white", borderRadius: "100%", padding: "4px" }}
              onClick={handleNotificationClick}
              aria-label="View notifications"
            />
            {notifications.count > 0 && <span style={styles.badge}>{notifications.count}</span>}
          </div>
        </div>

        <h2 style={styles.sectionTitle}>Explore</h2>
         <div style={styles.exploreGrid} className="rs-3">
            <div
              style={styles.card}
              onClick={() => navigate("/clubs")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && navigate("/clubs")}
              aria-label="Discover Clubs"
            >
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop"
                alt="Discover Clubs"
                style={{ width: "100%", borderRadius: "8px", height: "120px", objectFit: "cover" }}
              />
              <h3 style={styles.cardTitle}>Discover Clubs</h3>
              <p style={styles.cardText}>Find clubs that match your interests</p>
            </div>
          <div
            style={styles.card}
            onClick={() => handleCardClick("my-clubs")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && handleCardClick("my-clubs")}
            aria-label="My Clubs"
          >
            <img
              src="https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=1000&auto=format&fit=crop"
              alt="My Clubs"
              style={{ width: "100%", borderRadius: "8px", height: "150px", objectFit: "cover" }}
            />
            <h3 style={styles.cardTitle}>My Clubs</h3>
            <p style={styles.cardText}>Manage your club memberships and activities</p>
          </div>
          <div
            style={styles.card}
            onClick={() => handleCardClick("events")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && handleCardClick("events")}
            aria-label="Upcoming Events"
          >
            <img
              src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1000&auto=format&fit=crop"
              alt="Upcoming Events"
              style={{ width: "100%", borderRadius: "8px", height: "120px", objectFit: "cover" }}
            />
            <h3 style={styles.cardTitle}>Upcoming Events</h3>
            <p style={styles.cardText}>View and register for upcoming club events</p>
          </div>
        </div>

        <h2 style={styles.sectionTitle}>My Club Applications</h2>
         <div style={styles.applicationsGrid} className="rs-auto">
          {[
            { name: 'Tech Club', status: 'Under Review - Round 1', date: '2025-01-15', image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=400&auto=format&fit=crop' },
            { name: 'Drama Club', status: 'Accepted', date: '2025-01-10', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=400&auto=format&fit=crop' },
            { name: 'Sports Club', status: 'Application Submitted', date: '2025-01-20', image: 'https://images.unsplash.com/photo-1598970434795-0c54fe7c0642?q=80&w=400&auto=format&fit=crop' }
          ].map((app, idx) => (
            <div key={idx} style={styles.applicationCard}>
              <img src={app.image} alt={app.name} style={styles.applicationImage} />
              <div style={styles.applicationInfo}>
                <h4 style={styles.applicationTitle}>{app.name}</h4>
                <p style={styles.applicationStatus}>{app.status}</p>
                <p style={styles.applicationDate}>Applied: {app.date}</p>
              </div>
            </div>
          ))}
        </div>

        <h2 style={styles.sectionTitle}>Personalized Recommendations</h2>
         <div style={styles.recommendationsGrid} className="rs-2">
          {[
            { name: 'Photography Club', reason: 'Based on your interest in visual arts', image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?q=80&w=400&auto=format&fit=crop' },
            { name: 'Debate Society', reason: 'Similar to Drama Club members', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop' }
          ].map((rec, idx) => (
            <div key={idx} style={styles.recommendationCard}>
              <img src={rec.image} alt={rec.name} style={styles.recommendationImage} />
              <div style={styles.recommendationInfo}>
                <h4 style={styles.recommendationTitle}>{rec.name}</h4>
                <p style={styles.recommendationReason}>{rec.reason}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

const styles = {
  main: {
    flex: 1,
    padding: "30px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heading: {
    fontSize: "30px",
    fontWeight: "bold",
    margin: 0,
  },
  notificationBox: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "white",
    padding: "20px",
    marginTop: "20px",
    borderRadius: "10px",
    boxShadow: "0 3px 8px rgba(0,0,0,0.05)",
    cursor: "pointer",
  },
  notificationIcon: {
    position: "relative",
    backgroundColor: "white",
    padding: "12px",
    borderRadius: "10px",
  },
  badge: {
    position: "absolute",
    top: "2px",
    right: "2px",
    background: "white",
    color: "black",
    fontSize: "10px",
    borderRadius: "50%",
    border: "1px solid #ccc",
    padding: "2px 6px",
  },
  sectionTitle: {
    marginTop: "25px",
    fontSize: "24px",
    fontWeight: "600",
  },
  exploreGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "140px",
    marginTop: "15px",
    width: "100%",
  },
  card: {
    flex: "1",
    backgroundColor: "white",
    padding: "45px",
    borderRadius: "10px",
    boxShadow: "0 3px 8px rgba(0,0,0,0.05)",
    textAlign: "center",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    cursor: "pointer",
  },
  cardTitle: {
    fontSize: "18px",
    margin: "10px 0 5px 0",
  },
  cardText: {
    fontSize: "14px",
    marginTop: "1px",
    color: "#666",
  },
  applicationsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "20px",
    marginTop: "15px",
  },
  applicationCard: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 3px 8px rgba(0,0,0,0.05)",
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },
  applicationImage: {
    width: "60px",
    height: "60px",
    borderRadius: "8px",
    objectFit: "cover",
  },
  applicationInfo: {
    flex: 1,
  },
  applicationTitle: {
    fontSize: "16px",
    margin: "0 0 5px 0",
    fontWeight: "600",
  },
  applicationStatus: {
    fontSize: "14px",
    color: "#007bff",
    margin: "0 0 5px 0",
    fontWeight: "500",
  },
  applicationDate: {
    fontSize: "12px",
    color: "#666",
    margin: "0",
  },
  recommendationsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "15px",
  },
  recommendationCard: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 3px 8px rgba(0,0,0,0.05)",
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },
  recommendationImage: {
    width: "50px",
    height: "50px",
    borderRadius: "8px",
    objectFit: "cover",
  },
  recommendationInfo: {
    flex: 1,
  },
  recommendationTitle: {
    fontSize: "16px",
    margin: "0 0 5px 0",
    fontWeight: "600",
  },
  recommendationReason: {
    fontSize: "14px",
    color: "#666",
    margin: "0",
  },
};