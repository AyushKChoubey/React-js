import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import '../styles/Home.css';

const Home = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="home-container">
      <nav className="home-nav">
        <div className="nav-content">
          <h1 className="logo">Auth Flow</h1>
          <div className="nav-links">
            {isAuthenticated ? (
              <>
                <span className="welcome-text">Hello, {user?.name}!</span>
                <Link to="/dashboard" className="nav-link">Dashboard</Link>
                <Link to="/profile" className="nav-link">Profile</Link>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-link">Login</Link>
                <Link to="/register" className="nav-link register-link">Register</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <main className="home-main">
        <section className="hero">
          <h2>Authentication Flow with React & Router</h2>
          <p>A complete authentication system with login, registration, and protected routes</p>
          
          <div className="hero-buttons">
            {!isAuthenticated ? (
              <>
                <Link to="/login" className="btn btn-primary">Get Started</Link>
                <Link to="/register" className="btn btn-secondary">Create Account</Link>
              </>
            ) : (
              <>
                <Link to="/dashboard" className="btn btn-primary">Go to Dashboard</Link>
                <Link to="/profile" className="btn btn-secondary">Open Profile</Link>
              </>
            )}
          </div>
        </section>

        <section className="features">
          <h2>Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>🔒 Secure Login</h3>
              <p>User-friendly login form with email validation and password requirements</p>
            </div>
            <div className="feature-card">
              <h3>📝 Registration</h3>
              <p>Complete registration form with password confirmation and validation</p>
            </div>
            <div className="feature-card">
              <h3>🛡️ Protected Routes</h3>
              <p>Dashboard and other routes are protected - only accessible when authenticated</p>
            </div>
            <div className="feature-card">
              <h3>💾 Session Management</h3>
              <p>User sessions persist across page refreshes using localStorage</p>
            </div>
            <div className="feature-card">
              <h3>✨ Error Handling</h3>
              <p>Comprehensive error handling with user-friendly error messages</p>
            </div>
            <div className="feature-card">
              <h3>⚡ Loading States</h3>
              <p>Smooth loading indicators during authentication operations</p>
            </div>
          </div>
        </section>

        <section className="tech-stack">
          <h2>Tech Stack</h2>
          <ul>
            <li>React - UI library for building user interfaces</li>
            <li>React Router - Navigation and routing between pages</li>
            <li>Context API - State management for authentication</li>
            <li>localStorage - Persistent user session storage</li>
          </ul>
        </section>
      </main>

      <footer className="footer">
        <p>&copy; 2024 Auth Flow. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
