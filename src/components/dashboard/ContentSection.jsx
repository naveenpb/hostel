// src/components/dashboard/ContentSection.jsx
import React from 'react';
import ContentCard from './ContentCard';

const sectionStyles = {
  marginBottom: '50px',
};

const gridStyles = {
  display: 'flex',
  gap: '20px',
  overflowX: 'auto', // Allows horizontal scrolling if more than 3 cards
  paddingBottom: '15px',
};

function ContentSection({ title, items = [] }) {
  // Show only the latest 9 items as requested
  const displayedItems = items.slice(0, 9);

  return (
    <section style={sectionStyles}>
      <h2 style={{ borderBottom: '2px solid #007bff', paddingBottom: '10px', marginBottom: '20px' }}>{title}</h2>
      <div style={gridStyles}>
        {displayedItems.map(item => (
          <ContentCard key={item.id} title={item.title} imageUrl={item.imageUrl} link={item.link} />
        ))}
      </div>
    </section>
  );
}

export default ContentSection;