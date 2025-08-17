import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { db, storage } from '../firebaseConfig';
import { collection, query, where, onSnapshot, orderBy, doc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { updateProfile } from 'firebase/auth';

// --- STYLES ---
const pageStyles = {
  padding: '100px 20px 40px',
  backgroundColor: '#f0f2f5',
  minHeight: '100vh',
};
const profileLayoutStyles = {
  maxWidth: '900px',
  margin: '0 auto',
  display: 'grid',
  gridTemplateColumns: '1fr 2fr',
  gap: '30px',
};
const leftColumnStyles = {
  backgroundColor: 'white',
  padding: '30px',
  borderRadius: '8px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  textAlign: 'center',
  alignSelf: 'start',
};
const rightColumnStyles = {
  backgroundColor: 'white',
  padding: '30px',
  borderRadius: '8px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
};
const profilePicStyles = {
  width: '150px',
  height: '150px',
  borderRadius: '50%',
  backgroundColor: '#ccc',
  margin: '0 auto 20px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  fontSize: '4em',
  color: 'white',
  background: 'linear-gradient(45deg, #007bff, #0056b3)',
  cursor: 'pointer',
  overflow: 'hidden',
  position: 'relative',
  border: '4px solid white',
  boxShadow: '0 0 10px rgba(0,0,0,0.2)',
};
const editButtonStyles = {
  padding: '10px 20px',
  border: '1px solid #007bff',
  backgroundColor: 'transparent',
  color: '#007bff',
  borderRadius: '5px',
  cursor: 'pointer',
  fontWeight: 'bold',
  marginTop: '10px',
};
const postItemStyles = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '15px 0',
  borderBottom: '1px solid #eee',
};
const statusBadgeStyles = {
  padding: '5px 10px',
  borderRadius: '12px',
  color: 'white',
  fontSize: '12px',
  fontWeight: 'bold',
  textTransform: 'capitalize',
};
const inputStyles = {
  width: '100%',
  padding: '8px',
  marginTop: '5px',
  marginBottom: '15px',
  border: '1px solid #ccc',
  borderRadius: '4px',
  boxSizing: 'border-box',
};
const buttonGroupStyles = {
  display: 'flex',
  gap: '10px',
  marginTop: '20px',
  justifyContent: 'center',
};

