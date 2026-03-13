import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login, setPage } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [shake, setShake] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    if (!form.password) e.password = 'Password is required';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); setShake(true); setTimeout(() => setShake(false), 500); return; }
    const ok = login(form.email, form.password);
    if (!ok) { setShake(true); setTimeout(() => setShake(false), 500); }
  };

  const set = (f) => (e) => { setForm(p => ({ ...p, [f]: e.target.value })); setErrors(p => ({ ...p, [f]: undefined })); };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-brand">
          <span className="auth-logo-icon">✦</span>
          <h1>Noted</h1>
          <p>Your thoughts, beautifully organized.</p>
        </div>
        <div className="auth-features">
          {['Create & organize notes instantly', 'Access from anywhere, anytime', 'Secure & private — only you can see'].map(f => (
            <div key={f} className="auth-feature"><span>✓</span>{f}</div>
          ))}
        </div>
      </div>

      <div className="auth-right">
        <div className={`auth-card ${shake ? 'shake' : ''}`}>
          <h2 className="auth-title">Welcome back</h2>
          <p className="auth-sub">Sign in to your account</p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" placeholder="you@email.com" value={form.email} onChange={set('email')} className={errors.email ? 'input-error' : ''} autoFocus />
              {errors.email && <span className="error-msg">{errors.email}</span>}
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" placeholder="Enter your password" value={form.password} onChange={set('password')} className={errors.password ? 'input-error' : ''} />
              {errors.password && <span className="error-msg">{errors.password}</span>}
            </div>
            <button type="submit" className="btn-auth">Sign In</button>
          </form>

          <p className="auth-switch">
            Don't have an account?{' '}
            <button onClick={() => setPage('signup')}>Create one</button>
          </p>
        </div>
      </div>
    </div>
  );
}
