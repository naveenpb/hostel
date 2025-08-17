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
const eventCardStyles = {
  backgroundColor: 'white',
  padding: '25px',
  borderRadius: '8px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  marginBottom: '20px',
  textDecoration: 'none',
  color: 'inherit',
  display: 'block',
};
const eventTitleStyles = {
  margin: '0 0 10px 0',
};
const eventMetaStyles = {
  fontSize: '14px',
  color: '#888',
};

// --- COMPONENT ---
function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, "posts"),
      where("category", "==", "event"),
      where("status", "==", "approved"),
      orderBy("createdAt", "desc")
    );
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      setEvents(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return <div style={pageStyles}><h2>Loading Events...</h2></div>;
  }

  return (
    <div style={pageStyles}>
      <div style={containerStyles}>
        <h1>Events</h1>
        {events.length === 0 ? (
          <p>There are no upcoming events at the moment.</p>
        ) : (
          <div>
            {events.map(event => (
              <Link to={`/post/${event.id}`} key={event.id} style={eventCardStyles}>
                <h2 style={eventTitleStyles}>{event.title}</h2>
                <p style={eventMetaStyles}>
                  Posted by: {event.authorName} on {new Date(event.createdAt?.toDate()).toLocaleDateString()}
                </p>
                <div dangerouslySetInnerHTML={{ __html: event.content.substring(0, 200) + '...' }} />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default EventsPage;