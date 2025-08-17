import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import SunEditor from 'suneditor-react';
import 'suneditor/dist/css/suneditor.min.css'; // Import SunEditor's CSS
import { useAuth } from '../context/AuthContext';
import { db } from '../firebaseConfig';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

// --- STYLES ---
const pageStyles = {
  padding: '60px 50px',
  backgroundColor: '#f9f9f9',
};
const editorContainerStyles = {
  maxWidth: '900px',
  margin: '0 auto',
  backgroundColor: 'white',
  padding: '40px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  borderRadius: '8px',
};
const titleInputStyles = {
  width: '100%',
  padding: '15px',
  fontSize: '1.5em',
  border: 'none',
  borderBottom: '2px solid #eee',
  marginBottom: '20px',
  boxSizing: 'border-box',
};
const submitButtonStyles = {
  padding: '12px 25px',
  backgroundColor: '#28a745',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
  fontWeight: 'bold',
  fontSize: '16px',
  cursor: 'pointer',
  marginTop: '20px',
};

// --- COMPONENT ---
function PostEditor() {
  const { category } = useParams();
  const { userData } = useAuth();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !content) {
      setError('Title and content cannot be empty.');
      return;
    }
    setLoading(true);
    setError('');

    try {
      await addDoc(collection(db, "posts"), {
        title: title,
        content: content,
        category: category,
        authorId: userData.uid,
        authorName: userData.name,
        createdAt: serverTimestamp(),
        status: 'pending',
      });
      navigate('/dashboard');
    } catch (err) {
      setError('Failed to submit post. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageStyles}>
      <div style={editorContainerStyles}>
        <h1 style={{ textTransform: 'capitalize' }}>Create New Post: {category.replace('-', ' ')}</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter your title here..."
            style={titleInputStyles}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <SunEditor 
            setContents={content}
            onChange={setContent}
            height="300"
            setOptions={{
              buttonList: [
                ['undo', 'redo'],
                ['font', 'fontSize', 'formatBlock'],
                ['bold', 'italic', 'underline', 'strike'],
                ['align', 'list', 'table'],
                ['link', 'image'],
                ['removeFormat']
              ]
            }}
          />
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <button type="submit" style={submitButtonStyles} disabled={loading}>
            {loading ? 'Submitting...' : 'Submit for Approval'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default PostEditor;