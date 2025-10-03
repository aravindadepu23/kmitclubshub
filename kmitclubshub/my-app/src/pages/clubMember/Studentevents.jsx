import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Studentevents() {
  const categories = ["All", "Technical", "Cultural", "Social", "Sports"];
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedEvent, setSelectedEvent] = useState(null); // For modal popup
  const [events, setEvents] = useState([]); // Dynamic event data
  const [isLoading, setIsLoading] = useState(true); // Loading state
  const [error, setError] = useState(""); // Error state
  const navigate = useNavigate();

  // Dummy events data with internet images
  useEffect(() => {
    const dummyEvents = [
      {
        title: "Tech Talk: AI & Machine Learning",
        organizer: "Tech Club",
        desc: "Join us for an exciting discussion about the latest trends in AI and machine learning. Learn from industry experts and network with fellow tech enthusiasts.",
        date: "2025-01-25",
        location: "Main Auditorium",
        category: "Technical",
        img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1000&auto=format&fit=crop"
      },
      {
        title: "Cultural Night: Dance & Music",
        organizer: "Cultural Club",
        desc: "Experience the vibrant cultural diversity of our campus through traditional and modern performances. Food and refreshments will be provided.",
        date: "2025-01-28",
        location: "Cultural Center",
        category: "Cultural",
        img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1000&auto=format&fit=crop"
      },
      {
        title: "Basketball Tournament Finals",
        organizer: "Sports Club",
        desc: "Watch the intense finals of our annual basketball tournament. Support your favorite teams and enjoy the competitive spirit!",
        date: "2025-01-30",
        location: "Sports Complex",
        category: "Sports",
        img: "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1000&auto=format&fit=crop"
      },
      {
        title: "Networking Mixer",
        organizer: "Social Club",
        desc: "Connect with students from different departments and build your professional network. Great opportunity to meet new people and share ideas.",
        date: "2025-02-02",
        location: "Student Lounge",
        category: "Social",
        img: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1000&auto=format&fit=crop"
      },
      {
        title: "Hackathon 2025",
        organizer: "Tech Club",
        desc: "48-hour coding competition with exciting prizes. Work in teams to build innovative solutions for real-world problems.",
        date: "2025-02-05",
        location: "Computer Lab",
        category: "Technical",
        img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop"
      },
      {
        title: "Photography Workshop",
        organizer: "Arts Club",
        desc: "Learn the basics of photography from professional photographers. Bring your cameras and get hands-on experience.",
        date: "2025-02-08",
        location: "Art Studio",
        category: "Cultural",
        img: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?q=80&w=1000&auto=format&fit=crop"
      }
    ];
    
    setEvents(dummyEvents);
    setIsLoading(false);
  }, []);

  // Handle registering for an event
  const handleRegisterEvent = async (eventTitle) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        console.log("No token found, redirecting to login"); // Debug: Log redirect
        navigate("/"); // Redirect to login if no token
        return;
      }

      // Backend: Send request to register for an event
      // Endpoint: POST /api/events/register
      // Headers: Authorization: Bearer ${token}
      // Body: { eventTitle }
      // Expected response: { success: true, message: "Successfully registered for event" }
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/events/register`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ eventTitle }),
      });
      const data = await response.json();

      if (response.ok) {
        console.log(`Registered for ${eventTitle}:`, data.message); // Debug: Log success
        // Optionally update UI or show a success message (e.g., with react-toastify)
        alert(`Successfully registered for ${eventTitle}!`); // Temporary feedback
      } else {
        console.error("Failed to register for event:", data.message);
        alert(`Error: ${data.message || "Failed to register for event"}`);
      }
    } catch (err) {
      console.error("Error registering for event:", err);
      alert(`Network error: ${err.message}`);
    }
  };

  // Filter events based on selected category
  const filteredEvents =
    selectedCategory === "All"
      ? events
      : events.filter((event) => event.category === selectedCategory);

  const styles = {
    container: {
      padding: "30px",
      flex: 1,
      maxWidth: "1200px",
      margin: "0 auto", // Center content
      fontFamily: "Arial, sans-serif",
    },
    header: {
      fontSize: "30px",
      fontWeight: "700",
      marginBottom: "20px",
      color: "#333",
    },
    categoryButtons: {
      display: "flex",
      gap: "12px",
      marginBottom: "30px",
      flexWrap: "wrap", // Responsive buttons
    },
    button: (isActive) => ({
      padding: "10px 20px",
      borderRadius: "8px",
      border: `1px solid ${isActive ? "#4cafef" : "#ccc"}`,
      backgroundColor: isActive ? "#4cafef" : "#f8f8f8",
      color: isActive ? "#fff" : "#333",
      cursor: "pointer",
      fontWeight: isActive ? "600" : "normal",
      fontSize: "14px",
      transition: "all 0.2s ease",
      "&:hover": {
        backgroundColor: isActive ? "#4cafef" : "#e0e0e0",
      },
    }),
    eventsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
      gap: "20px",
      width: "100%",
      // Responsive design
      "@media (max-width: 900px)": {
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
      },
      "@media (max-width: 600px)": {
        gridTemplateColumns: "1fr",
      },
    },
    eventCard: {
      backgroundColor: "white",
      borderRadius: "12px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      overflow: "hidden",
      cursor: "pointer",
      transition: "transform 0.2s ease, box-shadow 0.2s ease",
      "&:hover": {
        transform: "translateY(-5px)",
        boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
      },
    },
    eventImage: {
      width: "100%",
      height: "150px", // Consistent with StudentClubs.jsx and StudentDashboard.jsx
      objectFit: "cover",
      borderBottom: "1px solid #eee",
    },
    eventInfo: {
      padding: "15px",
    },
    organizer: (category) => ({
      display: "block",
      fontWeight: "600",
      fontSize: "12px",
      marginBottom: "5px",
      color: {
        technical: "#2563eb",
        cultural: "#a855f7",
        social: "#16a34a",
        sports: "#d97706",
      }[category.toLowerCase()] || "#555",
    }),
    eventTitle: {
      fontSize: "18px",
      fontWeight: "600",
      margin: "5px 0",
      color: "#333",
    },
    eventDesc: {
      fontSize: "14px",
      color: "#555",
      margin: "0 0 8px 0",
    },
    eventMeta: {
      fontSize: "13px",
      color: "#777",
      marginTop: "8px",
    },
    modalOverlay: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      backgroundColor: "rgba(0,0,0,0.7)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000,
    },
    modalContent: {
      background: "#fff",
      borderRadius: "12px",
      padding: "25px",
      width: "90%",
      maxWidth: "600px",
      maxHeight: "85vh",
      overflowY: "auto",
      boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
    },
    modalImage: {
      width: "100%",
      height: "200px",
      objectFit: "cover",
      borderRadius: "8px",
      marginBottom: "15px",
      border: "1px solid #eee",
    },
    modalTitle: {
      fontSize: "22px",
      fontWeight: "600",
      margin: "0 0 10px 0",
      color: "#333",
    },
    modalText: {
      fontSize: "15px",
      color: "#555",
      lineHeight: "1.5",
      margin: "0 0 15px 0",
    },
    modalButton: {
      padding: "10px 20px",
      borderRadius: "8px",
      border: "none",
      background: "#4cafef",
      color: "#fff",
      fontWeight: "600",
      cursor: "pointer",
      transition: "background 0.2s ease",
      "&:hover": {
        background: "#3b8cd1",
      },
    },
    closeBtn: {
      float: "right",
      cursor: "pointer",
      fontWeight: "bold",
      fontSize: "20px",
      color: "#333",
      "&:hover": {
        color: "#d32f2f",
      },
    },
    error: {
      color: "#d32f2f",
      fontSize: "14px",
      textAlign: "center",
      margin: "20px 0",
    },
    loading: {
      fontSize: "16px",
      textAlign: "center",
      color: "#666",
      margin: "20px 0",
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Events</h2>

      {/* Category Buttons */}
      <div style={styles.categoryButtons}>
        {categories.map((cat) => (
          <button
            key={cat}
            style={styles.button(cat === selectedCategory)}
            onClick={() => setSelectedCategory(cat)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && setSelectedCategory(cat)}
            aria-label={`Filter by ${cat}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Loading and Error States */}
      {isLoading && <div style={styles.loading}>Loading events...</div>}
      {error && <div style={styles.error}>{error}</div>}

      {/* Events Grid */}
      {!isLoading && !error && (
         <div style={styles.eventsGrid} className="rs-4">
          {filteredEvents.map((event, index) => (
            <div
              style={styles.eventCard}
              key={index}
              onClick={() => setSelectedEvent(event)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setSelectedEvent(event)}
              aria-label={`View details for ${event.title}`}
            >
              <img
                src={event.img}
                alt={event.title}
                style={styles.eventImage}
                onError={(e) => (e.target.src = "/src/assets/fallback-image.jpg")} // Backend: Provide a fallback image
              />
              <div style={styles.eventInfo}>
                <small style={styles.organizer(event.category)}>
                  ORGANIZED BY {event.organizer.toUpperCase()}
                </small>
                <h3 style={styles.eventTitle}>{event.title}</h3>
                <p style={styles.eventDesc}>{event.desc}</p>
                <div style={styles.eventMeta}>
                  <span>{event.date}</span> | <span>{event.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Popup */}
      {selectedEvent && (
        <div style={styles.modalOverlay} onClick={() => setSelectedEvent(null)}>
          <div
            style={styles.modalContent}
            onClick={(e) => e.stopPropagation()} // Prevent closing on inner click
          >
            <span
              style={styles.closeBtn}
              onClick={() => setSelectedEvent(null)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setSelectedEvent(null)}
              aria-label="Close modal"
            >
              ✖
            </span>
            <img
              src={selectedEvent.img}
              alt={selectedEvent.title}
              style={styles.modalImage}
              onError={(e) => (e.target.src = "/src/assets/fallback-image.jpg")} // Backend: Provide a fallback image
            />
            <h2 style={styles.modalTitle}>{selectedEvent.title}</h2>
            <p style={styles.modalText}>
              <strong>Organizer:</strong> {selectedEvent.organizer}
            </p>
            <p style={styles.modalText}>{selectedEvent.desc}</p>
            <p style={styles.modalText}>
              <strong>Date:</strong> {selectedEvent.date}
            </p>
            <p style={styles.modalText}>
              <strong>Location:</strong> {selectedEvent.location}
            </p>
            {/* Backend: Button to register for an event */}
            <button
              style={styles.modalButton}
              onClick={() => handleRegisterEvent(selectedEvent.title)}
              aria-label={`Register for ${selectedEvent.title}`}
            >
              Register for Event
            </button>
          </div>
        </div>
      )}
    </div>
  );
}