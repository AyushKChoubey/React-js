import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import '../styles/Profile.css';

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="profile-container">
      <nav className="profile-nav">
        <h2 className="profile-title">Profile</h2>
        <div className="profile-nav-actions">
          <Link to="/dashboard" className="profile-link">Dashboard</Link>
          <button onClick={handleLogout} className="profile-logout">Logout</button>
        </div>
      </nav>

      <main className="profile-main">
        <section className="profile-card">
          <h1>Your Account</h1>
          <p>This is a protected route. Only authenticated users can access it.</p>

          <div className="profile-grid">
            <div className="profile-row">
              <span className="label">Name</span>
              <span className="value">{user?.name || 'N/A'}</span>
            </div>
            <div className="profile-row">
              <span className="label">Email</span>
              <span className="value">{user?.email || 'N/A'}</span>
            </div>
            <div className="profile-row">
              <span className="label">User ID</span>
              <span className="value">{user?.id || 'N/A'}</span>
            </div>
          </div>

          <div className="profile-actions">
            <Link to="/dashboard" className="profile-btn profile-btn-secondary">Back to Dashboard</Link>
            <button onClick={handleLogout} className="profile-btn profile-btn-primary">Sign Out</button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Profile;
