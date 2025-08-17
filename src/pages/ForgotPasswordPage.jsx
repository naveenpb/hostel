import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { auth } from '../firebaseConfig';
import { sendPasswordResetEmail } from 'firebase/auth';

// --- STYLES (Reusing styles from LoginPage for consistency) ---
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

// --- COMPONENT ---
function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      await sendPasswordResetEmail(auth, email);
      setMessage('Check your inbox for password reset instructions.');
    } catch (err) {
      setError('Failed to send reset email. Please check if the email address is correct.');
      console.error("Error sending password reset email:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageContainerStyles}>
      <div style={formContainerStyles}>
        <h2>Reset Password</h2>
        <p style={{ color: '#666', marginBottom: '20px' }}>Enter your email address and we'll send you a link to reset your password.</p>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email ID"
            style={inputStyles}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          {message && <p style={{ color: 'green' }}>{message}</p>}
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <button type="submit" style={buttonStyles} disabled={loading}>
            {loading ? 'Sending...' : 'Send Reset Link'}
          </button>
        </form>
        <Link to="/login" style={{ color: '#007bff', textDecoration: 'none' }}>Back to Login</Link>
      </div>
    </div>
  );
}

export default ForgotPasswordPage;