// --- COMPONENT ---
function ProfilePage() {
  const { currentUser, userData, refreshUserData } = useAuth();
  const [myPosts, setMyPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editData, setEditData] = useState({});
  const [profilePicFile, setProfilePicFile] = useState(null);
  const [profilePicUrl, setProfilePicUrl] = useState(userData?.photoURL);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    setProfilePicUrl(userData?.photoURL);
  }, [userData]);

  useEffect(() => {
    if (!currentUser) return;
    const q = query(
      collection(db, "posts"),
      where("authorId", "==", currentUser.uid),
      orderBy("createdAt", "desc")
    );
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      setMyPosts(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoadingPosts(false);
    }, (error) => {
      console.error("Error fetching posts:", error);
      // This is where the index error will be caught.
    });
    return () => unsubscribe();
  }, [currentUser]);

  const handleEditToggle = () => {
    if (!isEditMode) {
      setEditData(userData);
      setProfilePicUrl(userData.photoURL);
      setProfilePicFile(null);
    }
    setIsEditMode(!isEditMode);
  };

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      const file = e.target.files[0];
      setProfilePicFile(file);
      setProfilePicUrl(URL.createObjectURL(file));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSave = async () => {
    if (!currentUser) return;
    setUploading(true);

    try {
      const userDocRef = doc(db, "users", currentUser.uid);
      let newPhotoURL = userData.photoURL || null;

      if (profilePicFile) {
        const storageRef = ref(storage, `profile-pictures/${currentUser.uid}`);
        await uploadBytes(storageRef, profilePicFile);
        newPhotoURL = await getDownloadURL(storageRef);
        await updateProfile(currentUser, { photoURL: newPhotoURL });
      }

      const dataToSave = { ...editData, photoURL: newPhotoURL };
      await updateDoc(userDocRef, dataToSave);

      await refreshUserData(currentUser);
      alert("Profile updated successfully!");

    } catch (error) {
      console.error("Error updating profile: ", error);
      alert("Failed to update profile.");
    } finally {
      setIsEditMode(false);
      setUploading(false);
      setProfilePicFile(null);
    }
  };

  const getStatusBadge = (status) => {
    let backgroundColor = '#6c757d';
    if (status === 'pending') backgroundColor = '#ffc107';
    if (status === 'approved') backgroundColor = '#28a745';
    return { ...statusBadgeStyles, backgroundColor };
  };

  if (!userData) return <div style={pageStyles}><h2>Loading Profile...</h2></div>;

  return (
    <div style={pageStyles}>
      <div style={profileLayoutStyles}>
        <div style={leftColumnStyles}>
          <div style={profilePicStyles} onClick={() => isEditMode && fileInputRef.current.click()}>
            {profilePicUrl ? (
              <img src={profilePicUrl} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <span>{userData.name.charAt(0).toUpperCase()}</span>
            )}
            {isEditMode && <div style={{position: 'absolute', bottom: 10, color: 'white', backgroundColor: 'rgba(0,0,0,0.5)', padding: '2px 8px', borderRadius: '5px', fontSize: '12px'}}>Change</div>}
          </div>
          <input type="file" style={{ display: 'none' }} ref={fileInputRef} onChange={handleFileChange} accept="image/*" />
          <h2>{userData.name}</h2>
          <p style={{ color: '#666' }}>{userData.course}</p>
          <p style={{ color: '#666' }}>{userData.college}</p>
          {isEditMode ? (
            <div style={buttonGroupStyles}>
              <button style={{...editButtonStyles, backgroundColor: '#28a745', color: 'white', border: 'none'}} onClick={handleSave} disabled={uploading}>{uploading ? 'Saving...' : 'Save'}</button>
              <button style={{...editButtonStyles, backgroundColor: '#6c757d', color: 'white', border: 'none'}} onClick={handleEditToggle}>Cancel</button>
            </div>
          ) : (
            <button style={editButtonStyles} onClick={handleEditToggle}>Edit Profile</button>
          )}
        </div>
        <div style={rightColumnStyles}>
          <h3>About</h3>
          {isEditMode ? <textarea name="bio" value={editData.bio || ''} onChange={handleChange} style={{...inputStyles, height: '100px', width: '100%'}} placeholder="Tell us about yourself..." /> : <p>{userData.bio || 'No bio provided.'}</p>}
          <hr style={{ margin: '20px 0' }} />
          <h3>Details</h3>
          {isEditMode ? (
            <>
              <label>Phone:</label><input type="text" name="phone" value={editData.phone || ''} onChange={handleChange} style={inputStyles} />
              <label>Hometown:</label><input type="text" name="hometown" value={editData.hometown || ''} onChange={handleChange} style={inputStyles} />
              <label>Working At:</label><input type="text" name="workingAt" value={editData.workingAt || ''} onChange={handleChange} style={inputStyles} />
            </>
          ) : (
            <>
              <p><strong>Email:</strong> {userData.email}</p>
              <p><strong>Phone:</strong> {userData.phone}</p>
              <p><strong>Hometown:</strong> {userData.hometown}</p>
              <p><strong>Working At:</strong> {userData.workingAt || 'Not specified'}</p>
            </>
          )}
          <hr style={{ margin: '30px 0' }} />
          <h2>My Posts</h2>
          {loadingPosts ? <p>Loading your posts...</p> : myPosts.length === 0 ? <p>You haven't submitted any posts yet.</p> : (
            <div>
              {myPosts.map(post => (
                <div key={post.id} style={postItemStyles}>
                  <span>{post.title}</span>
                  <span style={getStatusBadge(post.status)}>{post.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;