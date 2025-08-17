// src/components/dashboard/ContentCard.jsx
import React from 'react';

const cardStyles = {
  border: '1px solid #ddd',
  borderRadius: '8px',
  overflow: 'hidden',
  boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  backgroundColor: 'white',
  width: '300px', // Fixed width for each card
  textDecoration: 'none',
  color: 'inherit',
  display: 'block',
};

const imageContainerStyles = {
  width: '100%',
  height: '180px',
  backgroundColor: '#eee',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
};

const imageStyles = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
};

const contentStyles = {
  padding: '15px',
};

function ContentCard({ title, imageUrl, link }) {
  return (
    <a href={link} style={cardStyles}>
      <div style={imageContainerStyles}>
        <img src={imageUrl || 'https://via.placeholder.com/300x180'} alt={title} style={imageStyles} />
      </div>
      <div style={contentStyles}>
        <h3 style={{ margin: '0 0 10px 0' }}>{title}</h3>
      </div>
    </a>
  );
}

export default ContentCard;