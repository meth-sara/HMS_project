import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginForm = ({ onSwitchToSignup }) => {
  const { login } = useAuth();
  const navigate  = useNavigate();

  const [form, setForm]     = useState({ emailOrPhone: '', password: '' });
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setError('');
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.emailOrPhone || !form.password) {
      return setError('Please fill in all fields.');
    }
    setLoading(true);
    try {
      const redirectTo = await login(form.emailOrPhone.trim(), form.password);
      navigate(redirectTo);
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card">
      <div className="auth-card-header">
        <h2>Welcome back</h2>
        <p>Sign in to your HMS account</p>
      </div>

      {error && (
        <div className="alert alert-error">
          <span>⚠</span> {error}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label className="form-label" htmlFor="emailOrPhone">Email or Phone</label>
          <input
            id="emailOrPhone"
            name="emailOrPhone"
            type="text"
            className="form-input"
            placeholder="you@hospital.com or +94711234567"
            value={form.emailOrPhone}
            onChange={handleChange}
            autoComplete="username"
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            className="form-input"
            placeholder="••••••••"
            value={form.password}
            onChange={handleChange}
            autoComplete="current-password"
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary btn-full"
          disabled={loading}
          style={{ marginTop: '.5rem' }}
        >
          {loading ? 'Signing in…' : 'Sign In →'}
        </button>
      </form>

      <div className="divider">or</div>

      <div className="switch-link">
        New patient?{' '}
        <button onClick={onSwitchToSignup}>Create an account</button>
      </div>
    </div>
  );
};

export default LoginForm;
