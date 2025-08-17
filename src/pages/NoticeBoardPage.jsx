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
const noticeCardStyles = {
  backgroundColor: 'white',
  padding: '25px',
  borderRadius: '8px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  marginBottom: '20px',
  textDecoration: 'none',
  color: 'inherit',
  display: 'block',
};
const noticeTitleStyles = {
  margin: '0 0 10px 0',
};
const noticeMetaStyles = {
  fontSize: '14px',
  color: '#888',
};

// --- COMPONENT ---
function NoticeBoardPage() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, "posts"),
      where("category", "==", "notice-board"),
      where("status", "==", "approved"),
      orderBy("createdAt", "desc")
    );
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      setNotices(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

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
              <Link to={`/post/${notice.id}`} key={notice.id} style={noticeCardStyles}>
                <h2 style={noticeTitleStyles}>{notice.title}</h2>
                <p style={noticeMetaStyles}>
                  Posted on: {new Date(notice.createdAt?.toDate()).toLocaleDateString()}
                </p>
                <div dangerouslySetInnerHTML={{ __html: notice.content.substring(0, 200) + '...' }} />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default NoticeBoardPage;