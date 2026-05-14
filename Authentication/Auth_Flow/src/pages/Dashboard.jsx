import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <div className="nav-left">
          <h2 className="nav-title">Dashboard</h2>
        </div>
        <div className="nav-right">
          <span className="user-info">Welcome, {user?.name || 'User'}!</span>
          <Link to="/profile" className="logout-button" style={{ textDecoration: 'none' }}>
            Profile
          </Link>
          <button onClick={handleLogout} className="logout-button">Logout</button>
        </div>
      </nav>

      <main className="dashboard-main">
        <div className="dashboard-card">
          <h1>Welcome to Your Dashboard</h1>
          <p>You have successfully logged in!</p>
          
          <div className="user-details">
            <h2>User Information</h2>
            <div className="detail-row">
              <span className="detail-label">Email:</span>
              <span className="detail-value">{user?.email}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Name:</span>
              <span className="detail-value">{user?.name}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">User ID:</span>
              <span className="detail-value">{user?.id}</span>
            </div>
          </div>

          <div className="features">
            <h2>Features</h2>
            <ul>
              <li>✓ Protected route - only accessible when logged in</li>
              <li>✓ User session management with localStorage</li>
              <li>✓ Automatic redirect to login for unauthenticated users</li>
              <li>✓ Form validation on registration and login</li>
              <li>✓ Loading states during authentication</li>
              <li>✓ Error handling and display</li>
            </ul>
          </div>

          <button onClick={handleLogout} className="logout-button-large">
            Logout
          </button>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
