import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase';
import { useState, useEffect } from 'react';
import './App.css';
import Login from './pages-temp/Login.jsx';
import Register from './pages-temp/Register.jsx';
import PasswordAnalyzer from './pages-temp/PasswordAnalyzer.jsx';
import PasswordGenerator from './pages-temp/PasswordGenerator.jsx';
import PasswordBreachChecker from './pages-temp/PasswordBreachChecker.jsx';
import Dashboard from './pages-temp/Dashboard.jsx';
import AIRiskDetection from './pages-temp/AIRiskDetection.jsx';
import AccountProtection from './pages-temp/AccountProtection.jsx';


function App() {
  const [page, setPage] = useState('home');
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

 useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    setUser(currentUser);
    setAuthLoading(false);
  });

  return () => unsubscribe();
}, []);

if (authLoading) {
  return <p>Loading SecurePass AI...</p>;
}


  const handleLogout = async () => {
    try {
      await signOut(auth);
      setPage('home');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

 if (page === 'dashboard') {
  if (!user) {
    return <Login onRegister={() => setPage('register')} onLogin={() => setPage('home')} />;
  }

  return (
    <Dashboard
      user={user}
      onNavigate={(nextPage) => setPage(nextPage)}
      onLogout={handleLogout}
    />
  );
}



if (page === 'login') {
  if (user) {
    return <Dashboard
      user={user}
      onNavigate={(nextPage) => setPage(nextPage)}
      onLogout={handleLogout}
    />;
  }

  return (
    <Login
      onRegister={() => setPage('register')}
      onLogin={() => setPage('home')}
    />
  );
}

if (page === 'register') {
  if (user) {
    return <Dashboard
      user={user}
      onNavigate={(nextPage) => setPage(nextPage)}
      onLogout={handleLogout}
    />;
  }

  return <Register onLogin={() => setPage('login')} />;
}


 if (page === 'analyzer') {
  return (<PasswordAnalyzer  user={user}  onBack={() => setPage('home')}  />);
  }

  if (page === 'generator') {
  return (
    <PasswordGenerator
      user={user}
      onBack={() => setPage('home')}
    />
  );
}

  if (page === 'breach') {
    return <PasswordBreachChecker onBack={() => setPage('home')} />;
  }

  if (page === 'account-protection') {
  return (
    <AccountProtection
      user={user}
      onBack={() => setPage('home')}
    />
  );
}


  if (page === 'ai-risk') {
  return (
    <AIRiskDetection
      onBack={() => setPage('home')}
    />
  );
}

  



  return (
    <div className="app">
      <nav className="navbar">
        <h2 className="logo">🔐 SecurePass AI</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
        </div>

     {user ? (
  <div className="user-nav">
    <span className="welcome-user">
      Welcome, {user.displayName || user.email}
    </span>

    <button
  className="login-btn"
  onClick={() => setPage('dashboard')}
>
  Dashboard
</button>



    <button className="login-btn" onClick={handleLogout}>
      Logout
    </button>
  </div>
) : (

  <button
    className="login-btn"
    onClick={() => setPage('login')}
  >
    Login
  </button>
)}

      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="tag">AI POWERED CYBERSECURITY</span>

          <h1>
            Protect Your Digital
            <span> Identity</span>
          </h1>

          <p>
            SecurePass AI helps you create stronger passwords,
            identify security risks and protect your online accounts.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => setPage('register')}
            >
              Get Started →
            </button>

            <button
              className="secondary-btn"
              onClick={() => document.getElementById('features')
                .scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Features
            </button>
          </div>
        </div>

        <div className="security-card">
          <div className="shield">🛡️</div>
          <h2>Your Security Matters</h2>
          <p>Smart Password Protection</p>
          <div className="security-status">
            <span>Security System</span>
            <strong>Active</strong>
          </div>
        </div>
      </section>

      <section className="features" id="features">
        <h2>Our Security Features</h2>

        <div className="feature-container">
          <div className="feature-card">
            <span>🔑</span>
            <h3>Password Analysis</h3>
            <p>Analyse password strength and identify weak passwords.</p>

            <button
                className="primary-btn" onClick={() => setPage('analyzer')}> Analyze Password →
            </button>
 

          </div>

          <div className="feature-card">
  <span>🔐</span>
  <h3>Password Generator</h3>

  <p>
    Generate strong and secure passwords
    using customizable security options.
  </p>

  <button
    className="primary-btn"
    onClick={() => setPage('generator')}
  >
    Generate Password →
  </button>
</div>

<div className="feature-card">
  <span>🛡️</span>

  <h3>Password Breach Checker</h3>

  <p>
    Check whether your password has been exposed
    in known data breaches.
  </p>

  <button
    className="primary-btn"
    onClick={() => setPage('breach')}
  >
    Check Password →
  </button>
</div>






     <div className="feature-card">
  <span>🤖</span>
  <h3>AI Risk Detection</h3>
  <p>
    Identify common password security risks
    using intelligent rule-based analysis.
  </p>

  <button
    className="primary-btn"
    onClick={() => setPage('ai-risk')}
  >
    Detect Security Risks →
  </button>
</div>

        <div className="feature-card">
  <span>🛡️</span>
  <h3>Account Protection</h3>
  <p>
    Monitor your account security and verify your email address.
  </p>

  <button
    className="primary-btn"
    onClick={() => setPage('account-protection')}
  >
    Protect My Account →
  </button>
</div>
        </div>
      </section>

      <footer>
        © 2026 SecurePass AI. All Rights Reserved.
      </footer>
    </div>
  );
}

export default App;
