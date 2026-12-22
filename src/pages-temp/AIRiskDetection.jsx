
import { useState } from 'react';

function AIRiskDetection({ onBack }) {
  const [password, setPassword] = useState('');
  const [result, setResult] = useState(null);

  const analyzeRisk = () => {
    if (!password.trim()) {
      setResult({
        level: 'Invalid',
        message: 'Please enter a test password.'
      });
      return;
    }

    let risk = 0;
    const issues = [];

    if (password.length < 8) {
      risk++;
      issues.push('Password is shorter than 8 characters.');
    }

    if (!/[A-Z]/.test(password)) {
      risk++;
      issues.push('Missing uppercase letters.');
    }

    if (!/[a-z]/.test(password)) {
      risk++;
      issues.push('Missing lowercase letters.');
    }

    if (!/[0-9]/.test(password)) {
      risk++;
      issues.push('Missing numbers.');
    }

    if (!/[^A-Za-z0-9\s]/.test(password)) {
      risk++;
      issues.push('Missing special characters.');
    }

    if (/(.)\1{2,}/.test(password)) {
      risk++;
      issues.push('Contains repeated characters.');
    }

    if (/1234|abcd|qwerty/i.test(password)) {
      risk++;
      issues.push('Contains a predictable sequence.');
    }

    let level = 'Low';

    if (risk >= 4) {
      level = 'High';
    } else if (risk >= 2) {
      level = 'Medium';
    }

    setResult({
      level,
      issues,
      message: issues.length === 0
        ? 'No obvious risk patterns detected.'
        : 'Potential security risks detected.'
    });

    setPassword('');
  };

  return (
    <div className="analyzer-page">
      <div className="analyzer-card">

        <button className="dashboard-back" onClick={onBack}>
          ← Back to Home
        </button>

        <h1>🤖 AI Risk Detection</h1>

        <p className="analyzer-description">
          Identify common password security risks
          using rule-based analysis.
        </p>

        <label>Enter a test password</label>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter a dummy password"
        />

        <button
          className="primary-btn"
          style={{ width: '100%' }}
          onClick={analyzeRisk}
        >
          Analyze Security Risk
        </button>

        {result && (
          <div className="breach-result">
            <h3>Risk Level: {result.level}</h3>
            <p>{result.message}</p>

            {result.issues?.length > 0 && (
              <ul>
                {result.issues.map((issue, index) => (
                  <li key={index}>{issue}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        <p className="analyzer-description">
          Your test password is analyzed locally and is not
          saved or sent to a server by this feature.
        </p>

      </div>
    </div>
  );
}

export default AIRiskDetection;
