
import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

function Login({ onRegister,onLogin  }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage('');

    try {
     await signInWithEmailAndPassword(auth, email, password);
     onLogin();
    
} catch (error) {
  console.log('Login Error:', error.code);
  console.log('Login Error Message:', error.message);



  if (
    error.code === 'auth/invalid-credential' ||
    error.code === 'auth/user-not-found' ||
    error.code === 'auth/wrong-password'
  ) {
    setMessage('Invalid email or password!');
  } else if (error.code === 'auth/too-many-requests') {
    setMessage('Too many attempts. Please try again later.');
  } else if (error.code === 'auth/network-request-failed') {
    setMessage('Network error. Please check your internet connection.');
  } else {
    setMessage('Login failed. Please try again.');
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
        <h2>Welcome Back!</h2>
        <p>Login to your secure account</p>

        <form onSubmit={handleLogin}>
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
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {message && <p>{message}</p>}

        <p className="switch-text">
          Don't have an account?
          <button type="button" onClick={onRegister}>
            Register
          </button>
        </p>
      </div>
    </div>
  );
}

export default Login;
