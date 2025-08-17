import React, { useState } from 'react';
import { auth, db } from '../firebaseConfig';
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

function SignUpPage() {
  // --- STYLES (Now correctly placed inside the component) ---
  const pageContainerStyles = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '100px 20px',
    minHeight: 'calc(100vh - 160px)',
    backgroundColor: '#f0f2f5',
  };

  const formContainerStyles = {
    padding: '40px',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    width: '100%',
    maxWidth: '500px',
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

  const titleStyles = {
    textAlign: 'center',
    marginBottom: '24px',
    color: '#1c1e21',
  };

  // --- STATE (Now correctly placed inside the component) ---
  const [formData, setFormData] = useState({
    name: '',
    college: '',
    course: '',
    year: '',
    hometown: '',
    email: '',
    phone: '',
    password: '',
    workingAt: '',
    personalInfo: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // --- HANDLER FUNCTIONS (Now correctly placed inside the component) ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      setLoading(false);
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        college: formData.college,
        course: formData.course,
        year: formData.year,
        hometown: formData.hometown,
        workingAt: formData.workingAt,
        personalInfo: formData.personalInfo,
        joiningDate: new Date(),
        status: 'pending',
      });
      
      setSuccess("Registration successful! Your account is now pending admin approval.");

    } catch (err) {
      setError(err.message);
      console.error("Error during registration: ", err);
    } finally {
      setLoading(false);
    }
  };

  // --- JSX (The part that renders the HTML) ---
  return (
    <div style={pageContainerStyles}>
      <div style={formContainerStyles}>
        <h2 style={titleStyles}>Student Registration</h2>
        
        {success && <p style={{ color: 'green', textAlign: 'center' }}>{success}</p>}
        {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
        
        {!success && (
          <form onSubmit={handleSubmit}>
            <label>Name*</label>
            <input type="text" name="name" style={inputStyles} value={formData.name} onChange={handleChange} required />
            
            <label>Password*</label>
            <input type="password" name="password" style={inputStyles} value={formData.password} onChange={handleChange} required />
            
            <label>Email ID*</label>
            <input type="email" name="email" style={inputStyles} value={formData.email} onChange={handleChange} required />
            
            <label>Phone No*</label>
            <input type="tel" name="phone" style={inputStyles} value={formData.phone} onChange={handleChange} required />

            <label>College*</label>
            <input type="text" name="college" style={inputStyles} value={formData.college} onChange={handleChange} required />
            
            <label>Course*</label>
            <input type="text" name="course" style={inputStyles} value={formData.course} onChange={handleChange} required />
            
            <label>Year*</label>
            <input type="text" name="year" style={inputStyles} value={formData.year} onChange={handleChange} required />

            <label>Hometown Location*</label>
            <input type="text" name="hometown" style={inputStyles} value={formData.hometown} onChange={handleChange} required />

            <label>Working At (Optional)</label>
            <input type="text" name="workingAt" style={inputStyles} value={formData.workingAt} onChange={handleChange} />

            <label>Personal Info (Optional)</label>
            <textarea name="personalInfo" style={{...inputStyles, height: '80px'}} value={formData.personalInfo} onChange={handleChange}></textarea>

            <button type="submit" style={buttonStyles} disabled={loading}>
              {loading ? 'Registering...' : 'Register'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default SignUpPage;