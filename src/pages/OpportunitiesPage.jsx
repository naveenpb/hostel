import React, { useState, useEffect } from 'react';
import { db } from '../firebaseConfig';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { Link } from 'react-router-dom';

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
const opportunityCardStyles = {
  backgroundColor: 'white',
  padding: '25px',
  borderRadius: '8px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  marginBottom: '20px',
  textDecoration: 'none',
  color: 'inherit',
  display: 'block',
};
const opportunityTitleStyles = {
  margin: '0 0 10px 0',
};
const opportunityMetaStyles = {
  fontSize: '14px',
  color: '#888',
};

// --- COMPONENT ---
function OpportunitiesPage() {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This query fetches all approved posts with the 'opportunity' category
    const q = query(
      collection(db, "posts"),
      where("category", "==", "opportunity"),
      where("status", "==", "approved"),
      orderBy("createdAt", "desc")
    );
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      setOpportunities(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return <div style={pageStyles}><h2>Loading Opportunities...</h2></div>;
  }

  return (
    <div style={pageStyles}>
      <div style={containerStyles}>
        <h1>Opportunities</h1>
        {opportunities.length === 0 ? (
          <p>There are no opportunities posted at the moment.</p>
        ) : (
          <div>
            {opportunities.map(opportunity => (
              <Link to={`/post/${opportunity.id}`} key={opportunity.id} style={opportunityCardStyles}>
                <h2 style={opportunityTitleStyles}>{opportunity.title}</h2>
                <p style={opportunityMetaStyles}>
                  Posted by: {opportunity.authorName} on {new Date(opportunity.createdAt?.toDate()).toLocaleDateString()}
                </p>
                <div dangerouslySetInnerHTML={{ __html: opportunity.content.substring(0, 200) + '...' }} />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default OpportunitiesPage;