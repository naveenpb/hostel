import React from 'react';
import { Link } from 'react-router-dom';

// --- STYLES ---
const cardStyles = {
  display: 'flex',
  alignItems: 'center',
  backgroundColor: 'white',
  padding: '20px',
  borderRadius: '8px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  marginBottom: '15px',
  textDecoration: 'none',
  color: 'inherit',
};

const picStyles = {
  width: '60px',
  height: '60px',
  borderRadius: '50%',
  backgroundColor: '#007bff',
  color: 'white',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  fontWeight: 'bold',
  fontSize: '1.8em',
  marginRight: '20px',
  overflow: 'hidden',
};

const infoStyles = {
  display: 'flex',
  flexDirection: 'column',
};

const nameStyles = {
  margin: 0,
  fontSize: '1.2em',
  fontWeight: 'bold',
};

const detailStyles = {
  margin: '2px 0 0 0',
  color: '#666',
  fontSize: '0.9em',
};

// --- COMPONENT ---
function UserCard({ user }) {
  return (
    // We'll make this link functional later when we build the public profile view
    <Link to={`/user/${user.uid}`} style={cardStyles}>
      <div style={picStyles}>
        {user.photoURL ? (
          <img src={user.photoURL} alt={user.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <span>{user.name ? user.name.charAt(0).toUpperCase() : '?'}</span>
        )}
      </div>
      <div style={infoStyles}>
        <h3 style={nameStyles}>{user.name}</h3>
        <p style={detailStyles}>{user.course}</p>
        <p style={detailStyles}>{user.hometown}</p>
      </div>
    </Link>
  );
}

export default UserCard;