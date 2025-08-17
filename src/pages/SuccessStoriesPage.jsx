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
const storyCardStyles = {
  backgroundColor: 'white',
  padding: '25px',
  borderRadius: '8px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  marginBottom: '20px',
  textDecoration: 'none',
  color: 'inherit',
  display: 'block',
};
const storyTitleStyles = {
  margin: '0 0 10px 0',
};
const storyMetaStyles = {
  fontSize: '14px',
  color: '#888',
};

// --- COMPONENT ---
function SuccessStoriesPage() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This query fetches all approved posts with the 'success-story' category
    const q = query(
      collection(db, "posts"),
      where("category", "==", "success-story"),
      where("status", "==", "approved"),
      orderBy("createdAt", "desc")
    );
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      setStories(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return <div style={pageStyles}><h2>Loading Success Stories...</h2></div>;
  }

  return (
    <div style={pageStyles}>
      <div style={containerStyles}>
        <h1>Success Stories</h1>
        {stories.length === 0 ? (
          <p>No success stories have been shared yet.</p>
        ) : (
          <div>
            {stories.map(story => (
              <Link to={`/post/${story.id}`} key={story.id} style={storyCardStyles}>
                <h2 style={storyTitleStyles}>{story.title}</h2>
                <p style={storyMetaStyles}>
                  Shared by: {story.authorName} on {new Date(story.createdAt?.toDate()).toLocaleDateString()}
                </p>
                <div dangerouslySetInnerHTML={{ __html: story.content.substring(0, 200) + '...' }} />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default SuccessStoriesPage;