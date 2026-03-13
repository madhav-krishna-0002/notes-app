import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function SignupPage() {
  const { signup, setPage } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [shake, setShake] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    else if (form.name.trim().length < 2) e.name = 'Min 2 characters';
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Min 6 characters';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); setShake(true); setTimeout(() => setShake(false), 500); return; }
    signup(form.name, form.email, form.password);
  };

  const set = (f) => (e) => { setForm(p => ({ ...p, [f]: e.target.value })); setErrors(p => ({ ...p, [f]: undefined })); };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-brand">
          <span className="auth-logo-icon">✦</span>
          <h1>Noted</h1>
          <p>Start your journey with us today.</p>
        </div>
        <div className="auth-features">
          {['Free forever — no credit card needed', 'Unlimited notes and ideas', 'Beautiful, distraction-free writing'].map(f => (
            <div key={f} className="auth-feature"><span>✓</span>{f}</div>
          ))}
        </div>
      </div>

      <div className="auth-right">
        <div className={`auth-card ${shake ? 'shake' : ''}`}>
          <h2 className="auth-title">Create account</h2>
          <p className="auth-sub">Join thousands of note-takers</p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="Your name" value={form.name} onChange={set('name')} className={errors.name ? 'input-error' : ''} autoFocus />
              {errors.name && <span className="error-msg">{errors.name}</span>}
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" placeholder="you@email.com" value={form.email} onChange={set('email')} className={errors.email ? 'input-error' : ''} />
              {errors.email && <span className="error-msg">{errors.email}</span>}
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" placeholder="Min 6 characters" value={form.password} onChange={set('password')} className={errors.password ? 'input-error' : ''} />
              {errors.password && <span className="error-msg">{errors.password}</span>}
            </div>
            <div className="form-group">
              <label>Confirm Password</label>
              <input type="password" placeholder="Repeat password" value={form.confirm} onChange={set('confirm')} className={errors.confirm ? 'input-error' : ''} />
              {errors.confirm && <span className="error-msg">{errors.confirm}</span>}
            </div>
            <button type="submit" className="btn-auth">Create Account</button>
          </form>

          <p className="auth-switch">
            Already have an account?{' '}
            <button onClick={() => setPage('login')}>Sign in</button>
          </p>
        </div>
      </div>
    </div>
  );
}