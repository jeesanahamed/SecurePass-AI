
import { useState } from 'react';
import { sendEmailVerification, reload } from 'firebase/auth';

function AccountProtection({ user, onBack }) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [verified, setVerified] = useState(user?.emailVerified || false);

  const sendVerification = async () => {
    if (!user) return;

    try {
      setLoading(true);
      setMessage('');

      await sendEmailVerification(user);

      setMessage('Verification email sent successfully!');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const checkVerification = async () => {
    if (!user) return;

    try {
      setLoading(true);
      await reload(user);
      setVerified(user.emailVerified);

      setMessage(
        user.emailVerified
          ? 'Your email is verified!'
          : 'Your email is not verified yet.'
      );
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="analyzer-page">
        <div className="analyzer-card">
          <button className="dashboard-back" onClick={onBack}>
            ← Back to Home
          </button>
          <h1>🛡️ Account Protection</h1>
          <p>Please log in to view your account security details.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="analyzer-page">
      <div className="analyzer-card">

        <button className="dashboard-back" onClick={onBack}>
          ← Back to Home
        </button>

        <h1>🛡️ Account Protection</h1>

        <p className="analyzer-description">
          Monitor your account security and email verification.
        </p>

        <div className="breach-result">
          <h3>Account Information</h3>

          <p>Email: {user.email}</p>

          <p>
            Email Status: {verified ? 'Verified ✓' : 'Not Verified'}
          </p>

          <p>
            Account Created: {user.metadata?.creationTime || 'Unavailable'}
          </p>
        </div>

        {!verified && (
          <button
            className="primary-btn"
            style={{ width: '100%', marginTop: '15px' }}
            onClick={sendVerification}
            disabled={loading}
          >
            {loading ? 'Sending...' : 'Send Verification Email'}
          </button>
        )}

        <button
          className="primary-btn"
          style={{ width: '100%', marginTop: '10px' }}
          onClick={checkVerification}
          disabled={loading}
        >
          Check Verification Status
        </button>

        {message && <p>{message}</p>}

        <div className="breach-result">
          <h3>Security Recommendations</h3>
          <ul>
            <li>Use a unique and strong password.</li>
            <li>Verify your email address.</li>
            <li>Enable Multi-Factor Authentication (MFA).</li>
            <li>Always log out from shared devices.</li>
          </ul>
        </div>

      </div>
    </div>
  );
}

export default AccountProtection;
