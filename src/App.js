import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Notification from './components/Notification';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import NotesPage from './pages/NotesPage';
import ProfilePage from './pages/ProfilePage';
import './App.css';

function AppContent() {
  const { currentUser, page } = useAuth();

  if (!currentUser) {
    return (
      <div className="app">
        <Notification />
        {page === 'signup' ? <SignupPage /> : <LoginPage />}
      </div>
    );
  }

  return (
    <div className="app">
      <Navbar />
      <Notification />
      <main className="main-content">
        {page === 'profile' ? <ProfilePage /> : <NotesPage />}
      </main>
      <footer className="footer">
        <p>© 2026 Noted App · All rights reserved</p>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
