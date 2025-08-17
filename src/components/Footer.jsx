import React from 'react';

const footerStyles = {
  backgroundColor: '#1c1e21',
  color: '#ccc',
  textAlign: 'center',
  padding: '20px 0',
  position: 'fixed', // This makes it stick to the bottom
  left: '0',
  bottom: '0',
  width: '100%',
};

function Footer() {
  // We use the current year dynamically and add your start year
  const currentYear = new Date().getFullYear();
  return (
    <footer style={footerStyles}>
      <p>&copy; {currentYear > 2025 ? `2025 - ${currentYear}` : '2025'} BCM 2259. All Rights Reserved.</p>
    </footer>
  );
}

export default Footer;