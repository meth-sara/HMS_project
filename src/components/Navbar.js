import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ onLoginClick, onSignupClick }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const rolePath = () => {
    if (!user) return '/';
    const map = {
      ADMIN:'admin', DOCTOR:'doctor', NURSE:'nurse',
      LAB:'lab', PHARMACY:'pharmacy', RECEPTION:'reception', PATIENT:'patient'
    };
    return `/${map[user.role] || 'patient'}`;
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <a href="/" className="navbar-brand">
        <div className="cross">✚</div>
        <span>MediCore HMS</span>
      </a>

      <div className="navbar-actions">
        {user ? (
          <>
            <div className="profile-icon" title={user.full_name}>
              {user.full_name.charAt(0).toUpperCase()}
            </div>
            <span style={{ color: '#94a3b8', fontSize: '.85rem' }}>
              {user.full_name.split(' ')[0]}
            </span>
            <span className={`role-badge badge-${user.role}`}>{user.role}</span>
            <button
              className="btn btn-ghost"
              onClick={() => navigate(rolePath())}
            >
              Dashboard
            </button>
            <button className="btn btn-danger" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <div className="profile-icon" title="Guest">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
            <button className="btn btn-ghost" onClick={onLoginClick}>Login</button>
            <button className="btn btn-primary" onClick={onSignupClick}>Sign Up</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
