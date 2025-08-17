import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // Import Link
import { auth, db } from '../firebaseConfig';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

// --- STYLES (Same as before) ---
const pageContainerStyles = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '100px 0',
  minHeight: 'calc(100vh - 160px)',
  backgroundColor: '#f0f2f5',
};

const formContainerStyles = {
  padding: '40px',
  backgroundColor: 'white',
  borderRadius: '8px',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
  width: '100%',
  maxWidth: '400px',
  textAlign: 'center',
};

const inputStyles = {
  width: '100%',
  padding: '12px',
  margin: '8px 0 16px 0',
  borderRadius: '6px',
  border: '1px solid #dddfe2',
  fontSize: '16px',
  boxSizing: 'border-box',
};

const buttonStyles = {
  width: '100%',
  padding: '14px',
  margin: '16px 0',
  borderRadius: '6px',
  border: 'none',
  backgroundColor: '#1877f2',
  color: 'white',
  fontSize: '18px',
  fontWeight: 'bold',
  cursor: 'pointer',
};


function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      const userDocRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userDocRef);

      if (userDoc.exists() && userDoc.data().status === 'approved') {
        navigate('/dashboard');
      } else {
        setError('Your account is pending approval or does not exist.');
        await signOut(auth);
      }
    } catch (err) {
      setError('Failed to log in. Please check your email and password.');
      console.error("Error during login:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageContainerStyles}>
      <div style={formContainerStyles}>
        <h2>Student Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email ID"
            style={inputStyles}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            style={inputStyles}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <button type="submit" style={buttonStyles} disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        {/* --- ADDED THIS LINK --- */}
        <Link to="/forgot-password" style={{ color: '#007bff', textDecoration: 'none', fontSize: '14px' }}>
          Forgot Password?
        </Link>
      </div>
    </div>
  );
}

export default LoginPage;