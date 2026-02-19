import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

const ROLE_CONFIG = {
  ADMIN: {
    title: 'Admin Control Center',
    desc:  'Manage users, departments, and system-wide settings.',
    color: '#92400e',
    cards: [
      { icon: '👤', title: 'User Management',    desc: 'Add, edit, and deactivate staff accounts.' },
      { icon: '🏥', title: 'Department Config',  desc: 'Configure wards, beds, and service units.' },
      { icon: '📊', title: 'System Reports',     desc: 'View hospital-wide analytics and logs.' },
      { icon: '⚙️', title: 'Settings',           desc: 'Manage roles, permissions, and system settings.' },
    ],
  },
  DOCTOR: {
    title: 'Doctor Portal',
    desc:  'Patient records, appointments, and clinical notes.',
    color: '#1e40af',
    cards: [
      { icon: '🩺', title: 'My Patients',        desc: 'Review and update current patient records.' },
      { icon: '📅', title: 'Appointments',        desc: 'Manage your upcoming consultations.' },
      { icon: '💊', title: 'Prescriptions',       desc: 'Issue and track patient prescriptions.' },
      { icon: '🔬', title: 'Lab Results',         desc: 'Review pending and completed lab reports.' },
    ],
  },
  NURSE: {
    title: 'Nursing Station',
    desc:  'Patient vitals, medication administration, and ward management.',
    color: '#9d174d',
    cards: [
      { icon: '📋', title: 'Patient Ward',        desc: 'Monitor assigned ward patients.' },
      { icon: '💉', title: 'Medication Admin',    desc: 'Administer and log patient medications.' },
      { icon: '📈', title: 'Vitals Recording',    desc: 'Record and track patient vital signs.' },
      { icon: '🚨', title: 'Alerts',              desc: 'Critical alerts and urgent care flags.' },
    ],
  },
  LAB: {
    title: 'Laboratory',
    desc:  'Manage test orders, samples, and result reporting.',
    color: '#5b21b6',
    cards: [
      { icon: '🧪', title: 'Test Orders',         desc: 'View incoming lab test requests.' },
      { icon: '🩸', title: 'Sample Tracking',     desc: 'Log and track biological samples.' },
      { icon: '📄', title: 'Result Entry',         desc: 'Enter and validate test results.' },
      { icon: '📦', title: 'Inventory',            desc: 'Manage lab reagents and equipment.' },
    ],
  },
  PHARMACY: {
    title: 'Pharmacy',
    desc:  'Dispensing, inventory management, and prescriptions.',
    color: '#065f46',
    cards: [
      { icon: '💊', title: 'Prescriptions',       desc: 'Review and dispense pending prescriptions.' },
      { icon: '📦', title: 'Drug Inventory',      desc: 'Monitor stock levels and expiry dates.' },
      { icon: '🔄', title: 'Reorder',             desc: 'Manage supplier orders and restocking.' },
      { icon: '📋', title: 'Dispensing Log',      desc: 'Audit dispensed medications.' },
    ],
  },
  RECEPTION: {
    title: 'Reception Desk',
    desc:  'Patient registration, appointments, and front-desk operations.',
    color: '#9a3412',
    cards: [
      { icon: '➕', title: 'Register Patient',    desc: 'Admit new patients and update records.' },
      { icon: '📅', title: 'Appointments',         desc: 'Schedule and confirm patient appointments.' },
      { icon: '🔍', title: 'Patient Search',       desc: 'Look up patient records and history.' },
      { icon: '📞', title: 'Communications',       desc: 'Messages, reminders, and follow-ups.' },
    ],
  },
  PATIENT: {
    title: 'Patient Portal',
    desc:  'Your appointments, test results, and medical records.',
    color: '#075985',
    cards: [
      { icon: '📅', title: 'My Appointments',     desc: 'View and manage your upcoming visits.' },
      { icon: '🩺', title: 'Medical Records',     desc: 'Access your diagnoses and treatment history.' },
      { icon: '🔬', title: 'Test Results',         desc: 'View your lab reports and imaging results.' },
      { icon: '💊', title: 'Prescriptions',        desc: 'Review your current and past medications.' },
    ],
  },
};

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const config = ROLE_CONFIG[user?.role] || ROLE_CONFIG.PATIENT;

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <>
      <Navbar onLoginClick={() => {}} onSignupClick={() => {}} />
      <div className="dash-page">
        <div className="dash-hero">
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:'1rem' }}>
            <div>
              <span className={`role-badge badge-${user?.role}`} style={{ marginBottom:'1rem', display:'inline-flex' }}>
                {user?.role}
              </span>
              <h1>{config.title}</h1>
              <p>{config.desc}</p>
              <p style={{ marginTop:'.5rem', color:'#64748b', fontSize:'.85rem' }}>
                Logged in as <strong style={{color:'#94a3b8'}}>{user?.full_name}</strong>
              </p>
            </div>
            <button className="btn btn-danger" onClick={handleLogout}>
              ← Logout
            </button>
          </div>
        </div>

        <div className="dash-body">
          <h2 style={{ fontFamily:'var(--font-display)', marginBottom:'.3rem' }}>Quick Actions</h2>
          <p style={{ color:'var(--slate)', fontSize:'.9rem' }}>Select a module to get started</p>

          <div className="dash-cards">
            {config.cards.map((card, i) => (
              <div
                key={i}
                className="dash-card"
                style={{ cursor:'pointer', transition:'transform .15s, box-shadow .15s' }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 8px 30px rgba(10,22,40,.15)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = '';
                  e.currentTarget.style.boxShadow = '';
                }}
              >
                <div className="dash-card-icon">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardPage;
