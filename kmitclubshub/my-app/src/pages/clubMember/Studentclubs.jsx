import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Studentclubs = () => {
  const [clubs, setClubs] = useState([]);
  const [filteredClubs, setFilteredClubs] = useState([]);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedClub, setSelectedClub] = useState(null); // 👈 for popup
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
        const response = await fetch(`http://localhost:5000/api/clubs/`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
        const data = await response.json();
        if (response.ok) {
          setClubs(data);
          setFilteredClubs(data); // initialize with all clubs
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
      const response = await fetch(`http://localhost:5000/api/clubs/join`, {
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
        const clubsResponse = await fetch(`http://localhost:5000/api/clubs`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
        const updatedClubs = await clubsResponse.json();
        if (clubsResponse.ok) {
          setClubs(updatedClubs);
          filterClubs(selectedCategory, updatedClubs);
        }
      } else {
        setError(data.message || "Failed to join club");
      }
    } catch (err) {
      console.error("Error joining club:", err);
      setError("Server error");
    }
  };

  const filterClubs = (category, allClubs = clubs) => {
    setSelectedCategory(category);
    if (category === "All") {
      setFilteredClubs(allClubs);
    } else {
      setFilteredClubs(allClubs.filter((club) => club.category === category));
    }
  };

  if (error) {
    return <div style={styles.error}>Error: {error}</div>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Discover Clubs</h1>

      {/* Category Filter */}
      <div style={styles.filterContainer}>
        {["All", "Technical", "Cultural", "Literary", "Social", "Sports"].map((cat) => (
          <button
            key={cat}
            style={{
              ...styles.filterButton,
              backgroundColor: selectedCategory === cat ? "#007bff" : "#e0e0e0",
              color: selectedCategory === cat ? "white" : "black",
            }}
            onClick={() => filterClubs(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredClubs.length === 0 ? (
        <p>No clubs available</p>
      ) : (
        <div style={styles.clubGrid} className="rs-4">
          {filteredClubs.map((club) => (
            <div
              key={club._id}
              style={styles.card}
              onClick={() => navigate(`/student/club/${(club.name || '').toLowerCase().includes('akarshan') ? 'akarshan' : (club.name || '').toLowerCase().includes('tech') ? 'tech' : (club.category || '').toLowerCase().includes('sport') ? 'sports' : 'drama'}`)}
            >
              <img
                src={club.img}
                alt={club.name}
                style={{
                  width: "100%",
                  borderRadius: "8px",
                  height: "100px",
                  objectFit: "contain",
                }}
                onError={(e) => (e.target.src = "/assets/default-club.jpg")}
              />
              <h3 style={styles.cardTitle}>{club.name}</h3>
              <p style={styles.cardText}>{club.desc}</p>
              <p style={styles.cardText}>Category: {club.category}</p>
            </div>
          ))}
        </div>
      )}

      {/* Popup Modal */}
      {selectedClub && (
        <div style={styles.popupOverlay} onClick={() => setSelectedClub(null)}>
          <div style={styles.popupContent} onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedClub.img}
              alt={selectedClub.name}
              style={styles.clubLogo}
              onError={(e) => (e.target.src = "/assets/default-club.jpg")}
            />
            <h2>{selectedClub.name}</h2>
            <p>{selectedClub.desc}</p>
            <p><strong>Category:</strong> {selectedClub.category}</p>
            <button style={styles.closeBtn} onClick={() => setSelectedClub(null)}>
              Close
            </button>
          </div>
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
  filterContainer: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
    flexWrap: "wrap",
  },
  filterButton: {
    padding: "8px 16px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "500",
  },
  clubGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    marginTop: "15px",
  },
  card: {
    backgroundColor: "white",
    padding: "50px",
    borderRadius: "10px",
    boxShadow: "0 3px 8px rgba(0,0,0,0.05)",
    textAlign: "center",
    cursor: "pointer",
    transition: "transform 0.2s",
  },
  cardTitle: {
    fontSize: "20px",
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
  popupOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  popupContent: {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    width: "400px",
    textAlign: "center",
    position: "relative",
  },
  clubLogo: {
    width: "120px",
    height: "120px",
    objectFit: "contain",
    marginBottom: "15px",
    borderRadius: "8px",
  },
  closeBtn: {
    marginTop: "20px",
    padding: "8px 16px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default Studentclubs;
