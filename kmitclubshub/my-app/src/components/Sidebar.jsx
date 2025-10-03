import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Users, Calendar, Bell, User, FileText, Settings, MessageSquare } from "lucide-react";
import ProfileDropdown from "./ProfileDropdown";

export default function Sidebar() {
  const location = useLocation();
  const userRole = localStorage.getItem('role') || 'student';
  const isClubHead = userRole === 'clubhead';
  
  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };
  
  const navItemStyle = (path) => ({
    ...styles.navItem,
    color: isActive(path) ? '#4CAF50' : '#444',
    fontWeight: isActive(path) ? '600' : '400',
    backgroundColor: isActive(path) ? '#f0f9f0' : 'transparent',
    borderRadius: '8px',
    padding: '10px 15px',
    transition: 'all 0.2s ease',
  });
  return (
    <aside style={styles.sidebar} className="app-sidebar">
      <div style={styles.logo}>
  <img
    src="/src/assets/logo.png"
    alt="ClubHub Logo"
    style={{
      width: "100px",
      display: "block",
      margin: "0 auto",
      marginTop: "-20px", // moves the logo a bit up
      marginRight: "90px",
      padding:"-20px"
    }}
    onError={(e) => (e.target.src = "/src/assets/fallback-logo.png")}
  />
  <div style={styles.separator}>______________________________</div>
</div>

      <nav style={styles.nav}>
        <Link
          to={isClubHead ? "/clubhead/dashboard" : "/dashboard"}
          style={navItemStyle(isClubHead ? "/clubhead/dashboard" : "/dashboard")}
        >
          <Home size={20} /> Dashboard
        </Link>
        
        {isClubHead && (
          <>
            <div style={styles.sectionHeader}>Club Management</div>
            <Link
              to="/clubhead/members"
              style={navItemStyle('/clubhead/members')}
            >
              <Users size={20} /> Members
            </Link>
            <Link
              to="#"
              style={styles.navItem}
              onClick={(e) => {
                e.preventDefault();
                // Will implement events management
              }}
            >
              <Calendar size={20} /> Events
            </Link>
            <Link
              to="#"
              style={styles.navItem}
              onClick={(e) => {
                e.preventDefault();
                // Will implement documents management
              }}
            >
              <FileText size={20} /> Documents
            </Link>
            <Link
              to="#"
              style={styles.navItem}
              onClick={(e) => {
                e.preventDefault();
                // Will implement announcements
              }}
            >
              <MessageSquare size={20} /> Announcements
            </Link>
            <div style={styles.sectionHeader}>General</div>
          </>
        )}
        
        {!isClubHead && (
          <>
            <Link
              to="/clubs"
              style={navItemStyle('/clubs')}
            >
              <Users size={20} /> Clubs
            </Link>
            <Link
              to="/events"
              style={navItemStyle('/events')}
            >
              <Calendar size={20} /> Events
            </Link>
            <Link
              to="/profile"
              style={navItemStyle('/profile')}
            >
              <User size={20} /> Profile
            </Link>
          </>
        )}
        
        <Link
          to="/notifications"
          style={navItemStyle('/notifications')}
        >
          <Bell size={20} /> Notifications
        </Link>
      </nav>
      <div style={styles.profileLinkContainer}>
        <ProfileDropdown />
      </div>
    </aside>
  );
}

const styles = {
  sidebar: {
    width: "280px",
    backgroundColor: "white",
    padding: "25px",
    boxShadow: "2px 0 8px rgba(0,0,0,0.05)",
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    position: "sticky",
    top: 0,
  },
  logo: {
    marginBottom: "30px",
    textAlign: "center",
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    flex: 1,
  },
  profileLinkContainer: {
    marginTop: "auto",
    paddingTop: "20px",
    borderTop: "1px solid #f0f0f0",
    padding: '15px 0',
  },
  navItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    textDecoration: "none",
    color: "#444",
    fontSize: "16px",
    padding: "12px 10px",
    borderRadius: "8px",
    transition: "background 0.2s ease, color 0.2s ease",
    fontWeight: "500",
    cursor: "pointer",
  },
  sectionHeader: {
    fontSize: "12px",
    fontWeight: "600",
    color: "#666",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    margin: "20px 10px 8px",
    paddingLeft: "10px",
    borderLeft: "3px solid #4CAF50",
  },
};