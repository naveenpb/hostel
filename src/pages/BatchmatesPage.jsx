import React, { useState, useEffect } from 'react';
import { db } from '../firebaseConfig';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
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
function BatchmatesPage() {
  const { currentUser, userData } = useAuth();
  const [batchmates, setBatchmates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Only run the query if we have the logged-in user's data, specifically their year.
    if (userData?.year) {
      const usersQuery = query(
        collection(db, "users"),
        where("status", "==", "approved"),
        where("year", "==", userData.year) // Using the 'year' field from the form
      );

      const unsubscribe = onSnapshot(usersQuery, (snapshot) => {
        const users = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        // Filter out the current user from the list
        const otherUsers = users.filter(user => user.uid !== currentUser.uid);
        setBatchmates(otherUsers);
        setLoading(false);
      });
      
      return () => unsubscribe();
    } else if (userData) {
      // Handle cases where the user might not have a 'year' field (like an admin)
      setLoading(false);
    }
  }, [userData, currentUser]);

  if (loading) {
    return <div style={pageStyles}><h2>Finding your batchmates...</h2></div>;
  }

  return (
    <div style={pageStyles}>
      <div style={containerStyles}>
        <h1>Your Batchmates ({userData.year})</h1>
        {batchmates.length === 0 ? (
          <p>No other approved users from your batch have been found.</p>
        ) : (
          <div>
            {batchmates.map(user => (
              <UserCard key={user.uid} user={user} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default BatchmatesPage;