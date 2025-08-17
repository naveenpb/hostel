import React from 'react';

// --- STYLES ---
const overlayStyles = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.7)',
  zIndex: 1000,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
};

const modalStyles = {
  backgroundColor: 'white',
  padding: '30px',
  borderRadius: '8px',
  position: 'relative',
  width: '90%',
  maxWidth: '600px',
};

const closeButtonStyles = {
  position: 'absolute',
  top: '15px',
  right: '15px',
  background: 'none',
  border: 'none',
  fontSize: '24px',
  cursor: 'pointer',
};

// --- COMPONENT ---
function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div style={overlayStyles} onClick={onClose}>
      <div style={modalStyles} onClick={e => e.stopPropagation()}>
        <button style={closeButtonStyles} onClick={onClose}>&times;</button>
        {children}
      </div>
    </div>
  );
}

export default Modal;