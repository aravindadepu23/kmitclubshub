import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Clubs = () => {
  const [clubs, setClubs] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchClubs = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          console.log("No token found, redirecting to login");
          navigate("/");
          return;
        }
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/clubs`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
        console.log("Clubs API status:", response.status);
        const data = await response.json();
        if (response.ok) {
          setClubs(data);
        } else {
          setError(data.message || "Failed to fetch clubs");
        }
      } catch (err) {
        console.error("Error fetching clubs:", err);
        setError("Server error");
      }
    };
    fetchClubs();
  }, [navigate]);

  const handleJoinClub = async (clubName) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        console.log("No token found, redirecting to login");
        navigate("/");
        return;
      }
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/clubs/join`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ clubName }),
      });
      const data = await response.json();
      if (response.ok) {
        alert(data.message);
        // Refresh club list
        const clubsResponse = await fetch(`${import.meta.env.VITE_API_URL}/api/clubs`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
        const updatedClubs = await clubsResponse.json();
        if (clubsResponse.ok) {
          setClubs(updatedClubs);
        }
      } else {
        setError(data.message || "Failed to join club");
      }
    } catch (err) {
      console.error("Error joining club:", err);
      setError("Server error");
    }
  };

  if (error) {
    return <div style={styles.error}>Error: {error}</div>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Discover Clubs</h1>
      {clubs.length === 0 ? (
        <p>No clubs available</p>
      ) : (
        <div style={styles.clubGrid}>
          {clubs.map((club) => (
            <div
              key={club._id}
              style={styles.card}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && handleJoinClub(club.name)}
              aria-label={`Join ${club.name}`}
            >
              <img
                src={club.img}
                alt={club.name}
                style={{ width: "100%", borderRadius: "8px", height: "120px", objectFit: "cover" }}
                onError={(e) => (e.target.src = "/assets/default-club.jpg")}
              />
              <h3 style={styles.cardTitle}>{club.name}</h3>
              <p style={styles.cardText}>{club.desc}</p>
              <p style={styles.cardText}>Category: {club.category}</p>
              <p style={styles.cardText}>Members: {club.members}</p>
              <button
                style={styles.joinButton}
                onClick={() => handleJoinClub(club.name)}
              >
                Join Club
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    backgroundColor: "#f8f9fa",
    minHeight: "100vh",
  },
  heading: {
    fontSize: "30px",
    fontWeight: "bold",
    margin: "0 0 20px 0",
  },
  clubGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    marginTop: "15px",
  },
  card: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 3px 8px rgba(0,0,0,0.05)",
    textAlign: "center",
    cursor: "pointer",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  cardTitle: {
    fontSize: "18px",
    margin: "10px 0 5px 0",
  },
  cardText: {
    fontSize: "14px",
    margin: "5px 0",
    color: "#666",
  },
  joinButton: {
    marginTop: "10px",
    padding: "8px 16px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  error: {
    color: "red",
    fontSize: "16px",
    textAlign: "center",
    marginTop: "20px",
  },
};

export default Clubs;