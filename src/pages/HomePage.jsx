import React from 'react';
// Import the background image from the assets folder
import backgroundImage from '../assets/hero-background.jpg';

// --- STYLES ---
const heroSectionStyles = {
  // Use the imported image as the background
  backgroundImage: `url(${backgroundImage})`,
  height: '100vh', // Full screen height
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  textAlign: 'center',
  color: 'white',
};

const heroContentStyles = {
  backgroundColor: 'rgba(0, 0, 0, 0.5)', // Dark overlay for readability
  padding: '40px',
  borderRadius: '10px',
};

const mainTextStyle = {
  fontSize: '3.5em',
  margin: '0 0 10px 0',
  textShadow: '2px 2px 8px rgba(0,0,0,0.7)',
};

const subTextStyle = {
  fontSize: '1.2em',
  marginBottom: '30px',
};

const buttonContainerStyles = {
  display: 'flex',
  gap: '20px',
  justifyContent: 'center',
};

const buttonStyles = {
  padding: '15px 30px',
  fontSize: '1em',
  color: 'white',
  backgroundColor: '#1877f2',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
  textDecoration: 'none',
};


function HomePage() {
  return (
    <main style={heroSectionStyles}>
      <div style={heroContentStyles}>
        <h1 style={mainTextStyle}>BCM Hostel 2259</h1>
        <p style={subTextStyle}>Your home away from home.</p>
        <div style={buttonContainerStyles}>
          <a href="#" style={buttonStyles}>Login</a>
          <a href="#" style={buttonStyles}>SignUp</a>
        </div>
      </div>
    </main>
  );
}

export default HomePage;