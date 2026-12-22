
import { useState } from 'react';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../firebase';

function Register({ onLogin }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!fullName.trim()) {
  setMessage('Please enter your full name.');
  return;
}

    
    if (password.length < 8) {
  setMessage('Password must contain at least 8 characters.');
  return;
}

if (!/[A-Z]/.test(password)) {
  setMessage('Password must contain at least one uppercase letter.');
  return;
}

if (!/[a-z]/.test(password)) {
  setMessage('Password must contain at least one lowercase letter.');
  return;
}

if (!/[0-9]/.test(password)) {
  setMessage('Password must contain at least one number.');
  return;
}

if (!/[^A-Za-z0-9]/.test(password)) {
  setMessage('Password must contain at least one special character.');
  return;
}

    if (password !== confirmPassword) {
      setMessage('Passwords do not match!');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await updateProfile(userCredential.user, {
        displayName: fullName
      });

      setMessage('Account created successfully!');

   
} catch (error) {
  if (error.code === 'auth/email-already-in-use') {
    setMessage('This email is already registered!');
  } else if (error.code === 'auth/invalid-email') {
    setMessage('Please enter a valid email address.');
  } else if (error.code === 'auth/weak-password') {
    setMessage('Password does not meet security requirements.');
  } else if (error.code === 'auth/network-request-failed') {
    setMessage('Network error. Please check your internet connection.');
  } else {
    setMessage('Registration failed. Please try again.');
  }
}

finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>🔐 SecurePass AI</h1>
        <h2>Create Account</h2>
        <p>Start protecting your digital identity</p>

        <form onSubmit={handleRegister}>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength="8"
            required
          />

          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            minLength="8"
            required
          />

          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        {message && <p>{message}</p>}

        <p className="switch-text">
          Already have an account?
          <button type="button" onClick={onLogin}>
            Login
          </button>
        </p>
      </div>
    </div>
  );
}

export default Register;
