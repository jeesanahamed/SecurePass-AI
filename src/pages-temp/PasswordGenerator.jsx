
import { useState, useEffect } from 'react';

function PasswordGenerator({ onBack,user }) {
  const historyKey = user?.uid? `passwordHistory_${user.uid}` : 'passwordHistory_guest';
  const [length, setLength] = useState(16);
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [password, setPassword] = useState('');

const [history, setHistory] = useState(() => {
  try {
    const savedHistory = localStorage.getItem(historyKey);

    if (!savedHistory) {
      return [];
    }

    const parsedHistory = JSON.parse(savedHistory);

    return Array.isArray(parsedHistory)
      ? parsedHistory
      : [];

  } catch (error) {
    console.error('Error loading password history:', error);
    return [];
  }
});


  const [message, setMessage] = useState('');
 useEffect(() => {
  try {
    localStorage.setItem(
      historyKey,
      JSON.stringify(history)
    );
  } catch (error) {
    console.error('Error saving password history:', error);
    setMessage('Unable to save password history.');
  }
}, [history, historyKey]);



  const generatePassword = () => {

    if (length < 8 || length > 32) {
  setMessage('Password length must be between 8 and 32!');
  return;
}

    if (!uppercase && !lowercase && !numbers && !symbols) {
  alert('Please select at least one character type!');
  return;
}
    let characters = '';
    let required = [];

    if (uppercase) {
      characters += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      required.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    }

    if (lowercase) {
      characters += 'abcdefghijklmnopqrstuvwxyz';
      required.push('abcdefghijklmnopqrstuvwxyz');
    }

    if (numbers) {
      characters += '0123456789';
      required.push('0123456789');
    }

    if (symbols) {
      characters += '!@#$%^&*()_+-=[]{}?';
      required.push('!@#$%^&*()_+-=[]{}?');
    }

    if (!characters) {
      setMessage('Select at least one option!');
      return;
    }

    const randomIndex = (max) => {
      const array = new Uint32Array(1);
      const limit = Math.floor(4294967296 / max) * max;

      do {
        window.crypto.getRandomValues(array);
      } while (array[0] >= limit);

      return array[0] % max;
    };

    const result = required.map(group =>
      group[randomIndex(group.length)]
    );

    while (result.length < length) {
      result.push(characters[randomIndex(characters.length)]);
    }

    // Shuffle password characters
    for (let i = result.length - 1; i > 0; i--) {
      const j = randomIndex(i + 1);
      [result[i], result[j]] = [result[j], result[i]];
    }

    const newPassword = result.join('');

setPassword(newPassword);

setHistory(prev => [
  {
    id: Date.now(),
    length: newPassword.length,
    createdAt: new Date().toLocaleString()
  },
  ...prev].slice(0, 5));setMessage('Password generated successfully!');

  };

  const copyPassword = async () => {
    if (!password) {
      setMessage('Generate a password first!');
      return;
    }

    try {
      await navigator.clipboard.writeText(password);
      setMessage('Password copied successfully!');
    } catch {
      setMessage('Copy failed. Please copy manually.');
    }
  };

  return (
    <div className="generator-page">
      <div className="generator-card">

        <button className="secondary-btn" onClick={onBack}>
          ← Back to Home
        </button>

        <h1>🔐 Password Generator</h1>

        <p className="generator-description">
          Create strong and secure passwords
          to protect your online accounts.
        </p>

        <label>Password Length: {length}</label>

        <input
          type="range"
          min="8"
          max="32"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
        />

        <h3>Customize Your Password</h3>

        <div className="generator-options">

          <label>
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => setUppercase(e.target.checked)}
            />
            Uppercase Letters (A-Z)
          </label>

          <label>
            <input
              type="checkbox"
              checked={lowercase}
              onChange={(e) => setLowercase(e.target.checked)}
            />
            Lowercase Letters (a-z)
          </label>

          <label>
            <input
              type="checkbox"
              checked={numbers}
              onChange={(e) => setNumbers(e.target.checked)}
            />
            Numbers (0-9)
          </label>

          <label>
            <input
              type="checkbox"
              checked={symbols}
              onChange={(e) => setSymbols(e.target.checked)}
            />
            Special Characters (!@#$)
          </label>

        </div>

        <button
          className="primary-btn generate-btn"
          onClick={generatePassword}
        >
          ✨ Generate Password
        </button>

        <div className="generated-result">
          <label>Generated Password</label>

          <div className="generated-password">
            <span>{password || 'Your password will appear here'}</span>
          </div>

          <button
            className="secondary-btn copy-btn"
            onClick={copyPassword}
          >
            📋 Copy Password
          </button>
        </div>

        {message && (
          <p className="generator-message">{message}</p>
        )}
        <div className="history-section">
  <h3>🕒 Recent Password History</h3>

<button
  className="secondary-btn"
  onClick={() => {
    try {
      setHistory([]);
      localStorage.removeItem(historyKey);
      setMessage('Password history cleared successfully!');
    } catch (error) {
      console.error('Error clearing history:', error);
      setMessage('Unable to clear password history.');
    }
  }}
>
  🗑️ Clear History
</button>


  {history.length === 0 ? (
    <p>No password history yet.</p>
  ) : (
    history.map((item) => (
      <div className="history-item" key={item.id}>
        <span>🔐 Password generated</span>
        <span>{item.length} characters</span>
        <small>{item.createdAt}</small>
      </div>
    ))
  )}
</div>



      </div>
    </div>
  );
}

export default PasswordGenerator;
