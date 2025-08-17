import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import ContentSection from '../components/dashboard/ContentSection';
import { db } from '../firebaseConfig';
import { collection, query, where, onSnapshot, orderBy, limit } from 'firebase/firestore';

// --- STYLES (Same as before) ---
const pageStyles = {
  padding: '100px 50px 40px',
  minHeight: 'calc(100vh - 160px)',
  backgroundColor: '#f9f9f9',
};
const dashboardContainerStyles = {
  padding: '40px',
  backgroundColor: 'white',
  borderRadius: '8px',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
  maxWidth: '1100px',
  margin: '0 auto',
};
const createPostButtonStyles = {
  display: 'inline-block',
  padding: '12px 25px',
  backgroundColor: '#28a745',
  color: 'white',
  textDecoration: 'none',
  borderRadius: '5px',
  fontWeight: 'bold',
  fontSize: '16px',
  marginBottom: '40px',
};

// --- COMPONENT ---
function DashboardPage() {
  const { userData } = useAuth();
  
  // Create separate state for each content category
  const [textbooks, setTextbooks] = useState([]);
  const [competitive, setCompetitive] = useState([]);
  const [placements, setPlacements] = useState([]);
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const categories = {
      setTextbooks: 'textbook',
      setCompetitive: 'competitive-material',
      setPlacements: 'opportunity', // Assuming placements are a type of opportunity
      setStories: 'success-story',
    };

    const unsubscribes = Object.entries(categories).map(([setter, categoryName]) => {
      const q = query(
        collection(db, "posts"),
        where('category', '==', categoryName),
        where('status', '==', 'approved'), // Only get approved posts
        orderBy('createdAt', 'desc'), // Get the newest first
        limit(9) // Limit to 9 posts
      );

      return onSnapshot(q, (querySnapshot) => {
        const items = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        // Use the setter function name to update the correct state
        eval(`${setter}(items)`);
      });
    });
    
    setLoading(false);

    // Cleanup all listeners on unmount
    return () => unsubscribes.forEach(unsub => unsub());
  }, []);


  if (!userData || loading) {
    return <div style={pageStyles}><h2>Loading Dashboard...</h2></div>;
  }

  return (
    <div style={pageStyles}>
      <div style={dashboardContainerStyles}>
        <h1>Welcome, {userData.name}!</h1>
        
        <Link to="/create-post" style={createPostButtonStyles}>
          + Create a Post
        </Link>
        
        <ContentSection title="Text Books" items={textbooks} />
        <ContentSection title="Competitive Books" items={competitive} />
        <ContentSection title="Placements" items={placements} />
        <ContentSection title="Success Stories" items={stories} />
        
      </div>
    </div>
  );
}

export default DashboardPage;