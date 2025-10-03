import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, LogOut, Settings } from 'lucide-react';

const ProfileDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const studentName = localStorage.getItem('studentName') || 'User';

  const handleLogout = () => {
    // Clear all auth-related data
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('studentName');
    
    // Navigate to login page
    navigate('/');
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="profile-dropdown" ref={dropdownRef} style={styles.dropdownContainer}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={styles.profileButton}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <div style={styles.profileInfo}>
          <div style={styles.avatar}>
            <User size={18} />
          </div>
          <span style={styles.profileName}>{studentName}</span>
          <span style={isOpen ? styles.arrowUp : styles.arrowDown}>&#9660;</span>
        </div>
      </button>

      {isOpen && (
        <div style={styles.dropdownMenu}>
          <Link 
            to="/profile" 
            style={styles.dropdownItem}
            onClick={() => setIsOpen(false)}
          >
            <User size={16} style={styles.icon} />
            My Profile
          </Link>
          <Link 
            to="/settings" 
            style={styles.dropdownItem}
            onClick={() => setIsOpen(false)}
          >
            <Settings size={16} style={styles.icon} />
            Settings
          </Link>
          <div style={styles.divider}></div>
          <button 
            onClick={handleLogout}
            style={styles.logoutButton}
          >
            <LogOut size={16} style={styles.icon} />
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

const styles = {
  dropdownContainer: {
    position: 'relative',
    width: '100%',
  },
  profileButton: {
    width: '100%',
    padding: '10px 15px',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    borderRadius: '8px',
    textAlign: 'left',
    '&:hover': {
      backgroundColor: '#f5f5f5',
    },
  },
  profileInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  avatar: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: '#e0e0e0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#555',
  },
  profileName: {
    flex: 1,
    fontSize: '14px',
    fontWeight: 500,
    color: '#333',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  arrowDown: {
    fontSize: '12px',
    transition: 'transform 0.2s',
  },
  arrowUp: {
    fontSize: '12px',
    transform: 'rotate(180deg)',
    transition: 'transform 0.2s',
  },
  dropdownMenu: {
    position: 'absolute',
    bottom: '100%',
    left: '0',
    width: '100%',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    padding: '8px 0',
    zIndex: 1000,
    marginBottom: '10px',
  },
  dropdownItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '10px 16px',
    textDecoration: 'none',
    color: '#333',
    fontSize: '14px',
    '&:hover': {
      backgroundColor: '#f5f5f5',
    },
  },
  icon: {
    marginRight: '10px',
    color: '#666',
  },
  divider: {
    height: '1px',
    backgroundColor: '#eee',
    margin: '8px 0',
  },
  logoutButton: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    padding: '10px 16px',
    border: 'none',
    background: 'none',
    cursor: 'pointer',
    fontSize: '14px',
    color: '#e53935',
    '&:hover': {
      backgroundColor: '#ffebee',
    },
  },
};

export default ProfileDropdown;
