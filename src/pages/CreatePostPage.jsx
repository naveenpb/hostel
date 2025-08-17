import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebaseConfig';
import { collection, getDocs } from 'firebase/firestore';

// --- STYLES (Same as before) ---
const pageStyles = {
  padding: '100px 50px 40px',
  backgroundColor: '#f9f9f9',
  minHeight: '100vh',
};
const containerStyles = {
  maxWidth: '900px',
  margin: '0 auto',
};
const gridStyles = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
  gap: '20px',
};
const cardStyles = {
  backgroundColor: 'white',
  padding: '25px',
  borderRadius: '8px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  textDecoration: 'none',
  color: 'inherit',
  fontWeight: 'bold',
  textAlign: 'center',
  cursor: 'pointer',
  transition: 'transform 0.2s, box-shadow 0.2s',
};
const subCardStyles = {
  ...cardStyles,
  backgroundColor: '#e9f7ff',
  marginTop: '15px',
};

// --- COMPONENT ---
function CreatePostPage() {
  const [showStudyOptions, setShowStudyOptions] = useState(false);
  const [dynamicCourses, setDynamicCourses] = useState([]);
  const { userData } = useAuth();

  // This effect runs once to fetch all unique courses from the user list
  useEffect(() => {
    const fetchCourses = async () => {
      const usersSnapshot = await getDocs(collection(db, "users"));
      const coursesSet = new Set(); // Use a Set to automatically handle uniqueness
      
      usersSnapshot.forEach((doc) => {
        const user = doc.data();
        if (user.course) {
          // We create a unique key and a display name for each course
          const courseKey = `study-${user.course.toLowerCase().replace(/ /g, '-')}`;
          const displayName = user.course;
          coursesSet.add(JSON.stringify({ name: displayName, category: courseKey }));
        }
      });
      
      setDynamicCourses(Array.from(coursesSet).map(item => JSON.parse(item)));
    };

    fetchCourses();
  }, []);

  return (
    <div style={pageStyles}>
      <div style={containerStyles}>
        <h1 style={{ marginBottom: '40px' }}>Create a New Post</h1>
        <div style={gridStyles}>
          
          {userData?.role === 'admin' && (
            <>
              <Link to="/post-important-notice" style={{...cardStyles, backgroundColor: '#dc3545', color: 'white'}}>
                🚨 Post an Important Notice
              </Link>
              <Link to="/post-editor/notice-board" style={{...cardStyles, backgroundColor: '#ffc107'}}>
                📢 Post a Notice
              </Link>
            </>
          )}

          <div style={cardStyles} onClick={() => setShowStudyOptions(!showStudyOptions)}>
            📚 Post a Study Material
          </div>

          <Link to="/post-editor/opportunity" style={cardStyles}>💼 Post an Opportunity</Link>
          <Link to="/post-editor/event" style={cardStyles}>🎉 Post an Event</Link>
          <Link to="/post-editor/success-story" style={cardStyles}>🌟 Post a Success Story</Link>
          <Link to="/post-editor/competitive-material" style={cardStyles}>🏆 Post Competitive Material</Link>
          <Link to="/post-editor/textbook" style={cardStyles}>📖 Upload a Textbook</Link>
          
        </div>

        {showStudyOptions && (
          <div style={{ marginTop: '30px' }}>
            <h3>Select a Course for Study Material:</h3>
            <div style={gridStyles}>
              {dynamicCourses.length > 0 ? (
                dynamicCourses.map(course => (
                  <Link key={course.category} to={`/post-editor/${course.category}`} style={subCardStyles}>
                    {course.name}
                  </Link>
                ))
              ) : (
                <p>No courses found based on registered users.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CreatePostPage;