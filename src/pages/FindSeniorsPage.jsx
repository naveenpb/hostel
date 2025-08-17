import React, { useState, useEffect } from 'react';
import { db } from '../firebaseConfig';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import UserCard from '../components/community/UserCard';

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

// --- COMPONENT ---
function FindSeniorsPage() {
  const { currentUser } = useAuth();
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // THIS IS THE CORRECT QUERY: It gets ALL approved users and orders them by name.
    // Notice that it does NOT have a "where('year', ...)" filter.
    const usersQuery = query(
      collection(db, "users"),
      where("status", "==", "approved"),
      orderBy("name")
    );

    const unsubscribe = onSnapshot(usersQuery, (snapshot) => {
      const users = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      const otherUsers = users.filter(user => user.uid !== currentUser.uid);
      setAllUsers(otherUsers);
      setLoading(false);
    });
    
    return () => unsubscribe();
  }, [currentUser]);

  if (loading) {
    return <div style={pageStyles}><h2>Loading Hostel Directory...</h2></div>;
  }

  return (
    <div style={pageStyles}>
      <div style={containerStyles}>
        <h1>Hostel Directory</h1>
        {allUsers.length === 0 ? (
          <p>No other approved users have been found.</p>
        ) : (
          <div>
            {allUsers.map(user => (
              <UserCard key={user.uid} user={user} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default FindSeniorsPage;