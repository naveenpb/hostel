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
const materialCardStyles = {
  backgroundColor: 'white',
  padding: '25px',
  borderRadius: '8px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  marginBottom: '20px',
  textDecoration: 'none',
  color: 'inherit',
  display: 'block',
};
const materialTitleStyles = {
  margin: '0 0 10px 0',
};
const materialMetaStyles = {
  fontSize: '14px',
  color: '#888',
};

// --- COMPONENT ---
function StudyMaterialsPage() {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This query fetches all approved posts with a category starting with 'study-'
    const q = query(
      collection(db, "posts"),
      where("category", ">=", "study-"),
      where("category", "<=", "study-~"),
      where("status", "==", "approved"),
      orderBy("category"),
      orderBy("createdAt", "desc")
    );
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      setMaterials(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return <div style={pageStyles}><h2>Loading Study Materials...</h2></div>;
  }

  return (
    <div style={pageStyles}>
      <div style={containerStyles}>
        <h1>Study Materials</h1>
        {materials.length === 0 ? (
          <p>There are no study materials posted at the moment.</p>
        ) : (
          <div>
            {materials.map(material => (
              <Link to={`/post/${material.id}`} key={material.id} style={materialCardStyles}>
                <h2 style={materialTitleStyles}>{material.title}</h2>
                <p style={materialMetaStyles}>
                  Category: {material.category.replace('study-', '').toUpperCase()} | Posted by: {material.authorName} on {new Date(material.createdAt?.toDate()).toLocaleDateString()}
                </p>
                <div dangerouslySetInnerHTML={{ __html: material.content.substring(0, 200) + '...' }} />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default StudyMaterialsPage;