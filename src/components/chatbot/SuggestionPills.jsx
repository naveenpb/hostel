import React from 'react';

// --- STYLES ---
const containerStyles = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
  padding: '10px 15px',
};

const pillStyles = {
  backgroundColor: '#e9f7ff',
  color: '#007bff',
  border: '1px solid #007bff',
  borderRadius: '15px',
  padding: '6px 12px',
  fontSize: '12px',
  cursor: 'pointer',
};

// --- COMPONENT ---
function SuggestionPills({ suggestions, onPillClick }) {
  return (
    <div style={containerStyles}>
      {suggestions.map((suggestion, index) => (
        <button key={index} style={pillStyles} onClick={() => onPillClick(suggestion)}>
          {suggestion}
        </button>
      ))}
    </div>
  );
}

export default SuggestionPills;