import React from 'react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { currentUser, page, setPage, logout, userNotes } = useAuth();

  if (!currentUser) return null;

  const initials = currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button className="logo" onClick={() => setPage('notes')}>
          <span className="logo-icon">✦</span> Noted
        </button>

        <nav className="nav-links">
          <button className={`nav-link ${page === 'notes' ? 'nav-active' : ''}`} onClick={() => setPage('notes')}>
            📝 Notes ({userNotes.length})
          </button>
          <button className={`nav-link ${page === 'profile' ? 'nav-active' : ''}`} onClick={() => setPage('profile')}>
            👤 Profile
          </button>
        </nav>

        <div className="nav-right">
          <div className="user-chip" onClick={() => setPage('profile')}>
            <div className="user-avatar">{initials}</div>
            <span className="user-name">{currentUser.name.split(' ')[0]}</span>
          </div>
          <button className="logout-btn" onClick={logout}>Sign Out</button>
        </div>
      </div>
    </header>
  );
}
