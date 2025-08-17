import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { auth } from '../firebaseConfig';
import { signOut } from 'firebase/auth';

// --- STYLES ---
const headerStyles = {
  backgroundColor: '#ffffff',
  color: '#333',
  padding: '10px 50px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  flexWrap: 'wrap',
  gap: '20px',
  position: 'fixed',
  top: 0,
  width: '100%',
  boxSizing: 'border-box',
  zIndex: 1000,
};

const logoStyles = {
  fontSize: '1.5em',
  fontWeight: 'bold',
  color: '#333',
  textDecoration: 'none',
};

const navStyles = {
  display: 'flex',
  gap: '15px',
  alignItems: 'center',
  flexWrap: 'wrap',
};

const linkStyles = {
  color: '#555',
  textDecoration: 'none',
  fontSize: '0.9em',
  fontWeight: '500',
  padding: '8px 12px',
  borderRadius: '5px',
  transition: 'background-color 0.3s ease',
};

const profileIconStyles = {
  width: '40px',
  height: '40px',
  borderRadius: '50%',
  backgroundColor: '#007bff',
  color: 'white',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  fontWeight: 'bold',
  fontSize: '1.2em',
  cursor: 'pointer',
  textDecoration: 'none',
  overflow: 'hidden',
};

// --- COMPONENT ---
function LoggedInHeader() {
  const { userData } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error("Error logging out: ", error);
    }
  };

  return (
    <header style={headerStyles}>
      <Link to="/dashboard" style={logoStyles}>BCM2259</Link>
      <nav style={navStyles}>
        <Link to="/notice-board" style={linkStyles}>Notice Board</Link>
        <Link to="/events" style={linkStyles}>Events</Link>
        <Link to="/batchmates" style={linkStyles}>Batchmates</Link>
        <Link to="/find-seniors" style={linkStyles}>Find Seniors</Link>
        <Link to="/help" style={linkStyles}>Help</Link>
        <Link to="/opportunities" style={linkStyles}>Opportunities</Link>
        <Link to="/study-materials" style={linkStyles}>Study Materials</Link>
        <Link to="/success-stories" style={linkStyles}>Success Stories</Link>
        <Link to="/nie-realm" style={linkStyles}>NIE REALM</Link>
        
        {userData?.role === 'admin' && (
          <Link to="/admin" style={{...linkStyles, backgroundColor: '#28a745', color: 'white'}}>Approval</Link>
        )}
        
        <button onClick={handleLogout} style={{...linkStyles, backgroundColor: '#dc3545', color: 'white', border: 'none', cursor: 'pointer'}}>Logout</button>
        
        <Link to="/profile" style={profileIconStyles}>
          {userData?.photoURL ? (
            <img src={userData.photoURL} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <span>{userData?.name ? userData.name.charAt(0).toUpperCase() : '?'}</span>
          )}
        </Link>
      </nav>
    </header>
  );
}

export default LoggedInHeader;