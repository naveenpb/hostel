import React from 'react';
import { Link } from 'react-router-dom'; // Import Link instead of using <a>

// --- STYLES (included for completeness) ---
const headerStyles = {
  backgroundColor: '#1c1e21',
  color: 'white',
  padding: '15px 50px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
};

const logoStyles = {
  fontSize: '1.5em',
  fontWeight: 'bold',
};

const navStyles = {
  display: 'flex',
  gap: '20px',
};

const linkStyles = {
  color: 'white',
  textDecoration: 'none',
  fontSize: '1em',
};

function Header() {
  return (
    <header style={headerStyles}>
      <div style={logoStyles}>
        {/* The logo now links back to the homepage */}
        <Link to="/" style={{ ...linkStyles, ...logoStyles }}>BCM2259</Link>
      </div>
      <nav style={navStyles}>
        <Link to="/about" style={linkStyles}>About</Link>
        <a href="https://maps.app.goo.gl/wu9DNq1Kvd4Gevb18" target="_blank" rel="noopener noreferrer" style={linkStyles}>Location</a>
        <Link to="/login" style={linkStyles}>Login</Link>
        <Link to="/signup" style={linkStyles}>SignUp</Link>
      </nav>
    </header>
  );
}

export default Header;