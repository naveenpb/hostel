import React, { useState, useEffect } from 'react';
import { db } from '../firebaseConfig';
import { collection, query, where, onSnapshot, orderBy, doc, deleteDoc } from 'firebase/firestore';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // 1. Import useAuth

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
const noticeCardStyles = {
  backgroundColor: 'white',
  padding: '25px',
  borderRadius: '8px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  marginBottom: '20px',
  textDecoration: 'none',
  color: 'inherit',
  display: 'block',
  position: 'relative', // Needed for the delete button
  borderLeft: '5px solid transparent',
};
const importantNoticeStyles = {
  ...noticeCardStyles,
  borderLeft: '5px solid #dc3545',
};
const noticeTitleStyles = {
  margin: '0 0 10px 0',
};
const noticeMetaStyles = {
  fontSize: '14px',
  color: '#888',
};
const deleteButtonStyles = {
  position: 'absolute',
  top: '15px',
  right: '15px',
  background: 'none',
  border: 'none',
  fontSize: '24px',
  cursor: 'pointer',
  color: '#aaa',
  padding: '5px',
  lineHeight: '1',
};


// --- COMPONENT ---
function NoticeBoardPage() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const { userData } = useAuth(); // 2. Get the user's data

  useEffect(() => {
    const q = query(
      collection(db, "posts"),
      where("category", "in", ["notice-board", "important-notice"]),
      where("status", "==", "approved"),
      orderBy("createdAt", "desc")
    );
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      setNotices(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // 3. Add the delete handler function
  const handleDeleteNotice = async (postId) => {
    if (window.confirm("Are you sure you want to permanently delete this notice?")) {
      await deleteDoc(doc(db, "posts", postId));
    }
  };

  if (loading) {
    return <div style={pageStyles}><h2>Loading Notices...</h2></div>;
  }

  return (
    <div style={pageStyles}>
      <div style={containerStyles}>
        <h1>Notice Board</h1>
        {notices.length === 0 ? (
          <p>There are no notices at the moment.</p>
        ) : (
          <div>
            {notices.map(notice => (
              <div key={notice.id} style={{position: 'relative'}}>
                <Link to={`/post/${notice.id}`} style={notice.isImportant ? importantNoticeStyles : noticeCardStyles}>
                  <h2 style={noticeTitleStyles}>{notice.title}</h2>
                  <p style={noticeMetaStyles}>
                    Posted on: {new Date(notice.createdAt?.toDate()).toLocaleDateString()}
                  </p>
                  <div dangerouslySetInnerHTML={{ __html: notice.content.substring(0, 200) + '...' }} />
                </Link>
                {/* 4. Conditionally render the delete button for the admin */}
                {userData?.role === 'admin' && (
                  <button onClick={() => handleDeleteNotice(notice.id)} style={deleteButtonStyles} title="Delete Notice">
                    &times;
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default NoticeBoardPage;