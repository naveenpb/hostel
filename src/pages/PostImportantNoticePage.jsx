import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebaseConfig';
import { collection, addDoc, serverTimestamp, doc, getDoc } from 'firebase/firestore';

// --- STYLES ---
const pageStyles = {
  padding: '100px 50px 40px',
  backgroundColor: '#f9f9f9',
  minHeight: '100vh',
};
const formContainerStyles = {
  maxWidth: '700px',
  margin: '0 auto',
  backgroundColor: 'white',
  padding: '40px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  borderRadius: '8px',
};
const inputStyles = {
  width: '100%',
  padding: '10px',
  marginBottom: '20px',
  border: '1px solid #ccc',
  borderRadius: '4px',
  fontSize: '1em',
  boxSizing: 'border-box',
};
const textareaStyles = {
  ...inputStyles,
  height: '150px',
  resize: 'vertical',
};
const submitButtonStyles = {
  padding: '12px 25px',
  backgroundColor: '#dc3545',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
  fontWeight: 'bold',
  fontSize: '16px',
  cursor: 'pointer',
};

// --- COMPONENT ---
function PostImportantNoticePage() {
  const { currentUser } = useAuth(); // We will use currentUser instead of userData
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!currentUser) {
      setError("You must be logged in to post.");
      setLoading(false);
      return;
    }

    try {
      // FIX: Fetch the admin's name directly before posting
      const userDocRef = doc(db, "users", currentUser.uid);
      const userDoc = await getDoc(userDocRef);
      const authorName = userDoc.exists() ? userDoc.data().name : "Admin";

      await addDoc(collection(db, "posts"), {
        title: title,
        content: content,
        category: 'important-notice',
        isImportant: true,
        authorId: currentUser.uid, // Get UID from the reliable currentUser
        authorName: authorName,   // Use the name we just fetched
        createdAt: serverTimestamp(),
        status: 'approved',
      });
      navigate('/notice-board');
    } catch (err) {
      setError('Failed to post notice. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageStyles}>
      <div style={formContainerStyles}>
        <h1>Post an Important Notice</h1>
        <p style={{color: '#666'}}>This notice will appear as a banner at the top of the site for 3 days.</p>
        <form onSubmit={handleSubmit} style={{marginTop: '30px'}}>
          <input
            type="text"
            placeholder="Notice Title (max 100 characters)"
            style={inputStyles}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength="100"
            required
          />
          <textarea
            placeholder="Notice Content (max 500 characters)"
            style={textareaStyles}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            maxLength="500"
            required
          ></textarea>
          
          {error && <p style={{ color: 'red' }}>{error}</p>}
          
          <button type="submit" style={submitButtonStyles} disabled={loading}>
            {loading ? 'Publishing...' : 'Publish Important Notice'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default PostImportantNoticePage;