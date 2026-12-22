
import { useState } from 'react';



function PasswordAnalyzer({user, onBack}) {
    
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  

  const checks = [
    {
      label: 'At least 8 characters',
      test: password.length >= 8
    },
    {
      label: 'Uppercase letter (A-Z)',
      test: /[A-Z]/.test(password)
    },
    {
      label: 'Lowercase letter (a-z)',
      test: /[a-z]/.test(password)
    },
    {
      label: 'Contains a number (0-9)',
      test: /[0-9]/.test(password)
    },
    {
      label: 'Contains special character',
      test: /[^A-Za-z0-9]/.test(password)
    }
  ];

  const score = checks.filter(item => item.test).length;

  const historyKey = user?.uid
  ? `passwordSecurity_${user.uid}`
  : 'passwordSecurity_guest';

const strengthKey =
  password.length === 0
    ? null
    : score <= 2
      ? 'weak'
      : score <= 4
        ? 'medium'
        : 'strong';


  
const saveAnalysis = () => {
  if (!password.trim()) {
    alert('Please enter a password before saving!');
    return;
  }

  if (!strengthKey) return;


// Update security statistics
let savedStats = {
  strong: 0,
  medium: 0,
  weak: 0
};

try {
  const storedStats = localStorage.getItem(historyKey);

  if (storedStats) {
    const parsedStats = JSON.parse(storedStats);

    savedStats = {
      strong: Number(parsedStats.strong) || 0,
      medium: Number(parsedStats.medium) || 0,
      weak: Number(parsedStats.weak) || 0
    };
  }
} catch (error) {
  console.error('Error reading security statistics:', error);
}

  savedStats[strengthKey] =
    (savedStats[strengthKey] || 0) + 1;

try {
  localStorage.setItem(
    historyKey,
    JSON.stringify(savedStats)
  );
} catch (error) {
  console.error('Error saving security statistics:', error);
  alert('Unable to save security statistics. Please try again.');
  return;
}

  // Save analysis history
  const analysisHistoryKey = user?.uid
    ? `analysisHistory_${user.uid}`
    : 'analysisHistory_guest';

let savedHistory = [];

try {
  const storedHistory = localStorage.getItem(analysisHistoryKey);

  if (storedHistory) {
    const parsedHistory = JSON.parse(storedHistory);

    if (Array.isArray(parsedHistory)) {
      savedHistory = parsedHistory;
    }
  }
} catch (error) {
  console.error('Error reading analysis history:', error);
}


  const newRecord = {
    id: Date.now(),
    strength: strengthKey,
    score: score,
    date: new Date().toLocaleString()
  };

 try {
  localStorage.setItem(
    analysisHistoryKey,
    JSON.stringify([newRecord, ...savedHistory].slice(0, 10))
  );

  alert('Analysis result saved successfully!');

  setPassword('');
  setShowPassword(false);

} catch (error) {
  console.error('Error saving analysis:', error);
  alert('Unable to save analysis. Please try again.');
  return;
}

 
};



  let strength = 'Not entered';
  let color = '#64748b';

  if (password.length > 0) {
    if (score <= 2) {
      strength = 'Weak';
      color = '#ef4444';
    } else if (score <= 4) {
      strength = 'Medium';
      color = '#f59e0b';
    } else {
      strength = 'Strong';
      color = '#22c55e';
    }
  }

  return (
    <div className="analyzer-page">

      <div className="analyzer-card">

        <button
  className="dashboard-back"
  onClick={onBack}
>
  ← Back to Home
</button>

        <h1>🔐 Password Analyzer</h1>

        <p className="analyzer-description">
          Check your password strength and improve
          your account security.
        </p>

        <label>Enter Your Password</label>

        <div className="password-input-wrapper">
             <input
    type={showPassword ? "text" : "password"}
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    placeholder="Type your password here..."
    autoComplete="new-password"
  />

  <button
    type="button"
    className="eye-btn"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? "🗝️" : "👁️"}
  </button>


        </div>



        <div className="strength-heading">
          <span>Password Strength</span>
          <strong style={{ color }}>{strength}</strong>
        </div>

        <div className="strength-bar">
          <div
            className="strength-progress"
            style={{
              width: `${(score / 5) * 100}%`,
              backgroundColor: color
            }}
          />
        </div>

        <h3>Security Requirements</h3>

        <div className="requirements">
          {checks.map((item, index) => (
            <div className="requirement" key={index}>
              <span style={{
                color: item.test ? '#22c55e' : '#94a3b8'
              }}>
                {item.test ? '✓' : '○'}
              </span>

              <span>{item.label}</span>
            </div>
          ))}
        </div>

        <div className="analyzer-tip">
          <strong>Security Tip</strong>
          <p>
            Use a unique password for every account.
            Avoid personal information and common passwords.
          </p>
        </div>

        <button
  className="primary-btn"
  onClick={saveAnalysis}
  disabled={!password}
>
  Save Analysis Result
</button>

        <button
          className="secondary-btn"
          onClick={() => setPassword('')}
        >
          Clear Password
        </button>

      </div>
    </div>
  );
}

export default PasswordAnalyzer;
