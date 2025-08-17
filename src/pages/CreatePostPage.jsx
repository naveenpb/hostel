import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// --- STYLES ---
const pageStyles = {
  padding: '100px 50px 40px',
  backgroundColor: '#f9f9f9',
  minHeight: '100vh',
};
const containerStyles = {
  maxWidth: '900px',
  margin: '0 auto',
};
const gridStyles = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
  gap: '20px',
};
const cardStyles = {
  backgroundColor: 'white',
  padding: '25px',
  borderRadius: '8px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  textDecoration: 'none',
  color: 'inherit',
  fontWeight: 'bold',
  textAlign: 'center',
  cursor: 'pointer',
  transition: 'transform 0.2s, box-shadow 0.2s',
};
const subCardStyles = {
  ...cardStyles,
  backgroundColor: '#e9f7ff',
  marginTop: '15px',
};

// --- COMPONENT ---
function CreatePostPage() {
  const [showStudyOptions, setShowStudyOptions] = useState(false);
  const { userData } = useAuth();

  const studyBranches = [
    { name: 'Engineering (CSE)', category: 'study-cse' },
    { name: 'Engineering (ISE)', category: 'study-ise' },
    { name: 'Engineering (Mech)', category: 'study-mech' },
    { name: 'Nursing', category: 'study-nursing' },
  ];

  return (
    <div style={pageStyles}>
      <div style={containerStyles}>
        <h1 style={{ marginBottom: '40px' }}>Create a New Post</h1>
        <div style={gridStyles}>
          
          {userData?.role === 'admin' && (
            <Link to="/post-editor/notice-board" style={{...cardStyles, backgroundColor: '#ffc107'}}>
              📢 Post a Notice
            </Link>
          )}

          <div style={cardStyles} onClick={() => setShowStudyOptions(!showStudyOptions)}>
            📚 Post a Study Material
          </div>

          <Link to="/post-editor/opportunity" style={cardStyles}>💼 Post an Opportunity</Link>
          <Link to="/post-editor/event" style={cardStyles}>🎉 Post an Event</Link>
          <Link to="/post-editor/success-story" style={cardStyles}>🌟 Post a Success Story</Link>
          <Link to="/post-editor/competitive-material" style={cardStyles}>🏆 Post Competitive Material</Link>
          <Link to="/post-editor/textbook" style={cardStyles}>📖 Upload a Textbook</Link>
          
        </div>

        {showStudyOptions && (
          <div style={{ marginTop: '30px' }}>
            <h3>Select a Branch for Study Material:</h3>
            <div style={gridStyles}>
              {studyBranches.map(branch => (
                <Link key={branch.category} to={`/post-editor/${branch.category}`} style={subCardStyles}>
                  {branch.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CreatePostPage;