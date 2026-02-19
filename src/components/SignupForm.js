import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const SignupForm = ({ onSwitchToLogin }) => {
  const { register } = useAuth();

  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError]     = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setError('');
    setSuccess('');
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    if (!form.full_name.trim()) return 'Full name is required.';
    if (!form.email && !form.phone) return 'Please provide an email or phone number.';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      return 'Please enter a valid email address.';
    if (form.password.length < 8) return 'Password must be at least 8 characters.';
    if (form.password !== form.confirmPassword) return 'Passwords do not match.';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) return setError(validationError);

    setLoading(true);
    try {
      const payload = {
        full_name:       form.full_name.trim(),
        email:           form.email || undefined,
        phone:           form.phone || undefined,
        password:        form.password,
        confirmPassword: form.confirmPassword,
      };
      const data = await register(payload);
      setSuccess(data.message || 'Account created! You can now sign in.');
      setForm({ full_name:'', email:'', phone:'', password:'', confirmPassword:'' });
      setTimeout(() => onSwitchToLogin(), 2200);
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card" style={{ maxWidth: 440 }}>
      <div className="auth-card-header">
        <h2>Patient Registration</h2>
        <p>Create your patient portal account</p>
      </div>

      {error   && <div className="alert alert-error">⚠ {error}</div>}
      {success && <div className="alert alert-success">✓ {success}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label className="form-label" htmlFor="full_name">Full Name *</label>
          <input
            id="full_name" name="full_name" type="text"
            className="form-input"
            placeholder="Samantha Perera"
            value={form.full_name} onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="email">Email Address</label>
          <input
            id="email" name="email" type="email"
            className="form-input"
            placeholder="you@example.com"
            value={form.email} onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="phone">Phone Number</label>
          <input
            id="phone" name="phone" type="tel"
            className="form-input"
            placeholder="+94 71 123 4567"
            value={form.phone} onChange={handleChange}
          />
          <div className="input-hint">At least one of email or phone is required.</div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="password">Password *</label>
          <input
            id="password" name="password" type="password"
            className="form-input"
            placeholder="Min. 8 characters"
            value={form.password} onChange={handleChange}
            autoComplete="new-password"
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="confirmPassword">Confirm Password *</label>
          <input
            id="confirmPassword" name="confirmPassword" type="password"
            className={`form-input ${form.confirmPassword && form.confirmPassword !== form.password ? 'error' : ''}`}
            placeholder="Re-enter password"
            value={form.confirmPassword} onChange={handleChange}
            autoComplete="new-password"
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary btn-full"
          disabled={loading}
          style={{ marginTop: '.5rem' }}
        >
          {loading ? 'Creating account…' : 'Create Patient Account →'}
        </button>
      </form>

      <div className="divider">or</div>

      <div className="switch-link">
        Already have an account?{' '}
        <button onClick={onSwitchToLogin}>Sign in here</button>
      </div>

      <p style={{ fontSize: '.72rem', color: '#94a3b8', textAlign: 'center', marginTop: '.8rem' }}>
        Staff accounts are created by the hospital administration only.
      </p>
    </div>
  );
};

export default SignupForm;
