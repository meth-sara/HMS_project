import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import LoginForm from '../components/LoginForm';
import SignupForm from '../components/SignupForm';

const ROLE_REDIRECTS = {
  ADMIN:'admin', DOCTOR:'doctor', NURSE:'nurse',
  LAB:'lab', PHARMACY:'pharmacy', RECEPTION:'reception', PATIENT:'patient'
};

const HomePage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [view, setView] = useState('login'); // 'login' | 'signup'

  // If already logged in, show a quick dashboard link instead of auth forms
  if (user) {
    const path = ROLE_REDIRECTS[user.role] || 'patient';
    return (
      <>
        <Navbar />
        <div className="hero">
          <div className="hero-left">
            <div className="hero-eyebrow">MediCore Hospital Management</div>
            <h1 className="hero-title">
              Integrated Care, <em>Delivered</em> with Precision.
            </h1>
            <p className="hero-sub">
              A unified platform connecting patients, clinicians, and administrative staff
              across every touchpoint of hospital operations.
            </p>
            <div className="hero-stats">
              <div><div className="stat-num">24/7</div><div className="stat-label">Care Access</div></div>
              <div><div className="stat-num">100%</div><div className="stat-label">Secure Data</div></div>
              <div><div className="stat-num">6+</div><div className="stat-label">Departments</div></div>
            </div>
          </div>
          <div className="hero-right" style={{ flexDirection:'column', gap:'1.5rem' }}>
            <div className="auth-card" style={{ textAlign:'center' }}>
              <div className="profile-icon" style={{ margin:'0 auto 1rem', width:56, height:56, fontSize:'1.5rem' }}>
                {user.full_name.charAt(0).toUpperCase()}
              </div>
              <h2 style={{ fontFamily:'var(--font-display)', marginBottom:'.3rem' }}>
                Welcome, {user.full_name.split(' ')[0]}!
              </h2>
              <p style={{ color:'var(--slate)', marginBottom:'1.5rem' }}>You are logged in as</p>
              <span className={`role-badge badge-${user.role}`} style={{ fontSize:'.9rem', padding:'.4rem 1rem' }}>
                {user.role}
              </span>
              <div style={{ marginTop:'1.8rem' }}>
                <button
                  className="btn btn-primary btn-full"
                  onClick={() => navigate(`/${path}`)}
                >
                  Go to Dashboard →
                </button>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar
        onLoginClick={()  => setView('login')}
        onSignupClick={() => setView('signup')}
      />
      <div className="hero">
        <div className="hero-left">
          <div className="hero-eyebrow">MediCore Hospital Management</div>
          <h1 className="hero-title">
            Integrated Care, <em>Delivered</em> with Precision.
          </h1>
          <p className="hero-sub">
            A unified platform connecting patients, clinicians, and administrative staff
            across every touchpoint of hospital operations.
          </p>
          <div className="hero-stats">
            <div><div className="stat-num">24/7</div><div className="stat-label">Care Access</div></div>
            <div><div className="stat-num">100%</div><div className="stat-label">Secure Data</div></div>
            <div><div className="stat-num">6+</div><div className="stat-label">Departments</div></div>
          </div>
        </div>

        <div className="hero-right">
          {view === 'login'
            ? <LoginForm  onSwitchToSignup={() => setView('signup')} />
            : <SignupForm onSwitchToLogin={()  => setView('login')}  />
          }
        </div>
      </div>
    </>
  );
};

export default HomePage;
