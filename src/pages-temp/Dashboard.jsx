import { useState, useEffect } from 'react';


function Dashboard({ user, onNavigate, onLogout }) {
    const historyKey = user?.uid
  ? `passwordHistory_${user.uid}`
  : 'passwordHistory_guest';

const securityKey = user?.uid
  ? `passwordSecurity_${user.uid}`
  : 'passwordSecurity_guest';

const analysisHistoryKey = user?.uid
  ? `analysisHistory_${user.uid}`
  : 'analysisHistory_guest';

const [analysisHistory, setAnalysisHistory] = useState([]);


const [securityStats, setSecurityStats] = useState({
  strong: 0,
  medium: 0,
  weak: 0
});


  
 const [history, setHistory] = useState([]);

useEffect(() => {
  const savedHistory = localStorage.getItem(historyKey);

  setHistory(savedHistory ? JSON.parse(savedHistory) : []);
}, [historyKey]);



useEffect(() => {
  try {
    const savedStats = localStorage.getItem(securityKey);

    if (savedStats) {
      const parsedStats = JSON.parse(savedStats);

      setSecurityStats({
        strong: Number(parsedStats.strong) || 0,
        medium: Number(parsedStats.medium) || 0,
        weak: Number(parsedStats.weak) || 0
      });
    } else {
      setSecurityStats({
        strong: 0,
        medium: 0,
        weak: 0
      });
    }
  } catch (error) {
    console.error('Error loading security statistics:', error);

    setSecurityStats({
      strong: 0,
      medium: 0,
      weak: 0
    });
  }
}, [securityKey]);


// ADD BELOW THIS LINE

useEffect(() => {
  try {
    const savedHistory = localStorage.getItem(historyKey);

    const parsedHistory = savedHistory
      ? JSON.parse(savedHistory)
      : [];

    setHistory(
      Array.isArray(parsedHistory) ? parsedHistory : []
    );
  } catch (error) {
    console.error('Error loading password history:', error);
    setHistory([]);
  }
}, [historyKey]);




const totalPasswords =
  securityStats.strong +
  securityStats.medium +
  securityStats.weak;

const securityScore = totalPasswords === 0
  ? 0
  : Math.round(
      (
        securityStats.strong * 100 +
        securityStats.medium * 60 +
        securityStats.weak * 20
      ) / totalPasswords
    );



  return (
    <div className="dashboard-page">
        <button
  className="dashboard-back"
  onClick={() => onNavigate('home')}
>
  ← Back to Home
</button>


      <div className="dashboard-header">
        <h1>Welcome, {user?.displayName || 'User'}! 👋</h1>
        <p>Welcome to your SecurePass AI Dashboard.</p>
        <p>Email: {user?.email}</p>
        <span className="account-status">● Account Active</span>
      </div>


      <div className="security-stats">


        <div className="password-strength-stats">


        <div className="security-score-card">
  <h2>🛡️ Password Security Score</h2>

  <h1>{securityScore}%</h1>

  <div className="security-score-bar">
    <div
      className="security-score-progress"
      style={{ width: `${securityScore}%` }}
    />
  </div>

  <p>
    Based on {totalPasswords} saved password analyses.
  </p>
</div>



  <div className="strength-stat strong-stat">
    <h3>{securityStats.strong}</h3>
    <p>Strong Passwords</p>
  </div>

  <div className="strength-stat medium-stat">
    <h3>{securityStats.medium}</h3>
    <p>Medium Passwords</p>
  </div>

  <div className="strength-stat weak-stat">
    <h3>{securityStats.weak}</h3>
    <p>Weak Passwords</p>
  </div>

</div>



  <div className="stat-card">
    <h3>3</h3>
    <p>Available Security Tools</p>
  </div>

  <div className="stat-card">
    <h3>Active</h3>
    <p>Account Status</p>
  </div>

  <div className="stat-card">
    <h3>Protected</h3>
    <p>Security Status</p>
  </div>

</div>




      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>🔑 Password Analyzer</h3>
          <p>Check your password strength.</p>
          <button onClick={() => onNavigate('analyzer')}>
            Analyze Password
          </button>
        </div>

        <div className="dashboard-card">
          <h3>🔐 Password Generator</h3>
          <p>Generate strong passwords.</p>
          <button onClick={() => onNavigate('generator')}>
            Generate Password
          </button>
        </div>

        <div className="dashboard-card">
          <h3>🛡️ Breach Checker</h3>
          <p>Check passwords against known breaches.</p>
          <button onClick={() => onNavigate('breach')}>
            Check Password
          </button>
        </div>
      </div>



      <div className="dashboard-history">
  <h2>🕒 Recent Password History</h2>

  {history.length === 0 ? (
    <p>No password history yet.</p>
  ) : (
    history.map((item) => (
      <div className="dashboard-history-item" key={item.id}>
        <span>🔐 Password Generated</span>
        <span>{item.length} Characters</span>
        <small>{item.createdAt}</small>
      </div>
    ))
  )}
</div>




<div className="analysis-history-section">
  <h2>📊 Recent Password Analysis</h2>


<button
  className="clear-history-btn"
  onClick={() => {
    try {
      localStorage.removeItem(analysisHistoryKey);
      setAnalysisHistory([]);
    } catch (error) {
      console.error('Error clearing analysis history:', error);
      alert('Unable to clear analysis history. Please try again.');
    }
  }}
>
  🗑️ Clear Analysis History
</button>




  {analysisHistory.length === 0 ? (
    <p>No analysis history yet.</p>
  ) : (
    analysisHistory.map((item) => (
      <div className="analysis-history-item" key={item.id}>
        <span>
          Strength: {item.strength.toUpperCase()}
        </span>

        <span>Score: {item.score}/5</span>

        <small>{item.date}</small>
      </div>
    ))
  )}
</div>



      

      <button className="dashboard-logout" onClick={onLogout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
