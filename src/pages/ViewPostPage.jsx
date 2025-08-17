import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { db } from '../firebaseConfig';
import { doc, getDoc } from 'firebase/firestore';

// --- STYLES ---
const pageStyles = {
  padding: '100px 50px 40px',
  backgroundColor: '#f9f9f9',
  minHeight: '100vh',
};
const postContainerStyles = {
  maxWidth: '800px',
  margin: '0 auto',
  backgroundColor: 'white',
  padding: '40px',
  borderRadius: '8px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
};
const postTitleStyles = {
  margin: '0 0 10px 0',
  fontSize: '2.5em',
};
const postMetaStyles = {
  fontSize: '14px',
  color: '#888',
  marginBottom: '30px',
  borderBottom: '1px solid #eee',
  paddingBottom: '20px',
};
const postContentStyles = {
  lineHeight: '1.7',
  fontSize: '1.1em',
};

// --- COMPONENT ---
function ViewPostPage() {
  const { postId } = useParams(); // Get the post ID from the URL
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const docRef = doc(db, "posts", postId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setPost({ id: docSnap.id, ...docSnap.data() });
        } else {
          setError("This post does not exist.");
        }
      } catch (err) {
        setError("Failed to load the post.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [postId]); // Rerun this effect if the postId changes

  if (loading) {
    return <div style={pageStyles}><h2>Loading Post...</h2></div>;
  }
  
  if (error) {
    return <div style={pageStyles}><h2>{error}</h2></div>;
  }

  return (
    <div style={pageStyles}>
      {post && (
        <div style={postContainerStyles}>
          <h1 style={postTitleStyles}>{post.title}</h1>
          <p style={postMetaStyles}>
            Posted by: {post.authorName} on {new Date(post.createdAt?.toDate()).toLocaleDateString()}
          </p>
          {/* This safely renders the HTML content from the rich text editor */}
          <div style={postContentStyles} dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>
      )}
    </div>
  );
}

export default ViewPostPage;