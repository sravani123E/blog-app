import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Sample credentials for successful login
  const SAMPLE_EMAIL = 'sravanikurella3@gmail.com';
  const SAMPLE_PASSWORD = 'sravani123';

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Validate credentials
    if (email === SAMPLE_EMAIL && password === SAMPLE_PASSWORD) {
      console.log('Login successful!');
      setIsLoggedIn(true);
      setShowSuccess(true);
      setShowLogin(false);
      setEmail('');
      setPassword('');
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    } else {
      alert('Invalid credentials! Use the sample credentials shown in the form.');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    console.log('Logged out');
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <h1 className="logo-text">Style By Rehma</h1>
          <p className="logo-tagline">Intentional Styling</p>
        </Link>
        <nav className="nav">
          <Link to="/blogs" className="nav-link active">Journal</Link>
          {isLoggedIn ? (
            <button className="login-btn logout-btn" onClick={handleLogout}>Logout</button>
          ) : (
            <button className="login-btn" onClick={() => setShowLogin(true)}>Login</button>
          )}
        </nav>
      </div>

      {showLogin && (
        <div className="login-modal-overlay" onClick={() => setShowLogin(false)}>
          <div className="login-modal" onClick={(e) => e.stopPropagation()}>
            <div className="login-modal-header">
              <h2>Login</h2>
              <button className="close-btn" onClick={() => setShowLogin(false)}>×</button>
            </div>
            <form onSubmit={handleLogin} className="login-form">
              <p className="sample-credentials">
                <strong>Sample Login:</strong> Email: <em>sravanikurella3@gmail.com</em> | Password: <em>sravani123</em>
              </p>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@email.com"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                />
              </div>
              <button type="submit" className="submit-btn">Login</button>
            </form>
          </div>
        </div>
      )}

      {showSuccess && (
        <div className="success-popup">
          <div className="success-content">
            <span className="success-icon">✓</span>
            <p className="success-message">Welcome! You have successfully logged in.</p>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
