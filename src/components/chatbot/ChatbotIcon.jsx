import React from 'react';

// --- STYLES ---
const iconStyles = {
  position: 'fixed',
  bottom: '30px',
  right: '30px',
  width: '60px',
  height: '60px',
  backgroundColor: '#007bff',
  color: 'white',
  borderRadius: '50%',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  fontSize: '30px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
  cursor: 'pointer',
  zIndex: 1000,
};

// --- COMPONENT ---
function ChatbotIcon({ onClick }) {
  return (
    <div style={iconStyles} onClick={onClick}>
      🤖
    </div>
  );
}

export default ChatbotIcon;