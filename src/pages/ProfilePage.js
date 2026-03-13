import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export default function ProfilePage() {
  const { currentUser, updateProfile, logout, userNotes } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: currentUser.name, email: currentUser.email });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    return e;
  };

  const handleSave = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    updateProfile(form);
    setEditing(false);
    setErrors({});
  };

  const set = (f) => (e) => { setForm(p => ({ ...p, [f]: e.target.value })); setErrors(p => ({ ...p, [f]: undefined })); };

  const initials = currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase();

  return (
    <div className="profile-page">

      {/* Profile Hero */}
      <div className="profile-hero">
        <div className="profile-avatar-lg">{initials}</div>
        <div className="profile-hero-info">
          <h2>{currentUser.name}</h2>
          <p>{currentUser.email}</p>
          <p className="member-since">Member since {formatDate(currentUser.createdAt)}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="profile-stats-row">
        <div className="pstat-card">
          <span className="pstat-num">{userNotes.length}</span>
          <span className="pstat-label">Total Notes</span>
        </div>
        <div className="pstat-card">
          <span className="pstat-num">
            {userNotes.filter(n => {
              const d = new Date(n.createdAt);
              const now = new Date();
              return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
            }).length}
          </span>
          <span className="pstat-label">This Month</span>
        </div>
        <div className="pstat-card">
          <span className="pstat-num">
            {userNotes.length > 0 ? Math.round(userNotes.reduce((s, n) => s + n.content.split(' ').length, 0) / userNotes.length) : 0}
          </span>
          <span className="pstat-label">Avg Words</span>
        </div>
      </div>

      {/* Edit Profile */}
      <div className="profile-card">
        <div className="profile-card-header">
          <h3>Personal Information</h3>
          {!editing && <button className="edit-btn" onClick={() => setEditing(true)}>✏️ Edit</button>}
        </div>

        <div className="profile-fields">
          <div className="profile-field">
            <label>👤 Full Name</label>
            {editing ? (
              <>
                <input type="text" value={form.name} onChange={set('name')} className={`profile-input ${errors.name ? 'input-error' : ''}`} />
                {errors.name && <span className="error-msg">{errors.name}</span>}
              </>
            ) : (
              <p className="profile-value">{currentUser.name}</p>
            )}
          </div>
          <div className="profile-field">
            <label>✉️ Email Address</label>
            {editing ? (
              <>
                <input type="email" value={form.email} onChange={set('email')} className={`profile-input ${errors.email ? 'input-error' : ''}`} />
                {errors.email && <span className="error-msg">{errors.email}</span>}
              </>
            ) : (
              <p className="profile-value">{currentUser.email}</p>
            )}
          </div>
          <div className="profile-field">
            <label>📅 Member Since</label>
            <p className="profile-value">{formatDate(currentUser.createdAt)}</p>
          </div>
        </div>

        {editing && (
          <div className="profile-actions">
            <button className="btn-primary" onClick={handleSave}>Save Changes</button>
            <button className="btn-outline" onClick={() => { setEditing(false); setForm({ name: currentUser.name, email: currentUser.email }); setErrors({}); }}>Cancel</button>
          </div>
        )}
      </div>

      {/* Danger Zone */}
      <div className="profile-card danger-card">
        <h3>Account</h3>
        <div className="danger-zone">
          <div>
            <p className="danger-title">Sign out of your account</p>
            <p className="danger-sub">You can sign back in anytime</p>
          </div>
          <button className="btn-logout" onClick={logout}>Sign Out</button>
        </div>
      </div>

    </div>
  );
}