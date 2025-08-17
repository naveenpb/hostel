import React from 'react';

// --- STYLES ---
const bannerStyles = {
  backgroundColor: '#dc3545',
  color: 'white',
  padding: '15px',
  textAlign: 'center',
  position: 'fixed',
  top: '75px', // Positioned below the main header
  width: '100%',
  zIndex: 999,
  boxSizing: 'border-box',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
};

const closeButtonStyles = {
  background: 'none',
  border: 'none',
  color: 'white',
  fontSize: '24px',
  position: 'absolute',
  right: '20px',
  cursor: 'pointer',
  padding: '5px',
  lineHeight: '1',
};

// --- COMPONENT ---
function ImportantNoticeBanner({ notice, onClose }) {
  return (
    <div style={bannerStyles}>
      <div>
        <strong>Important Notice:</strong> {notice.title} - {notice.content}
      </div>
      <button style={closeButtonStyles} onClick={onClose} title="Dismiss">
        &times;
      </button>
    </div>
  );
}

export default ImportantNoticeBanner;