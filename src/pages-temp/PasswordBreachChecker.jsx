
import { useState } from 'react';

function PasswordBreachChecker({ onBack }) {
  const [password, setPassword] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const checkPassword = async () => {
    if (loading) return;

    if (!password.trim()) {
      setResult({
        type: 'error',
        message: 'Please enter a password first.'
      });
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      // Generate SHA-1 hash locally
      const encoder = new TextEncoder();
      const data = encoder.encode(password);

      const hashBuffer = await crypto.subtle.digest(
        'SHA-1',
        data
      );

      const hashArray = Array.from(new Uint8Array(hashBuffer));

      const hash = hashArray
        .map(byte => byte.toString(16).padStart(2, '0'))
        .join('')
        .toUpperCase();

      // Send only first 5 hash characters
      const prefix = hash.slice(0, 5);
      const suffix = hash.slice(5);

      const response = await fetch(
        `https://api.pwnedpasswords.com/range/${prefix}`,
        {
          headers: {
            'Add-Padding': 'true'
          }
        }
      );

if (!response.ok) {
  throw new Error(
    `Breach checking service error: ${response.status}`
  );
}

const responseText = await response.text();

if (!responseText.trim()) {
  throw new Error('Empty response from breach checking service.');
}

  const match = responseText
  .split(/\r?\n/)
  .map(line => line.trim().split(':'))
  .find(parts => parts[0]?.toUpperCase() === suffix);

if (match) {
  const count = Number(match[1]);

  if (!Number.isSafeInteger(count) || count < 0) {
    throw new Error('Invalid response from breach checking service.');
  }

  setResult({
    type: 'danger',
    count,
    message: 'This password was found in known data breaches!'
  });
} else {
  setResult({
    type: 'safe',
    message: 'This password was not found in the checked breach database.'
  });
}

      if (match) {
        const count = Number(match.trim().split(':')[1]);

        setResult({
          type: 'danger',
          count,
          message: 'This password was found in known data breaches!'
        });
      } else {
        setResult({
          type: 'safe',
          message: 'This password was not found in the checked breach database.'
        });
      }

    } catch (error) {
      setResult({
        type: 'error',
        message: error.message || 'Unable to check password. Please try again.'
      });
    } finally {
  setLoading(false);
  setPassword('');
  setShowPassword(false);
}
  };

  return (
    <div className="breach-page">
      <div className="breach-card">

        <button className="secondary-btn" onClick={onBack}>
          ← Back to Home
        </button>

        <div className="breach-icon">🛡️</div>

        <h1>Password Breach Checker</h1>

        <p className="breach-description">
          Check whether your password has appeared
          in known data breaches.
        </p>

        <label>Enter Your Password</label>

        <div className="breach-input-wrapper">
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setResult(null);
            }}
            placeholder="Enter a test password..."
            autoComplete="off"
          />

          <button
            type="button"
            className="breach-eye-btn"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? '🙈' : '👁️'}
          </button>
        </div>

        <button
          className="primary-btn breach-check-btn"
          onClick={checkPassword}
          disabled={loading}
        >
          {loading ? 'Checking...' : '🔍 Check Password'}
        </button>

        {result && (
          <div className={`breach-result ${result.type}`}>
            <h3>
              {result.type === 'safe' && '✅ No Match Found'}
              {result.type === 'danger' && '⚠️ Password Compromised'}
              {result.type === 'error' && '❌ Check Failed'}
            </h3>

            <p>{result.message}</p>

            {result.type === 'danger' && (
              <strong>
                Found {result.count.toLocaleString()} times
              </strong>
            )}
          </div>
        )}

        <div className="breach-tip">
          <strong>🔐 Security Notice</strong>
          <p>
            Your original password is not sent to the API.
            Only the first five characters of its SHA-1 hash
            are shared for the lookup.
          </p>
        </div>

      </div>
    </div>
  );
}

export default PasswordBreachChecker;
