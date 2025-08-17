import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { db } from '../firebaseConfig';
import { doc, getDoc } from 'firebase/firestore';

// --- STYLES (Similar to our own Profile Page) ---
const pageStyles = {
  padding: '100px 20px 40px',
  backgroundColor: '#f0f2f5',
  minHeight: '100vh',
};
const profileLayoutStyles = {
  maxWidth: '800px',
  margin: '0 auto',
  display: 'grid',
  gridTemplateColumns: '1fr', // Single column for public view
  gap: '30px',
};
const profileCardStyles = {
  backgroundColor: 'white',
  padding: '30px',
  borderRadius: '8px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
};
const profileHeaderStyles = {
  display: 'flex',
  alignItems: 'center',
  marginBottom: '20px',
};
const profilePicStyles = {
  width: '100px',
  height: '100px',
  borderRadius: '50%',
  marginRight: '20px',
  backgroundColor: '#007bff',
  color: 'white',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  fontSize: '3em',
  overflow: 'hidden',
};

// --- COMPONENT ---
function ViewUserProfilePage() {
  const { userId } = useParams(); // Get the user ID from the URL
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const userDocRef = doc(db, "users", userId);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          setUserProfile(userDoc.data());
        } else {
          setError("User not found.");
        }
      } catch (err) {
        setError("Failed to load user profile.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchUserProfile();
    }
  }, [userId]);

  if (loading) {
    return <div style={pageStyles}><h2>Loading Profile...</h2></div>;
  }

  if (error) {
    return <div style={pageStyles}><h2>{error}</h2></div>;
  }

  return (
    <div style={pageStyles}>
      {userProfile && (
        <div style={profileLayoutStyles}>
          <div style={profileCardStyles}>
            <div style={profileHeaderStyles}>
              <div style={profilePicStyles}>
                {userProfile.photoURL ? (
                  <img src={userProfile.photoURL} alt={userProfile.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <span>{userProfile.name ? userProfile.name.charAt(0).toUpperCase() : '?'}</span>
                )}
              </div>
              <div>
                <h1 style={{ margin: 0 }}>{userProfile.name}</h1>
                <p style={{ margin: '5px 0 0 0', color: '#666' }}>{userProfile.course} - {userProfile.year}</p>
              </div>
            </div>
            
            <hr style={{ margin: '20px 0' }} />

            <h3>About</h3>
            <p>{userProfile.bio || 'No bio provided.'}</p>
            
            <hr style={{ margin: '20px 0' }} />

            <h3>Details</h3>
            <p><strong>College:</strong> {userProfile.college}</p>
            <p><strong>Hometown:</strong> {userProfile.hometown}</p>
            <p><strong>Working At:</strong> {userProfile.workingAt || 'Not specified'}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default ViewUserProfilePage;