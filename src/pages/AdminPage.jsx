import React, { useState, useEffect } from 'react';
import { db } from '../firebaseConfig';
import { collection, query, where, onSnapshot, doc, updateDoc, deleteDoc } from 'firebase/firestore';

// --- STYLES ---
const pageStyles = {
  padding: '100px 50px 40px',
  minHeight: '100vh',
  backgroundColor: '#f9f9f9',
};
const sectionStyles = {
  marginBottom: '50px',
};
const tableStyles = {
  width: '100%',
  borderCollapse: 'collapse',
  boxShadow: '0 2px 15px rgba(0,0,0,0.1)',
  backgroundColor: 'white',
};
const thStyles = {
  backgroundColor: '#343a40',
  color: 'white',
  padding: '12px 15px',
  textAlign: 'left',
};
const tdStyles = {
  padding: '12px 15px',
  borderBottom: '1px solid #ddd',
};
const buttonStyles = {
  padding: '8px 16px',
  margin: '0 5px',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
  color: 'white',
  fontSize: '14px',
};

// --- COMPONENT ---
function AdminPage() {
  const [pendingUsers, setPendingUsers] = useState([]);
  const [pendingPosts, setPendingPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const usersQuery = query(collection(db, "users"), where("status", "==", "pending"));
    const unsubscribeUsers = onSnapshot(usersQuery, (snapshot) => {
      setPendingUsers(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsubscribeUsers();
  }, []);

  useEffect(() => {
    const postsQuery = query(collection(db, "posts"), where("status", "==", "pending"));
    const unsubscribePosts = onSnapshot(postsQuery, (snapshot) => {
      setPendingPosts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsubscribePosts();
  }, []);

  const handleApproveUser = async (userId) => {
    const userDocRef = doc(db, "users", userId);
    await updateDoc(userDocRef, { status: "approved" });
  };

  const handleRejectUser = async (userId) => {
    if (window.confirm("Are you sure you want to reject this user? Their data will be deleted.")) {
      const userDocRef = doc(db, "users", userId);
      await deleteDoc(userDocRef);
    }
  };
  
  const handleApprovePost = async (postId) => {
    const postDocRef = doc(db, "posts", postId);
    await updateDoc(postDocRef, { status: "approved" });
  };
  
  const handleRejectPost = async (postId) => {
    const postDocRef = doc(db, "posts", postId);
    await deleteDoc(postDocRef);
  };

  if (loading && pendingUsers.length === 0 && pendingPosts.length === 0) {
    return <div style={pageStyles}><h2>Loading Approvals...</h2></div>;
  }

  return (
    <div style={pageStyles}>
      <h1>Admin Dashboard</h1>

      <section style={sectionStyles}>
        <h2>Pending Student Approvals</h2>
        {pendingUsers.length === 0 ? <p>No pending students found.</p> : (
          <table style={tableStyles}>
            <thead><tr><th style={thStyles}>Name</th><th style={thStyles}>Email</th><th style={thStyles}>Actions</th></tr></thead>
            <tbody>
              {pendingUsers.map(user => (
                <tr key={user.id}>
                  <td style={tdStyles}>{user.name}</td>
                  <td style={tdStyles}>{user.email}</td>
                  <td style={tdStyles}>
                    <button style={{...buttonStyles, backgroundColor: '#28a745'}} onClick={() => handleApproveUser(user.id)}>Approve</button>
                    <button style={{...buttonStyles, backgroundColor: '#dc3545'}} onClick={() => handleRejectUser(user.id)}>Reject</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section style={sectionStyles}>
        <h2>Pending Post Approvals</h2>
        {pendingPosts.length === 0 ? <p>No pending posts found.</p> : (
          <table style={tableStyles}>
            <thead><tr><th style={thStyles}>Title</th><th style={thStyles}>Author</th><th style={thStyles}>Category</th><th style={thStyles}>Actions</th></tr></thead>
            <tbody>
              {pendingPosts.map(post => (
                <tr key={post.id}>
                  <td style={tdStyles}>{post.title}</td>
                  <td style={tdStyles}>{post.authorName}</td>
                  <td style={tdStyles}>{post.category}</td>
                  <td style={tdStyles}>
                    <button style={{...buttonStyles, backgroundColor: '#28a745'}} onClick={() => handleApprovePost(post.id)}>Approve</button>
                    <button style={{...buttonStyles, backgroundColor: '#dc3545'}} onClick={() => handleRejectPost(post.id)}>Reject</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

export default AdminPage;